import { useEffect, useRef } from 'react';
import { portfolio } from '../data/portfolio';
import { yearsSince } from '../lib/experience';
import { useReducedMotion } from '../lib/motion';
import portraitSun from '../assets/hero/portrait-cutout.webp';
import portraitDark from '../assets/hero/portrait-cutout-dark.webp';

const NAV = [
  ['#work', 'Work'],
  ['#experience', 'Experience'],
  ['#toolkit', 'Toolkit'],
  ['#contact', 'Contact'],
];

// The name sits on depth layers behind and in front of the cut-out portrait.
// The rig follows the cursor (or drifts slowly when idle) and eases back as you scroll.
function useDepthRig(stageRef, rigRef) {
  const reduced = useReducedMotion();
  useEffect(() => {
    const stage = stageRef.current;
    const rig = rigRef.current;
    if (!stage || !rig || reduced) {
      if (rig) rig.style.transform = '';
      return undefined;
    }
    let target = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    let hovering = false;
    let frame = 0;
    const start = performance.now();

    const onMove = (e) => {
      const b = stage.getBoundingClientRect();
      target = { x: (e.clientX - b.left) / b.width - 0.5, y: (e.clientY - b.top) / b.height - 0.5 };
      hovering = true;
    };
    const onLeave = () => {
      hovering = false;
    };
    const tick = (t) => {
      frame = requestAnimationFrame(tick);
      const idle = (t - start) / 1000;
      const ax = hovering ? target.x : Math.sin(idle * 0.5) * 0.12;
      const ay = hovering ? target.y : Math.cos(idle * 0.4) * 0.06;
      eased.x += (ax - eased.x) * 0.07;
      eased.y += (ay - eased.y) * 0.07;
      const s = Math.min(1, window.scrollY / 600);
      rig.style.transform = `translateZ(${-s * 120}px) rotateY(${eased.x * 16}deg) rotateX(${-eased.y * 10 + s * 6}deg) translateY(${s * 40}px)`;
    };
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onLeave);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
    };
  }, [stageRef, rigRef, reduced]);
}

export function Hero() {
  const { person, hero, roles, theme } = portfolio;
  const current = roles.find((r) => !r.end);
  const stageRef = useRef(null);
  const rigRef = useRef(null);
  useDepthRig(stageRef, rigRef);
  const portrait = theme.palette === 'sun' ? portraitSun : portraitDark;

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
        <div className="col" style={{ position: 'relative' }}>
          <div className="stage" ref={stageRef}>
            <div className="rig" ref={rigRef}>
              <div className="L L-back" aria-hidden="true">
                {person.firstName.toUpperCase()}
              </div>
              <div className="L L-person">
                <img src={portrait} alt={`Portrait of ${person.name}`} width="1200" height="1200" fetchpriority="high" />
              </div>
              <div className="L L-front" aria-hidden="true">
                {person.lastName.toUpperCase()}
              </div>
            </div>
            <div className="copy">
              <p className="role">
                {person.title} at <b>{current.company}</b> · {yearsSince(person.careerStart)}+ years
              </p>
              <h1>
                {hero.headline} <em>{hero.headlineHighlight}</em>
              </h1>
              <p>{hero.intro}</p>
              <div className="cta">
                <a className="btn solid" href="#work">
                  See the work →
                </a>
                <a className="btn ghost" href={person.resumeUrl} target="_blank" rel="noreferrer">
                  Download résumé
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
