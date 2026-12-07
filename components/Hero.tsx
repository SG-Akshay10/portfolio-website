import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Layers3, MapPin, ScanEye, Workflow } from 'lucide-react';
import { RESUME_DATA } from '../constants';

const focusAreas = [
  { label: 'Agentic workflows', icon: Workflow, detail: 'LLM orchestration', color: 'mint' },
  { label: 'Retrieval systems', icon: Layers3, detail: 'Semantic search & RAG', color: 'lavender' },
  { label: 'Computer vision', icon: ScanEye, detail: 'Detection & segmentation', color: 'peach' },
  { label: 'Full-stack engineering', icon: Braces, detail: 'APIs & web apps', color: 'blue' },
];

export function Hero() {
  const { title, contact, links } = RESUME_DATA;

  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <div className="hero-content">
          <p className="eyebrow"><span className="signal-dot" /> {title}</p>
          <h1 id="hero-title">Hi, I’m Akshay.<br /><span>I engineer <mark>AI products.</mark></span></h1>
          <p className="hero-description">
            I build AI agents, retrieval systems, and computer vision tools, and turn them into software people can use.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowDown size={16} /></a>
            {links.resume && (
              <a className="button button-outline" href={links.resume} target="_blank" rel="noreferrer">
                View résumé <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>

        <section className="focus-panel" aria-labelledby="focus-title">
          <div className="panel-heading">
            <h2 id="focus-title">Engineering focus</h2>
          </div>
          <ul className="focus-areas">
            {focusAreas.map(({ label, icon: Icon, detail, color }) => (
              <li key={label}>
                <span className="tile-icon" data-color={color}><Icon size={19} aria-hidden="true" /></span>
                <strong>{label}</strong>
                <span className="focus-detail">{detail}</span>
              </li>
            ))}
          </ul>
          <div className="panel-footer">
            <span><MapPin size={14} aria-hidden="true" /> {contact.location}</span>
            <a href="#skills">Tech stack <ArrowRight size={14} aria-hidden="true" /></a>
          </div>
        </section>
      </div>
      <div className="container company-strip">
        <a className="eyebrow" href="#experience">Experience at <ArrowRight size={15} /></a>
        {RESUME_DATA.experience.map(({ company }) => <span key={company}>{company}</span>)}
      </div>
    </section>
  );
}
