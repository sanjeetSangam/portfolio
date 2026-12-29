import { useEffect, useRef } from 'react';
import { portfolio } from '../data/portfolio';
import { yearsSince } from '../lib/experience';
import { useReducedMotion } from '../lib/motion';
import portrait from '../assets/hero/portrait-cutout.webp';

const NAV = [
  ['#work', 'Projects'],
  ['#experience', 'Experience'],
  ['#toolkit', 'Toolkit'],
  ['#contact', 'Contact'],
];

// The portrait and the disc behind it drift apart slightly with the cursor, which gives a sense of depth.
function useDepth(ref) {
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return undefined;
    const target = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    let frame = 0;
    const tick = () => {
      eased.x += (target.x - eased.x) * 0.08;
      eased.y += (target.y - eased.y) * 0.08;
      el.style.setProperty('--mx', eased.x.toFixed(4));
      el.style.setProperty('--my', eased.y.toFixed(4));
      const settled = Math.abs(target.x - eased.x) + Math.abs(target.y - eased.y) < 0.002;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onMove = (e) => {
      const b = el.getBoundingClientRect();
      target.x = (e.clientX - b.left) / b.width - 0.5;
      target.y = (e.clientY - b.top) / b.height - 0.5;
      wake();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      wake();
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [ref, reduced]);
}

export function Hero() {
  const { person, hero, roles } = portfolio;
  const current = roles.find((r) => !r.end);
  const stageRef = useRef(null);
  useDepth(stageRef);

  return (
    <header className="hero">
      <div className="gut">
        <div className="col">
          <nav className="nav" aria-label="Main">
            <a className="mark" href="#top">
              {person.initials}
            </a>
            <ul>
              {NAV.map(([href, label]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
            <a className="navcv" href={person.resumeUrl} target="_blank" rel="noreferrer">
              Résumé ↓
            </a>
          </nav>
        </div>
      </div>
      <div className="gut" id="top">
        <div className="col">
          <div className="stage" ref={stageRef}>
            <div className="copy">
              <h1>
                {person.firstName}{' '}
                <br />
                {person.lastName}
              </h1>
              <p className="role">
                {person.title} at <b>{current.company}</b> · {yearsSince(person.careerStart)}+ years
              </p>
              <p className="lead">{hero.headline}</p>
              <p className="intro">{hero.intro}</p>
              <div className="cta">
                <a className="btn acc" href="#experience">
                  See experience
                </a>
                <a className="btn line" href={person.resumeUrl} target="_blank" rel="noreferrer">
                  Download résumé
                </a>
              </div>
            </div>
            <div className="portrait">
              <div className="disc" aria-hidden="true" />
              <img src={portrait} alt={`Portrait of ${person.name}`} width="1200" height="1200" fetchpriority="high" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
