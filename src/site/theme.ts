import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

const KEY = 'theme';

/** index.html sets data-theme before first paint, so start from that. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      window.localStorage.setItem(KEY, next);
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
  };

  return { theme, toggle };
}
