import React from 'react';
import {
  ArrowRight, ArrowUpRight, AudioLines, ChartNoAxesCombined, Code2, FileText, Film, Github,
  Layers, MessageSquare, ScanLine, ShieldCheck, type LucideIcon,
} from 'lucide-react';
import { RESUME_DATA } from '../constants';
import type { ProjectItem } from '../types';
import { DetailCard } from './DetailCard';

interface ProjectPreview {
  kind: string;
  Icon: LucideIcon;
  tone: string;
  summary?: string;
  liveLabel?: string;
}

const projectPreviews = new Map<string, ProjectPreview>([
  ['Dalal AI', { kind: 'Finance', summary: 'Track investments, follow market news, and set alerts for the holdings you care about.', Icon: ChartNoAxesCombined, tone: 'mint' }],
  ['Synth-FM', { kind: 'Audio', summary: 'Turn a topic into a multi-speaker podcast, from the first draft to the final audio mix.', Icon: AudioLines, tone: 'lilac', liveLabel: 'Open app' }],
  ['SafeScroll', { kind: 'Browser extension', summary: 'Blur sensitive images in Firefox with a model that runs directly on your device.', Icon: ShieldCheck, tone: 'peach', liveLabel: 'View add-on' }],
  ['Chat-with-PDF', { kind: 'Document search', Icon: FileText, tone: 'lilac' }],
  ['TweetGuardian', { kind: 'Text classification', Icon: MessageSquare, tone: 'peach' }],
  ['Startup-Hackathon', { kind: 'Full-stack prototype', Icon: Code2, tone: 'mint' }],
  ['Fashion-image-segmentation', { kind: 'Computer vision', Icon: Layers, tone: 'peach' }],
  ['ANPR', { kind: 'Computer vision', Icon: ScanLine, tone: 'lilac' }],
  ['Suicide-Data-Analysis', { kind: 'Data analysis', Icon: ChartNoAxesCombined, tone: 'mint' }],
  ['Movie-Recommendation', { kind: 'Recommendation system', Icon: Film, tone: 'peach' }],
]);

const defaultPreview: ProjectPreview = { kind: 'Software project', Icon: Code2, tone: 'mint' };

const directorySummaries = new Map([
  ['Dalal AI', 'Investment tracking and market analysis'],
  ['Synth-FM', 'Generate a podcast from a topic'],
  ['SafeScroll', 'Blur sensitive images in Firefox'],
  ['Chat-with-PDF', 'Ask questions across PDF documents'],
  ['TweetGuardian', 'Detect abusive language in posts'],
  ['Fashion-image-segmentation', 'Identify clothing regions in images'],
  ['ANPR', 'Read number plates from video'],
  ['Movie-Recommendation', 'Find films based on viewing preferences'],
]);

interface ProjectListProps {
  onOpenProject: (project: ProjectItem) => void;
}

export const ProjectDirectory: React.FC<ProjectListProps> = ({ onOpenProject }) => (
  <aside className="hero-directory" aria-labelledby="hero-directory-title">
    <h2 id="hero-directory-title">Selected projects</h2>
    <ul>
      {RESUME_DATA.projects.map((project) => {
        const description = directorySummaries.get(project.name);
        if (!description) return null;
        const { Icon } = projectPreviews.get(project.name) ?? defaultPreview;
        return (
          <li key={project.name}>
            <button className="directory-project" type="button" aria-haspopup="dialog"
              aria-label={`View details for ${project.name}`}
              onClick={() => onOpenProject(project)}>
              <span className="hero-icon"><Icon size={19} aria-hidden="true" /></span>
              <span><strong>{project.name}</strong><span>{description}</span></span>
              <ArrowRight className="directory-arrow" size={17} aria-hidden="true" />
            </button>
          </li>
        );
      })}
    </ul>
  </aside>
);

export const Projects: React.FC<ProjectListProps> = ({ onOpenProject }) => (
  <div className="project-grid">
    {RESUME_DATA.projects.map((project) => {
      const { kind, summary, Icon, tone } = projectPreviews.get(project.name) ?? defaultPreview;
      return (
        <article className="panel project-card" key={project.name}>
          <div className="project-meta">
            <span className={`icon-tile tone-${tone}`}><Icon size={22} aria-hidden="true" /></span>
            <span className="eyebrow">{kind}</span>
          </div>
          <h3>
            <button className="card-trigger project-trigger" type="button" aria-haspopup="dialog"
              onClick={() => onOpenProject(project)}>
              <span>{project.name}</span><ArrowUpRight size={19} aria-hidden="true" />
            </button>
          </h3>
          <p>{summary ?? project.description[0]}</p>
          <ProjectTechnologies tech={project.tech} />
          <ProjectLinks project={project} />
        </article>
      );
    })}
  </div>
);

export const ProjectDetails: React.FC<{ project: ProjectItem; onClose: () => void }> = ({ project, onClose }) => (
  <DetailCard title={project.name} label={projectPreviews.get(project.name)?.kind ?? defaultPreview.kind} onClose={onClose}>
    <p className="detail-lead">{project.description[0]}</p>
    <ProjectTechnologies tech={project.tech} />
    {project.description.length > 1 && (
      <ul className="detail-list">
        {project.description.slice(1).map((point) => <li key={point}>{point}</li>)}
      </ul>
    )}
    <ProjectLinks project={project} />
  </DetailCard>
);

const ProjectTechnologies: React.FC<{ tech: string }> = ({ tech }) => (
  <ul className="tag-list" aria-label="Technologies">
    {tech.split(', ').map((label) => <li className="tag" key={label}>{label}</li>)}
  </ul>
);

const ProjectLinks: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const liveLabel = projectPreviews.get(project.name)?.liveLabel ?? 'Open project';

  return (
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
  );
};
