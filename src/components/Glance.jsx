import { portfolio } from '../data/portfolio';
import { formatDuration, formatMonth, roleMonths, yearsSince } from '../lib/experience';

export function Glance() {
  const { person, roles, glance } = portfolio;
  const current = roles.find((r) => !r.end);
  const years = `${yearsSince(person.careerStart)}+ years`;

  return (
    <section className="glance gut" id="glance" aria-labelledby="glanceH">
      <div className="col">
        <h2 className="vh" id="glanceH">
          At a glance
        </h2>
        <div className="now-card">
          <div className="now-main">
            <span className="now-tag">Current role</span>
            <h3>{current.title}</h3>
            <p>
              <b>{current.company}</b> · {current.where} · since {formatMonth(current.start)} ·{' '}
              {formatDuration(roleMonths(current))}
            </p>
            <p className="now-what">{current.summary}</p>
          </div>
          <a className="now-link" href="#experience">
            Full experience →
          </a>
        </div>
        <div className="glance-grid">
          {glance.map((g) => (
            <div className="g" key={g.label}>
              <small>{g.label}</small>
              <b>{g.value.replace('{years}', years)}</b>
              <span>{g.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
