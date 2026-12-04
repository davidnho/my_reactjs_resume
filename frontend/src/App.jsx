import { useEffect, useState } from 'react'

const fallback = {
  name: 'Noel S. David',
  headline: 'Data Engineer | SQL & ETL/ELT Specialist | Analytics Engineering',
  location: 'San Fernando, Pampanga, Philippines',
  email: 'noelsdavid@gmail.com',
  linkedin: 'https://www.linkedin.com/in/noelsdavid',
  summary: 'Data Engineer and SQL Developer with 7+ years of experience in data engineering, ETL development, data warehousing, and SQL-based data solutions.',
  skills: [], experience: [], projects: [], certifications: [], education: {}
}

export default function App() {
  const [resume, setResume] = useState(fallback)
  const [status, setStatus] = useState('Loading resume…')
  useEffect(() => {
    const api = import.meta.env.VITE_API_URL
    if (!api) { setStatus('Bundled profile preview'); return }
    fetch(`${api.replace(/\/$/, '')}/api/resume`)
      .then(r => { if (!r.ok) throw new Error('API error'); return r.json() })
      .then(data => { setResume(data); setStatus('Live JSON data') })
      .catch(() => setStatus('API unavailable — showing preview'))
  }, [])
  return <main className="wrap">
    <header><a className="logo" href="#top">ND<span>.</span></a><nav><a href="#about">About</a><a href="#skills">Skills</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#contact">Contact</a></nav><button onClick={() => window.print()}>Save PDF ↗</button></header>
    <section className="hero" id="top"><p className="eyebrow">DATA ENGINEERING · ANALYTICS · AUTOMATION</p><h1>Building reliable data<br/><em>into better decisions.</em></h1><h2>{resume.name}</h2><p className="lead">{resume.headline}</p><p className="muted">⌖ {resume.location}</p><a className="cta" href={`mailto:${resume.email}`}>Get in touch ↗</a><small className="status">{status}</small></section>
    <section id="about"><p className="eyebrow">01 / ABOUT</p><h2>About me</h2><p className="copy">{resume.summary}</p></section>
    <section id="skills"><p className="eyebrow">02 / TOOLKIT</p><h2>Skills & technologies</h2><div className="grid">{resume.skills.map(s=><article key={s.group}><h3>{s.group}</h3><div className="tags">{s.items.map(x=><span key={x}>{x}</span>)}</div></article>)}</div></section>
    <section id="experience"><p className="eyebrow">03 / CAREER</p><h2>Professional experience</h2><div className="timeline">{resume.experience.map((job,i)=><article className="job" key={job.company+i}><small>{job.period}</small><div><h3>{job.role}</h3><p className="accent">{job.company}{job.client ? ` · ${job.client}` : ''}</p><ul>{job.bullets.map(b=><li key={b}>{b}</li>)}</ul><div className="tags">{job.tools.map(t=><span key={t}>{t}</span>)}</div></div></article>)}</div></section>
    <section id="projects"><p className="eyebrow">04 / SELECTED WORK</p><h2>Projects & experiments</h2><div className="grid">{resume.projects.map((p,i)=><article key={p.name}><small className="accent">PROJECT 0{i+1}</small><h3>{p.name}</h3><p>{p.description}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div>{p.url && <a href={p.url} target="_blank" rel="noreferrer">View project ↗</a>}</article>)}</div></section>
    <section><p className="eyebrow">05 / DEVELOPMENT</p><h2>Education & certifications</h2><h3>{resume.education.degree}</h3><p>{resume.education.school} · {resume.education.period}</p><div className="tags">{resume.certifications.map(c=><span key={c}>{c}</span>)}</div></section>
    <footer id="contact"><p className="eyebrow">LET’S CONNECT</p><h2>Have a data challenge<br/>or an opportunity?</h2><a className="cta" href={`mailto:${resume.email}`}>Email me ↗</a><p><a href={resume.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> · {resume.phone}</p><small>© {new Date().getFullYear()} {resume.name} · React + FastAPI</small></footer>
  </main>
}
