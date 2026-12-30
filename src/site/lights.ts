import { useEffect, useState } from 'react';

export interface Light {
  id: string;
  label: string;
  /** On the night sky, and on the tower itself. */
  color: string;
  /** Dark enough to read on the pale Work section. */
  ink: string;
}

export const LIGHTS: Light[] = [
  { id: 'raptors', label: 'Raptors red', color: '#ff4650', ink: '#c8102e' },
  { id: 'violet', label: 'Skyline violet', color: '#9a86ff', ink: '#5a3fd0' },
  { id: 'replicas', label: 'Replicas green', color: '#3eeba3', ink: '#0b7a50' },
  { id: 'train', label: 'Late train amber', color: '#ffae42', ink: '#9a5600' },
];

const KEY = 'tower-light';

function storedLight(): Light {
  try {
    const id = window.localStorage.getItem(KEY);
    return LIGHTS.find((l) => l.id === id) ?? LIGHTS[0];
  } catch {
    return LIGHTS[0];
  }
}

export function useTowerLight() {
  const [light, setLight] = useState(storedLight);

  useEffect(() => {
    try {
      window.localStorage.setItem(KEY, light.id);
    } catch {
      // Storage can be blocked; the light still changes for this visit.
    }
  }, [light]);

  return [light, setLight] as const;
}
