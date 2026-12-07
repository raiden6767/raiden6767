import { site, projects, experience, education, skills, certifications } from './content.js'
import { useRepoSnapshot, ghUser, fmtDate } from './github.js'
import { Arrow, Tag } from './ui.jsx'
import { href } from './sections.jsx'

function RepoStats({ repo }) {
  const stats = useRepoSnapshot(repo)
  if (!stats) return null
  const { stars, pushed, commits, updated } = stats
  return (
    <section className="repostats" aria-label="GitHub snapshot">
      <h2>GitHub snapshot</h2>
      <dl className="gstats">
        <div><dt>Stars</dt><dd>{stars}</dd></div>
        <div><dt>Last push</dt><dd>{fmtDate(pushed)}</dd></div>
      </dl>
      {commits.length > 0 && (
        <>
          <h3>Recent commits</h3>
          <ul className="commit-links">
            {commits.map(({ sha, title, date }) => (
              <li key={sha}>
                <a className="link" href={`https://github.com/${ghUser}/${repo}/commit/${sha}`}>{title || sha.slice(0, 7)}</a>
                <time className="muted small" dateTime={date}>{fmtDate(date)}</time>
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="muted small">Updated <time dateTime={updated}>{fmtDate(updated, { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</time></p>
    </section>
  )
}

export function ProjectPage({ slug }) {
  const visible = projects.filter((p) => !p.hidden)
  const i = visible.findIndex((p) => p.slug === slug)
  if (i < 0) return <NotFound />
  const p = visible[i], prev = visible[i - 1], next = visible[i + 1]
  return (
    <article className="wrap page">
      <a className="back" href={href('projects')}><Arrow dir="left" /> All projects</a>
      <p className="status inline">{p.status}</p>
      <h1 className="page-title">{p.name}</h1>
      <p className="hero-head">{p.tagline}</p>
      {(p.repo || p.site) && <div className="cta">
        {p.repo && <a className="btn primary" href={`https://github.com/${ghUser}/${p.repo}`}>View repository <Arrow dir="up-right" /></a>}
        {p.site && <a className="btn" href={p.site}>Project website <Arrow dir="up-right" /></a>}
      </div>}
      {p.image && <img className="pshot big" src={p.image} alt={p.imageAlt} width="1280" height="800" />}
      <div className="detail">
        {(p.summary || p.highlights?.length || p.note) ? <div className="project-overview">
          {p.summary && <><h2>Overview</h2><p>{p.summary}</p></>}
          {p.highlights?.length > 0 && (
            <>
              <h2>What’s in it</h2>
              <ul className="bullets">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            </>
          )}
          {p.note && (<><h2>Worth knowing</h2><p className="note">{p.note}</p></>)}
        </div> : null}
        <aside>
          <h2>Technology</h2>
          <ul className="tags">{p.tech.map((t) => <Tag key={t}>{t}</Tag>)}</ul>
          <h2>Category</h2>
          <ul className="tags">{p.category.map((t) => <Tag key={t}>{t}</Tag>)}</ul>
          {p.resources && (
            <>
              <h2>Project resources</h2>
              <ul className="bullets">
                {p.resources.map(({ label, url }) => <li key={url}><a className="link" href={url}>{label}</a></li>)}
              </ul>
            </>
          )}
          {p.repo && <RepoStats repo={p.repo} />}
        </aside>
      </div>
      <nav className="pager" aria-label="More projects">
        {prev ? <a href={href('projects/' + prev.slug)}><span className="muted small">Previous</span>{prev.name}</a> : <span />}
        {next ? <a className="r" href={href('projects/' + next.slug)}><span className="muted small">Next</span>{next.name}</a> : <span />}
      </nav>
    </article>
  )
}

export function Resume() {
  const job = experience[0]
  return (
    <div className="resume">
      <div className="no-print resume-bar wrap">
        <a className="back" href={href('')}><Arrow dir="left" /> Back to site</a>
        <button className="btn primary" onClick={() => window.print()}>Print or save as PDF</button>
      </div>
      <main className="paper">
        <h1>{site.name}</h1>
        <p className="r-sub">{site.title} · {site.location}</p>
        <p className="r-sub">{site.email} · github.com/{site.github} · {site.linkedin.replace('https://www.', '')}</p>
        <h2>Summary</h2><p>{site.intro}</p>
        <h2>Experience</h2>
        <h3>{job.role}, {job.org}{job.dates ? ` (${job.dates})` : ''}</h3>
        <ul>{job.points.map((x) => <li key={x}>{x}</li>)}</ul>
        <h2>Education</h2>
        <h3>{education.degree}</h3>
        <p>{education.school}, {education.university}. CGPA {education.cgpa}. {education.status}.</p>
        <h2>Projects</h2>
        <ul>{projects.filter((p) => !p.hidden).map((p) => <li key={p.slug}><b>{p.name}</b>: {p.tagline} {p.repo && <span className="r-url">github.com/{ghUser}/{p.repo}</span>}</li>)}</ul>
        <h2>Skills</h2>
        <ul className="r-skills">{skills.map((g) => <li key={g.group}><b>{g.group}:</b> {g.items.map((s) => s.name).join(', ')}</li>)}</ul>
        <h2>Certifications</h2>
        <ul>{certifications.map((c) => <li key={c.title}>{c.title}, {c.issuer} ({c.issued}){c.credentialId ? `, ID ${c.credentialId}` : ''}</li>)}</ul>
      </main>
    </div>
  )
}

export function NotFound() {
  return (
    <div className="wrap page nf">
      <h1 className="page-title">404</h1>
      <p className="hero-head">That page doesn’t exist, or it moved.</p>
      <a className="btn primary" href={href('')}>Back to the portfolio <Arrow /></a>
    </div>
  )
}
