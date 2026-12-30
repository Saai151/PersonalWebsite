/**
 * Toronto at night, seen from the lake.
 *
 * `buildScene` lays the city out for a given size and picks exactly
 * `litCount` windows that nothing in front covers, so the number quoted under
 * the picture is the number of lights in it. `drawScene` paints one frame.
 */

type Rgb = [number, number, number];

interface Building {
  x: number;
  w: number;
  top: number;
  roof: 'flat' | 'step' | 'slant' | 'mast';
}

interface Layer {
  buildings: Building[];
  fill: string;
  edge: string;
}

interface Pane {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
}

export interface Scene {
  width: number;
  height: number;
  horizon: number;
  towerX: number;
  towerHeight: number;
  layers: Layer[];
  lit: Pane[];
  dark: Pane[];
  stars: { x: number; y: number; r: number; a: number }[];
}

export interface SceneOptions {
  width: number;
  height: number;
  towerX: number;
  /** Height of the water, in px, below the skyline. */
  water: number;
  /** No roof goes above this, which keeps the intro on open sky. */
  roofline: number;
  /** Space above the antenna tip. */
  headroom: number;
  litCount: number;
}

const WARM = ['#ffd99c', '#ffe6bd', '#ffc777', '#fff4dc', '#ffdca8', '#b9d3ff'];
const LAYERS = [
  { fill: '#1b2350', edge: '#26306a', min: 0.16, max: 0.54, w: [0.035, 0.065] },
  { fill: '#121838', edge: '#1c2450', min: 0.1, max: 0.36, w: [0.04, 0.08] },
  { fill: '#0a0e22', edge: '#141a38', min: 0.035, max: 0.12, w: [0.06, 0.14] },
] as const;

function prng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildScene(options: SceneOptions): Scene {
  const { width, height, towerX, water, roofline, headroom, litCount } = options;
  const horizon = Math.round(height - water);
  const towerHeight = horizon - headroom;
  const scale = Math.min(towerHeight, width * 0.62 + 230, (horizon - roofline) / 0.6);
  const rand = prng(1976);

  // The financial district is the tall cluster just east of the tower.
  const envelope = (x: number) => {
    const d = (x - towerX) / Math.max(width, 700);
    const east = Math.exp(-(((d - 0.17) / 0.13) ** 2));
    const west = 0.62 * Math.exp(-(((d + 0.2) / 0.15) ** 2));
    return Math.min(1, 0.22 + east + west);
  };

  const unit = Math.max(width, 720);
  const dome = domeOf(towerX, towerHeight);
  const layers: Layer[] = LAYERS.map((spec, depth) => {
    const buildings: Building[] = [];
    let x = -rand() * 30;
    while (x < width) {
      const w = Math.round(
        Math.min(unit, 1500) * (spec.w[0] + rand() * (spec.w[1] - spec.w[0]))
      );
      const e = depth === 2 ? 0.4 + rand() * 0.6 : envelope(x + w / 2);
      const tall = spec.min + (spec.max - spec.min) * e * (0.45 + rand() * 0.55);
      const roll = rand();
      // Nothing on the waterfront stands in front of the dome or the tower's feet.
      const blocksView =
        depth === 2 && x + w > dome.x - dome.r && x < towerX + towerHeight * TOWER_FOOT;
      if (!blocksView) {
        buildings.push({
          x: Math.round(x),
          w,
          top: Math.round(horizon - scale * tall),
          roof:
            depth === 2 || roll < 0.45
              ? 'flat'
              : roll < 0.65
                ? 'step'
                : roll < 0.82
                  ? 'slant'
                  : 'mast',
        });
      }
      x += w + (rand() < 0.3 ? 2 + rand() * unit * 0.012 : 1);
    }
    return { buildings, fill: spec.fill, edge: spec.edge };
  });

  // Shrink the window grid until there are enough visible panes to light.
  let panes: Pane[] = [];
  for (let pitch = 8; pitch >= 2.5; pitch -= 0.5) {
    panes = visiblePanes(layers, width, horizon, towerX, towerHeight, pitch);
    if (panes.length >= litCount * 1.45) break;
  }
  for (let i = panes.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [panes[i], panes[j]] = [panes[j], panes[i]];
  }

  return {
    width,
    height,
    horizon,
    towerX,
    towerHeight,
    layers,
    lit: panes.slice(0, litCount),
    dark: panes.slice(litCount),
    stars: Array.from({ length: Math.round(width / 14) }, () => ({
      x: rand() * width,
      y: rand() * horizon * 0.6,
      r: 0.5 + rand() * 0.7,
      a: 0.15 + rand() * 0.45,
    })),
  };
}

