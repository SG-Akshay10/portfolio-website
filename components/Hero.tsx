import React from 'react';
import { ArrowDownRight, ArrowRight, ArrowUpRight, AudioLines, BriefcaseBusiness, Eye, Github, Linkedin, MapPin, TrendingDown } from 'lucide-react';
import { RESUME_DATA } from '../constants';
import profileImg from '../assest/images/profile.webp';

const { name, contact, links, experience } = RESUME_DATA;
const roleIcons = [BriefcaseBusiness, Eye, AudioLines];

export const Hero: React.FC = () => (
  <section id="hero" className="hero" aria-labelledby="hero-title">
    <div className="hero-intro">
      <p className="eyebrow"><span className="identity-dot" /> Software engineer <span aria-hidden="true">/</span> Applied AI</p>
      <h1 id="hero-title">Building AI <em>for real work.</em></h1>
      <p className="hero-lead">
        I’m <strong>Akshay S G</strong>. I build software that helps people find answers,
        make sense of data, and automate everyday work.
      </p>
      <p className="hero-description">
        My work spans language-model agents, retrieval-augmented generation (RAG), and computer vision.
      </p>
      <div className="hero-actions">
        <a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={18} aria-hidden="true" /></a>
        <a className="button" href="#contact">Get in touch <ArrowRight size={17} aria-hidden="true" /></a>
      </div>
      <a className="impact-note" href="#role-1">
        <span className="icon-tile tone-mint"><TrendingDown size={21} aria-hidden="true" /></span>
        <span><strong>40% fewer monthly support inquiries</strong>
          <span>After launching a documentation chatbot at Digital.ai</span>
        </span>
        <ArrowDownRight className="row-arrow" size={17} aria-hidden="true" />
      </a>
    </div>

    <aside className="panel profile-panel" aria-label="Profile and career highlights">
      <div className="profile-identity">
        <div className="profile-photo"><img src={profileImg} alt={`Portrait of ${name}`} width="82" height="88" /></div>
        <div>
          <h2>{name}</h2>
          <p>{RESUME_DATA.title}</p>
          <p className="profile-location"><MapPin size={14} aria-hidden="true" /> {contact.location}</p>
        </div>
      </div>
      <div className="profile-directory">
        <h3 className="eyebrow">Career so far</h3>
        {experience.map((job, index) => {
          const Icon = roleIcons[index] ?? BriefcaseBusiness;
          return (
            <a className="profile-row" href={`#role-${index + 1}`} key={job.company}>
              <span className={`icon-tile ${['tone-peach', 'tone-lilac', 'tone-mint'][index] ?? 'tone-peach'}`}><Icon size={18} aria-hidden="true" /></span>
              <span><strong>{job.company}</strong><span>{job.role}</span></span>
              <ArrowDownRight className="row-arrow" size={16} aria-hidden="true" />
            </a>
          );
        })}
      </div>
      <div className="profile-socials">
        <a className="text-link" href={links.github} target="_blank" rel="noreferrer">
          <Github size={16} aria-hidden="true" /> GitHub <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <a className="text-link" href={links.linkedin} target="_blank" rel="noreferrer">
          <Linkedin size={16} aria-hidden="true" /> LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </aside>
  </section>
);
