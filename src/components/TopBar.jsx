import { useEffect, useState } from 'react';
import { portfolio } from '../data/portfolio';

const SECTIONS = [
  ['glance', 'Overview'],
  ['work', 'Projects'],
  ['experience', 'Experience'],
  ['toolkit', 'Toolkit'],
  ['contact', 'Contact'],
];

// Thin bar that appears once the hero has scrolled away and underlines the section in view.
export function TopBar() {
  const { person, roles } = portfolio;
  const current = roles.find((r) => !r.end);
  const [shown, setShown] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const hero = document.querySelector('.hero');
      setShown(window.scrollY > (hero ? hero.offsetHeight - 60 : 400));
      let id = '';
      for (const [sectionId] of SECTIONS) {
        const el = document.getElementById(sectionId);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) id = sectionId;
      }
      setActive(id);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const tab = shown ? 0 : -1;
  return (
    <div className={`topbar${shown ? ' on' : ''}`} aria-hidden={!shown}>
      <div className="gut">
        <div className="col tb-in">
          <a className="tb-name" href="#top" tabIndex={tab}>
            {person.firstName} {person.lastName}
            <span>
              <em>{person.title} · </em>
              {current.company}
            </span>
          </a>
          <nav className="tb-links" aria-label="Sections">
            {SECTIONS.map(([id, label]) => (
              <a key={id} href={`#${id}`} tabIndex={tab} className={active === id ? 'on' : undefined}>
                {label}
              </a>
            ))}
          </nav>
          <a className="tb-cv" href={person.resumeUrl} target="_blank" rel="noreferrer" tabIndex={tab}>
            Résumé ↓
          </a>
        </div>
      </div>
    </div>
  );
}
