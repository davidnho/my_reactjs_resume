import { useEffect, useMemo, useState } from 'react'
import fallback from './resume-fallback.json'

const allProjectTags = projects => [...new Set(projects.flatMap(project => project.tags || []))].sort()

export default function App() {
  const [resume, setResume] = useState(fallback)
  const [status, setStatus] = useState('Bundled resume data')
  const [theme, setTheme] = useState('dark')
  const [expandedJobs, setExpandedJobs] = useState(() => new Set([0]))
  const [selectedSkill, setSelectedSkill] = useState('')
  const [projectFilter, setProjectFilter] = useState('All')
  const [showAllSkills, setShowAllSkills] = useState(false)

  useEffect(() => {
    const api = import.meta.env.VITE_API_URL
    if (!api) return
    fetch(`${api.replace(/\/$/, '')}/api/resume`)
      .then(response => { if (!response.ok) throw new Error('API error'); return response.json() })
      .then(data => { setResume(data); setStatus('Live JSON data') })
      .catch(() => setStatus('API unavailable — showing bundled resume'))
  }, [])

  const projectTags = useMemo(() => allProjectTags(resume.projects || []), [resume.projects])
  const filteredProjects = useMemo(() => (resume.projects || []).filter(project =>
    projectFilter === 'All' || (project.tags || []).includes(projectFilter)
  ), [resume.projects, projectFilter])
  const skillCount = (resume.skills || []).reduce((total, group) => total + group.items.length, 0)
  const employers = new Set((resume.experience || []).map(job => job.company)).size

  const toggleJob = index => setExpandedJobs(current => {
    const next = new Set(current)
    next.has(index) ? next.delete(index) : next.add(index)
    return next
  })

  const selectSkill = skill => {
    setSelectedSkill(current => current === skill ? '' : skill)
    setProjectFilter(skill && projectTags.includes(skill) ? skill : 'All')
  }

  return <main className={`wrap ${theme}`}>
    <header>
      <a className="logo" href="#top">ND<span>.</span></a>
      <nav aria-label="Main navigation"><a href="#about">About</a><a href="#skills">Skills</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#contact">Contact</a></nav>
      <div className="header-actions">
        <button className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle color theme">{theme === 'dark' ? '☀ Light' : '☾ Dark'}</button>
        <button className="primary-small" onClick={() => window.print()}>Download / Print PDF ↗</button>
      </div>
    </header>

    <section className="hero" id="top">
      <p className="eyebrow">DATA ENGINEERING · ANALYTICS · AUTOMATION</p>
      <h1>Building reliable data<br/><em>into better decisions.</em></h1>
      <div className="profile-photo-wrap"><img className="profile-photo" src="/profile.jpg" alt={`${resume.name} profile photo`} /></div><h2>{resume.name}</h2>
      <p className="lead">{resume.headline}</p>
      <p className="muted">⌖ {resume.location}</p>
      <div className="hero-actions"><a className="cta" href={`mailto:${resume.email}`}>Get in touch ↗</a><a className="text-link" href="#projects">Explore my work ↓</a></div>
      <small className="status"><span className="status-dot"/> {status}</small>
    </section>

    <section className="dashboard" aria-label="Career snapshot">
      <div className="stat"><strong>7+</strong><span>Years in data & technology</span></div>
      <div className="stat"><strong>{(resume.projects || []).length}</strong><span>Portfolio projects</span></div>
      <div className="stat"><strong>{skillCount}+</strong><span>Skills & technologies</span></div>
      <div className="stat"><strong>{employers}</strong><span>Organizations</span></div>
    </section>

    <section id="about">
      <p className="eyebrow">01 / ABOUT</p><h2>About me</h2>
      <p className="copy">{resume.summary}</p>
      <p className="career-note">{resume.earlierCareer}</p>
    </section>

    <section id="skills">
      <p className="eyebrow">02 / TOOLKIT</p><h2>Skills explorer</h2>
      <p className="section-intro">Choose a technology to highlight it and find related portfolio work.</p>
      <div className="grid skills-grid">
        {(resume.skills || []).map(group => <article className="skill-card" key={group.group}>
          <h3>{group.group}</h3>
          <div className="tags">{group.items.map(item => <button key={item} className={`tag-button ${selectedSkill === item ? 'selected' : ''}`} onClick={() => selectSkill(item)} aria-pressed={selectedSkill === item}>{item}</button>)}</div>
        </article>)}
      </div>
      {selectedSkill && <div className="selection-note">Selected: <strong>{selectedSkill}</strong> <button className="clear-button" onClick={() => { setSelectedSkill(''); setProjectFilter('All') }}>Clear selection ×</button></div>}
    </section>

    <section id="experience">
      <p className="eyebrow">03 / CAREER</p><h2>Professional experience</h2>
      <p className="section-intro">Select a role to expand its responsibilities and technology stack.</p>
      <div className="timeline">{(resume.experience || []).map((job, index) => <article className={`job ${expandedJobs.has(index) ? 'expanded' : ''}`} key={job.company + index}>
        <small className="job-period">{job.period}</small>
        <div className="job-content">
          <button className="job-toggle" onClick={() => toggleJob(index)} aria-expanded={expandedJobs.has(index)}>
            <span><strong>{job.role}</strong><span className="accent company">{job.company}{job.client ? ` · ${job.client}` : ''}</span></span>
            <span className="expand-icon">{expandedJobs.has(index) ? '−' : '+'}</span>
          </button>
          {expandedJobs.has(index) && <div className="job-details"><ul>{(job.bullets || []).map(bullet => <li key={bullet}>{bullet}</li>)}</ul><div className="tags">{(job.tools || []).map(tool => <span key={tool}>{tool}</span>)}</div></div>}
        </div>
      </article>)}</div>
    </section>

    <section id="projects">
      <p className="eyebrow">04 / SELECTED WORK</p><h2>Project explorer</h2>
      <p className="section-intro">Filter projects by technology to explore relevant hands-on work.</p>
      <div className="filter-bar" role="group" aria-label="Filter projects by technology">
        <button className={projectFilter === 'All' ? 'filter active' : 'filter'} onClick={() => setProjectFilter('All')}>All projects</button>
        {projectTags.map(tag => <button key={tag} className={projectFilter === tag ? 'filter active' : 'filter'} onClick={() => setProjectFilter(tag)}>{tag}</button>)}
      </div>
      {filteredProjects.length ? <div className="grid project-grid">{filteredProjects.map((project, index) => <article className="project-card" key={project.name}>
        <small className="accent">PROJECT {String(index + 1).padStart(2, '0')}</small>
        <h3>{project.name}</h3><p>{project.description}</p>
        <div className="tags">{(project.tags || []).map(tag => <button key={tag} className={`tag-button ${projectFilter === tag ? 'selected' : ''}`} onClick={() => setProjectFilter(tag)}>{tag}</button>)}</div>
        {project.url && <a href={project.url} target="_blank" rel="noreferrer">View project ↗</a>}
      </article>)}</div> : <p className="empty-state">No projects currently tagged with {projectFilter}.</p>}
    </section>

    <section id="education">
      <p className="eyebrow">05 / DEVELOPMENT</p><h2>Education & certifications</h2>
      <article className="education-card"><h3>{resume.education.degree}</h3><p>{resume.education.school} · {resume.education.period}</p></article>
      <div className="tags certification-tags">{(resume.certifications || []).map(cert => <span key={cert}>{cert}</span>)}</div>
    </section>

    <footer id="contact">
      <p className="eyebrow">06 / CONTACT</p><h2>Let's connect.</h2>
      <p className="section-intro">Interested in data engineering, analytics, or a new opportunity? Reach out.</p>
      <div className="social-links">
        <a className="cta" href={`mailto:${resume.email}`}>Email me ↗</a>
        {resume.linkedin && <a href={resume.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
        {resume.website && <a href={resume.website} target="_blank" rel="noreferrer">Portfolio ↗</a>}
        <a href="https://github.com/davidnho" target="_blank" rel="noreferrer">GitHub ↗</a>
      </div>
      <p className="footer-meta">{resume.email} · {resume.phone}</p>
      <small>© {new Date().getFullYear()} {resume.name} · Built with React + FastAPI</small>
    </footer>
  </main>
}
