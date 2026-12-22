import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import data from 'data';
import DownloadLink from 'components/common/DownloadLink';

const ITEMS = data.nav.items;

export default function Navbar() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [ind, setInd] = useState({ left: 0, width: 0, ready: false });
  const linkRefs = useRef([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const close = () => setOpen(false);
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    const wide = window.matchMedia('(min-width: 768px)');
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', close);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', close);
    };
  }, [open]);

  const update = useCallback((idx) => {
    const el = linkRefs.current[idx];
    if (!el) return;
    setInd({ left: el.offsetLeft, width: el.offsetWidth, ready: el.offsetWidth > 0 });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      let cur = 0;
      for (let i = 0; i < ITEMS.length; i += 1) {
        const el = document.getElementById(ITEMS[i].id);
        if (el && el.getBoundingClientRect().top <= 140) cur = i;
      }
      setActiveIdx(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useLayoutEffect(() => {
    update(activeIdx);
  }, [activeIdx, update]);

  useEffect(() => {
    const onResize = () => update(activeIdx);
    window.addEventListener('resize', onResize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeIdx, update]);

  const links = [];
  for (let i = 0; i < ITEMS.length; i += 1) {
    links.push(
      <a
        key={ITEMS[i].id}
        ref={(el) => {
          linkRefs.current[i] = el;
        }}
        href={`#${ITEMS[i].id}`}
        onClick={() => setActiveIdx(i)}
        className={`nav-link${activeIdx === i ? ' active' : ''}`}
      >
        {ITEMS[i].label}
      </a>
    );
  }

  return (
    <>
    <header className="header">
      <div className="header-inner">
        <button
          type="button"
          className="menu-btn"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="sidebar"
          onClick={() => setOpen(true)}
        >
          <span />
          <span />
          <span />
        </button>
        <a href="#Home" className="brand" onClick={() => setActiveIdx(0)}>
          {data.profile.name}
        </a>
        <nav className="nav" aria-label={data.nav.aria}>
          {links}
          <span
            aria-hidden="true"
            className="nav-ind"
            style={{ left: `${ind.left}px`, width: `${ind.width}px`, opacity: ind.ready ? 1 : 0 }}
          >
            <span className="nav-tab-underline" />
            <span className="nav-tab-underline glow" />
          </span>
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
          <DownloadLink className="btn-resume-sm" label={data.nav.resumeLabel} iconClass="sm" />
        </div>
      </div>
    </header>
    <div className={`side-shade${open ? ' open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
    <aside id="sidebar" className={`sidebar${open ? ' open' : ''}`}>
      <div className="side-top">
        <span className="brand">{data.profile.name}</span>
        <button type="button" className="side-close" aria-label="Close menu" onClick={() => setOpen(false)}>
          &times;
        </button>
      </div>
      <nav aria-label={data.nav.aria}>
        {ITEMS.map((item, i) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`side-link${activeIdx === i ? ' active' : ''}`}
            onClick={() => {
              setActiveIdx(i);
              setOpen(false);
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
    </>
  );
}
