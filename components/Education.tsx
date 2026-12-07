import { GraduationCap } from 'lucide-react';
import { RESUME_DATA } from '../constants';

export function Education() {
  return (
    <section id="education" className="section section-tinted" aria-labelledby="education-title">
      <div className="container">
        <div className="section-heading"><h2 id="education-title">Education</h2></div>
        {RESUME_DATA.education.map(({ institution, degree, period, gpa }) => (
          <article className="education-entry" key={institution}>
            <span className="education-icon"><GraduationCap size={25} aria-hidden="true" /></span>
            <div><h3>{degree}</h3><p>{institution}</p></div>
            <div className="education-meta"><span>{period}</span><span>{gpa}</span></div>
          </article>
        ))}
      </div>
    </section>
  );
}
