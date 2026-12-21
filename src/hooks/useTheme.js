import { useCallback, useEffect, useState } from 'react';

const THEME_KEY = 'akash-portfolio-theme';

function getInitialTheme() {
  try {
    const t = window.localStorage.getItem(THEME_KEY);
    if (t === 'light' || t === 'dark') return t;
  } catch {
    // storage unavailable
  }
  return 'dark';
}

export default function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((cur) => (cur === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, toggleTheme };
}
