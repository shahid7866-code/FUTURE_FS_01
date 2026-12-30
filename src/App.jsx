import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown, ArrowUpRight, BriefcaseBusiness, CheckCircle2, Download,
  FileText, Menu,
  Moon, Sun, X,
} from 'lucide-react'
import { profiles, skills, projects, experience, certifications } from './data'

const nav = [
  ['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'],
  ['experience', 'Experience'], ['resume', 'Resume'], ['contact', 'Contact'],
]
const resumeUrl = `${import.meta.env.BASE_URL}Shahid-Mulani-Resume.pdf`
const emailConfig = {
  service_id: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  template_id: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  user_id: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
}
const configured = Object.values(emailConfig).every(Boolean)

function ExternalLink({ href, children, className = '' }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}<ArrowUpRight size={14} aria-hidden="true" />
    </a>
  )
}

function Heading({ title, subtitle }) {
  return (
    <div className="section-heading">
      <span className="section-index" aria-hidden="true" />
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}

function Reveal({ children, className = '', delay = 0 }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay }}
    >
      {children}
    </motion.div>
  )
}

function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '', website: '' })
  const [status, setStatus] = useState({ kind: '', text: '' })
  const [sending, setSending] = useState(false)

  const update = (event) => {
    setValues((previous) => ({ ...previous, [event.target.name]: event.target.value }))
  }

  async function submit(event) {
    event.preventDefault()
    if (sending) return
    if (values.website) {
      setStatus({ kind: 'error', text: 'Unable to submit this message.' })
      return
    }
    if (!configured) {
      setStatus({ kind: 'error', text: 'Email delivery is not configured yet. Please use LinkedIn to contact me.' })
      return
    }
    if (!values.name.trim() || !values.email.trim() || !values.subject.trim() || !values.message.trim()) {
      setStatus({ kind: 'error', text: 'Please complete all fields before sending.' })
      return
    }

    const lastSent = Number(sessionStorage.getItem('portfolio-last-sent') || 0)
    if (Date.now() - lastSent < 60000) {
      setStatus({ kind: 'error', text: 'Please wait a minute before sending another message.' })
      return
    }

    setSending(true)
    setStatus({ kind: '', text: '' })
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...emailConfig,
          template_params: {
            from_name: values.name.trim(),
            reply_to: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          },
        }),
      })
      if (!response.ok) throw new Error('Email service rejected the request')
      sessionStorage.setItem('portfolio-last-sent', String(Date.now()))
      setStatus({ kind: 'success', text: 'Your message has been sent successfully.' })
      setValues({ name: '', email: '', subject: '', message: '', website: '' })
    } catch {
      setStatus({ kind: 'error', text: 'Message could not be sent. Please try again or contact me on LinkedIn.' })
    } finally {
      setSending(false)
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row">
        <label>Name<input required name="name" autoComplete="name" value={values.name} onChange={update} placeholder="Your name" maxLength={100} /></label>
        <label>Email<input required type="email" name="email" autoComplete="email" value={values.email} onChange={update} placeholder="you@example.com" maxLength={254} /></label>
      </div>
      <label>Subject<input required name="subject" value={values.subject} onChange={update} placeholder="What is this about?" maxLength={150} /></label>
      <label>Message<textarea required name="message" rows={5} value={values.message} onChange={update} placeholder="Tell me about your idea…" maxLength={3000} /></label>
      <div className="honeypot" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={update} /></label>
      </div>
      {!configured && <p className="form-note">Email delivery is not configured yet. You can connect on LinkedIn in the meantime.</p>}
      <button type="submit" className="button primary" disabled={sending || !configured}>
        {sending ? 'Sending…' : 'Send message'} <ArrowUpRight size={16} aria-hidden="true" />
      </button>
      {status.text && <p role="status" className={`form-status ${status.kind}`}>{status.text}</p>}
    </form>
  )
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [filter, setFilter] = useState('All')
  const [resumeOpen, setResumeOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('portfolio-theme') || 'dark' } catch { return 'dark' }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('portfolio-theme', theme) } catch {}
  }, [theme])

  const filtered = filter === 'All' ? projects : projects.filter((project) => project.category === filter)

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="header">
        <div className="shell nav-wrap">
          <a href="#home" className="brand" aria-label="Shahid Mulani home">
            <span className="brand-mark">S<span>.</span></span><span>shahid<span className="accent">.dev</span></span>
          </a>
          <button className="menu-toggle icon-button" type="button" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="navigation" onClick={() => setMenu(!menu)}>
            {menu ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav id="navigation" className={menu ? 'nav open' : 'nav'} aria-label="Main navigation">
            {nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>)}
          </nav>
          <button className="icon-button theme-toggle" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>

      <main id="main">
        <section id="home" className="hero shell">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="eyebrow"><span className="status-dot" /> Information Technology · Developer</div>
            <h1>Building ideas<br />into <span>reality.</span></h1>
            <p className="hero-name">I'm Shahid Mulani.</p>
            <p className="hero-description">A B.Tech Information Technology student, full-stack developer and aspiring AI engineer. I build thoughtful software for real-world problems.</p>
            <div className="actions">
              <a className="button primary" href="#projects">Explore projects <ArrowDown size={16} /></a>
              <a className="button secondary" href={resumeUrl} download>Download resume <Download size={16} /></a>
            </div>
            <div className="socials">
              <ExternalLink href={profiles.github}>GitHub</ExternalLink>
              <ExternalLink href={profiles.linkedin}>LinkedIn</ExternalLink>
              <ExternalLink href={profiles.hackerrank}>HackerRank</ExternalLink>
            </div>
          </motion.div>
          <motion.div className="hero-visual" aria-label="Developer profile snapshot" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.12 }}>
            <div className="terminal">
              <div className="terminal-top"><div className="dots"><i /><i /><i /></div><span>profile.js</span><span>JS</span></div>
              <div className="terminal-body">
                <div><span className="code-dim">01</span> <span className="code-purple">const</span> developer = {'{'}</div>
                <div><span className="code-dim">02</span> &nbsp; name: <span className="code-green">'Shahid Mulani'</span>,</div>
                <div><span className="code-dim">03</span> &nbsp; role: <span className="code-green">'Full-Stack Developer'</span>,</div>
                <div><span className="code-dim">04</span> &nbsp; cgpa: <span className="code-blue">9.28</span>,</div>
                <div><span className="code-dim">05</span> &nbsp; interests: [<span className="code-green">'Full-stack'</span>, <span className="code-green">'AI'</span>]</div>
                <div><span className="code-dim">06</span> {'}'}</div>
              </div>
            </div>
            <div className="metrics">
              <div><strong>9.28</strong><span>CGPA</span></div>
              <div><strong>4</strong><span>Featured projects</span></div>
              <div><strong>2028</strong><span>Graduation</span></div>
            </div>
          </motion.div>
        </section>

        <section className="section shell" id="about">
          <Reveal><Heading title="About me" subtitle="A developer focused on learning, building and solving problems." /></Reveal>
          <Reveal className="about-grid">
            <div className="panel">
              <h3>My approach</h3>
              <p>I am pursuing a B.Tech in Information Technology with full-stack development experience and leadership as Co-Founder of Conceptify.</p>
              <p>My goal is to grow into a software engineer who builds reliable products and uses AI thoughtfully to solve practical problems.</p>
              <div className="tags"><span>English</span><span>Hindi</span><span>Marathi</span></div>
            </div>
            <div className="panel education">
              <h3>Education</h3><span className="muted">Expected graduation · 2028</span>
              <h4>B.Tech — Information Technology</h4>
              <p>G.H. Raisoni College of Engineering and Management, Pune</p>
              <div className="education-stats"><div><strong>9.28</strong><small>CGPA</small></div><div><strong>79.83%</strong><small>HSC</small></div><div><strong>84%</strong><small>SSC</small></div></div>
            </div>
          </Reveal>
        </section>

        <section className="section shell" id="skills">
          <Reveal><Heading title="Technical skills" subtitle="Technologies and tools I work with." /></Reveal>
          <Reveal className="four-grid">
            {skills.map((group) => (
              <article className="panel skill-panel" key={group.title}>
                <h3>{group.title}</h3>
                <div className="tags">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </article>
            ))}
          </Reveal>
        </section>

        <section className="section shell" id="projects">
          <Reveal><Heading title="Featured projects" subtitle="Selected academic and software development work." /></Reveal>
          <div className="filters" aria-label="Filter projects">
            {['All', 'Full-stack', 'Backend', 'Emerging tech'].map((category) => (
              <button key={category} onClick={() => setFilter(category)} aria-pressed={filter === category} className={filter === category ? 'filter active' : 'filter'}>{category}</button>
            ))}
          </div>
          <motion.div layout className="project-grid">
            {filtered.map((project) => (
              <motion.article layout key={project.title} className="project panel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
                <div className={`project-cover ${project.tone}`}><div className="project-symbol">{project.icon}</div><span>{project.label}</span></div>
                <div className="project-content">
                  <span className="muted category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul className="feature-list">{project.features.map((feature) => <li key={feature}><CheckCircle2 size={14} /> {feature}</li>)}</ul>
                  <div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  {project.repo && <ExternalLink className="project-link" href={project.repo}>View repository</ExternalLink>}
                </div>
              </motion.article>
            ))}
          </motion.div>
          <ExternalLink className="text-link" href={profiles.github}>Visit my GitHub profile</ExternalLink>
        </section>

        <section className="section shell" id="experience">
          <Reveal><Heading title="Experience & leadership" subtitle="Learning through practical work and collaboration." /></Reveal>
          <Reveal className="timeline">
            {experience.map((item) => (
              <article className="panel timeline-item" key={item.title}>
                <BriefcaseBusiness size={18} className="timeline-dot" />
                <div><h3>{item.title}</h3><p className="accent">{item.org}</p><p>{item.detail}</p></div>
              </article>
            ))}
          </Reveal>
          <Reveal className="about-grid credentials">
            <div className="panel"><h3>Certifications</h3><ul className="list">{certifications.map((certification) => <li key={certification}>{certification}</li>)}</ul></div>
            <div className="panel"><h3>Achievements</h3><ul className="list"><li>2nd rank holder — First Year B.Tech</li><li>NCAT 2026 — AIR 3373</li><li>Premium Pass — E-Summit 2026, IIT Bombay</li><li>JEE Main qualified; appeared for JEE Advanced</li></ul></div>
          </Reveal>
        </section>

        <section className="section shell" id="resume">
          <Reveal className="resume-panel panel">
            <div><Heading title="My resume" subtitle="Review my experience, education, skills and achievements in one document." /><div className="actions"><button className="button primary" aria-expanded={resumeOpen} aria-controls="resume-preview" onClick={() => setResumeOpen(!resumeOpen)}>{resumeOpen ? 'Hide resume' : 'View resume'} <FileText size={16} /></button><a className="button secondary" download href={resumeUrl}>Download PDF <Download size={16} /></a></div></div>
            <div className="resume-art" aria-hidden="true"><strong>SM</strong><span>Curriculum vitae</span><i /><i /><i /></div>
          </Reveal>
          {resumeOpen && <div className="panel resume-preview" id="resume-preview"><p><ExternalLink href={resumeUrl}>Open PDF in a new tab</ExternalLink></p><iframe title="Shahid Mulani resume" src={resumeUrl} loading="lazy" /></div>}
        </section>

        <section className="section shell contact" id="contact">
          <Reveal>
            <Heading title="Let's connect." subtitle="For internships, project discussions or professional collaboration, send a message or reach out through my professional profiles." />
            <div className="contact-links">
              <ExternalLink className="panel" href={profiles.github}><span>GitHub</span></ExternalLink>
              <ExternalLink className="panel" href={profiles.linkedin}><span>LinkedIn</span></ExternalLink>
              <ExternalLink className="panel" href={profiles.hackerrank}><span>HackerRank</span></ExternalLink>
            </div>
          </Reveal>
          <Reveal><ContactForm /></Reveal>
        </section>
      </main>

      <footer>
        <div className="shell footer-inner"><span>© {new Date().getFullYear()} Shahid Mulani</span><span>Built with React · Future Interns Task 1</span><a href="#home">Back to top ↑</a></div>
      </footer>
    </>
  )
}
