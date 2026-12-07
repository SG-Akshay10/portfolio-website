import { ArrowDown, ArrowRight, ArrowUpRight, Binary, Braces, Layers3, MapPin, ScanEye } from 'lucide-react';
import { RESUME_DATA } from '../constants';
import profileImg from '../assest/images/DSC_0609.JPG';

const focusAreas = [
  { label: 'Agentic workflows', icon: Braces },
  { label: 'Retrieval systems', icon: Layers3 },
  { label: 'Computer vision', icon: ScanEye },
  { label: 'Full-stack engineering', icon: Binary },
];

export function Hero() {
  const { name, title, contact, links } = RESUME_DATA;

  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <div className="hero-content">
          <p className="eyebrow"><span className="signal-dot" /> {title}</p>
          <h1 id="hero-title">Practical AI.<br /><em>Engineered to ship.</em></h1>
          <p className="hero-description">
            I’m Akshay, a software engineer building AI products across agentic workflows,
            retrieval-augmented generation (RAG), and computer vision.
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

        <figure className="profile-panel">
          <div className="panel-heading">
            <span>Engineering focus</span>
            <MapPin size={15} aria-hidden="true" />
          </div>
          <div className="profile-diagram">
            <div className="diagram-ring diagram-ring-outer" aria-hidden="true" />
            <div className="diagram-ring diagram-ring-inner" aria-hidden="true" />
            <div className="diagram-axis diagram-axis-x" aria-hidden="true" />
            <div className="diagram-axis diagram-axis-y" aria-hidden="true" />
            <img className="profile-photo" src={profileImg} alt={name} fetchPriority="high" />
            <ul className="focus-areas">
              {focusAreas.map(({ label, icon: Icon }) => (
                <li key={label}><Icon size={16} aria-hidden="true" /> <span>{label}</span></li>
              ))}
            </ul>
          </div>
          <figcaption><strong>{name}</strong><span>{contact.location}</span></figcaption>
        </figure>
      </div>
      <div className="container company-strip">
        <a className="eyebrow" href="#experience">Experience at <ArrowRight size={15} /></a>
        {RESUME_DATA.experience.map(({ company }) => <span key={company}>{company}</span>)}
      </div>
    </section>
  );
}
