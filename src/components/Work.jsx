import { portfolio } from '../data/portfolio';
import { VellaWindow } from './VellaWindow';
import { ThekedarDemo } from './ThekedarDemo';

// Title and links, then the product at full width, then the facts in columns below it.
function CaseStudy({ id, title, icon, project, links, children }) {
  return (
    <article className="case" id={id}>
      <div className="case-top">
        <div>
          <div className="case-title">
            {icon && <img src={icon} alt="" width="52" height="52" />}
            <h3>{title}</h3>
          </div>
          <p className="meta">{project.meta}</p>
        </div>
        <div className="cta">{links}</div>
      </div>
      {children}
      <dl className="facts">
        {project.facts.map(([term, text]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <p className="built">
        <span>Built with</span> {project.builtWith}
      </p>
    </article>
  );
}

export function Work() {
  const { heading, intro, vellamotion: vm, thekedar: tk } = portfolio.work;
  return (
    <section className="sec gut band" id="work">
      <div className="col">
        <div className="sec-h">
          <span className="eyebrow">Projects</span>
          <h2>{heading}</h2>
          <p>{intro}</p>
        </div>

        <CaseStudy
          id="vellamotion"
          title="VellaMotion"
          icon={`${process.env.PUBLIC_URL}/media/vellamotion/icon.png`}
          project={vm}
          links={
            <>
              <a className="btn acc" href={vm.storeUrl} target="_blank" rel="noreferrer">
                Get it on Microsoft Store
              </a>
              <a className="btn line" href={vm.siteUrl} target="_blank" rel="noreferrer">
                Visit website
              </a>
            </>
          }
        >
          <VellaWindow />
        </CaseStudy>

        <CaseStudy
          id="thekedar"
          title="Thekedar"
          project={tk}
          links={
            <a className="btn acc" href={tk.liveUrl} target="_blank" rel="noreferrer">
              Open live app
            </a>
          }
        >
          <ThekedarDemo />
        </CaseStudy>
      </div>
    </section>
  );
}