const TOWER_FOOT = 0.052;

/** Half the tower's width at a height, both as fractions of its full height. */
function towerHalfWidth(f: number): number {
  if (f > 0.68) return 0.014;
  if (f > 0.59) return 0.0425;
  // Invert the curve paintTower draws for the legs.
  const t = (-0.32 + Math.sqrt(0.1024 + 1.12 * f)) / 0.56;
  return (1 - t) ** 2 * TOWER_FOOT + 2 * t * (1 - t) * 0.02 + t * t * 0.0125;
}

function domeOf(towerX: number, towerHeight: number) {
  const r = towerHeight * 0.105;
  return { x: towerX - r * 1.6, r };
}

/** Every window in the city that no nearer building, nor the tower, hides. */
function visiblePanes(
  layers: Layer[],
  width: number,
  horizon: number,
  towerX: number,
  towerHeight: number,
  pitch: number
): Pane[] {
  const rand = prng(416);
  const panes: Pane[] = [];
  const w = Math.max(1, pitch * 0.42);
  const h = Math.max(1.2, pitch * 0.55);
  const dome = domeOf(towerX, towerHeight);
  const behindLandmark = (x: number, y: number) => {
    const half = towerHalfWidth((horizon - y - h) / towerHeight) * towerHeight + 1;
    if (x + w > towerX - half && x < towerX + half) return true;
    return x + w > dome.x - dome.r && x < dome.x + dome.r && y + h > horizon - dome.r * 0.72;
  };
  const cover = new Float32Array(Math.ceil(width) + 1).fill(horizon);

  // Front to back, so `cover` always holds what stands nearer than this layer.
  for (let depth = layers.length - 1; depth >= 0; depth--) {
    for (const b of layers[depth].buildings) {
      const inset = pitch * 0.6;
      const firstRow = b.top + pitch * (b.roof === 'flat' ? 0.9 : 2.4);
      for (let y = firstRow; y + h < horizon - 2; y += pitch * 1.25) {
        for (let x = b.x + inset; x + w < b.x + b.w - inset / 2; x += pitch) {
          if (x < 1 || x + w > width - 1) continue;
          let hidden = depth < 2 && behindLandmark(x, y);
          for (let c = Math.floor(x); c <= Math.ceil(x + w); c++) {
            if (y + h > cover[c]) hidden = true;
          }
          if (hidden) continue;
          panes.push({ x, y, w, h, color: WARM[Math.floor(rand() * WARM.length)] });
        }
      }
    }
    for (const b of layers[depth].buildings) {
      const reach = b.roof === 'step' || b.roof === 'slant' ? b.w * 0.16 : 0;
      for (let x = Math.max(0, b.x); x <= Math.min(width, b.x + b.w); x++) {
        cover[x] = Math.min(cover[x], b.top - reach);
      }
    }
  }
  return panes;
}

