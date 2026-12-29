import { portfolio } from '../data/portfolio';

export function Toolkit() {
  return (
    <section className="sec gut band" id="toolkit">
      <div className="col">
        <div className="sec-h">
          <span className="eyebrow">Toolkit</span>
          <h2>Tools and platforms</h2>
        </div>
        <div className="skills">
          {portfolio.toolkit.map((g) => (
            <div className="sk" key={g.group}>
              <h3>{g.group}</h3>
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
