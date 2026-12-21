import { useEffect, useRef } from 'react';
import { isDarkTheme, prefersReducedMotion, rand } from 'utils';

const PAL = {
  dark: { gold: '229,182,87', emerald: '52,211,153' },
  light: { gold: '161,98,7', emerald: '4,120,87' },
};
const sm = (x) => x * x * (3 - 2 * x);
const make = (initial) => ({
  p: initial ? Math.random() : 0,
  life: rand(22, 40), r: rand(4.5, 14), amp: rand(0.03, 0.17),
  freq: rand(5, 9), phase: rand(0, 6.28), gold: Math.random() < 0.5,
});

export default function HelixBubbles() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas && canvas.parentElement;
    if (!canvas || !parent) return undefined;
    const ctx = canvas.getContext('2d');
    const reduced = prefersReducedMotion();
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = performance.now();
    const bubbles = [];
    for (let i = 0; i < 16; i += 1) bubbles.push(make(true));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = parent.clientWidth;
      h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (b) => {
      const dark = isDarkTheme();
      const c = dark ? PAL.dark : PAL.light;
      const rgb = b.gold ? c.gold : c.emerald;
      const x = w * (0.5 + Math.sin(b.p * b.freq + b.phase) * b.amp);
      const y = h * (0.88 - b.p * 0.8);
      const r = b.r * (w / 500) * (0.8 + 0.35 * b.p);
      const k = sm(Math.min(1, b.p / 0.12)) * sm(Math.min(1, (1 - b.p) / 0.2)) * (dark ? 1 : 0.8);
      const g = ctx.createRadialGradient(x, y, r * 0.15, x, y, r);
      g.addColorStop(0, `rgba(${rgb},${0.03 * k})`);
      g.addColorStop(0.75, `rgba(${rgb},${0.1 * k})`);
      g.addColorStop(1, `rgba(${rgb},${0.28 * k})`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = `rgba(${rgb},${0.55 * k})`;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke();
      ctx.fillStyle = `rgba(255,255,255,${0.4 * k})`;
      ctx.beginPath(); ctx.ellipse(x - r * 0.38, y - r * 0.4, r * 0.17, r * 0.1, -0.7, 0, 6.2832); ctx.fill();
    };

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < bubbles.length; i += 1) {
        if (!reduced) bubbles[i].p += dt / bubbles[i].life;
        if (bubbles[i].p >= 1) bubbles[i] = make(false);
        draw(bubbles[i]);
      }
      if (!reduced) raf = requestAnimationFrame(frame);
    };

    resize();
    raf = requestAnimationFrame(frame);
    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) frame(performance.now());
    });
    ro.observe(parent);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="bubbles" />;
}
