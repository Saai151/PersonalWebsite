import { useEffect, useRef, type RefObject } from 'react';
import {
  buildScene,
  drawScene,
  hexToRgb,
  paintCity,
  type Scene,
} from './skyline';

interface SkylineProps {
  /** Tower light, as #rrggbb. */
  light: string;
  litCount: number;
  /** The tower rises through the middle of this element when it is visible. */
  gapRef: RefObject<HTMLElement>;
  /** Buildings stay below this element. */
  introRef: RefObject<HTMLElement>;
}

const LIGHTS_ON_MS = 1800;

export default function Skyline({ light, litCount, gapRef, introRef }: SkylineProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lightRef = useRef(light);
  const repaintRef = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const city = document.createElement('canvas');
    const cityCtx = city.getContext('2d');
    if (!canvas || !ctx || !cityCtx) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let scene: Scene | null = null;
    let dpr = 1;
    let frame = 0;
    let lit = still ? litCount : 0;

    const draw = () => {
      if (scene) drawScene(ctx, scene, city, dpr, Math.min(lit, scene.lit.length));
    };

    const repaint = () => {
      if (!scene) return;
      cityCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paintCity(cityCtx, scene, hexToRgb(lightRef.current));
      draw();
    };
    repaintRef.current = repaint;

    const layout = () => {
      const { width, height, left, top } = canvas.getBoundingClientRect();
      if (!width || !height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = city.width = Math.round(width * dpr);
      canvas.height = city.height = Math.round(height * dpr);
      const gap = gapRef.current?.getBoundingClientRect();
      scene = buildScene({
        width: Math.round(width),
        height: Math.round(height),
        towerX: gap?.width ? gap.left - left + gap.width / 2 : width * 0.86,
        water: Math.max(150, Math.min(200, height * 0.21)),
        roofline: (introRef.current?.getBoundingClientRect().bottom ?? top) - top + 12,
        headroom: 76,
        litCount,
      });
      canvas.dataset.lit = String(scene.lit.length);
      repaint();
    };

    layout();
    const observer = new ResizeObserver(layout);
    observer.observe(canvas);
    // The gap moves once the display face replaces the fallback.
    document.fonts?.ready.then(layout);

    if (!still) {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / LIGHTS_ON_MS);
        lit = Math.round(litCount * (1 - (1 - t) ** 3));
        draw();
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [gapRef, introRef, litCount]);

  useEffect(() => {
    lightRef.current = light;
    repaintRef.current();
  }, [light]);

  return (
    <canvas
      ref={canvasRef}
      className="skyline"
      role="img"
      aria-label="Toronto at night from the lake, with the CN Tower lit up"
    />
  );
}