function paintBuilding(ctx: CanvasRenderingContext2D, b: Building, horizon: number, layer: Layer) {
  const { x, w, top } = b;
  const right = x + w;
  ctx.fillStyle = layer.fill;
  ctx.beginPath();
  ctx.moveTo(x, horizon);
  if (b.roof === 'slant') {
    ctx.lineTo(x, top);
    ctx.lineTo(right, top - w * 0.16);
  } else if (b.roof === 'step') {
    ctx.lineTo(x, top);
    ctx.lineTo(x + w * 0.22, top);
    ctx.lineTo(x + w * 0.22, top - w * 0.16);
    ctx.lineTo(x + w * 0.78, top - w * 0.16);
    ctx.lineTo(x + w * 0.78, top);
    ctx.lineTo(right, top);
  } else {
    ctx.lineTo(x, top);
    ctx.lineTo(right, top);
  }
  ctx.lineTo(right, horizon);
  ctx.closePath();
  ctx.fill();
  // The tower throws light from its side, so each building gets one lit edge.
  ctx.fillStyle = layer.edge;
  ctx.fillRect(x, top, Math.max(1, w * 0.05), horizon - top);
  if (b.roof === 'mast') {
    ctx.fillRect(x + w * 0.5, top - w * 0.55, 1.5, w * 0.55);
    ctx.fillStyle = '#ff5a4d';
    ctx.fillRect(x + w * 0.5 - 0.5, top - w * 0.55 - 1, 2.5, 2.5);
  }
}

function paintTower(ctx: CanvasRenderingContext2D, scene: Scene, light: Rgb) {
  const { towerX: x, towerHeight: h, horizon } = scene;
  const y = (f: number) => horizon - h * f;
  const rgb = (a: number) => `rgba(${light.join(',')},${a})`;

  const glow = ctx.createRadialGradient(x, y(0.63), 0, x, y(0.63), h * 0.42);
  glow.addColorStop(0, rgb(0.3));
  glow.addColorStop(0.35, rgb(0.1));
  glow.addColorStop(1, rgb(0));
  ctx.fillStyle = glow;
  ctx.fillRect(x - h * 0.42, y(1.05), h * 0.84, h * 0.84);

  const slab = (from: number, to: number, a: number, b: number, fill: string | CanvasGradient) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(x - a * h, y(from));
    ctx.lineTo(x - b * h, y(to));
    ctx.lineTo(x + b * h, y(to));
    ctx.lineTo(x + a * h, y(from));
    ctx.fill();
  };

  // Concrete, lit in colour from the left.
  const concrete = ctx.createLinearGradient(x - h * 0.03, 0, x + h * 0.03, 0);
  concrete.addColorStop(0, rgb(0.95));
  concrete.addColorStop(0.45, rgb(0.72));
  concrete.addColorStop(1, '#1a1d3c');

  // Flared legs, then the long taper up to the pod.
  ctx.fillStyle = concrete;
  ctx.beginPath();
  ctx.moveTo(x - h * TOWER_FOOT, horizon);
  ctx.quadraticCurveTo(x - h * 0.02, y(0.16), x - h * 0.0125, y(0.6));
  ctx.lineTo(x + h * 0.0125, y(0.6));
  ctx.quadraticCurveTo(x + h * 0.02, y(0.16), x + h * TOWER_FOOT, horizon);
  ctx.fill();
  ctx.fillStyle = 'rgba(8,10,28,.45)';
  ctx.beginPath();
  ctx.moveTo(x + h * 0.004, y(0.6));
  ctx.quadraticCurveTo(x + h * 0.006, y(0.16), x + h * 0.017, horizon);
  ctx.lineTo(x + h * TOWER_FOOT, horizon);
  ctx.quadraticCurveTo(x + h * 0.02, y(0.16), x + h * 0.0125, y(0.6));
  ctx.fill();

  // Upper shaft, SkyPod and the stepped antenna.
  slab(0.64, 0.81, 0.0095, 0.0065, concrete);
  slab(0.803, 0.812, 0.0085, 0.0135, '#c9cbe0');
  slab(0.812, 0.822, 0.0135, 0.0125, rgb(1));
  slab(0.822, 0.83, 0.0125, 0.006, '#7a7ea6');
  slab(0.83, 0.9, 0.0045, 0.0038, rgb(0.95));
  slab(0.9, 0.96, 0.003, 0.0024, rgb(0.8));
  slab(0.96, 1, 0.0015, 0.0008, '#e9e9f5');

  // Main pod: white radome ring, two lit decks, then the stepped roof.
  slab(0.592, 0.604, 0.014, 0.034, '#4a4f7c');
  ctx.fillStyle = '#e6e6f3';
  ctx.beginPath();
  ctx.ellipse(x, y(0.613), h * 0.0415, h * 0.0115, 0, 0, Math.PI * 2);
  ctx.fill();
  slab(0.619, 0.631, 0.0385, 0.0405, '#10132c');
  slab(0.6225, 0.6275, 0.0385, 0.0395, '#ffe2ae');
  slab(0.631, 0.636, 0.0405, 0.0405, rgb(1));
  slab(0.636, 0.648, 0.037, 0.0345, '#10132c');
  slab(0.6395, 0.6445, 0.036, 0.0352, '#ffd08a');
  slab(0.648, 0.653, 0.0345, 0.0335, rgb(1));
  slab(0.653, 0.668, 0.026, 0.0235, '#6c709b');
  slab(0.668, 0.674, 0.0235, 0.012, '#9da0c4');
}

