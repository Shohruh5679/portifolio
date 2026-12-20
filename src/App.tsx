import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BriefcaseBusiness,
  Check, Code2, ExternalLink, Github, Globe2, Mail,
  Menu, Send, Server, Sparkles, X, Zap, BrainCircuit, Smartphone
} from 'lucide-react'
import { projects, services, type Project } from './data/projects'
import { caseStudies } from './data/caseStudies'
import { formatPrice, messages, projectTranslations, serviceTranslations, type Language } from './i18n'

const profile = {
  name: 'Shohruh Yovbosarov',
  email: 'yovbosarovshohruh1@gmail.com',
  telegram: 'https://t.me/shakh_developerr',
  github: 'https://github.com/Shohruh5679',
  linkedin: 'https://www.linkedin.com/in/shohruh-yovbosarov-282583397/',
}

const navHrefs = ['#home', '#projects', '#services', '#about', '#contact']
const languages: Language[] = ['en', 'uz', 'ru']
const filters = ['All', 'Backend', 'Frontend', 'Mobile', 'AI / ML', 'Telegram'] as const
type Filter = typeof filters[number]

function initialLanguage(): Language {
  try {
    const saved = localStorage.getItem('portfolio-language')
    if (saved === 'en' || saved === 'uz' || saved === 'ru') return saved
  } catch { /* Storage may be unavailable in private browsing. */ }
  const browserLanguage = navigator.language.split('-')[0]
  return browserLanguage === 'uz' || browserLanguage === 'ru' ? browserLanguage : 'en'
}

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

