import { ArrowUpRight, AudioLines, ChartNoAxesCombined, ChevronDown, Github, ScanEye } from 'lucide-react';
import { RESUME_DATA } from '../constants';

const projectIcons = {
  'Dalal AI': ChartNoAxesCombined,
  'Synth-FM': AudioLines,
  SafeScroll: ScanEye,
};

export function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-heading">
          <h2 id="projects-title">Selected projects</h2>
          <a className="text-link" href={RESUME_DATA.links.github} target="_blank" rel="noreferrer">
            <Github size={16} /> GitHub <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="project-grid">
          {RESUME_DATA.projects.map(({ name, description, tech, link, addonLink }) => {
            const Icon = projectIcons[name as keyof typeof projectIcons];
            const [overview, ...details] = description;
            return (
              <article className="project-card" key={name}>
                {Icon && <div className="project-art" aria-hidden="true"><Icon strokeWidth={1.35} /></div>}
                <div className="project-content">
                  <h3>{name}</h3>
                  <p>{overview}</p>
                  <ul className="tag-list">
                    {tech.split(', ').map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  {details.length > 0 && (
                    <details className="project-details">
                      <summary>Project details <ChevronDown size={15} /></summary>
                      <ul>{details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                    </details>
                  )}
                  <div className="project-links">
                    {link && (
                      <a className="text-link" href={link} target="_blank" rel="noreferrer" aria-label={`View source for ${name}`}>
                        <Github size={15} /> Source
                      </a>
                    )}
                    {addonLink && (
                      <a className="text-link" href={addonLink} target="_blank" rel="noreferrer" aria-label={`Open ${name}`}>
                        Open project <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
