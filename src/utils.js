export const padTwo = (n) => {
  let s = String(n);
  while (s.length < 2) s = `0${s}`;
  return s;
};

export const accentClass = (accent) => (accent === '#34d399' ? 'c-em' : 'c-gold');

export const isDarkTheme = () => document.documentElement.classList.contains('dark');

export const rand = (a, b) => a + Math.random() * (b - a);

export const smoothStep = (e0, e1, x) => {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
