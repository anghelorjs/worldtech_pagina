import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { ThemeContext } from './theme-context';
import type { Theme } from './theme-context';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => document.documentElement.classList.contains('dark') ? 'dark' : 'light');

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const syncTheme = (next: Theme) => {
      document.documentElement.classList.toggle('dark', next === 'dark');
      document.documentElement.style.colorScheme = next;
      setTheme(next);
    };
    const handleSystem = () => {
      try {
        const saved = localStorage.getItem('theme');
        if (saved === 'dark' || saved === 'light') return;
      } catch { /* El tema sigue funcionando sin almacenamiento. */ }
      syncTheme(media.matches ? 'dark' : 'light');
    };
    const handleStorage = (event: StorageEvent) => {
      if (event.key === 'theme' || event.key === null) {
        syncTheme(event.newValue === 'dark' || event.newValue === 'light' ? event.newValue : media.matches ? 'dark' : 'light');
      }
    };
    media.addEventListener('change', handleSystem);
    window.addEventListener('storage', handleStorage);
    return () => { media.removeEventListener('change', handleSystem); window.removeEventListener('storage', handleStorage); };
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.toggle('dark', next === 'dark');
    document.documentElement.style.colorScheme = next;
    try { localStorage.setItem('theme', next); } catch { /* localStorage puede estar bloqueado. */ }
    setTheme(next);
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}
