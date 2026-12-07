import React from 'react';
import { BrainCircuit, Code2, Database } from 'lucide-react';
import { RESUME_DATA } from '../constants';

const groups = [
  { title: 'Machine learning', skills: RESUME_DATA.skills.ai_ml, Icon: BrainCircuit, tone: 'lilac' },
  { title: 'Development', skills: RESUME_DATA.skills.languages, Icon: Code2, tone: 'peach' },
  { title: 'Data & tools', skills: RESUME_DATA.skills.tools, Icon: Database, tone: 'mint' },
];

export const Skills: React.FC = () => (
  <div className="panel skill-groups">
    {groups.map(({ title, skills, Icon, tone }) => (
      <div className="skill-group" key={title}>
        <span className={`icon-tile tone-${tone}`}><Icon size={19} aria-hidden="true" /></span>
        <div>
          <h3>{title}</h3>
          <ul className="tag-list">{skills.map((skill) => <li className="tag" key={skill}>{skill}</li>)}</ul>
        </div>
      </div>
    ))}
  </div>
);
