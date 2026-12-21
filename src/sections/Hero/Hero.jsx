import { useEffect, useState } from 'react';
import data from 'data';
import DownloadLink from 'components/common/DownloadLink';
import Icon from 'components/common/Icon';
import Sep from 'components/common/Sep';
import ThemeToggle from 'components/common/ThemeToggle';
import DnaHelix from 'components/dna/DnaHelix';
import useTypewriter from 'hooks/useTypewriter';

export default function Hero({ theme, onToggleTheme}) {
  const p = data.profile;
  const [shown, setShown] = useState(false);
  const { text, isComplete } = useTypewriter(p.headlineSummary);
  const cut = p.name.lastIndexOf(' ');

  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const metrics = [];
  for (let i = 0; i < data.impactMetrics.length; i += 1) {
    const m = data.impactMetrics[i];
    metrics.push(
      <div key={m.label}>
        <div className={`metric-value ${i % 2 === 0 ? 'c-em' : 'c-gold'}`}>{m.value}</div>
        <div className="metric-label">{m.label}</div>
        <p className="metric-detail">{m.detail}</p>
      </div>
    );
  }

  return (
    <section id="Home" className="hero">
      <div className="hero-grid">
        <div className={`hero-left${shown ? ' show' : ''}`}>
          <div className="hero-meta">
            <div className="hero-meta-text">
              <span className="exp">{p.experience + data.hero.experienceSuffix}</span>
              <Sep />
              <span>{p.location}</span>
            </div>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>

          <h1 className="name">
            <span>{p.name.slice(0, cut + 1)}</span>
            <span className="grad">{p.name.slice(cut + 1)}</span>
          </h1>
          <p className="role">{p.role}</p>

          <p className="summary">
            <span>{text}</span>
            <span className={`cursor${isComplete ? ' blink' : ''}`} aria-hidden="true">
              {data.hero.cursor}
            </span>
          </p>

          <div className="actions">
            <DownloadLink className="btn btn-primary" label={data.hero.downloadResume} />
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                const el = document.getElementById('Contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span>{data.hero.contactMe}</span>
              <Icon name="arrow" />
            </button>
          </div>

          <div className="contact-links">
            <a href={`mailto:${p.email}`}>
              <Icon name="mail" className="sm" />
              <span>{p.email}</span>
            </a>
            <a href={`tel:${p.phoneCountryCode}${p.phone}`} className="tab-num">
              <Icon name="phone" className="sm" />
              <span>{p.phone}</span>
            </a>
            <a href={p.linkedinUrl} target="_blank" rel="noreferrer">
              <Icon name="linkedin" className="sm" />
              <span>{p.linkedinLabel}</span>
            </a>
          </div>
        </div>

        <div>
          <DnaHelix />
        </div>
      </div>
      <div className="metrics">{metrics}</div>
    </section>
  );
}
