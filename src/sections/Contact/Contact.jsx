import { useState } from 'react';
import data from 'data';
import Icon from 'components/common/Icon';

const K = data.contact;

export default function Contact() {
  const p = data.profile;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(K.errorEmpty);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(K.errorEmail);
      return;
    }
    setError('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(p.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const form = (
    <form className="card form" noValidate onSubmit={handleSubmit}>
      <div className="form-fields">
        <div className="form-two">
          <div>
            <label htmlFor="contact-name">{K.nameLabel}</label>
            <input id="contact-name" type="text" className="input" value={name}
              placeholder={K.namePlaceholder} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label htmlFor="contact-email">{K.emailFieldLabel}</label>
            <input id="contact-email" type="email" className="input" value={email}
              placeholder={K.emailPlaceholder} onChange={(e) => setEmail(e.target.value)} />
          </div>
        </div>
        <div>
          <label htmlFor="contact-message">{K.messageLabel}</label>
          <textarea id="contact-message" rows={4} className="input" value={message}
            placeholder={K.messagePlaceholder} onChange={(e) => setMessage(e.target.value)} />
        </div>
        <p className="form-error" role="alert">{error}</p>
      </div>
      <button type="submit" className="btn btn-primary">
        <Icon name="send" />
        <span>{K.send}</span>
      </button>
    </form>
  );

  const success = (
    <div className="card success">
      <p className="tag">{K.successTag}</p>
      <h3>{K.successTitle}</h3>
      <p>{K.successText}</p>
      <button type="button" className="btn-ghost" onClick={() => setSubmitted(false)}>
        {K.sendAnother}
      </button>
    </div>
  );

  return (
    <section id="Contact" className="section">
      <div className="contact-grid">
        <div className="contact-left">
          <div>
            <h2 className="section-title">{K.title}</h2>
            <p className="sub">{K.subtitle}</p>
          </div>
          <div className="dir">
            <div className="card">
              <div className="lbl-row">
                <span>{K.emailLabel}</span>
                <button type="button" className="copy-btn" onClick={handleCopy}>
                  <Icon name={copied ? 'check' : 'copy'} className="sm" />
                  <span>{copied ? K.copied : K.copy}</span>
                </button>
              </div>
              <a className="dir-link" href={`mailto:${p.email}`}>
                <Icon name="mail" className="c-gold" />
                <span>{p.email}</span>
              </a>
            </div>
            <div className="card">
              <div className="lbl">{K.phoneLabel}</div>
              <a className="dir-link phone" href={`tel:${p.phoneCountryCode}${p.phone}`}>
                <Icon name="phone" className="c-em" />
                <span>{p.phone}</span>
              </a>
            </div>
            <div className="card">
              <div className="lbl">{K.linkedinLabel}</div>
              <a className="dir-link" href={p.linkedinUrl} target="_blank" rel="noreferrer">
                <Icon name="linkedin" className="c-em" />
                <span>{p.linkedinLabel}</span>
              </a>
            </div>
            <div className="card">
              <div className="lbl">{K.locationLabel}</div>
              <div className="dir-loc">
                <Icon name="pin" />
                <span>{p.location}</span>
              </div>
            </div>
          </div>
        </div>
        <div>{submitted ? success : form}</div>
      </div>
    </section>
  );
}
