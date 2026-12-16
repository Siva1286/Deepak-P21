export type SkillGroup = {
  title: string
  code: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  { title: 'Programming Languages', code: '01', skills: ['Python', 'Java', 'SQL'] },
  { title: 'Backend Engineering', code: '02', skills: ['FastAPI', 'Django', 'Django REST Framework', 'Django ORM', 'Flask', 'REST APIs', 'Webhooks', 'Authentication'] },
  { title: 'Frontend Development', code: '03', skills: ['React.js', 'Vite', 'Streamlit'] },
  { title: 'AI and LLM', code: '04', skills: ['LiteLLM', 'CrewAI', 'LLM Integration', 'Prompt Engineering', 'Machine Learning', 'GitHub REST API'] },
  { title: 'Databases', code: '05', skills: ['PostgreSQL', 'Supabase', 'MySQL', 'MongoDB', 'SQLite'] },
  { title: 'Tools and DevOps', code: '06', skills: ['Git', 'GitHub', 'Docker', 'VS Code'] },
]
