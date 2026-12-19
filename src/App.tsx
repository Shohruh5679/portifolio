import { useMemo, useState } from 'react'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BriefcaseBusiness,
  Check, Code2, ExternalLink, Github, Globe2, Mail,
  Menu, Send, Server, Sparkles, X, Zap, BrainCircuit, Smartphone
} from 'lucide-react'
import { projects, services, type Project } from './data/projects'

const profile = {
  name: 'Shohruh Yovbosarov',
  role: 'Junior Python Backend Developer',
  location: 'Khorezm, Uzbekistan',
  email: 'yovbosarovshohruh1@gmail.com',
  telegram: 'https://t.me/shakh_developerr',
  github: 'https://github.com/Shohruh5679',
  linkedin: 'https://www.linkedin.com/in/shohruh-yovbosarov-282583397/',
}

const navItems = [
  ['Home', '#home'], ['Projects', '#projects'], ['Services', '#services'],
  ['About', '#about'], ['Contact', '#contact'],
]

const skills = [
  { title: 'Programming', icon: Code2, items: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS'] },
  { title: 'Backend & Data', icon: Server, items: ['Django', 'Django REST Framework', 'FastAPI', 'PostgreSQL', 'REST API', 'Redis'] },
  { title: 'Mobile & Tools', icon: Smartphone, items: ['Flutter', 'Dart', 'Git', 'GitHub', 'Docker', 'Supabase'] },
  { title: 'AI / Machine Learning', icon: BrainCircuit, items: ['Scikit-learn', 'KMeans', 'DBSCAN', 'PCA', 'SVM', 'Random Forest'] },
]

function SectionTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="section-title">
      <span className="eyebrow"><span className="eyebrow-line" />{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function ProjectArtwork({ project, index }: { project: Project; index: number }) {
  const Icon = project.icon
  return (
    <div className={`project-art art-${index % 5}`} aria-hidden="true">
      <div className="art-top"><span /><span /><span /><small>{project.category}</small></div>
      <div className="art-center">
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-icon"><Icon size={34} strokeWidth={1.5} /></div>
        <div className="art-chip chip-one">{project.stack[0]}</div>
        <div className="art-chip chip-two">{project.stack[1] ?? 'Python'}</div>
      </div>
      <div className="art-bottom"><span /> <span /> <span /></div>
      <div className="art-index">0{index + 1}</div>
    </div>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project-card">
      <ProjectArtwork project={project} index={index} />
      <div className="project-content">
        <div className="project-meta">
          <span>{project.category}</span>
          <span className={`status status-${project.statusTone}`}>{project.status}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tag-list">
          {project.stack.map((item) => <span key={item}>{item}</span>)}
        </div>
        <a className="text-link" href={project.url} target="_blank" rel="noreferrer">
          View repository <ArrowUpRight size={15} />
        </a>
      </div>
    </article>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('All')
  const [copied, setCopied] = useState(false)

  const filters = ['All', 'Backend', 'Mobile', 'AI / ML', 'Telegram']
  const visibleProjects = useMemo(
    () => filter === 'All' ? projects : projects.filter((project) => project.filter === filter),
    [filter],
  )

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const telegramUrl = profile.telegram

  return (
    <div className="site-shell">
      <header className="header">
        <div className="container nav-wrap">
          <a className="brand" href="#home" aria-label="Shohruh home">
            <span className="brand-mark">S<span>.</span></span>
            <span>SHOHRUH<span className="brand-muted">.DEV</span></span>
          </a>
          <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <a className="nav-mobile-cta" href={telegramUrl} target="_blank" rel="noreferrer">
              Let&apos;s talk <ArrowUpRight size={15} />
            </a>
          </nav>
          <div className="nav-actions">
            <a className="nav-cta" href={telegramUrl} target="_blank" rel="noreferrer">
              Let&apos;s talk <ArrowUpRight size={15} />
            </a>
            <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero section-anchor" id="home">
          <div className="hero-grid" />
          <div className="container hero-layout">
            <div className="hero-copy">
              <div className="availability"><span className="pulse-dot" /> OPEN TO FREELANCE PROJECTS</div>
              <p className="hero-kicker">HELLO, I&apos;M {profile.name.toUpperCase()}</p>
              <h1>I build digital<br /><span>things that work.</span></h1>
              <p className="hero-description">
                {profile.role} focused on backend systems, web applications,
                Telegram bots and practical AI-powered solutions.
              </p>
              <div className="hero-buttons">
                <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
                <a className="button button-ghost" href={telegramUrl} target="_blank" rel="noreferrer"><Send size={16} /> Contact me</a>
              </div>
              <div className="hero-socials">
                <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer"><ExternalLink size={16} /> LinkedIn</a>
                <span><Globe2 size={16} /> {profile.location}</span>
              </div>
            </div>
            <div className="hero-visual" aria-label="Decorative developer illustration">
              <div className="visual-glow" />
              <div className="code-window">
                <div className="window-bar"><div><i /><i /><i /></div><span>developer.py</span><span className="window-lock">●</span></div>
                <div className="code-body">
                  <div><b>01</b><span className="code-purple">class</span> <span className="code-blue">Developer</span>:</div>
                  <div><b>02</b><span className="indent"><span className="code-purple">def</span> <span className="code-yellow">build</span>(self):</span></div>
                  <div><b>03</b><span className="indent-more">return <span className="code-green">&quot;useful products&quot;</span></span></div>
                  <div><b>04</b></div>
                  <div><b>05</b><span className="code-purple">while</span> learning:</div>
                  <div><b>06</b><span className="indent">create<span className="code-purple">()</span></span></div>
                  <div><b>07</b><span className="indent">improve<span className="code-purple">()</span></span></div>
                  <div><b>08</b><span className="indent">repeat<span className="code-purple">()</span></span></div>
                  <div className="code-cursor"><b>09</b><span className="cursor-block" /></div>
                </div>
                <div className="window-footer"><span><span className="tiny-green" /> Python</span><span>UTF-8</span><span>Ln 9, Col 1</span></div>
              </div>
              <div className="floating-card float-top"><span className="float-icon"><Code2 size={17} /></span><span><b>Clean code</b><small>Built with purpose</small></span></div>
              <div className="floating-card float-bottom"><span className="float-icon float-icon-green"><Zap size={17} /></span><span><b>Problem solver</b><small>Ideas into products</small></span></div>
              <div className="visual-caption">BUILD · LEARN · IMPROVE</div>
            </div>
          </div>
          <a href="#projects" className="scroll-cue"><span /> SCROLL TO EXPLORE <ArrowDownRight size={15} /></a>
        </section>

        <section className="section projects-section section-anchor" id="projects">
          <div className="container">
            <SectionTitle eyebrow="SELECTED WORK" title="Projects built to solve problems." description="A selection of repositories and product experiments from my GitHub profile." />
            <div className="filter-row" role="group" aria-label="Filter projects">
              {filters.map((item) => <button key={item} className={filter === item ? 'filter-active' : ''} onClick={() => setFilter(item)}>{item}</button>)}
            </div>
            <div className="projects-grid">
              {visibleProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
            </div>
            <div className="github-more"><a className="button button-ghost" href={profile.github} target="_blank" rel="noreferrer">See all GitHub repositories <ArrowUpRight size={16} /></a></div>
          </div>
        </section>

        <section className="section services-section section-anchor" id="services">
          <div className="container">
            <SectionTitle eyebrow="WHAT I CAN BUILD" title="Services for growing businesses." description="Clear, practical development services. Final pricing depends on features, complexity and delivery time." />
            <div className="services-grid">
              {services.map((service) => {
                const Icon = service.icon
                return (
                  <article className="service-card" key={service.title}>
                    <div className="service-icon"><Icon size={22} /></div>
                    <div className="service-topline"><span>{service.code}</span><ArrowUpRight size={16} /></div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <ul>{service.features.map((feature) => <li key={feature}><Check size={14} />{feature}</li>)}</ul>
                    <div className="service-price"><small>STARTING FROM</small><strong>{service.price}</strong></div>
                    <a href={telegramUrl} target="_blank" rel="noreferrer" className="service-link">Discuss this service <ArrowRight size={15} /></a>
                  </article>
                )
              })}
            </div>
            <p className="pricing-note">Starting prices cover a basic scope in UZS. Hosting, domain and paid API fees are separate. The final quote depends on features and timeline.</p>
          </div>
        </section>

        <section className="section about-section section-anchor" id="about">
          <div className="container about-layout">
            <div>
              <SectionTitle eyebrow="A LITTLE ABOUT ME" title="Curiosity turns into code." />
              <p className="about-lead">I&apos;m a student developer from Khorezm, Uzbekistan, interested in backend engineering and Artificial Intelligence.</p>
              <p className="about-copy">I enjoy taking an idea, understanding the real problem behind it and building a practical digital solution. My projects explore business systems, education, mobility and cultural tourism. I&apos;m continuously learning through hands-on development and experimentation.</p>
              <a href={profile.github} target="_blank" rel="noreferrer" className="text-link">Explore my GitHub <ArrowUpRight size={15} /></a>
            </div>
            <div className="about-facts">
              <div className="fact-card"><span className="fact-icon"><BriefcaseBusiness /></span><small>FOCUS</small><strong>Backend & Full-Stack</strong></div>
              <div className="fact-card"><span className="fact-icon"><BrainCircuit /></span><small>INTEREST</small><strong>AI / Machine Learning</strong></div>
              <div className="fact-card"><span className="fact-icon"><Globe2 /></span><small>LOCATION</small><strong>Khorezm, Uzbekistan</strong></div>
              <div className="fact-card"><span className="fact-icon"><Sparkles /></span><small>ENGLISH</small><strong>B2 · Multilevel Certificate</strong></div>
            </div>
          </div>
        </section>

        <section className="section skills-section">
          <div className="container">
            <SectionTitle eyebrow="MY TOOLKIT" title="Technologies I work with." description="Tools and technologies used across my projects and learning." />
            <div className="skills-grid">
              {skills.map((skill) => {
                const Icon = skill.icon
                return <article className="skill-card" key={skill.title}><div className="skill-heading"><span><Icon size={19} /></span><h3>{skill.title}</h3></div><div className="skill-tags">{skill.items.map((item) => <span key={item}>{item}</span>)}</div></article>
              })}
            </div>
          </div>
        </section>

        <section className="contact-section section-anchor" id="contact">
          <div className="container contact-panel">
            <div className="contact-orb" />
            <div className="contact-content">
              <span className="eyebrow"><span className="eyebrow-line" /> HAVE A PROJECT IN MIND?</span>
              <h2>Let&apos;s build something<br /><span>useful together.</span></h2>
              <p>Tell me what you&apos;re working on. We can discuss your idea, requirements and a realistic next step.</p>
              <div className="contact-actions">
                <a className="button button-primary" href={telegramUrl} target="_blank" rel="noreferrer"><Send size={17} /> Message me on Telegram <ArrowUpRight size={16} /></a>
                <button className="button button-ghost" onClick={copyEmail}><Mail size={17} /> {copied ? 'Email copied' : 'Copy email'} {copied ? <Check size={16} /> : <ArrowUpRight size={16} />}</button>
              </div>
            </div>
            <div className="contact-side">
              <div className="contact-detail"><span>TELEGRAM</span><a href={profile.telegram} target="_blank" rel="noreferrer">@shakh_developerr <ArrowUpRight size={14} /></a></div>
              <div className="contact-detail"><span>EMAIL</span><a href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={14} /></a></div>
              <div className="contact-detail"><span>GITHUB</span><a href={profile.github} target="_blank" rel="noreferrer">Shohruh5679 <ArrowUpRight size={14} /></a></div>
              <div className="contact-detail"><span>LOCATION</span><strong>Khorezm, Uzbekistan</strong></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand" href="#home"><span className="brand-mark">S<span>.</span></span><span>SHOHRUH<span className="brand-muted">.DEV</span></span></a>
          <p>Designed & built by Shohruh Yovbosarov · {new Date().getFullYear()}</p>
          <div className="footer-links"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><a href={profile.telegram} target="_blank" rel="noreferrer" aria-label="Telegram"><Send size={17} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><ExternalLink size={17} /></a></div>
        </div>
      </footer>
    </div>
  )
}

export default App
