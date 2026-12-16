import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowDown, ArrowUpRight, Award, BriefcaseBusiness, CalendarDays,
  Github, GraduationCap, Linkedin, Mail, MapPin, Menu, Phone,
  Code2, ExternalLink, Send, Trophy, X, Search,
} from 'lucide-react'
import { projects, type Project } from './data/projects'
import { skillGroups } from './data/skills'

const navItems = [
  ['Home', 'home'], ['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'],
  ['Experience', 'experience'], ['Achievements', 'achievements'], ['Contact', 'contact'],
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id))
    }, { rootMargin: '-35% 0px -55%' })
    document.querySelectorAll('section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="navbar">
      <a className="brand" href="#home" aria-label="Deepak-P home"><span>DP</span><b>Deepak-P</b></a>
      <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
        {navItems.map(([label, id]) => (
          <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
      <a className="nav-resume" href="https://raw.githubusercontent.com/Siva1286/Deepak-portfolio/main/public/resume/Deepak_P_Resume.pdf" download>Resume <ArrowDown size={15} /></a>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="hero section">
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="availability"><span /> Open to Entry-Level Opportunities</div>
        <p className="hero-kicker">Hello, I'm</p>
        <h1>Deepak P<span>.</span></h1>
        <h2>Backend Developer</h2>
        <p className="hero-description">Building reliable APIs, database-driven applications, and intelligent software solutions.</p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">Explore My Work <ArrowDown size={17} /></a>
          <a className="button secondary" href="https://raw.githubusercontent.com/Siva1286/Deepak-portfolio/main/public/resume/Deepak_P_Resume.pdf" download>Download Resume <ArrowDown size={17} /></a>
        </div>
        <a className="text-link" href="#contact">Let's Connect <ArrowUpRight size={16} /></a>
      </motion.div>
      <motion.div className="hero-portrait" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }}>
        <div className="portrait-orbit orbit-one" />
        <div className="portrait-orbit orbit-two" />
        <div className="portrait-frame">
          <img src="https://github.com/Siva1286.png" alt="Deepak P" />
        </div>
        <div className="portrait-code"><Code2 size={18} /><span>API / DB / AI</span></div>
      </motion.div>
    </section>
  )
}

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <div className="section-heading">
      <p>{eyebrow}</p>
      <h2>{title}</h2>
      {copy && <span>{copy}</span>}
    </div>
  )
}

