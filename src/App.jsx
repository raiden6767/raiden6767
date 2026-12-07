import { useEffect, useState } from 'react'
import { site, projects } from './content.js'
import { Hero, About, Experience, Projects, Skills, Education, Certifications, Research, Extracurricular, Contact, Footer, href } from './sections.jsx'
import { ProjectPage, Resume, NotFound } from './pages.jsx'
import { Arrow } from './ui.jsx'

const sections = [
  { id: 'projects', label: 'Projects', description: "Applications, research and tools", Page: Projects },
  { id: 'experience', label: 'Experience', description: "Applied AI and backend work", Page: Experience },
  { id: 'about', label: 'About', description: "Background and approach", Page: About },
  { id: 'skills', label: 'Skills', description: "Languages, frameworks and tools", Page: Skills },
  { id: 'certifications', label: 'Certifications', description: "Courses and credential links", Page: Certifications },
  { id: 'education', label: 'Education', description: "Degree and areas of study", Page: Education },
  { id: 'interests', label: 'Research interests', description: "Topics I’m exploring", Page: Research },
  { id: 'activities', label: 'Extracurricular', description: "College football and teamwork", Page: Extracurricular },
  { id: 'contact', label: 'Contact', description: "Email and social profiles", Page: Contact },
]
const primary = ['projects', 'experience', 'skills', 'certifications', 'contact']

// Hash routes support direct links on GitHub Pages.
function useRoute() {
  const read = () => {
    const path = location.hash.replace(/^#\/?/, '').split('?')[0].replace(/\/$/, '')
    return path === 'github' ? 'projects' : path
  }
  const [path, setPath] = useState(read)
  useEffect(() => {
    const update = () => setPath(read())
    addEventListener('hashchange', update)
    return () => removeEventListener('hashchange', update)
  }, [])
  return path
}

function Nav({ path }) {
  const [open, setOpen] = useState(false)
  const current = path.split('/')[0]
  return (
    <div className="nav">
      <div className="wrap nav-in">
        <a className="brand" href={href('')} aria-label={site.name + ', home'}>
          <img className="brand-art" src="img/raiden-mark.webp" alt="" width="36" height="36" /><span className="brand-name">{site.name}</span>
        </a>
        <nav id="menu" className={open ? 'open' : ''} aria-label="Primary">
          {sections.filter(({ id }) => primary.includes(id)).map(({ id, label }) => (
            <a key={id} href={href(id)} aria-current={id === current ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <button className="icon-btn menu-btn" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">{open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
        </button>
      </div>
    </div>
  )
}

export default function App() {
  const path = useRoute()
  const section = sections.find(({ id }) => id === path)
  const slug = path.match(/^projects\/([\w-]+)$/)?.[1]
  const resume = path === 'resume'

  useEffect(() => {
    const title = section?.label || (resume ? 'Résumé' : projects.find(p => p.slug === slug && !p.hidden)?.name)
    document.title = path ? (title || 'Page not found') + ' — ' + site.name : site.name + ' — AI Researcher & Software Developer'
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [path, section, slug, resume])

  if (resume) return <Resume />
  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>Skip to content</a>
      <Nav key={'nav-' + path} path={path} />
      <main key={path} id="main" tabIndex={-1}>
        {!path ? (
          <>
            <Hero />
            <nav className="wrap directory" aria-labelledby="directory-title">
              <h2 id="directory-title">Explore the portfolio</h2>
              <ul>
                {sections.map(({ id, label, description }) => (
                  <li key={id}>
                    <a href={href(id)}>
                      <span><strong>{label}</strong><small>{description}</small></span>
                      <Arrow dir="up-right" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </>
        ) : section ? (
          <div className="wrap category-page route-enter">
            <a className="back" href={href('')}><Arrow dir="left" /> Portfolio home</a>
            <section.Page />
          </div>
        ) : slug ? <div className="route-enter"><ProjectPage slug={slug} /></div> : <NotFound />}
      </main>
      <Footer />
    </>
  )
}
