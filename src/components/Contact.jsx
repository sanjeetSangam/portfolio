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
        <h2>Let's talk.</h2>
        <p>{contact.text}</p>
        <a className="email" ref={mailRef} href={`mailto:${person.email}`}>
          {person.email}
        </a>
        <div className="cta">
          <button className="btn acc" type="button" onClick={copy}>
            {label}
          </button>
          <a className="btn line" href={person.resumeUrl} target="_blank" rel="noreferrer">
            Download résumé
          </a>
        </div>
        <div className="foot">
          <nav aria-label="Profiles">
            {person.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </nav>
          <span>
            © {new Date().getFullYear()} {person.firstName} {person.lastName}
          </span>
        </div>
      </div>
    </footer>
  );
}
