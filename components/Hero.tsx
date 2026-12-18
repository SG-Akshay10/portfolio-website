import React from 'react';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Braces, Layers3, MapPin, ScanEye, Workflow } from 'lucide-react';
import { RESUME_DATA } from '../constants';

const engineeringFocus = [
  { title: 'Agentic workflows', description: 'LLM orchestration', Icon: Workflow, tone: 'mint' },
  { title: 'Retrieval systems', description: 'Semantic search & RAG', Icon: Layers3, tone: 'lilac' },
  { title: 'Computer vision', description: 'Detection & segmentation', Icon: ScanEye, tone: 'peach' },
  { title: 'Full-stack engineering', description: 'APIs & web apps', Icon: Braces, tone: 'blue' },
];

export const Hero: React.FC = () => (
  <>
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero-intro">
        <p className="eyebrow">{RESUME_DATA.title}</p>
        <h1 id="hero-title">Hi, I’m <span className="hero-name"><mark>{RESUME_DATA.name}</mark> </span></h1>
        <div className="hero-lead">
          <p>I turn messy data and open-ended questions into reliable production software, specializing in AI, machine learning, and data. </p>
          <p><strong>Currently exploring my next opportunity in AI/ML and Data Science.</strong></p>
        </div>
        <div className="hero-actions">
          <a className="button hero-primary" href="#projects">View all projects <ArrowDownRight size={18} aria-hidden="true" /></a>
          <a className="text-link hero-contact" href="#contact">Get in touch</a>
          {RESUME_DATA.links.resume && (
            <a className="text-link hero-contact" href={RESUME_DATA.links.resume} target="_blank" rel="noreferrer">
              Resume <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <aside className="engineering-focus" aria-labelledby="engineering-focus-title">
        <h2 id="engineering-focus-title">Engineering focus</h2>
        <ul className="engineering-focus-grid">
          {engineeringFocus.map(({ title, description, Icon, tone }) => (
            <li key={title}>
              <span className={`icon-tile tone-${tone}`}><Icon size={19} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
        <footer className="engineering-focus-footer">
          <span><MapPin size={15} aria-hidden="true" /> {RESUME_DATA.contact.location}</span>
          <a href="#skills">Tech stack <ArrowRight size={16} aria-hidden="true" /></a>
        </footer>
      </aside>
    </section>
    <div className="company-strip" role="group" aria-label="Experience at">
      <a className="eyebrow" href="#experience">Experience at <ArrowRight size={15} aria-hidden="true" /></a>
      {RESUME_DATA.experience.map(({ company }) => <span key={company}>{company}</span>)}
    </div>
  </>
);
