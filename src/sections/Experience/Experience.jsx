import { useState } from 'react';
import data from 'data';
import Icon from 'components/common/Icon';
import Sep from 'components/common/Sep';

const E = data.experience;
const LIST = E.items;

export default function Experience() {
  const [roleId, setRoleId] = useState(LIST[0].id);
  const [filter, setFilter] = useState(E.filters[0]);

  let active = LIST[0];
  for (let i = 0; i < LIST.length; i += 1) if (LIST[i].id === roleId) active = LIST[i];

  const tabs = [];
  for (let t = 0; t < LIST.length; t += 1) {
    const exp = LIST[t];
    const sel = exp.id === active.id;
    tabs.push(
      <button
        key={exp.id}
        type="button"
        role="tab"
        aria-selected={sel}
        className={`rail-btn exp-tab${sel ? ' sel' : ''}`}
        onClick={() => { setRoleId(exp.id); setFilter(E.filters[0]); }}
      >
        <div className="exp-tab-top">
          <span className="co">{`${exp.index}. ${exp.company}`}</span>
          <span className="pd">{exp.period}</span>
        </div>
        <div className="exp-tab-role">{exp.role}</div>
      </button>
    );
  }

  const visible = [];
  for (let o = 0; o < active.outcomes.length; o += 1) {
    if (filter === E.filters[0] || active.outcomes[o].discipline === filter) visible.push(active.outcomes[o]);
  }

  const filterNodes = [];
  for (let f = 0; f < E.filters.length; f += 1) {
    const name = E.filters[f];
    filterNodes.push(
      <button key={name} type="button" className={filter === name ? 'on' : ''} onClick={() => setFilter(name)}>
        {name}
      </button>
    );
  }

  const outcomeNodes = [];
  for (let v = 0; v < visible.length; v += 1) {
    outcomeNodes.push(
      <div key={visible[v].text} className="outcome">
        <div className="outcome-top">
          <span className="d">{visible[v].discipline}</span>
          {visible[v].metric && <span className="m">{visible[v].metric}</span>}
        </div>
        <p>{visible[v].text}</p>
      </div>
    );
  }

  return (
    <section id="Experience" className="section">
      <div className="exp-grid">
        <div className="exp-left">
          <div>
            <h2 className="section-title">{E.title}</h2>
            <p className="sub">{E.subtitle}</p>
            <div className="rail divide exp-tabs" role="tablist" aria-label={E.tablistAria}>{tabs}</div>
          </div>
          {active.badge && (
            <div className="card badge-card">
              <div className="t">
                <Icon name="award" />
                <span>{E.recognition}</span>
              </div>
              <p className="m">{active.badge}</p>
              <p className="d">{E.recognitionNote}</p>
            </div>
          )}
        </div>

        <div className="card exp-right">
          <div className="exp-head">
            <div className="exp-line">
              <span className="co">{active.company}</span>
              <Sep />
              <span className="pd">{active.period}</span>
              {active.projectsDomain && (
                <>
                  <Sep />
                  <span className="dm">{active.projectsDomain}</span>
                </>
              )}
            </div>
            <h3>{active.role}</h3>
            <p>{active.summary}</p>
          </div>
          <div className="exp-filter-row">
            <span className="exp-count">{E.showingPrefix + visible.length + E.showingSuffix}</span>
            <div className="seg dark-inset" role="group" aria-label={E.filterAria}>{filterNodes}</div>
          </div>
          <div className="outcomes">{outcomeNodes}</div>
        </div>
      </div>
    </section>
  );
}
