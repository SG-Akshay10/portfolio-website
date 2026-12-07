import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { RESUME_DATA } from '../constants';

export function Experience() {
  const { experience, links } = RESUME_DATA;

  return (
    <section id="experience" className="section section-tinted" aria-labelledby="experience-title">
      <div className="container">
        <div className="section-heading">
          <h2 id="experience-title">Work experience</h2>
          {links.resume && (
            <a className="text-link" href={links.resume} target="_blank" rel="noreferrer">
              View résumé <ArrowUpRight size={15} />
            </a>
          )}
        </div>
        <div className="experience-list">
          {experience.map(({ company, role, period, location, highlights }, index) => (
            <details className="experience-entry" key={company} open={index === 0}>
              <summary>
                <span className="experience-role"><strong>{company}</strong><span>{role}</span></span>
                <span className="experience-meta"><span>{period}</span><span>{location}</span></span>
                <ChevronDown size={20} />
              </summary>
              <ul className="experience-highlights">
                {highlights.map((highlight) => {
                  const text = typeof highlight === 'string' ? highlight : highlight.text;
                  return (
                    <li key={text}>
                      {text}
                      {typeof highlight !== 'string' && (
                        <ul>{highlight.subItems.map((item) => <li key={item}>{item}</li>)}</ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
