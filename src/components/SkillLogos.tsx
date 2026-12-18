import { Binary, BookOpen, Boxes, Database, GitPullRequest, MessagesSquare, Network, ScanLine, Webhook, Workflow } from 'lucide-react';
import styles from './SkillLogos.module.css';

const brands: Record<string, string> = {
  Java: 'java', Python: 'python', JavaScript: 'javascript', TypeScript: 'typescript',
  'C#': 'csharp', HTML: 'html5', CSS: 'css3', 'Google Gemini API': 'gemini', 'Groq LLMs': 'groq',
  'Next.js': 'nextjs', 'React.js': 'react', Streamlit: 'streamlit', 'React Router': 'reactrouter',
  'Tailwind CSS': 'tailwindcss', 'Node.js': 'nodejs', FastAPI: 'fastapi', 'Spring Boot': 'springboot',
  'Express.js': 'express', PostgreSQL: 'postgresql', Supabase: 'supabase', MySQL: 'mysql',
  MongoDB: 'mongodb', SQLite: 'sqlite', Docker: 'docker', Render: 'render', Vercel: 'vercel',
  'GitHub Actions': 'githubactions', Git: 'git', GitHub: 'github', Maven: 'maven', npm: 'npm', Swagger: 'swagger',
};

const symbols: Record<string, typeof Database> = {
  SQL: Database, 'Multi-Agent Orchestration': Network, 'Agent2Agent Protocols': MessagesSquare,
  'OCR Pipelines': ScanLine, RAG: BookOpen, 'AI Workflow Automation': Workflow,
  'CI Automation': GitPullRequest, 'Data Structures & Algorithms (DSA)': Binary,
  OOP: Boxes, 'REST Architecture': Webhook,
};

export default function SkillLogos({ skills }: { skills: string[] }) {
  return (
    <ul className={styles.logos}>
      {skills.map(skill => {
        const SymbolIcon = symbols[skill];
        return (
          <li key={skill}>
            <button type="button" aria-label={skill} className={styles.logo}
              onClick={event => event.currentTarget.focus()}
              onKeyDown={event => { if (event.key === 'Escape') event.currentTarget.blur(); }}>
              {brands[skill] ? (
                <svg aria-hidden="true" width="36" height="36" viewBox="0 0 128 128">
                  <use href={'/skills.svg#' + brands[skill]} />
                </svg>
              ) : SymbolIcon ? <SymbolIcon size={32} strokeWidth={1.7} aria-hidden="true" /> : skill}
              <span aria-hidden="true" className={styles.tip}>{skill}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
