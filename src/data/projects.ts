export type ProjectCategory =
  | 'Backend Development'
  | 'Full Stack Development'
  | 'AI / Generative AI'
  | 'Data Analytics'
  | 'Collaborative Projects'

export type Project = {
  id: string
  name: string
  eyebrow: string
  description: string
  category: ProjectCategory[]
  technologies: string[]
  status: 'Ongoing' | 'Completed' | 'Public repository'
  contributionType: 'Independent project' | 'Resume project' | 'Repository project'
  githubUrl?: string
  liveUrl?: string
  featured: boolean
  image: 'review' | 'machine' | 'career' | 'hiring' | 'store' | 'analytics' | 'dorm'
  highlights: string[]
}

export const projects: Project[] = [
  {
    id: 'github-pr-reviewer',
    name: 'Autonomous GitHub PR Code Reviewer',
    eyebrow: 'AI Code Review Backend',
    description: 'An AI-powered backend service that analyzes GitHub pull request changes and generates severity-ranked findings for security, performance, and code-quality concerns.',
    category: ['Backend Development', 'AI / Generative AI'],
    technologies: ['Python', 'FastAPI', 'LiteLLM', 'GitHub REST API', 'Docker'],
    status: 'Completed',
    contributionType: 'Repository project',
    githubUrl: 'https://github.com/Siva1286/autonomous-github-pr-code-reviewer',
    featured: true,
    image: 'review',
    highlights: ['GitHub webhook event integration', 'Changed-code retrieval from pull requests', 'LiteLLM-based code analysis', 'Severity-ranked findings and suggested fixes'],
  },
  {
    id: 'machinaguard-ai',
    name: 'MachinaGuard AI',
    eyebrow: 'Predictive Maintenance Platform',
    description: 'A full-stack predictive maintenance platform for CNC machines that combines sensor telemetry, machine-learning predictions, and real-time machine health risk indicators.',
    category: ['Full Stack Development', 'AI / Generative AI', 'Backend Development'],
    technologies: ['Python', 'Django REST Framework', 'React', 'Vite', 'PostgreSQL', 'Supabase', 'Machine Learning'],
    status: 'Ongoing',
    contributionType: 'Resume project',
    featured: true,
    image: 'machine',
    highlights: ['Django REST API development', 'PostgreSQL through Supabase', 'Machine telemetry and prediction data management', 'React dashboard for machine health'],
  },
  {
    id: 'careermatch-ai',
    name: 'CareerMatch AI',
    eyebrow: 'Resume-to-Job Matching',
    description: 'A full-stack job recommendation platform that uses resume information and skills to connect candidates with relevant opportunities and track applications.',
    category: ['Full Stack Development', 'AI / Generative AI', 'Backend Development'],
    technologies: ['React', 'Django REST Framework', 'Supabase', 'PostgreSQL'],
    status: 'Completed',
    contributionType: 'Repository project',
    githubUrl: 'https://github.com/Siva1286/CareerMatch',
    featured: true,
    image: 'career',
    highlights: ['Resume uploading', 'Skill-based job matching', 'Job recommendation delivery', 'Application and statistics dashboards'],
  },
  {
    id: 'hirepilot-ai',
    name: 'HirePilot AI',
    eyebrow: 'AI Hiring Assistant',
    description: 'A Django and CrewAI hiring assistant that uses a four-agent workflow and a local Ollama LLM to generate job descriptions and recruiter interview questions.',
    category: ['Backend Development', 'AI / Generative AI', 'Full Stack Development'],
    technologies: ['Python', 'Django', 'CrewAI', 'Ollama', 'LiteLLM', 'SQLite', 'HTML', 'CSS'],
    status: 'Completed',
    contributionType: 'Repository project',
    githubUrl: 'https://github.com/Siva1286/crewai-django-hiring-assistant',
    liveUrl: 'https://crewai-django-hiring-assistant.vercel.app',
    featured: true,
    image: 'hiring',
    highlights: ['Session-based Django authentication', 'Four specialized CrewAI agents', 'Local Ollama LLM integration', 'Protected generation history and dashboard'],
  },
  {
    id: 'digital-goods-hub',
    name: 'Digital Goods Hub',
    eyebrow: 'Digital Marketplace Backend',
    description: 'A Django-based digital goods marketplace implementing product management, user access, and automated delivery of digital files through a server-rendered application.',
    category: ['Backend Development', 'Full Stack Development'],
    technologies: ['Python', 'Django', 'Django ORM', 'SQLite', 'HTML', 'CSS'],
    status: 'Completed',
    contributionType: 'Repository project',
    githubUrl: 'https://github.com/Siva1286/digital-goods-hub',
    featured: true,
    image: 'store',
    highlights: ['Django product and store models', 'Database-backed product management', 'Digital file delivery support', 'Server-rendered Django views and templates'],
  },
  {
    id: 'cricket-data-analysis',
    name: 'Cricket Data Analysis',
    eyebrow: 'Tableau Analytics Presentation',
    description: 'A public Tableau analytics project repository containing a presentation document for exploring cricket data visually and communicating analytical findings.',
    category: ['Data Analytics'],
    technologies: ['Tableau', 'Data Visualization', 'Presentation'],
    status: 'Public repository',
    contributionType: 'Repository project',
    githubUrl: 'https://github.com/Siva1286/Cricket-Data-Analysis',
    featured: false,
    image: 'analytics',
    highlights: ['Tableau-based presentation content', 'Visual analytical storytelling', 'Public repository artifact'],
  },
  {
    id: 'dormfix',
    name: 'Dormfix',
    eyebrow: 'Public Project Repository',
    description: 'A public GitHub repository currently limited to a README. Implementation details have not been published, so no technology stack or feature claims are added.',
    category: ['Collaborative Projects'],
    technologies: ['Git', 'GitHub'],
    status: 'Public repository',
    contributionType: 'Repository project',
    githubUrl: 'https://github.com/Siva1286/Dormfix',
    featured: false,
    image: 'dorm',
    highlights: ['Public repository setup', 'README placeholder', 'Implementation pending public documentation'],
  },
]
