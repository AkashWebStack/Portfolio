import { useEffect, useState } from 'react';
import data from 'data';
import DownloadLink from 'components/common/DownloadLink';
import Icon from 'components/common/Icon';

const M = data.modal;
const P = data.profile;

function Row({ label, line, children }) {
  return (
    <div className={`paper-row${line ? ' line' : ''}`}>
      <div className="paper-label">{label}</div>
      <div className="paper-body">{children}</div>
    </div>
  );
}

function Paper() {
  const contact = [P.location, P.phone, P.email, P.linkedinLabel];
  const contactNodes = [];
  for (let i = 0; i < contact.length; i += 1) contactNodes.push(<div key={contact[i]}>{contact[i]}</div>);

  const skills = [];
  for (let g = 0; g < data.skills.groups.length; g += 1) {
    const grp = data.skills.groups[g];
    let items = '';
    for (let k = 0; k < grp.items.length; k += 1) items += (k ? ', ' : '') + grp.items[k];
    skills.push(
      <div key={grp.id} className="s">
        <b>{`${grp.category}: `}</b>
        <span>{items}</span>
      </div>
    );
  }

  const jobs = [];
  for (let e = 0; e < data.experience.items.length; e += 1) {
    const x = data.experience.items[e];
    const lis = [];
    for (let o = 0; o < x.outcomes.length; o += 1) lis.push(<li key={x.outcomes[o].text}>{x.outcomes[o].text}</li>);
    jobs.push(
      <div key={x.id} className="paper-job">
        <div className="paper-job-top">
          <div className="t">
            {`${x.role} `}
            <span>{`| ${x.company}${x.projectsDomain ? ` (${x.projectsDomain})` : ''}`}</span>
          </div>
          <span className="p">{x.period}</span>
        </div>
        <ul className="paper-text">{lis}</ul>
      </div>
    );
  }

  const edu = [];
  for (let d = 0; d < data.credentials.education.length; d += 1) {
    const x = data.credentials.education[d];
    edu.push(
      <div key={x.degree} className="paper-edu">
        <div>
          <b>{x.degree}</b>
          <span className="g">{`, ${x.institution}`}</span>
        </div>
        <span className="p">{x.period}</span>
      </div>
    );
  }

  const certs = [];
  for (let c = 0; c < data.credentials.certifications.length; c += 1) {
    const x = data.credentials.certifications[c];
    certs.push(
      <div key={x.title} className="s">
        <b>{x.title}</b>
        <span className="g">{` | ${x.issuer}`}</span>
      </div>
    );
  }

  return (
    <article className="paper">
      <div className="paper-head">
        <div>
          <h3>{P.name}</h3>
          <p className="r">{P.role}</p>
        </div>
        <div className="paper-contact">{contactNodes}</div>
      </div>
      <Row label={M.profile}><p className="paper-text">{P.fullProfile}</p></Row>
      <Row label={M.technicalSkills} line><div className="paper-text">{skills}</div></Row>
      <Row label={M.experience} line><div>{jobs}</div></Row>
      <Row label={M.education} line><div className="paper-text">{edu}</div></Row>
      <Row label={M.certification} line><div className="paper-text">{certs}</div></Row>
    </article>
  );
}

export default function ResumeModal({ isOpen, onClose }) {
  const [tab, setTab] = useState('document');

  useEffect(() => {
    if (!isOpen) return undefined;
    setTab('document');
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const opts = [['document', 'file', M.document], ['pdf', 'eye', M.pdfEmbed]];
  const optNodes = [];
  for (let i = 0; i < opts.length; i += 1) {
    const o = opts[i];
    optNodes.push(
      <button key={o[0]} type="button" className={tab === o[0] ? 'on' : ''} onClick={() => setTab(o[0])}>
        <Icon name={o[1]} />
        <span>{o[2]}</span>
      </button>
    );
  }

  return (
    <div className="modal open" role="dialog" aria-modal="true" aria-labelledby="resume-preview-title" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <h2 id="resume-preview-title">{P.name + M.titleSuffix}</h2>
            <p className="s">{`${P.role} · ${P.experience}`}</p>
          </div>
          <div className="modal-tools">
            <div className="seg dark-inset sm" role="group" aria-label={M.formatAria}>{optNodes}</div>
            <DownloadLink className="btn-dl" label={M.downloadPdf} />
            <button type="button" className="btn-close" aria-label={M.closeAria} onClick={onClose}>
              <Icon name="x" />
            </button>
          </div>
        </div>
        {tab === 'document' ? (
          <div className="modal-body"><Paper /></div>
        ) : (
          <div className="modal-pdf">
            <object data={P.resumePath} type="application/pdf">
              <div className="pdf-fallback">
                <p>{M.fallbackText}</p>
                <div className="row">
                  <button type="button" className="b1" onClick={() => setTab('document')}>{M.switchToDocument}</button>
                  <a className="b2" href={P.resumePath} download={P.resumeDownloadName}>{M.downloadPdf}</a>
                </div>
              </div>
            </object>
          </div>
        )}
      </div>
    </div>
  );
}
