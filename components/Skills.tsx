import { RESUME_DATA } from '../constants';

const skillToSlug: Record<string, string> = {
  Python: 'python', C: 'c', JavaScript: 'javascript', 'HTML/CSS': 'html5', 'React.js': 'react', FastAPI: 'fastapi',
  Tableau: 'tableau', SQL: 'sqlite', PostgreSQL: 'postgresql', Snowflake: 'snowflake', MongoDB: 'mongodb',
  Figma: 'figma', GitHub: 'github', Docker: 'docker', 'Hugging Face': 'huggingface', PyTorch: 'pytorch',
  TensorFlow: 'tensorflow', LangChain: 'langchain', LlamaIndex: 'llamaindex', FAISS: 'meta', PGVector: 'postgresql',
  Ollama: 'ollama', Pandas: 'pandas', NumPy: 'numpy', OpenCV: 'opencv',
};

const groups = [
  { title: 'Languages & frameworks', skills: RESUME_DATA.skills.languages },
  { title: 'AI, ML & data science', skills: RESUME_DATA.skills.ai_ml },
  { title: 'Databases & tools', skills: RESUME_DATA.skills.tools },
];

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-heading"><h2 id="skills-title">Tools & technologies</h2></div>
        <div className="skills-grid">
          {groups.map(({ title, skills }) => (
            <div className="skill-group" key={title}>
              <h3>{title}</h3>
              <ul>
                {skills.map((skill) => (
                  <li key={skill}>
                    {skillToSlug[skill] && (
                      <img src={`/logos/${skillToSlug[skill]}-color.svg`} width="20" height="20" loading="lazy" alt="" />
                    )}
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
