import { useEffect, useState, useCallback } from 'react';
import { flushSync } from 'react-dom';

const STORAGE_KEY = 'vedant-theme';

function applyThemeToDOM(nextTheme) {
  const root = document.documentElement;
  root.setAttribute('data-theme', nextTheme);
  if (nextTheme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage errors in restricted environments
    }
    return 'dark';
  });

  useEffect(() => {
    applyThemeToDOM(theme);
  }, [theme]);

  const toggleTheme = useCallback(
    (event) => {
      const nextTheme = theme === 'dark' ? 'light' : 'dark';
      const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      if (typeof document.startViewTransition !== 'function' || prefersReduced) {
        setTheme(nextTheme);
        return nextTheme;
      }

      let x = window.innerWidth / 2;
      let y = window.innerHeight / 2;

      if (event?.currentTarget && typeof event.currentTarget.getBoundingClientRect === 'function') {
        const rect = event.currentTarget.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      } else if (typeof event?.clientX === 'number' && typeof event?.clientY === 'number') {
        x = event.clientX;
        y = event.clientY;
      }

      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      document.documentElement.classList.add('theme-transitioning');

      const transition = document.startViewTransition(() => {
        flushSync(() => {
          setTheme(nextTheme);
          applyThemeToDOM(nextTheme);
        });
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 620,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {});

      transition.finished.finally(() => {
        document.documentElement.classList.remove('theme-transitioning');
      });

      return nextTheme;
    },
    [theme]
  );

  return { theme, isDark: theme === 'dark', toggleTheme };
}
