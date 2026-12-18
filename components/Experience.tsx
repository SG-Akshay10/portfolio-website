import React, { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { RESUME_DATA } from '../constants';
import type { ExperienceItem } from '../types';
import { DetailCard } from './DetailCard';

const roleSummaries: Record<string, string> = {
  'Digital.ai': 'Built AI tools for mobile app security analysis, documentation support, and business intelligence.',
  'Matrice.ai': 'Helped build a no-code computer vision platform for training, annotating, exporting, and deploying models.',
  'Sports Mechanics': 'Built automated cricket commentary and used computer vision to measure bowling performance.',
};

export const Experience: React.FC = () => {
  const [activeRole, setActiveRole] = useState<ExperienceItem | null>(null);

  return (
    <>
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
              <button className="card-trigger text-link role-trigger" type="button" aria-haspopup="dialog"
                aria-label={`View highlights for ${job.company}`} onClick={() => setActiveRole(job)}>
                View highlights <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {activeRole && (
        <DetailCard title={activeRole.company} label="Work experience" onClose={() => setActiveRole(null)}>
          <p className="detail-lead">{activeRole.role}</p>
          <div className="detail-meta">
            <span>{activeRole.period}</span>
            <span><MapPin size={14} aria-hidden="true" /> {activeRole.location}</span>
          </div>
          <ul className="detail-list">
            {activeRole.highlights.map((highlight) => (
              typeof highlight === 'string' ? <li key={highlight}>{highlight}</li> : (
                <li key={highlight.text}>
                  {highlight.text}
                  <ul>{highlight.subItems.map((item) => <li key={item}>{item}</li>)}</ul>
                </li>
              )
            ))}
          </ul>
        </DetailCard>
      )}
    </>
  );
};