function paintDome(ctx: CanvasRenderingContext2D, scene: Scene) {
  const { x, r } = domeOf(scene.towerX, scene.towerHeight);
  const y = scene.horizon;
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, y - r * 0.16, r, r * 0.52, 0, Math.PI, 0);
  ctx.lineTo(x + r, y);
  ctx.lineTo(x - r, y);
  ctx.closePath();
  const shell = ctx.createLinearGradient(x - r, 0, x + r, 0);
  shell.addColorStop(0, '#6f76a8');
  shell.addColorStop(1, '#d6d8ec');
  ctx.fillStyle = shell;
  ctx.fill();
  ctx.clip();
  ctx.strokeStyle = 'rgba(16,19,44,.35)';
  ctx.lineWidth = 1;
  for (const k of [0.72, 0.4]) {
    ctx.beginPath();
    ctx.ellipse(x + r * 0.25, y - r * 0.16, r * k, r * 0.52, 0, Math.PI, 0);
    ctx.stroke();
  }
  ctx.fillStyle = '#10132c';
  ctx.fillRect(x - r, y - r * 0.16, r * 2, r * 0.16);
  ctx.restore();
}

/** The parts that never change, painted once per size and tower colour. */
export function paintCity(ctx: CanvasRenderingContext2D, scene: Scene, light: Rgb) {
  ctx.clearRect(0, 0, scene.width, scene.height);
  for (const s of scene.stars) {
    ctx.fillStyle = `rgba(255,255,255,${s.a})`;
    ctx.fillRect(s.x, s.y, s.r, s.r);
  }
  scene.layers.forEach((layer, depth) => {
    if (depth === 2) {
      paintTower(ctx, scene, light);
      paintDome(ctx, scene);
    }
    for (const b of layer.buildings) paintBuilding(ctx, b, scene.horizon, layer);
  });
  ctx.fillStyle = 'rgba(150,165,235,.09)';
  for (const p of scene.dark) ctx.fillRect(p.x, p.y, p.w, p.h);
}

export function drawScene(
  ctx: CanvasRenderingContext2D,
  scene: Scene,
  city: HTMLCanvasElement,
  dpr: number,
  lit: number
) {
  const { width, height, horizon } = scene;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(city, 0, 0, width, height);
  for (let i = 0; i < lit; i++) {
    const p = scene.lit[i];
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.w, p.h);
  }

  // The lake: the city flipped, squashed and broken into ripples.
  const depth = height - horizon;
  const lake = ctx.createLinearGradient(0, horizon, 0, height);
  lake.addColorStop(0, '#0e1433');
  lake.addColorStop(1, '#070a18');
  ctx.fillStyle = lake;
  ctx.fillRect(0, horizon, width, depth);
  const strip = 3;
  for (let y = 0; y < depth; y += strip) {
    const f = y / depth;
    const sy = (horizon - (y + strip) * 2.6) * dpr;
    if (sy < 0) break;
    ctx.globalAlpha = 0.5 * (1 - f) ** 1.6;
    const sway = Math.sin(y * 0.9) * (1 + f * 7);
    ctx.drawImage(ctx.canvas, 0, sy, width * dpr, strip * 2.6 * dpr, sway, horizon + y, width, strip);
  }
  ctx.globalAlpha = 1;
}

export function hexToRgb(hex: string): Rgb {
  const n = parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
}
