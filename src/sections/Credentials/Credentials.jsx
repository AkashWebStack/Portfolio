import data from 'data';
import DownloadLink from 'components/common/DownloadLink';
import Icon from 'components/common/Icon';

const C = data.credentials;

export default function Credentials({ onPreview }) {
  const p = data.profile;

  const edu = [];
  for (let i = 0; i < C.education.length; i += 1) {
    const e = C.education[i];
    edu.push(
      <div key={e.degree} className="cred-item">
        <div className="k c-em tab-num">{e.period}</div>
        <h3>{e.degree}</h3>
        <p className="i">{e.institution}</p>
        <p className="f">{e.focus}</p>
      </div>
    );
  }

  const certs = [];
  for (let j = 0; j < C.certifications.length; j += 1) {
    const c = C.certifications[j];
    certs.push(
      <div key={c.title} className="cred-item">
        <div className="k c-gold">{c.issuer}</div>
        <h3>{c.title}</h3>
        <p className="f">{c.scope}</p>
      </div>
    );
  }

  return (
    <section id="Credentials" className="section">
      <div style={{ maxWidth: '42rem' }}>
        <h2 className="section-title">{C.title}</h2>
        <p className="section-sub">{C.subtitle}</p>
      </div>

      <div className="cred-grid">
        <div className="card cred-card">
          <div>
            <div className="cred-label c-em">{C.educationLabel}</div>
            <div className="cred-list">{edu}</div>
          </div>
        </div>

        <div className="card cred-card">
          <div>
            <div className="cred-label c-gold">{C.certificationsLabel}</div>
            <div className="cred-list">{certs}</div>
          </div>
        </div>

        <div className="card cred-card cv-card">
          <div>
            <div className="cred-label lbl">{C.cvLabel}</div>
            <h3>{p.name + C.resumeSuffix}</h3>
            <p className="p">{p.fullProfile}</p>
          </div>
          <div className="cv-actions">
            <DownloadLink className="btn btn-sm btn-primary" label={C.downloadPdf} iconClass="sm" />
            <button type="button" className="btn btn-sm btn-light" onClick={onPreview}>
              <Icon name="file" className="sm" />
              <span>{C.inspectResume}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
