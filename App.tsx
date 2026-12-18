import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { RESUME_DATA } from './constants';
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
  const [dark, setDark] = useState(() => localStorage.getItem('portfolio-theme') !== 'light');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const copyTimeout = useRef<number | undefined>(undefined);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#181618' : '#f7f5ef');
    localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => () => window.clearTimeout(copyTimeout.current), []);

  const copyEmail = async () => {
    window.clearTimeout(copyTimeout.current);
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
    copyTimeout.current = window.setTimeout(() => setCopyStatus('idle'), 3500);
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
            <a className="icon-button" href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
              <Github size={19} aria-hidden="true" />
            </a>
            <a className="icon-button" href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
              <Linkedin size={19} aria-hidden="true" />
            </a>
            <button className="icon-button theme-toggle" type="button"
              aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
              onClick={() => setDark(!dark)}>
              {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
            </button>
            {links.resume && (
              <a className="button button-small" href={links.resume} target="_blank" rel="noreferrer">
                Resume <ArrowUpRight size={15} aria-hidden="true" />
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
        <Hero />
        <section id="projects" className="content-section" aria-labelledby="projects-title">
          <div className="section-heading">
            <h2 id="projects-title">Projects</h2>
            <a className="text-link" href={links.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <Projects />
        </section>

        <section id="experience" className="content-section" aria-labelledby="experience-title">
          <div className="section-heading">
            <h2 id="experience-title">Work experience</h2>
            {links.resume && (
              <a className="text-link" href={links.resume} target="_blank" rel="noreferrer">
                Resume <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
          <Experience />
        </section>

        <section id="skills" className="content-section" aria-labelledby="skills-title">
          <div className="section-heading"><h2 id="skills-title">Technical skills</h2></div>
          <Skills />
        </section>

        <section id="education" className="content-section" aria-labelledby="education-title">
          <div className="section-heading"><h2 id="education-title">Education</h2></div>
          <Education />
        </section>

        <section id="contact" className="contact-card" aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">Let’s build something useful.</h2>
            <p>Have an AI or software engineering project in mind? I’d like to hear about it.</p>
            <a className="text-link" href={`tel:${contact.phone.replace(/\s/g, '')}`}>
              <Phone size={15} aria-hidden="true" /> {contact.phone}
            </a>
          </div>
          <div className="contact-actions">
            <a className="button button-primary" href={`mailto:${contact.email}`}><Mail size={17} aria-hidden="true" /> Email me</a>
            <button type="button" className="button" onClick={copyEmail}>
              {copyStatus === 'copied' ? <Check size={17} /> : <Copy size={17} />} Copy email
            </button>
            <span className="copy-status" role="status">
              {copyStatus === 'copied' && 'Email copied'}
              {copyStatus === 'error' && 'Could not copy email'}
            </span>
          </div>
        </section>
      </main>
      <footer className="site-width site-footer">
        <span>© {new Date().getFullYear()} {name}</span>
        <div className="footer-links">
          <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={`mailto:${contact.email}`}>Email</a>
          <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>Phone</a>
        </div>
      </footer>
    </>
  );
};

export default App;
