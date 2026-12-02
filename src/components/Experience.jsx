import { portfolio } from '../data/portfolio';
import { formatDuration, formatMonth, roleMonths, yearsSince } from '../lib/experience';

export function Experience() {
  const { person, roles } = portfolio;
  const current = roles.find((r) => !r.end);
  const previous = roles.filter((r) => r.end);

  return (
    <section className="sec gut" id="experience">
      <div className="col">
        <div className="sec-h">
          <div>
            <span className="eyebrow">Experience</span>
            <h2>
              {yearsSince(person.careerStart)}+ years
              <br />
              shipping.
            </h2>
          </div>
          <p>From enterprise SaaS to accessibility engineering, building products that real teams rely on every day.</p>
        </div>

        <article className="xp-now">
          <div>
            <span className="xp-label">Current role</span>
            <h4>{current.title}</h4>
            <p className="co">
              <b>{current.company}</b> · {current.where} · {formatMonth(current.start)} – Present
            </p>
            <p className="co" style={{ fontSize: 15, color: 'var(--accent)' }}>
              {current.focus}
            </p>
            <p className="desc">{current.description}</p>
          </div>
          <div className="dur">
            {formatDuration(roleMonths(current))}
            <span>and counting</span>
          </div>
        </article>

        <h3 className="xp-prev">Previously</h3>
        <div className="xp">
          {previous.map((r) => (
            <div className="xrow" key={r.company}>
              <div className="when">
                <b>{r.company}</b>
                {formatMonth(r.start)} – {formatMonth(r.end)} · {r.where}
              </div>
              <div>
                <h4>
                  {r.title}
                  <small>{r.focus}</small>
                </h4>
                <p className="desc">{r.description}</p>
              </div>
              <div className="dur">
                {formatDuration(roleMonths(r))}
                <span>tenure</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
