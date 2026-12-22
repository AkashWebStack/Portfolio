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

// Phones and tablets get a lighter render.
export const isLite = () => window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;

// Animation loop that only runs while `el` is on screen. Capped at about 30fps on phones.
export const animate = (el, draw) => {
  const gap = isLite() ? 1000 / 30 - 4 : 0;
  let raf = 0;
  let last = 0;
  const loop = (now) => {
    raf = requestAnimationFrame(loop);
    if (now - last < gap) return;
    last = now;
    draw(now);
  };
  const io = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(raf);
    if (entry.isIntersecting) raf = requestAnimationFrame(loop);
  });
  io.observe(el);
  return () => {
    io.disconnect();
    cancelAnimationFrame(raf);
  };
};
