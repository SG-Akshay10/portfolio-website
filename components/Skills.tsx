import { RESUME_DATA } from '../constants';
import llamaIndexLogo from '../assest/logo/llamaindex-color.svg';

const skillToSlug: Record<string, string> = {
  Python: 'python', C: 'c', JavaScript: 'javascript', 'HTML/CSS': 'html5', 'React.js': 'react', FastAPI: 'fastapi',
  Tableau: 'tableau', SQL: 'sqlite', PostgreSQL: 'postgresql', Snowflake: 'snowflake', MongoDB: 'mongodb',
  Figma: 'figma', GitHub: 'github', Docker: 'docker', 'Hugging Face': 'huggingface', PyTorch: 'pytorch',
  TensorFlow: 'tensorflow', LangChain: 'langchain', LlamaIndex: 'llamaindex', FAISS: 'meta', PGVector: 'postgresql',
  Ollama: 'ollama', Pandas: 'pandas', NumPy: 'numpy', OpenCV: 'opencv',
  'Scikit-learn': 'scikitlearn', 'AWS Bedrock': 'awsbedrock', Supabase: 'supabase',
  LangGraph: 'langgraph', Streamlit: 'streamlit',
};

const { languages, ai_ml, tools } = RESUME_DATA.skills;
const skills = [...languages, ...ai_ml, ...tools];

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-heading"><h2 id="skills-title">Technical skills</h2></div>
        <ul className="skills-grid" role="list">
          {skills.map((skill) => {
            const slug = skillToSlug[skill];
            const logo = skill === 'LlamaIndex' ? llamaIndexLogo : slug && `/logos/${slug}-color.svg`;
            return (
              <li className="skill-tile" key={skill}>
                {logo ? (
                  <img src={logo} width="40" height="40" loading="lazy" alt="" />
                ) : (
                  <span className="skill-initial" aria-hidden="true">{skill.charAt(0)}</span>
                )}
                <span className="skill-name">{skill}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
