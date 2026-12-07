import { ArrowUpRight, Briefcase, Calendar, MapPin } from 'lucide-react';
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
          {experience.map(({ company, role, period, location, highlights }) => (
            <article className="experience-entry" key={company}>
              <header className="experience-header">
                <div className="experience-role">
                  <span className="experience-icon"><Briefcase size={17} aria-hidden="true" /></span>
                  <div><h3>{role}</h3><p>{company}</p></div>
                </div>
                <div className="experience-meta">
                  <span><Calendar size={13} aria-hidden="true" /> {period}</span>
                  <span><MapPin size={13} aria-hidden="true" /> {location}</span>
                </div>
              </header>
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
