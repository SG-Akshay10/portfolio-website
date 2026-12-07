import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { RESUME_DATA } from './constants';
import './index.css';

const { name, contact, links } = RESUME_DATA;
const navigation = [
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Education', '#education'],
];

type CopyStatus = 'idle' | 'copied' | 'error';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem('portfolio-theme') !== 'light');
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');
  const copyTimeout = useRef<number>(undefined);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#191816' : '#f7f5ef');
    localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => () => window.clearTimeout(copyTimeout.current), []);

  async function copyEmail() {
    window.clearTimeout(copyTimeout.current);
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
    copyTimeout.current = window.setTimeout(() => setCopyStatus('idle'), 3500);
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header
        className="site-header"
        onKeyDown={(event) => {
          if (event.key === 'Escape' && menuOpen) {
            setMenuOpen(false);
            menuButton.current?.focus();
          }
        }}
      >
        <div className="container header-inner">
          <a className="wordmark" href="#hero" onClick={() => setMenuOpen(false)}>
            <span className="monogram" aria-hidden="true">AS</span>
            {name}
          </a>
          <nav id="site-navigation" className={menuOpen ? 'navigation is-open' : 'navigation'} aria-label="Main navigation">
            {navigation.map(([label, hash]) => (
              <a key={hash} href={hash} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <a className="mobile-contact" href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
          <div className="header-actions">
            <button
              className="icon-button"
              type="button"
              aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
              onClick={() => setDark(!dark)}
            >
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <a className="button button-outline header-contact" href="#contact">Get in touch <ArrowUpRight size={15} /></a>
            <button
              className="icon-button menu-toggle"
              type="button"
              ref={menuButton}
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menuOpen}
              aria-controls="site-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Education />

        <section id="contact" className="section contact-section" aria-labelledby="contact-title">
          <div className="container contact-inner">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 id="contact-title">Let’s build something useful.</h2>
              <p>Have an AI or software engineering project in mind? I’d like to hear about it.</p>
            </div>
            <div className="contact-actions">
              <div className="email-address">
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <button className="icon-button" type="button" aria-label="Copy email address" onClick={copyEmail}>
                  {copyStatus === 'copied' ? <Check size={17} /> : <Copy size={17} />}
                </button>
              </div>
              <span className="copy-status" role="status">
                {copyStatus === 'copied' && 'Email copied'}
                {copyStatus === 'error' && 'Couldn’t copy automatically. You can select the address above.'}
              </span>
              <a className="button button-primary" href={`mailto:${contact.email}`}>Send an email <ArrowRight size={16} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} {name}</p>
          <nav className="footer-links" aria-label="Social and contact links">
            <a href={links.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
            <a href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
            <a href={`mailto:${contact.email}`}><Mail size={16} /> Email</a>
            <a href={`tel:${contact.phone.replace(/\s/g, '')}`}><Phone size={16} /> Phone</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
