import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { ProjectDetails, Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { RESUME_DATA } from './constants';
import type { ProjectItem } from './types';
import './index.css';

const { name, contact, links } = RESUME_DATA;

const navLinks = [
  { label: 'About', id: 'hero' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
];

const App: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [copyStatus, setCopyStatus] = useState('');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const switchTheme = () => {
    document.documentElement.dataset.theme = darkMode ? 'light' : 'dark';
    setDarkMode(!darkMode);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyStatus('Email copied');
    } catch {
      setCopyStatus('Could not copy email');
    }
  };

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <header className="site-header" onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false);
          document.getElementById('menu-toggle')?.focus();
        }
      }}>
        <div className="site-width header-inner">
          <a className="wordmark" href="#hero">{name}</a>
          <nav id="site-navigation" aria-label="Main navigation" className={menuOpen ? 'nav-links is-open' : 'nav-links'}>
            {navLinks.map(({ label, id }) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </nav>
          <div className="header-actions">
            <button className="icon-button" type="button" onClick={switchTheme}
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}>
              {darkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            {links.resume && (
              <a className="button button-small" href={links.resume} target="_blank" rel="noreferrer">
                Résumé <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            <button id="menu-toggle" className="icon-button menu-toggle" type="button"
              aria-expanded={menuOpen} aria-controls="site-navigation"
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="site-width">
        <Hero onOpenProject={setActiveProject} />
        <section id="projects" className="content-section" aria-labelledby="projects-title">
          <div className="section-heading">
            <h2 id="projects-title">Projects</h2>
            <a className="text-link" href={links.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <Projects onOpenProject={setActiveProject} />
        </section>

        {activeProject && <ProjectDetails project={activeProject} onClose={() => setActiveProject(null)} />}

        <section id="experience" className="content-section" aria-labelledby="experience-title">
          <div className="section-heading"><h2 id="experience-title">Work experience</h2></div>
          <Experience />
        </section>

        <div className="content-section background-grid">
          <section id="skills" aria-labelledby="skills-title">
            <div className="section-heading"><h2 id="skills-title">Technical skills</h2></div>
            <Skills />
          </section>
          <section id="education" aria-labelledby="education-title">
            <div className="section-heading"><h2 id="education-title">Education</h2></div>
            <Education />
          </section>
        </div>

        <section id="contact" className="contact-card" aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">Let’s talk.</h2>
            <p>I’d love to hear about your AI, machine learning, or software engineering project.</p>
            <a className="text-link" href={`tel:${contact.phone.replace(/\s/g, '')}`}>
              <Phone size={15} aria-hidden="true" /> {contact.phone}
            </a>
          </div>
          <div className="contact-actions">
            <a className="button button-primary" href={`mailto:${contact.email}`}><Mail size={17} aria-hidden="true" /> Email me</a>
            <button type="button" className="button" onClick={copyEmail}>
              {copyStatus === 'Email copied' ? <Check size={17} /> : <Copy size={17} />} Copy email
            </button>
            <span className="copy-status" role="status">{copyStatus}</span>
          </div>
        </section>
      </main>
      <footer className="site-width site-footer">
        <span>© {new Date().getFullYear()} {name}</span>
        <div className="footer-links">
          <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={`mailto:${contact.email}`}>Email</a>
        </div>
      </footer>
    </>
  );
};

export default App;