function About() {
  return (
    <section id="about" className="section about-section">
      <SectionHeading eyebrow="01 / INTRODUCTION" title="About Me" />
      <div className="about-grid">
        <div className="about-copy">
          <p>I’m a <strong>B.Tech Artificial Intelligence and Data Science</strong> undergraduate with a strong interest in backend engineering and AI-powered applications.</p>
          <p>I enjoy designing REST APIs, working with databases, integrating intelligent systems, and building practical full-stack solutions. My approach combines structured problem-solving, DSA practice, and hands-on project development.</p>
        </div>
        <div className="info-grid">
          <div><MapPin /><span><small>Location</small>Erode, Tamil Nadu</span></div>
          <div><GraduationCap /><span><small>Degree</small>B.Tech AI &amp; DS</span></div>
          <div><CalendarDays /><span><small>Graduation</small>May 2027</span></div>
          <div><BriefcaseBusiness /><span><small>Primary Interest</small>Backend Engineering</span></div>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeading eyebrow="02 / CAPABILITIES" title="Technical Skills" copy="A focused stack for building APIs, data systems, and AI-powered applications." />
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.title}>
            <div className="skill-card-head"><span>{group.code}</span><h3>{group.title}</h3></div>
            <div className="skill-list">
              {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function ProjectVisual({ type }: { type: Project['image'] }) {
  if (type === 'machine') return (
    <div className="project-visual machine-visual" aria-hidden="true">
      <div className="machine-top"><span /><span /><span /></div>
      <div className="machine-body"><div className="machine-gauge"><b>LIVE</b><small>HEALTH</small></div><div className="machine-bars">{[44,68,52,82,58,76].map((h,i) => <i key={i} style={{ height: `${h}%` }} />)}</div></div>
      <div className="status-pill"><span /> MONITORING LIVE</div>
    </div>
  )
  if (type === 'career') return (
    <div className="project-visual career-visual" aria-hidden="true">
      <div className="resume-card"><div className="avatar-shape" /><div><i /><i /><i /></div></div>
      <div className="match-card"><small>CAREER MATCH</small><strong>AI</strong><div><span /></div></div>
    </div>
  )
  if (type === 'hiring') return (
    <div className="project-visual review-visual" aria-hidden="true">
      <div className="review-header"><span /><b>hirepilot / agents</b></div>
      <div className="code-lines"><i /><i /><i /><i /></div>
      <div className="finding finding-one"><span /> Job Description <b>Generated</b></div>
      <div className="finding finding-two"><span /> Interview Guide <b>Ready</b></div>
    </div>
  )
  if (type === 'store') return (
    <div className="project-visual career-visual" aria-hidden="true">
      <div className="resume-card"><div className="avatar-shape" /><div><i /><i /><i /></div></div>
      <div className="match-card"><small>STORE STACK</small><strong>Django</strong><div><span /></div></div>
    </div>
  )
  if (type === 'analytics') return (
    <div className="project-visual review-visual" aria-hidden="true">
      <div className="review-header"><span /><b>tableau / analysis</b></div>
      <div className="machine-bars" style={{ position: 'absolute', left: 40, right: 40, top: 90, height: 95 }}>{[44,68,52,82,58,76,64].map((h,i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
    </div>
  )
  return (
    <div className="project-visual review-visual" aria-hidden="true">
      <div className="review-header"><span /><b>project / repository</b></div>
      <div className="code-lines"><i /><i /><i /><i /></div>
      <div className="finding finding-one"><span /> README <b>Published</b></div>
      <div className="finding finding-two"><span /> Source <b>Pending</b></div>
    </div>
  )
}

function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const [filter, setFilter] = useState('All Projects')
  const [query, setQuery] = useState('')
  const filters = [
    'All Projects',
    'Backend Development',
    'Full Stack Development',
    'AI / Generative AI',
    'Data Analytics',
    'Collaborative Projects',
  ]
  const featuredProjects = projects.filter((project) => project.featured)
  const filteredProjects = projects.filter((project) => {
    const matchesFilter = filter === 'All Projects' || project.category.includes(filter as Project['category'][number])
    const searchable = `${project.name} ${project.description} ${project.technologies.join(' ')} ${project.category.join(' ')}`.toLowerCase()
    return matchesFilter && searchable.includes(query.trim().toLowerCase())
  })

  return (
    <section id="projects" className="section projects-section">
      <SectionHeading eyebrow="03 / SELECTED WORK" title="Featured Projects" copy="Backend systems and AI applications built around real problems." />
      <div className="projects-grid">
        {featuredProjects.map((project) => (
          <article className="project-card" key={project.id}>
            <ProjectVisual type={project.image} />
            <div className="project-content">
              {project.status && <span className="project-status"><i /> {project.status}</span>}
              <p>{project.eyebrow}</p>
              <h3>{project.name}</h3>
              <div className="tag-row">{project.technologies.slice(0, 5).map((tech) => <span key={tech}>{tech}</span>)}</div>
              <p className="project-description">{project.description}</p>
              <div className="project-links">
                {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer"><Github size={16} /> View on GitHub</a>}
                {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Live Demo <ExternalLink size={15} /></a>}
                <button onClick={() => setSelected(project)}>Details <ArrowUpRight size={15} /></button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="all-projects">
        <SectionHeading eyebrow="03 / PROJECT DIRECTORY" title="All Projects" copy="Search and filter all seven published or portfolio-listed projects." />
        <div className="project-controls">
          <label className="project-search">
            <Search size={16} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects or technologies" aria-label="Search projects" />
          </label>
          <div className="project-filters" aria-label="Project filters">
            {filters.map((item) => (
              <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>
            ))}
          </div>
        </div>
        {filteredProjects.length > 0 ? (
          <div className="all-projects-grid">
            {filteredProjects.map((project) => (
              <article className="project-row-card" key={project.id}>
                <div className="project-row-main">
                  <div>
                    <p>{project.category.join(' · ')}</p>
                    <h3>{project.name}</h3>
                  </div>
                  <span className="project-status"><i /> {project.status}</span>
                </div>
                <p className="project-description">{project.description}</p>
                <div className="contribution-line"><strong>Contribution:</strong> {project.contributionType}</div>
                <div className="tag-row">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
                <div className="project-links">
                  {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer"><Github size={16} /> View on GitHub</a>}
                  {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Live Demo <ExternalLink size={15} /></a>}
                  <button onClick={() => setSelected(project)}>Details <ArrowUpRight size={15} /></button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-projects">No projects match this search.</div>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
            <motion.div className="modal" role="dialog" aria-modal="true" aria-label={selected.name} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} onClick={(event) => event.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close project details"><X /></button>
              <p className="modal-eyebrow">{selected.eyebrow}</p>
              <h2>{selected.name}</h2>
              <div className="modal-meta"><span>{selected.category.join(' · ')}</span><span>{selected.status}</span></div>
              <p>{selected.description}</p>
              <h3>Key contributions / highlights</h3>
              <ul>{selected.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
              <p className="contribution-line"><strong>Contribution:</strong> {selected.contributionType}</p>
              <div className="tag-row">{selected.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
              {selected.githubUrl && <a className="button primary" href={selected.githubUrl} target="_blank" rel="noreferrer"><Github size={17} /> Open Repository</a>}
              {selected.liveUrl && <a className="button secondary" href={selected.liveUrl} target="_blank" rel="noreferrer">Live Demo <ExternalLink size={15} /></a>}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function FutureProjects() {
  const futureProjects = [
    {
      name: 'API Gateway & Rate Limiting System',
      stack: ['FastAPI', 'Redis', 'PostgreSQL', 'Docker'],
      features: ['API key authentication', 'Rate limiting', 'Request monitoring', 'Redis caching', 'API analytics'],
    },
    {
      name: 'Distributed Background Job Processing',
      stack: ['Django', 'Celery', 'Redis', 'PostgreSQL'],
      features: ['Asynchronous task processing', 'Scheduled jobs', 'Task status monitoring', 'Retry handling', 'Background email processing'],
    },
    {
      name: 'AI Knowledge Assistant — RAG',
      stack: ['FastAPI', 'LLM', 'Vector Database', 'PostgreSQL'],
      features: ['Document uploads', 'Text extraction', 'Embedding generation', 'Semantic search', 'Context-aware AI responses'],
    },
    {
      name: 'Real-Time Notification Backend',
      stack: ['FastAPI', 'WebSockets', 'Redis', 'React'],
      features: ['Real-time notifications', 'WebSocket connections', 'Event-driven updates', 'Notification history', 'User-specific notifications'],
    },
  ]

  return (
    <section className="section future-section">
      <SectionHeading eyebrow="PLANNED ROADMAP" title="Next-Level Backend Projects — Coming Soon" copy="Proposed projects for future implementation. These are planned ideas, not completed or published work." />
      <div className="future-grid">
        {futureProjects.map((project) => (
          <article className="future-card" key={project.name}>
            <div className="future-card-head">
              <span>COMING SOON</span>
              <span>PLANNED</span>
            </div>
            <h3>{project.name}</h3>
            <div className="tag-row">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
            <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <SectionHeading eyebrow="04 / JOURNEY" title="Experience & Education" />
      <div className="journey-grid">
        <div>
          <h3 className="journey-heading"><BriefcaseBusiness /> Professional Experience</h3>
          <article className="timeline-card">
            <span className="timeline-dot" />
            <div className="timeline-meta"><small>Internship</small><b>Data Analytics Intern</b></div>
            <p className="timeline-org">SAN Technovation</p>
            <ul>
              <li>Wrote SQL queries on transactional datasets to prepare reports and validate structured data.</li>
              <li>Cleaned and transformed datasets and performed data-quality checks.</li>
              <li>Created summary reports, spreadsheets, and progress charts.</li>
            </ul>
          </article>
        </div>
        <div>
          <h3 className="journey-heading"><GraduationCap /> Education</h3>
          <article className="education-card">
            <span className="education-year">2023 — 2027</span>
            <h4>B.Tech Artificial Intelligence and Data Science</h4>
            <p>Nandha Engineering College, Erode, Tamil Nadu.</p>
            <small>Expected Graduation: May 2027</small>
          </article>
          <article className="education-card compact">
            <span className="education-year">2018 — 2023</span>
            <h4>Higher Secondary Certificate (12th)</h4>
            <p>Vivekananda Matriculation Higher Secondary School.</p>
            <small>Completed: April 2023</small>
          </article>
        </div>
      </div>
    </section>
  )
}

function Achievements() {
  const items = [
    { icon: <Code2 />, title: '300+ DSA Problems', text: 'Solved on LeetCode', note: 'Problem Solving' },
    { icon: <Award />, title: 'Intern Prize', text: 'Quantum-based Traffic Signal Optimisation — Streamlit', note: 'SNS Innovation Hub' },
    { icon: <Trophy />, title: 'Third Prize', text: 'IoT-Based Quality Assurance System', note: 'National Project Competition' },
    { icon: <Trophy />, title: 'Third Prize', text: 'Speech-to-Text Application', note: 'Campus Project Competition' },
    { icon: <GraduationCap />, title: 'Python Programming', text: 'IIT Madras Research Park', note: 'Certification' },
    { icon: <Award />, title: 'SQL & Data Visualization', text: 'Professional coursework', note: 'Coursework' },
  ]
  return (
    <section id="achievements" className="section achievements-section">
      <SectionHeading eyebrow="05 / RECOGNITION" title="Achievements & Certifications" />
      <div className="achievement-grid">
        {items.map((item) => (
          <article className="achievement-card" key={item.title + item.text}>
            <div className="achievement-icon">{item.icon}</div>
            <div><small>{item.note}</small><h3>{item.title}</h3><p>{item.text}</p></div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <SectionHeading eyebrow="06 / GET IN TOUCH" title="Let's Build Something Together" copy="I'm actively looking for entry-level Backend Developer and Python Developer opportunities where I can contribute to reliable systems and intelligent applications." />
      <div className="contact-grid">
        <div className="contact-details">
          <a href="mailto:deepaksiva641@gmail.com"><Mail /><span><small>Email</small>deepaksiva641@gmail.com</span></a>
          <a href="tel:+919787838534"><Phone /><span><small>Phone</small>+91 97878 38534</span></a>
          <a href="https://linkedin.com/in/deepak-p/" target="_blank" rel="noreferrer"><Linkedin /><span><small>LinkedIn</small>/in/deepak-p</span></a>
          <a href="https://github.com/Siva1286" target="_blank" rel="noreferrer"><Github /><span><small>GitHub</small>Siva1286</span></a>
          <a href="https://leetcode.com/u/Deepakshiva-06/" target="_blank" rel="noreferrer"><Code2 /><span><small>LeetCode</small>Deepakshiva-06</span></a>
          <div><MapPin /><span><small>Location</small>Erode, Tamil Nadu, India</span></div>
        </div>
        <form className="contact-form" action="mailto:deepaksiva641@gmail.com" method="post" encType="text/plain">
          <div className="form-row">
            <label>Name<input name="name" type="text" placeholder="Your name" required /></label>
            <label>Email<input name="email" type="email" placeholder="you@example.com" required /></label>
          </div>
          <label>Subject<input name="subject" type="text" placeholder="What would you like to discuss?" required /></label>
          <label>Message<textarea name="message" rows={5} placeholder="Tell me about the role or project..." required /></label>
          <button className="button primary" type="submit">Send Message <Send size={16} /></button>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <p>Designed &amp; Developed by <strong>Deepak-P</strong></p>
      <span>© {new Date().getFullYear()}</span>
      <div>
        <a href="https://github.com/Siva1286" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
        <a href="https://linkedin.com/in/deepak-p/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
        <a href="mailto:deepaksiva641@gmail.com" aria-label="Email"><Mail /></a>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero /><About /><Skills /><Projects /><FutureProjects /><Experience /><Achievements /><Contact />
      </main>
      <Footer />
    </>
  )
}
