import React from 'react';
import { ArrowUpRight, AudioLines, ChartNoAxesCombined, ChevronDown, Github, ShieldCheck, type LucideIcon } from 'lucide-react';
import { RESUME_DATA } from '../constants';

interface ProjectPreview {
  kind: string;
  summary: string;
  Icon: LucideIcon;
  tone: string;
  liveLabel?: string;
}

const projectPreviews = new Map<string, ProjectPreview>([
  ['Dalal AI', { kind: 'Finance', summary: 'Track investments, follow market news, and set alerts for the holdings you care about.', Icon: ChartNoAxesCombined, tone: 'mint' }],
  ['Synth-FM', { kind: 'Audio', summary: 'Turn a topic into a multi-speaker podcast, from the first draft to the final audio mix.', Icon: AudioLines, tone: 'lilac', liveLabel: 'Open app' }],
  ['SafeScroll', { kind: 'Browser extension', summary: 'Blur sensitive images in Firefox with a model that runs directly on your device.', Icon: ShieldCheck, tone: 'peach', liveLabel: 'View add-on' }],
]);

export const Projects: React.FC = () => {
  const featured = RESUME_DATA.projects.flatMap((project) => {
    const preview = projectPreviews.get(project.name);
    return preview ? [{ project, preview }] : [];
  });
  const archive = RESUME_DATA.projects.filter(({ name }) => !projectPreviews.has(name));

  return (
    <>
      <div className="project-grid">
        {featured.map(({ project, preview }) => {
          const { kind, summary, Icon, tone, liveLabel = 'Open project' } = preview;
          return (
            <article className="panel project-card" key={project.name}>
              <div className="project-meta">
                <span className={`icon-tile tone-${tone}`}><Icon size={22} aria-hidden="true" /></span>
                <span className="eyebrow">{kind}</span>
              </div>
              <h3>{project.name}</h3>
              <p>{summary}</p>
              <div className="tag-list" aria-label="Technologies">
                {project.tech.split(', ').map((tech) => <span className="tag" key={tech}>{tech}</span>)}
              </div>
              <div className="project-actions">
                <a className="text-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`View ${project.name} source`}>
                  <Github size={16} aria-hidden="true" /> Source
                </a>
                {project.addonLink && (
                  <a className="text-link accent-link" href={project.addonLink} target="_blank" rel="noreferrer" aria-label={`${liveLabel}: ${project.name}`}>
                    {liveLabel} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {archive.length > 0 && (
        <details className="panel project-archive">
          <summary><span>More projects <span className="archive-count">({archive.length})</span></span><ChevronDown size={18} aria-hidden="true" /></summary>
          <ul>
            {archive.map((project) => (
              <li key={project.name}>
                <a className="archive-row" href={project.link} target="_blank" rel="noreferrer">
                  <span><strong>{project.name}</strong><span>{project.description[0]}</span></span>
                  <ArrowUpRight className="row-arrow" size={17} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </details>
      )}
    </>
  );
};
