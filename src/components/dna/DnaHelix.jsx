import { useEffect, useRef, useState } from 'react';
import data from 'data';
import Sep from 'components/common/Sep';
import HelixBubbles from 'components/dna/HelixBubbles';
import { accentClass, prefersReducedMotion, smoothStep } from 'utils';

const NODES = data.dna.nodes;
const SVG_W = 500;
const SVG_H = 440;
const CX = 250;
const TOP = 48;
const BOT = 368;
const AMP = 98;
const STEPS = 72;
const RUNGS = 15;
const SPIN = 0.44;
const ASC = 0.085;

const RUNG_T = [];
const RUNG_Y = [];
for (let i = 0; i < RUNGS; i += 1) {
  const t = 0.05 + (i / (RUNGS - 1)) * 0.9;
  RUNG_T.push(t);
  RUNG_Y.push(TOP + t * (BOT - TOP));
}

const sample = (t, phase) => {
  const angle = (t - 0.06) * Math.PI * 2.27 + phase;
  const off = Math.cos(angle) * AMP;
  const z = Math.sin(angle);
  return { y: TOP + t * (BOT - TOP), xA: CX - off, xB: CX + off, zA: z, zB: -z };
};

function Strand({ name, stroke, width, opacity, glow }) {
  return (
    <path
      className={name}
      fill="none"
      stroke={stroke}
      strokeWidth={width}
      strokeLinecap="round"
      opacity={opacity}
      filter={glow ? 'url(#dnaNeonGlow)' : undefined}
    />
  );
}

