import { portfolio } from '../data/portfolio';

export function Toolkit() {
  return (
    <section className="sec gut band" id="toolkit">
      <div className="col">
        <div className="sec-h">
          <div>
            <span className="eyebrow">Toolkit</span>
            <h2>What I work with.</h2>
          </div>
          <p>Grouped by where I use it day to day.</p>
        </div>
        <div className="skills">
          {portfolio.toolkit.map((g) => (
            <div className="sk" key={g.group}>
              <h4>{g.group}</h4>
              <ul>
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
