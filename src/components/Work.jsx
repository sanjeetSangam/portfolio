import { portfolio } from '../data/portfolio';
import { VellaWindow } from './VellaWindow';
import { ThekedarDemo } from './ThekedarDemo';

function Facts({ facts }) {
  return (
    <dl className="pb">
      {facts.map(([term, text]) => (
        <div key={term} style={{ display: 'contents' }}>
          <dt>{term}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Work() {
  const { heading, intro, vellamotion: vm, thekedar: tk } = portfolio.work;
  return (
    <section className="sec gut band" id="work">
      <div className="col">
        <div className="sec-h">
          <div>
            <span className="eyebrow">Work</span>
            <h2>
              {heading[0]}
              <br />
              {heading[1]}
            </h2>
          </div>
          <p>{intro}</p>
        </div>

        <article className="case" id="vellamotion">
          <div className="case-copy">
            <p className="meta">{vm.meta}</p>
            <div className="case-title">
              <img src={`${process.env.PUBLIC_URL}/media/vellamotion/icon.png`} alt="" width="56" height="56" />
              <h3>VellaMotion</h3>
            </div>
            <Facts facts={vm.facts} />
            <p className="built">
              <span>Built with</span> {vm.builtWith}
            </p>
            <div className="cta">
              <a className="btn acc" href={vm.storeUrl} target="_blank" rel="noreferrer">
                Get it on Microsoft Store
              </a>
              <a className="btn line" href={vm.siteUrl} target="_blank" rel="noreferrer">
                vellamotion.com ↗
              </a>
            </div>
          </div>
          <VellaWindow />
        </article>

        <article className="case flip" id="thekedar">
          <div className="case-copy">
            <p className="meta">{tk.meta}</p>
            <h3>Thekedar</h3>
            <Facts facts={tk.facts} />
            <p className="built">
              <span>Built with</span> {tk.builtWith}
            </p>
            <div className="cta">
              <a className="btn acc" href={tk.liveUrl} target="_blank" rel="noreferrer">
                Open live app ↗
              </a>
            </div>
          </div>
          <ThekedarDemo />
        </article>
      </div>
    </section>
  );
}