function ProjectArtwork({ project, category, index }: { project: Project; category: string; index: number }) {
  const Icon = project.icon
  return (
    <div className={`project-art art-${index % 5}`} aria-hidden="true">
      <div className="art-top"><span /><span /><span /><small>{category}</small></div>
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

function ProjectCard({ project, index, language }: { project: Project; index: number; language: Language }) {
  const translated = language === 'en' ? undefined : projectTranslations[language][project.id]
  const caseStudy = caseStudies[project.id]?.[language]
  const labels = messages[language].projects
  return (
    <article className="project-card">
      {project.image && caseStudy?.imageAlt ? (
        <figure className={`project-preview${project.image.variant === 'portrait' ? ' project-preview-portrait' : ''}`}>
          <a href={project.image.src} target="_blank" rel="noreferrer" aria-label={caseStudy.imageAlt}>
            <img src={project.image.src} alt={caseStudy.imageAlt} loading="lazy" decoding="async" />
          </a>
          <figcaption>{caseStudy.imageCaption}</figcaption>
        </figure>
      ) : <ProjectArtwork project={project} category={translated?.category ?? project.category} index={index} />}
      <div className="project-content">
        <div className="project-meta">
          <span>{translated?.category ?? project.category}</span>
          <span className={`status status-${project.statusTone}`}>{translated?.status ?? project.status}</span>
        </div>
        <h3>{translated?.title ?? project.title}</h3>
        <p>{translated?.description ?? project.description}</p>
        <div className="tag-list">
          {project.stack.map((item) => <span key={item}>{item}</span>)}
        </div>
        <div className="project-links">
          {project.demoUrl && <a className="text-link" href={project.demoUrl} target="_blank" rel="noreferrer">{labels.demo} <ArrowUpRight size={15} /></a>}
          <a className="text-link" href={project.url} target="_blank" rel="noreferrer">
            {labels.repository} <ArrowUpRight size={15} />
          </a>
        </div>
        {caseStudy && (
          <details className="case-study">
            <summary>{labels.caseStudy}</summary>
            <dl>
              <div><dt>{labels.challenge}</dt><dd>{caseStudy.challenge}</dd></div>
              <div><dt>{labels.role}</dt><dd>{caseStudy.role}</dd></div>
              <div><dt>{labels.result}</dt><dd>{caseStudy.result}</dd></div>
            </dl>
          </details>
        )}
      </div>
    </article>
  )
}

function App() {
  const [language, setLanguage] = useState<Language>(initialLanguage)
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState<Filter>('All')
  const [copied, setCopied] = useState(false)
  const t = messages[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.pageTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.pageDescription)
    try { localStorage.setItem('portfolio-language', language) } catch { /* Keep the current selection for this visit. */ }
  }, [language, t])

  useEffect(() => {
    const visual = document.querySelector<HTMLElement>('.hero-visual')
    if (!visual) return
    if (!('IntersectionObserver' in window)) {
      visual.dataset.motion = 'running'
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      visual.dataset.motion = entry.isIntersecting ? 'running' : 'paused'
    })
    observer.observe(visual)
    return () => observer.disconnect()
  }, [])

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
          <a className="brand" href="#home" aria-label={`${profile.name}: ${t.nav[0]}`}>
            <span className="brand-mark">S<span>.</span></span>
            <span>SHOHRUH<span className="brand-muted">.DEV</span></span>
          </a>
          <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`} aria-label={t.navigation}>
            {navHrefs.map((href, index) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{t.nav[index]}</a>
            ))}
            <a className="nav-mobile-cta" href={telegramUrl} target="_blank" rel="noreferrer">
              {t.talk} <ArrowUpRight size={15} />
            </a>
          </nav>
          <div className="nav-actions">
            <div className="language-switcher" role="group" aria-label="Language / Til / Язык">
              {languages.map((option) => (
                <button key={option} type="button" lang={option} aria-label={{ en: 'English', uz: 'O‘zbekcha', ru: 'Русский' }[option]} aria-pressed={language === option} onClick={() => { setLanguage(option); setMenuOpen(false) }}>
                  {option.toUpperCase()}
                </button>
              ))}
            </div>
            <a className="nav-cta" href={telegramUrl} target="_blank" rel="noreferrer">
              {t.talk} <ArrowUpRight size={15} />
            </a>
            <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? t.closeMenu : t.openMenu} aria-expanded={menuOpen}>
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
              <div className="availability"><span className="pulse-dot" /> {t.hero.availability}</div>
              <p className="hero-kicker">{t.hero.greeting} {profile.name.toUpperCase()}</p>
              <h1>{t.hero.headline[0]}<br /><span>{t.hero.headline[1]}</span></h1>
              <p className="hero-description">{t.hero.description}</p>
              <div className="hero-buttons">
                <a className="button button-primary" href="#projects">{t.hero.explore} <ArrowUpRight size={17} /></a>
                <a className="button button-ghost" href={telegramUrl} target="_blank" rel="noreferrer"><Send size={16} /> {t.hero.contact}</a>
              </div>
              <div className="hero-socials">
                <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer"><ExternalLink size={16} /> LinkedIn</a>
                <span><Globe2 size={16} /> {t.location}</span>
              </div>
            </div>
            <div className="hero-visual" aria-label={t.hero.illustration} data-motion="paused">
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
              <div className="floating-card float-top"><span className="float-icon"><Code2 size={17} /></span><span><b>{t.hero.cleanCode}</b><small>{t.hero.builtWithPurpose}</small></span></div>
              <div className="floating-card float-bottom"><span className="float-icon float-icon-green"><Zap size={17} /></span><span><b>{t.hero.problemSolver}</b><small>{t.hero.ideasIntoProducts}</small></span></div>
              <div className="visual-caption">{t.hero.caption}</div>
            </div>
          </div>
          <a href="#projects" className="scroll-cue"><span /> {t.hero.scroll} <ArrowDownRight size={15} /></a>
        </section>

        <section className="section projects-section section-anchor" id="projects">
          <div className="container">
            <SectionTitle eyebrow={t.projects.eyebrow} title={t.projects.title} description={t.projects.description} />
            <div className="filter-row" role="group" aria-label={t.projects.filterLabel}>
              {filters.map((item) => <button key={item} className={filter === item ? 'filter-active' : ''} aria-pressed={filter === item} onClick={() => setFilter(item)}>{t.projects.filters[item]}</button>)}
            </div>
            <div className="projects-grid">
              {visibleProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} language={language} />)}
            </div>
            <div className="github-more"><a className="button button-ghost" href={profile.github} target="_blank" rel="noreferrer">{t.projects.allRepositories} <ArrowUpRight size={16} /></a></div>
          </div>
        </section>

        <section className="section services-section section-anchor" id="services">
          <div className="container">
            <SectionTitle eyebrow={t.services.eyebrow} title={t.services.title} description={t.services.description} />
            <div className="services-grid">
              {services.map((service) => {
                const Icon = service.icon
                const content = language === 'en' ? service : serviceTranslations[language][service.code.slice(0, 2)] ?? service
                return (
                  <article className="service-card" key={service.code}>
                    <div className="service-icon"><Icon size={22} /></div>
                    <div className="service-topline"><span>{content.code}</span><ArrowUpRight size={16} /></div>
                    <h3>{content.title}</h3>
                    <p>{content.description}</p>
                    <ul>{content.features.map((feature) => <li key={feature}><Check size={14} />{feature}</li>)}</ul>
                    <div className="service-price"><small>{t.services.starting}</small><strong>{formatPrice(service.price, language)}</strong></div>
                    <a href={telegramUrl} target="_blank" rel="noreferrer" className="service-link">{t.services.discuss} <ArrowRight size={15} /></a>
                  </article>
                )
              })}
            </div>
            <p className="pricing-note">{t.services.note}</p>
          </div>
        </section>

        <section className="section about-section section-anchor" id="about">
          <div className="container about-layout">
            <div>
              <SectionTitle eyebrow={t.about.eyebrow} title={t.about.title} />
              <p className="about-lead">{t.about.lead}</p>
              <p className="about-copy">{t.about.body}</p>
              <a href={profile.github} target="_blank" rel="noreferrer" className="text-link">{t.about.github} <ArrowUpRight size={15} /></a>
            </div>
            <div className="about-facts">
              <div className="fact-card"><span className="fact-icon"><BriefcaseBusiness /></span><small>{t.about.focus}</small><strong>{t.about.focusValue}</strong></div>
              <div className="fact-card"><span className="fact-icon"><BrainCircuit /></span><small>{t.about.interest}</small><strong>{t.about.interestValue}</strong></div>
              <div className="fact-card"><span className="fact-icon"><Globe2 /></span><small>{t.about.location}</small><strong>{t.location}</strong></div>
              <div className="fact-card"><span className="fact-icon"><Sparkles /></span><small>{t.about.english}</small><strong>{t.about.certificate}</strong></div>
            </div>
          </div>
        </section>

        <section className="section skills-section">
          <div className="container">
            <SectionTitle eyebrow={t.skills.eyebrow} title={t.skills.title} description={t.skills.description} />
            <div className="skills-grid">
              {skills.map((skill, index) => {
                const Icon = skill.icon
                return <article className="skill-card" key={skill.title}><div className="skill-heading"><span><Icon size={19} /></span><h3>{t.skills.categories[index]}</h3></div><div className="skill-tags">{skill.items.map((item) => <span key={item}>{item}</span>)}</div></article>
              })}
            </div>
          </div>
        </section>

        <section className="contact-section section-anchor" id="contact">
          <div className="container contact-panel">
            <div className="contact-orb" />
            <div className="contact-content">
              <span className="eyebrow"><span className="eyebrow-line" /> {t.contact.eyebrow}</span>
              <h2>{t.contact.headline[0]}<br /><span>{t.contact.headline[1]}</span></h2>
              <p>{t.contact.description}</p>
              <div className="contact-actions">
                <a className="button button-primary" href={telegramUrl} target="_blank" rel="noreferrer"><Send size={17} /> {t.contact.telegram} <ArrowUpRight size={16} /></a>
                <button className="button button-ghost" onClick={copyEmail}><Mail size={17} /> {copied ? t.contact.emailCopied : t.contact.copyEmail} {copied ? <Check size={16} /> : <ArrowUpRight size={16} />}</button>
              </div>
            </div>
            <div className="contact-side">
              <div className="contact-detail"><span>TELEGRAM</span><a href={profile.telegram} target="_blank" rel="noreferrer">@shakh_developerr <ArrowUpRight size={14} /></a></div>
              <div className="contact-detail"><span>{t.contact.email}</span><a href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={14} /></a></div>
              <div className="contact-detail"><span>GITHUB</span><a href={profile.github} target="_blank" rel="noreferrer">Shohruh5679 <ArrowUpRight size={14} /></a></div>
              <div className="contact-detail"><span>{t.about.location}</span><strong>{t.location}</strong></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand" href="#home"><span className="brand-mark">S<span>.</span></span><span>SHOHRUH<span className="brand-muted">.DEV</span></span></a>
          <p>{t.footer}{language === 'en' ? ' Shohruh Yovbosarov' : ''} · {new Date().getFullYear()}</p>
          <div className="footer-links"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><a href={profile.telegram} target="_blank" rel="noreferrer" aria-label="Telegram"><Send size={17} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><ExternalLink size={17} /></a></div>
        </div>
      </footer>
    </div>
  )
}

export default App
