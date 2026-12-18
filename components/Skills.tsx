import React from 'react';
import { RESUME_DATA } from '../constants';
import awsBedrockLogo from '../assest/logo/awsbedrock-color.svg';
import langGraphLogo from '../assest/logo/langgraph-color.svg';
import llamaIndexLogo from '../assest/logo/llamaindex-color.svg';
import scikitLearnLogo from '../assest/logo/scikitlearn-color.svg';
import streamlitLogo from '../assest/logo/streamlit-color.svg';
import supabaseLogo from '../assest/logo/supabase-color.svg';

const skillLogos: Record<string, string> = {
  Python: '/logos/python-color.svg',
  C: '/logos/c-color.svg',
  JavaScript: '/logos/javascript-color.svg',
  'HTML/CSS': '/logos/html5-color.svg',
  'React.js': '/logos/react-color.svg',
  FastAPI: '/logos/fastapi-color.svg',
  Streamlit: streamlitLogo,
  PyTorch: '/logos/pytorch-color.svg',
  TensorFlow: '/logos/tensorflow-color.svg',
  'Scikit-learn': scikitLearnLogo,
  LangChain: '/logos/langchain-white.svg',
  LangGraph: langGraphLogo,
  LlamaIndex: llamaIndexLogo,
  'AWS Bedrock': awsBedrockLogo,
  FAISS: '/logos/meta-color.svg',
  PGVector: '/logos/postgresql-color.svg',
  Ollama: '/logos/ollama-white.svg',
  Pandas: '/logos/pandas-white.svg',
  NumPy: '/logos/numpy-white.svg',
  OpenCV: '/logos/opencv-color.svg',
  Tableau: '/logos/tableau-color.svg',
  SQL: '/logos/sqlite-white.svg',
  PostgreSQL: '/logos/postgresql-color.svg',
  Supabase: supabaseLogo,
  Snowflake: '/logos/snowflake-color.svg',
  MongoDB: '/logos/mongodb-color.svg',
  Figma: '/logos/figma-color.svg',
  GitHub: '/logos/github-white.svg',
  Docker: '/logos/docker-color.svg',
  'Hugging Face': '/logos/huggingface-color.svg',
};

const { languages, ai_ml, tools } = RESUME_DATA.skills;
const skills = [...languages, ...ai_ml, ...tools];

export const Skills: React.FC = () => (
  <ul className="skill-grid">
    {skills.map((skill) => {
      const logo = skillLogos[skill];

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
