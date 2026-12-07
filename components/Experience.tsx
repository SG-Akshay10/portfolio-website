import React from 'react';
import { ChevronDown, MapPin } from 'lucide-react';
import { RESUME_DATA } from '../constants';

const roleSummaries: Record<string, string> = {
  'Digital.ai': 'Built AI tools for mobile app security analysis, documentation support, and business intelligence.',
  'Matrice.ai': 'Helped build a no-code computer vision platform for training, annotating, exporting, and deploying models.',
  'Sports Mechanics': 'Built automated cricket commentary and used computer vision to measure bowling performance.',
};

export const Experience: React.FC = () => (
  <div className="panel experience-list">
    {RESUME_DATA.experience.map((job, index) => (
      <article className="experience-row" id={`role-${index + 1}`} key={job.company}>
        <div className="experience-meta">
          <h3>{job.company}</h3>
          <span>{job.period}</span>
          <span><MapPin size={14} aria-hidden="true" /> {job.location}</span>
        </div>
        <div className="experience-body">
          <h4>{job.role}</h4>
          {roleSummaries[job.company] && <p>{roleSummaries[job.company]}</p>}
          <details className="role-details">
            <summary>View highlights <ChevronDown size={16} aria-hidden="true" /></summary>
            <ul>
              {job.highlights.map((highlight, index) => (
                <li key={index}>
                  {typeof highlight === 'string' ? highlight : (
                    <>
                      {highlight.text}
                      <ul>{highlight.subItems.map((item) => <li key={item}>{item}</li>)}</ul>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </details>
        </div>
      </article>
    ))}
  </div>
);
