import { useEffect, useState } from 'react'
import { site, projects } from './content.js'
import { Hero, About, Experience, Projects, Skills, Education, Certifications, Research, Extracurricular, GithubActivity, Contact, Footer, href } from './sections.jsx'
import { ProjectPage, Resume, NotFound } from './pages.jsx'

const SECTIONS = ['about', 'experience', 'projects', 'skills', 'education', 'certifications', 'interests', 'activities', 'github', 'contact']
const NAV = [['About', 'about'], ['Experience', 'experience'], ['Projects', 'projects'], ['Skills', 'skills'], ['Education', 'education'], ['Certifications', 'certifications'], ['GitHub', 'github'], ['Contact', 'contact']]

// Tiny hash router: '#/', '#/<section>', '#/projects/<slug>', '#/resume'. Works on any static host, under any base path.
function useRoute() {
  const read = () => location.hash.replace(/^#\/?/, '').split('?')[0].replace(/\/$/, '')
  const [path, setPath] = useState(read)
  useEffect(() => { const f = () => setPath(read()); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  return path
}

function useTheme() {
  const [t, setT] = useState(() => document.documentElement.dataset.theme || 'dark')
  useEffect(() => {
    document.documentElement.dataset.theme = t
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', t === 'dark' ? '#08090b' : '#fbfbfc')
    try { localStorage.setItem('theme', t) } catch {}
  }, [t])
  return [t, () => setT(t === 'dark' ? 'light' : 'dark')]
}

const Sun = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
const Moon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>

function Nav({ theme, toggle }) {
  const [open, setOpen] = useState(false)
  useEffect(() => { const f = () => setOpen(false); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  return (
    <div className="nav">
      <div className="wrap nav-in">
        <a className="brand" href={href('')} aria-label={`${site.name}, home`}><span className="mono-mark">{site.monogram}</span><span className="brand-name">{site.name}</span></a>
        <nav id="menu" className={open ? 'open' : ''} aria-label="Primary">
          {NAV.map(([l, id]) => <a key={id} href={href(id)}>{l}</a>)}
        </nav>
        <div className="nav-end">
          <button className="icon-btn" onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>{theme === 'dark' ? <Sun /> : <Moon />}</button>
          <button className="icon-btn menu-btn" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">{open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const path = useRoute()
  const [theme, toggle] = useTheme()
  const isHome = path === '' || SECTIONS.includes(path)
  const [, seg, slug] = path.match(/^(projects)\/([\w-]+)$/) || []
  const resume = path === 'resume'

  useEffect(() => {
    const p = projects.find((x) => x.slug === slug)
    document.title = resume ? `Résumé — ${site.name}` : p ? `${p.name} — ${site.name}` : isHome ? `${site.name} — AI Researcher & Software Developer` : `Page not found — ${site.name}`
  }, [path])

  // Scroll: to the section for '#/<section>', else to the top. Move focus so keyboard/screen-reader users land in the right place.
  useEffect(() => {
    const el = SECTIONS.includes(path) ? document.getElementById(path) : null
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    requestAnimationFrame(() => {
      if (el) { el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); el.querySelector('h2')?.setAttribute('tabindex', '-1'); el.querySelector('h2')?.focus({ preventScroll: true }) }
      else { scrollTo({ top: 0, behavior: 'auto' }); document.getElementById('main')?.focus({ preventScroll: true }) }
    })
  }, [path])

  if (resume) return <Resume />
  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main').focus() }}>Skip to content</a>
      <Nav theme={theme} toggle={toggle} />
      {isHome ? (
        <>
          <Hero />
          <main id="main" tabIndex={-1}>
            <div className="wrap">
              <About /><Experience /><Projects /><Skills /><Education /><Certifications /><Research /><Extracurricular /><GithubActivity /><Contact />
            </div>
          </main>
        </>
      ) : seg ? <div id="main" tabIndex={-1}><ProjectPage slug={slug} /></div> : <NotFound />}
      <Footer />
    </>
  )
}
