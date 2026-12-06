import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { defaultTheme, themes, THEME_STORAGE_KEY } from '@/data/themes';

const ThemeContext = createContext(null);

const valid = (t) => themes.some((x) => x.id === t);
const initial = () => {
  try {
    const t = localStorage.getItem(THEME_STORAGE_KEY);
    return valid(t) ? t : defaultTheme;
  } catch {
    return defaultTheme;
  }
};

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(initial);

  useEffect(() => {
    document.documentElement.setAttribute('data-tema', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || meta.content);
  }, [theme]);

  const setTheme = useCallback((t) => {
    if (!valid(t)) return;
    setThemeState(t);
    try { localStorage.setItem(THEME_STORAGE_KEY, t); } catch { /* abaikan */ }
    // widget lama (peta, grafik) mendengarkan peristiwa ini untuk mewarnai ulang
    try { window.dispatchEvent(new CustomEvent('bp:tema', { detail: t })); } catch { /* abaikan */ }
  }, []);

  const value = useMemo(() => ({ theme, setTheme, themes }), [theme, setTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme harus dipakai di dalam <ThemeProvider>');
  return ctx;
}
