import { useRef, useState } from 'react';
import { portfolio } from '../data/portfolio';

export function Contact() {
  const { person, contact } = portfolio;
  const [label, setLabel] = useState('Copy email');
  const mailRef = useRef(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setLabel('Copied ✓');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(mailRef.current);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      setLabel('Selected, press ⌘C');
    }
    setTimeout(() => setLabel('Copy email'), 1800);
  };

  return (
    <footer className="end gut" id="contact">
      <div className="col">
        <span className="eyebrow">{contact.eyebrow}</span>
        <h2>
          Let's
          <br />
          talk.
        </h2>
        <p>{contact.text}</p>
        <div className="mail">
          <a href={`mailto:${person.email}`} style={{ textDecoration: 'none' }}>
            <code ref={mailRef}>{person.email}</code>
          </a>
          <button className="btn solid" type="button" onClick={copy}>
            {label}
          </button>
          <a className="btn ghost" href={person.resumeUrl} target="_blank" rel="noreferrer">
            Résumé (PDF)
          </a>
        </div>
        <div className="foot">
          <span>
            {person.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </span>
          <span>© {new Date().getFullYear()} {person.firstName} {person.lastName}</span>
        </div>
      </div>
    </footer>
  );
}
