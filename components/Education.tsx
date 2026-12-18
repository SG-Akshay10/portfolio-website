import React from 'react';
import { GraduationCap } from 'lucide-react';
import { RESUME_DATA } from '../constants';

export const Education: React.FC = () => (
  <div className="education-list">
    {RESUME_DATA.education.map((education) => (
      <article className="panel education-card" key={education.institution}>
        <span className="icon-tile tone-peach"><GraduationCap size={23} aria-hidden="true" /></span>
        <h3>{education.institution}</h3>
        <p>{education.degree}</p>
        <div className="education-meta"><span>{education.period}</span><span>{education.gpa}</span></div>
      </article>
    ))}
  </div>
);
