import React from 'react';
import { ArrowDownRight, ChartColumn, Code2, Eye, FileSearch } from 'lucide-react';
import { RESUME_DATA } from '../constants';
import type { ProjectItem } from '../types';
import { ProjectDirectory } from './Projects';

const { name, contact } = RESUME_DATA;

const focusAreas = [
  { title: 'Document search', description: 'Answers grounded in PDFs and documentation.', Icon: FileSearch },
  { title: 'Data analysis', description: 'Plain-language questions turned into queries and charts.', Icon: ChartColumn },
  { title: 'Computer vision', description: 'Tools to train and deploy models that work with images.', Icon: Eye },
  { title: 'Full-stack development', description: 'APIs and web interfaces that bring those tools together.', Icon: Code2 },
];

export const Hero: React.FC<{ onOpenProject: (project: ProjectItem) => void }> = ({ onOpenProject }) => (
  <section id="hero" className="hero" aria-labelledby="hero-title">
    <div className="hero-intro">
      <p className="hero-byline">{name} <span aria-hidden="true">/</span> {contact.location}</p>
      <h1 id="hero-title">From AI models <span>to working <mark>software.</mark></span></h1>
      <p className="hero-lead">I’m a software engineer working across AI, data, and web development.</p>
      <ul className="hero-focus">
        {focusAreas.map(({ title, description, Icon }) => (
          <li key={title}>
            <span className="hero-icon"><Icon size={19} aria-hidden="true" /></span>
            <div><strong>{title}</strong><p>{description}</p></div>
          </li>
        ))}
      </ul>
      <div className="hero-actions">
        <a className="button hero-primary" href="#projects">View all projects <ArrowDownRight size={18} aria-hidden="true" /></a>
        <a className="text-link hero-contact" href="#contact">Get in touch</a>
      </div>
    </div>
    <ProjectDirectory onOpenProject={onOpenProject} />
  </section>
);
