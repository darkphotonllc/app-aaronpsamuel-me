import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import Icon from './components/Icon'
import Account from './components/Account'
import { companyUrl, contactEmail, githubUrl, journey, projects, skills } from './config/site'

const titles: Record<string, string> = {
  '/': 'Site Reliability Engineer',
  '/about': 'About',
  '/projects': 'Projects',
  '/contact': 'Contact',
  '/account': 'Account',
}

function Brand() {
  return <Link className="brand" to="/" aria-label="Aaron Samuel home"><span className="brand-mark" aria-hidden="true">&gt;_</span><span>Aaron Samuel<small>SITE RELIABILITY ENGINEER</small></span></Link>
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => { setMenuOpen(false) }, [location])

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <button ref={menuButton} className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <nav id="primary-navigation" className={menuOpen ? 'navigation is-open' : 'navigation'} aria-label="Main navigation" onKeyDown={(event) => {
          if (event.key === 'Escape') {
            setMenuOpen(false)
            menuButton.current?.focus()
          }
        }}>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/account">Account</NavLink>
          <NavLink to="/contact" className="nav-contact">Contact <Icon name="arrow" /></NavLink>
        </nav>
      </div>
    </header>
  )
}

function RouteEffects() {
  const { pathname } = useLocation()
  useEffect(() => {
    document.title = `Aaron Samuel | ${titles[pathname] ?? 'Page not found'}`
    window.scrollTo(0, 0)
    document.querySelector<HTMLElement>('main')?.focus({ preventScroll: true })
  }, [pathname])
  return null
}

function ProjectGrid() {
  return <div className="card-grid">{projects.map((project) => <a key={project.name} className="card" href={project.url} target="_blank" rel="noopener noreferrer">
    <span className="card-tag">{project.language}</span>
    <h3>{project.name}</h3>
    <p>{project.description}</p>
    <span className="card-link">View on GitHub <Icon name="external" /></span>
  </a>)}</div>
}

function Home() {
  return <>
    <section className="hero container">
      <div>
        <p className="eyebrow">SITE RELIABILITY ENGINEER / NEW YORK CITY</p>
        <h1>Reliable systems.<br /><span>Curious mind.</span></h1>
        <p className="lead">I&apos;m Aaron Samuel. I work where Linux, automation and cloud platforms meet, and I like leaving systems easier to operate than I found them.</p>
        <div className="button-row">
          <Link className="button button-primary" to="/projects">See my projects <Icon name="arrow" /></Link>
          <Link className="button button-quiet" to="/about">About me</Link>
        </div>
      </div>
      <div className="terminal" aria-hidden="true">
        <div className="terminal-bar"><i /><i /><i /><span>~/aaron</span></div>
        <pre><code><b>$</b> whoami{'\n'}aaron{'\n\n'}<b>$</b> cat focus.txt{'\n'}reliability{'\n'}automation{'\n'}platform engineering{'\n\n'}<b>$</b> <em>▍</em></code></pre>
      </div>
    </section>
    <section className="section container" aria-labelledby="projects-title">
      <div className="section-heading"><div><p className="eyebrow">SELECTED WORK</p><h2 id="projects-title">Things I&apos;ve built.</h2></div><Link className="text-link" to="/projects">All projects <Icon name="arrow" /></Link></div>
      <ProjectGrid />
    </section>
  </>
}

function About() {
  return <>
    <section className="page-intro container"><p className="eyebrow">ABOUT</p><h1>Systems first.<br /><span>Then automate.</span></h1><p className="lead">My path started in Linux systems administration, moved through DevOps engineering and led to site reliability engineering. That progression shapes how I work: understand the system, automate deliberately and design for the people who will operate it.</p><p className="lead">I&apos;m also the founder of <a className="inline-link" href={companyUrl}>Darkphoton IT</a>, an independent consulting company.</p></section>
    <section className="section container" aria-labelledby="journey-title"><p className="eyebrow">THE PATH</p><h2 id="journey-title">How I got here.</h2><ol className="journey">{journey.map((step, index) => <li key={step.title}><span className="step-number">0{index + 1} /</span><h3>{step.title}</h3><p>{step.copy}</p></li>)}</ol></section>
    <section className="section container" aria-labelledby="skills-title"><p className="eyebrow">TOOLKIT</p><h2 id="skills-title">What I work with.</h2><div className="skills">{skills.map((group) => <div key={group.title}><h3>{group.title}</h3><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></div>)}</div></section>
  </>
}

function Projects() {
  return <>
    <section className="page-intro container"><p className="eyebrow">PROJECTS</p><h1>Built in the <span>open.</span></h1><p className="lead">A few public repositories. There&apos;s more on <a className="inline-link" href={githubUrl}>GitHub</a>.</p></section>
    <section className="container section" aria-label="Project list"><ProjectGrid /></section>
  </>
}

function Contact() {
  return <section className="page-intro container">
    <p className="eyebrow">CONTACT</p><h1>Say <span>hello.</span></h1>
    <p className="lead">Questions, collaboration or an interesting reliability problem. Email is the best way to reach me.</p>
    <div className="button-row">
      <a className="button button-primary" href={`mailto:${contactEmail}`}>{contactEmail}</a>
      <a className="button button-quiet" href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub <Icon name="external" /></a>
    </div>
    <p className="note">No forms or trackers. Please don&apos;t send passwords, credentials or sensitive data.</p>
  </section>
}

function NotFound() {
  return <section className="page-intro container"><p className="eyebrow">404 / NOT FOUND</p><h1>No such file<br /><span>or directory.</span></h1><p className="lead">The page you&apos;re looking for doesn&apos;t exist.</p><Link className="button button-primary" to="/">Back to home <Icon name="arrow" /></Link></section>
}

function Footer() {
  return <footer className="site-footer"><div className="container footer-inner">
    <span>&copy; {new Date().getFullYear()} Aaron Samuel</span>
    <span className="footer-links"><a href={githubUrl}>GitHub</a><a href={companyUrl}>Darkphoton IT</a><a href={`mailto:${contactEmail}`}>Email</a></span>
  </div></footer>
}

export default function App() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a><RouteEffects /><Header />
    <main id="main" tabIndex={-1}><Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/account" element={<Account />} />
      <Route path="*" element={<NotFound />} />
    </Routes></main><Footer />
  </>
}
