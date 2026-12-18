import React from 'react';
import { RESUME_DATA } from '../constants';

const skillToSlug: Record<string, string> = {
  Python: 'python', C: 'c', JavaScript: 'javascript', 'HTML/CSS': 'html5', 'React.js': 'react',
  FastAPI: 'fastapi', Streamlit: 'streamlit', PyTorch: 'pytorch', TensorFlow: 'tensorflow',
  'Scikit-learn': 'scikitlearn', LangChain: 'langchain', LangGraph: 'langgraph', LlamaIndex: 'llamaindex',
  'AWS Bedrock': 'awsbedrock', FAISS: 'meta', PGVector: 'postgresql', Ollama: 'ollama',
  Pandas: 'pandas', NumPy: 'numpy', OpenCV: 'opencv', Tableau: 'tableau', SQL: 'sqlite',
  PostgreSQL: 'postgresql', Supabase: 'supabase', Snowflake: 'snowflake', MongoDB: 'mongodb',
  Figma: 'figma', GitHub: 'github', Docker: 'docker', 'Hugging Face': 'huggingface',
};

const { languages, ai_ml, tools } = RESUME_DATA.skills;
const skills = [...languages, ...ai_ml, ...tools];

export const Skills: React.FC = () => (
  <ul className="skill-grid">
    {skills.map((skill) => {
      const slug = skillToSlug[skill];
      const logo = slug && `/logos/${slug}-color.svg`;

      return (
        <li className="skill-card" key={skill}>
          {logo ? (
            <img className="skill-logo" src={logo} alt="" width={26} height={26} />
          ) : (
            <span className="skill-logo-fallback" aria-hidden="true">{skill.charAt(0)}</span>
          )}
          <span>{skill}</span>
        </li>
      );
    })}
  </ul>
);
