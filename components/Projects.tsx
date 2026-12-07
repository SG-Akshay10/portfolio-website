import {
  ArrowUpRight, AudioLines, ChartNoAxesCombined, ChevronDown, CodeXml, FileText, Github,
  Grid2X2, MessageSquareWarning, Rocket, ScanEye, ScanLine, Ticket, TrendingUp,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { RESUME_DATA } from '../constants';

type ProjectArt = {
  icon: LucideIcon;
  pattern: 'chart' | 'audio' | 'vision' | 'document' | 'software';
};

const defaultArt: ProjectArt = { icon: CodeXml, pattern: 'software' };
const projectArt: Partial<Record<string, ProjectArt>> = {
  'Dalal AI': { icon: ChartNoAxesCombined, pattern: 'chart' },
  'Synth-FM': { icon: AudioLines, pattern: 'audio' },
  SafeScroll: { icon: ScanEye, pattern: 'vision' },
  'Chat-with-PDF': { icon: FileText, pattern: 'document' },
  TweetGuardian: { icon: MessageSquareWarning, pattern: 'vision' },
  'Startup-Hackathon': { icon: Rocket, pattern: 'software' },
  'Fashion-image-segmentation': { icon: Grid2X2, pattern: 'vision' },
  ANPR: { icon: ScanLine, pattern: 'document' },
  'Suicide-Data-Analysis': { icon: TrendingUp, pattern: 'chart' },
  'Movie-Recommendation': { icon: Ticket, pattern: 'software' },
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
            const { icon: Icon, pattern } = projectArt[name] ?? defaultArt;
            const [overview, ...details] = description;
            return (
              <article className="project-card" key={name}>
                <div className="project-art" data-art={pattern} aria-hidden="true"><Icon strokeWidth={1.6} /></div>
                <div className="project-content">
                  <div>
                    <h3>{name}</h3>
                    <p>{overview}</p>
                    <ul className="tag-list">
                      {tech.split(', ').map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                  </div>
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
