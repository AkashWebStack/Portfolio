import { useState } from 'react';
import data from 'data';
import ChipList from 'components/common/ChipList';
import Icon from 'components/common/Icon';
import { accentClass, padTwo } from 'utils';

const S = data.skills;
const GROUPS = S.groups;

export default function Skills() {
  const [selectedId, setSelectedId] = useState(GROUPS[0].id);
  const [view, setView] = useState('blueprint');

  let active = GROUPS[0];
  for (let g = 0; g < GROUPS.length; g += 1) if (GROUPS[g].id === selectedId) active = GROUPS[g];

  const modes = [['blueprint', 'layers', S.blueprint], ['matrix', 'grid', S.matrix]];
  const modeNodes = [];
  for (let m = 0; m < modes.length; m += 1) {
    const mode = modes[m];
    modeNodes.push(
      <button key={mode[0]} type="button" className={view === mode[0] ? 'on' : ''} onClick={() => setView(mode[0])}>
        <Icon name={mode[1]} className="sm" />
        <span>{mode[2]}</span>
      </button>
    );
  }

  let body;
  if (view === 'blueprint') {
    const rail = [];
    for (let i = 0; i < GROUPS.length; i += 1) {
      const grp = GROUPS[i];
      const sel = grp.id === active.id;
      rail.push(
        <button
          key={grp.id}
          type="button"
          role="tab"
          aria-selected={sel}
          className={`rail-btn${sel ? ' sel' : ''}`}
          onClick={() => setSelectedId(grp.id)}
        >
          <div className="rail-row">
            <div className="l">
              <span className={`rail-idx${sel ? ` ${accentClass(grp.accent)}` : ''}`}>{`${grp.index}.`}</span>
              <span className="rail-name">{grp.category}</span>
            </div>
            <span className="rail-count">{padTwo(grp.items.length)}</span>
          </div>
        </button>
      );
    }
    body = (
      <div className="skills-grid">
        <div className="rail divide" role="tablist" aria-label={S.tablistAria}>{rail}</div>
        <div className="card panel">
          <div>
            <div className="panel-top">
              <span className={`t ${accentClass(active.accent)}`}>{`${active.index}. ${active.category}`}</span>
              <span className="n">{active.items.length + S.genesSuffix}</span>
            </div>
            <h3>{active.engineeringFocus}</h3>
            <p>{active.productionNote}</p>
          </div>
          <div className="panel-foot">
            <div className="lbl">{S.expressedGenes}</div>
            <ChipList items={active.items} className="chips" />
          </div>
        </div>
      </div>
    );
  } else {
    const rows = [];
    for (let r = 0; r < GROUPS.length; r += 1) {
      const grp = GROUPS[r];
      rows.push(
        <div key={grp.id} className="matrix-row">
          <div className="l">
            <span className={`rail-idx ${accentClass(grp.accent)}`}>{`${grp.index}.`}</span>
            <h3>{grp.category}</h3>
          </div>
          <ChipList items={grp.items} className="matrix-items" />
        </div>
      );
    }
    body = <div className="matrix">{rows}</div>;
  }

  return (
    <section id="Skills" className="section">
      <div className="skills-head">
        <div>
          <h2 className="section-title">{S.title}</h2>
          <p className="section-sub">{S.subtitle}</p>
        </div>
        <div className="seg" style={{ alignSelf: 'flex-start' }} role="group" aria-label={S.viewAria}>
          {modeNodes}
        </div>
      </div>
      {body}
    </section>
  );
}
