import { portfolio } from '../data/portfolio';
import { formatDuration, formatMonth, roleMonths, yearsSince } from '../lib/experience';

function Role({ role }) {
  const current = !role.end;
  return (
    <article className={`xrow${current ? ' now' : ''}`}>
      <div className="when">
        {current && <span className="xp-label">Current role</span>}
        <b>{role.company}</b>
        <span>
          {formatMonth(role.start)} – {current ? 'Present' : formatMonth(role.end)}
        </span>
        <span>
          {formatDuration(roleMonths(role))} · {role.where}
        </span>
      </div>
      <div>
        <h3>{role.title}</h3>
        <p className="focus">{role.focus}</p>
        <p className="desc">{role.description}</p>
      </div>
    </article>
  );
}

export function Experience() {
  const { person, roles } = portfolio;
  return (
    <section className="sec gut" id="experience">
      <div className="col">
        <div className="sec-h">
          <span className="eyebrow">Experience</span>
          <h2>{yearsSince(person.careerStart)}+ years of shipping software</h2>
          <p>From Salesforce development to accessibility engineering, building products that real teams rely on every day.</p>
        </div>
        {roles.map((role) => (
          <Role key={role.company} role={role} />
        ))}
      </div>
    </section>
  );
}
