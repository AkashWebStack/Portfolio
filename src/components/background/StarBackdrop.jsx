import { useEffect, useRef } from 'react';
import { animate, isDarkTheme, isLite, prefersReducedMotion, rand } from 'utils';

const PAL = {
  dark: { gold: '229,182,87', emerald: '52,211,153', white: '250,247,240' },
  light: { gold: '161,98,7', emerald: '4,120,87', white: '90,80,60' },
};
const TAU = Math.PI * 2;

const pickTone = () => {
  const r = Math.random();
  if (r < 0.5) return 'white';
  return r < 0.78 ? 'gold' : 'emerald';
};
const pickBond = () => (Math.random() < 0.5 ? 'gold' : 'emerald');
const wrapV = (v, max, m) => {
  const span = max + m * 2;
  return ((((v + m) % span) + span) % span) - m;
};

export default function StarBackdrop() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const reduced = prefersReducedMotion();
    const dpr = Math.min(window.devicePixelRatio || 1, isLite() ? 1.5 : 2);
    let w = 0;
    let h = 0;
    let last = performance.now();
    let sy = window.scrollY;
    let stars = [];
    let pairs = [];
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const build = () => {
      const area = (w * h) / (1360 * 900);
      const n = Math.round(Math.min(190, Math.max(isLite() ? 45 : 70, 150 * area)));
      const m = Math.round(Math.min(22, Math.max(8, 16 * area)));
      stars = [];
      pairs = [];
      for (let i = 0; i < n; i += 1) {
        const depth = rand(0.2, 1);
        stars.push({
          x: Math.random() * w, y: Math.random() * h,
          r: rand(0.35, 1.25) * (0.55 + depth * 0.6), depth,
          vx: rand(-1.5, 1.5), vy: -rand(2.5, 8) * (0.4 + depth * 0.6),
          phase: rand(0, TAU), speed: rand(0.4, 1.3), tone: pickTone(),
          spark: depth > 0.8 && Math.random() < 0.35,
        });
      }
      for (let j = 0; j < m; j += 1) {
        const depth = rand(0.4, 1);
        pairs.push({
          x: Math.random() * w, y: Math.random() * h,
          d: rand(4, 8) * (0.7 + depth * 0.5), ang: rand(0, TAU), spin: rand(-0.25, 0.25), depth,
          vx: rand(-1.5, 1.5), vy: -rand(2.5, 7) * (0.4 + depth * 0.6),
          phase: rand(0, TAU), a: pickBond(), b: pickBond(),
        });
      }
    };

    const resize = () => {
      const widthChanged = w !== window.innerWidth;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (widthChanged) build();
    };

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      mouse.x += (mouse.tx - mouse.x) * 0.03;
      mouse.y += (mouse.ty - mouse.y) * 0.03;
      const dark = isDarkTheme();
      const c = dark ? PAL.dark : PAL.light;
      const boost = dark ? 1 : 0.75;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        if (!reduced) { s.x += s.vx * dt; s.y += s.vy * dt; }
        const x = wrapV(s.x + mouse.x * 14 * s.depth, w, 10);
        const y = wrapV(s.y - sy * 0.04 * s.depth + mouse.y * 10 * s.depth, h, 10);
        const tw = reduced ? 0.85 : 0.45 + 0.55 * Math.abs(Math.sin(now * 0.0006 * s.speed + s.phase));
        const a = boost * (0.3 + s.depth * 0.7) * tw;
        const rgb = c[s.tone];
        if (s.r > 0.9) {
          ctx.fillStyle = `rgba(${rgb},${a * 0.16})`;
          ctx.beginPath(); ctx.arc(x, y, s.r * 3.2, 0, TAU); ctx.fill();
        }
        ctx.fillStyle = `rgba(${rgb},${a})`;
        ctx.beginPath(); ctx.arc(x, y, s.r, 0, TAU); ctx.fill();
        if (s.spark) {
          const L = 3.2 + 1.6 * tw;
          ctx.strokeStyle = `rgba(${rgb},${a * 0.55})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(x - L, y); ctx.lineTo(x + L, y);
          ctx.moveTo(x, y - L); ctx.lineTo(x, y + L);
          ctx.stroke();
        }
      }

      for (let j = 0; j < pairs.length; j += 1) {
        const p = pairs[j];
        if (!reduced) { p.x += p.vx * dt; p.y += p.vy * dt; p.ang += p.spin * dt; }
        const cx = wrapV(p.x + mouse.x * 14 * p.depth, w, 14);
        const cy = wrapV(p.y - sy * 0.04 * p.depth + mouse.y * 10 * p.depth, h, 14);
        const dx = (Math.cos(p.ang) * p.d) / 2;
        const dy = (Math.sin(p.ang) * p.d) / 2;
        const tw = reduced ? 0.85 : 0.65 + 0.35 * Math.sin(now * 0.0005 + p.phase);
        const a = boost * (0.35 + p.depth * 0.65) * tw;
        ctx.strokeStyle = `rgba(${c.white},${a * 0.28})`;
        ctx.lineWidth = 0.7;
        ctx.beginPath(); ctx.moveTo(cx - dx, cy - dy); ctx.lineTo(cx + dx, cy + dy); ctx.stroke();
        for (let side = -1; side <= 1; side += 2) {
          const rgb = c[side === -1 ? p.a : p.b];
          ctx.fillStyle = `rgba(${rgb},${a * 0.18})`;
          ctx.beginPath(); ctx.arc(cx + dx * side, cy + dy * side, 3.2, 0, TAU); ctx.fill();
          ctx.fillStyle = `rgba(${rgb},${a})`;
          ctx.beginPath(); ctx.arc(cx + dx * side, cy + dy * side, 1.15, 0, TAU); ctx.fill();
        }
      }
    };

    const once = () => { if (reduced) frame(performance.now()); };
    const onMove = (e) => {
      mouse.tx = e.clientX / window.innerWidth - 0.5;
      mouse.ty = e.clientY / window.innerHeight - 0.5;
    };
    const onScroll = () => { sy = window.scrollY; once(); };
    const onResize = () => { resize(); once(); };

    resize();
    frame(performance.now());
    const stop = reduced ? () => {} : animate(canvas, frame);
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      stop();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="star-canvas" />;
}