export default function DnaHelix() {
  const [selectedId, setSelectedId] = useState(NODES[0].id);
  const [hoveredId, setHoveredId] = useState(null);
  const [locked, setLocked] = useState(false);
  const svgRef = useRef(null);
  const btnRefs = useRef([]);
  const hoveredRef = useRef(hoveredId);
  const lockedRef = useRef(locked);

  useEffect(() => { hoveredRef.current = hoveredId; }, [hoveredId]);
  useEffect(() => { lockedRef.current = locked; }, [locked]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;
    const reduced = prefersReducedMotion();
    const P = {
      rbg: svg.querySelector('.rbg'), rbc: svg.querySelector('.rbc'),
      bbg: svg.querySelector('.bbg'), bbc: svg.querySelector('.bbc'),
      rfg: svg.querySelector('.rfg'), rfc: svg.querySelector('.rfc'),
      bfg: svg.querySelector('.bfg'), bfc: svg.querySelector('.bfc'),
    };
    const rungEls = svg.querySelectorAll('.rung');
    let phase = 0;
    let ascend = 0;
    let lastTime = performance.now();
    let lastCenter = NODES[0].id;
    let raf = 0;

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!reduced) {
        phase += dt * SPIN;
        ascend = (ascend + dt * ASC) % 1;
      }

      let rbd = ''; let rfd = ''; let bbd = ''; let bfd = '';
      let prevR = null; let prevB = null;
      let prev = sample(0, phase);
      for (let i = 0; i < STEPS; i += 1) {
        const pt = sample((i + 1) / STEPS, phase);
        const rFront = (prev.zA + pt.zA) * 0.5 > 0;
        const bFront = (prev.zB + pt.zB) * 0.5 > 0;
        const segR = prevR === rFront
          ? ` L ${pt.xA.toFixed(1)} ${pt.y.toFixed(1)}`
          : ` M ${prev.xA.toFixed(1)} ${prev.y.toFixed(1)} L ${pt.xA.toFixed(1)} ${pt.y.toFixed(1)}`;
        const segB = prevB === bFront
          ? ` L ${pt.xB.toFixed(1)} ${pt.y.toFixed(1)}`
          : ` M ${prev.xB.toFixed(1)} ${prev.y.toFixed(1)} L ${pt.xB.toFixed(1)} ${pt.y.toFixed(1)}`;
        if (rFront) rfd += segR; else rbd += segR;
        if (bFront) bfd += segB; else bbd += segB;
        prevR = rFront; prevB = bFront; prev = pt;
      }
      P.rbg.setAttribute('d', rbd.trim()); P.rbc.setAttribute('d', rbd.trim());
      P.rfg.setAttribute('d', rfd.trim()); P.rfc.setAttribute('d', rfd.trim());
      P.bbg.setAttribute('d', bbd.trim()); P.bbc.setAttribute('d', bbd.trim());
      P.bfg.setAttribute('d', bfd.trim()); P.bfc.setAttribute('d', bfd.trim());

      for (let r = 0; r < RUNGS; r += 1) {
        const p = sample(RUNG_T[r], phase);
        const span = Math.abs(p.xB - p.xA);
        const pulse = reduced ? 1 : 0.78 + 0.22 * Math.sin(now * 0.0024 - r * 0.55);
        const halo = (span < 14 ? 0.14 : 0.45) * pulse;
        const strip = (span < 14 ? 0.24 : 0.88) * pulse;
        const core = (span < 14 ? 0.2 : 0.85) * pulse;
        const op = [halo, halo, strip, strip, core, core];
        const c = rungEls[r].children;
        for (let q = 0; q < 6; q += 1) {
          const left = q % 2 === 0;
          c[q].setAttribute('x1', left ? p.xA.toFixed(1) : String(CX));
          c[q].setAttribute('x2', left ? String(CX) : p.xB.toFixed(1));
          c[q].setAttribute('opacity', op[q].toFixed(2));
        }
        c[6].setAttribute('opacity', (span < 14 ? 0.15 : 0.72 * pulse).toFixed(2));
        c[7].setAttribute('cx', p.xA.toFixed(1));
        c[7].setAttribute('cy', p.y.toFixed(1));
        c[7].setAttribute('opacity', (0.5 + (p.zA + 1) * 0.25).toFixed(2));
        c[8].setAttribute('cx', p.xB.toFixed(1));
        c[8].setAttribute('cy', p.y.toFixed(1));
        c[8].setAttribute('opacity', (0.5 + (p.zB + 1) * 0.25).toFixed(2));
      }

      let closest = Infinity;
      let closestId = lastCenter;
      for (let k = 0; k < NODES.length; k += 1) {
        const base = (k + 0.5) / NODES.length;
        const u = reduced ? base : (base - ascend + 1) % 1;
        const tt = 0.02 + u * 0.96;
        const s = sample(tt, phase);
        const wr = Math.abs(s.xB - s.xA) / (AMP * 2);
        const vf = smoothStep(0.98, 0.78, tt) * smoothStep(0.02, 0.2, tt);
        const orbit = s.zA * 26 * (0.45 + wr * 0.55);
        const scale = 0.82 + vf * 0.14 + wr * 0.08;
        const opac = vf * (0.7 + wr * 0.3);
        const el = btnRefs.current[k];
        if (el) {
          el.style.top = `${((s.y / SVG_H) * 100).toFixed(2)}%`;
          el.style.transform = `translate(calc(-50% + ${orbit.toFixed(1)}px), -50%) scale(${scale.toFixed(3)})`;
          el.style.opacity = opac.toFixed(3);
          el.style.pointerEvents = opac > 0.22 ? 'auto' : 'none';
        }
        const dm = Math.abs(tt - 0.5);
        if (dm < closest) { closest = dm; closestId = NODES[k].id; }
      }
      if (!reduced && hoveredRef.current === null && !lockedRef.current && closestId !== lastCenter) {
        lastCenter = closestId;
        setSelectedId(closestId);
      }
      if (!reduced) raf = requestAnimationFrame(tick);
    };

    tick(performance.now());
    return () => cancelAnimationFrame(raf);
  }, []);

  const activeId = hoveredId !== null ? hoveredId : selectedId;
  let active = NODES[0];
  const buttons = [];
  for (let n = 0; n < NODES.length; n += 1) {
    const node = NODES[n];
    const sel = node.id === activeId;
    if (sel) active = node;
    buttons.push(
      <button
        key={node.id}
        ref={(el) => { btnRefs.current[n] = el; }}
        type="button"
        className={`stack-btn${sel ? ' sel' : ''}`}
        onMouseEnter={() => setHoveredId(node.id)}
        onMouseLeave={() => setHoveredId(null)}
        onClick={() => { setSelectedId(node.id); setLocked(true); }}
        style={{
          borderColor: sel ? node.accent : `${node.accent}aa`,
          boxShadow: sel ? `0 0 22px ${node.accent}88` : `0 0 12px ${node.accent}33`,
        }}
      >
        {node.name}
      </button>
    );
  }

  const rungs = [];
  for (let i = 0; i < RUNGS; i += 1) {
    const y = RUNG_Y[i];
    rungs.push(
      <g key={i} className="rung">
        <line y1={y} y2={y} stroke="#e5b657" strokeWidth="7" strokeLinecap="round" filter="url(#dnaStripHalo)" />
        <line y1={y} y2={y} stroke="#2dd4bf" strokeWidth="7" strokeLinecap="round" filter="url(#dnaStripHalo)" />
        <line y1={y} y2={y} stroke="#e5b657" strokeWidth="2.8" strokeLinecap="round" filter="url(#dnaNeonGlow)" />
        <line y1={y} y2={y} stroke="#34d399" strokeWidth="2.8" strokeLinecap="round" filter="url(#dnaNeonGlow)" />
        <line y1={y} y2={y} stroke="#fffbeb" strokeWidth="1.15" strokeLinecap="round" />
        <line y1={y} y2={y} stroke="#ecfdf5" strokeWidth="1.15" strokeLinecap="round" />
        <circle cx={CX} cy={y} r="2.4" fill="#ffffff" filter="url(#dnaNeonGlow)" />
        <circle r="3" fill="#fef3c7" filter="url(#dnaNeonGlow)" />
        <circle r="3" fill="#d1fae5" filter="url(#dnaNeonGlow)" />
      </g>
    );
  }

  return (
    <div className="helix">
      <div className="helix-box">
        <HelixBubbles />
        <svg ref={svgRef} viewBox={`0 0 ${SVG_W} ${SVG_H}`} role="img" aria-label={data.dna.ariaLabel}>
          <defs>
            <filter id="dnaNeonGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="5" result="blur1" />
              <feGaussianBlur stdDeviation="11" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="dnaStripHalo" x="-40%" y="-80%" width="180%" height="260%">
              <feGaussianBlur stdDeviation="7" result="haloBlur" />
              <feMerge>
                <feMergeNode in="haloBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="orbitGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#e5b657" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#34d399" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.9" />
            </linearGradient>
            <radialGradient id="pedestalGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.32" />
              <stop offset="45%" stopColor="#e5b657" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx={CX} cy={BOT + 14} rx="185" ry="38" fill="url(#pedestalGlow)" />
          <ellipse cx={CX} cy="212" rx="212" ry="52" fill="none" stroke="url(#orbitGrad)" strokeWidth="1.2" opacity="0.45" transform={`rotate(-8 ${CX} 212)`} />
          <ellipse className="dna-orbit-spin" cx={CX} cy="212" rx="212" ry="52" fill="none" stroke="#34d399" strokeWidth="1.4" opacity="0.6" transform={`rotate(-8 ${CX} 212)`} />
          <ellipse cx={CX} cy={BOT + 10} rx="155" ry="26" fill="none" stroke="url(#orbitGrad)" strokeWidth="1.6" filter="url(#dnaNeonGlow)" opacity="0.85" />
          <Strand name="rbg" stroke="#e5b657" width="4.5" opacity="0.36" />
          <Strand name="rbc" stroke="#fcd34d" width="1.2" opacity="0.42" />
          <Strand name="bbg" stroke="#2dd4bf" width="4.5" opacity="0.36" />
          <Strand name="bbc" stroke="#a7f3d0" width="1.2" opacity="0.42" />
          {rungs}
          <Strand name="rfg" stroke="#e5b657" width="5.8" opacity="0.94" glow />
          <Strand name="rfc" stroke="#fef3c7" width="1.8" opacity="0.96" />
          <Strand name="bfg" stroke="#2dd4bf" width="5.8" opacity="0.94" glow />
          <Strand name="bfc" stroke="#d1fae5" width="1.8" opacity="0.96" />
        </svg>
        <div className="stack-layer">{buttons}</div>
      </div>

      <div className="helix-readout">
        <div className="helix-readout-top">
          <span className={`r-name ${accentClass(active.accent)}`}>{active.name}</span>
          <Sep />
          <span className="r-layer">{active.layer}</span>
          <Sep />
          <span className="r-pair">{active.basePair}</span>
        </div>
        <p>{active.summary}</p>
      </div>
    </div>
  );
}
