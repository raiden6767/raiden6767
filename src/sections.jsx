import { useMemo, useState } from 'react'
import { site, about, objective, philosophy, experience, education, skills, certifications, interests, extracurricular, projects, projectFilters } from './content.js'
import { useGithub, useRecentCommits, portfolioEvents, ghUser, fmtDate } from './github.js'
import { Icon, Arrow, Reveal, Section, Skeleton, Tag } from './ui.jsx'

export const href = (path) => '#/' + path

export function Hero() {
  const onMove = (e) => {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', e.clientX - r.left + 'px')
    e.currentTarget.style.setProperty('--my', e.clientY - r.top + 'px')
  }
  return (
    <header className="hero" onPointerMove={onMove}>
      <div className="wrap hero-in">
        <p className="hero-role mono">{site.roles.join('  ·  ')}</p>
        <h1>{site.name}</h1>
        <p className="hero-head">{site.headline}</p>
        <p className="hero-intro">{site.intro}</p>
        <div className="cta">
          <a className="btn primary" href={href('projects')}>View projects <Arrow /></a>
          <a className="btn" href={href('contact')}>Get in touch</a>
          <a className="btn ghost" href={site.resumeFile ?? href('resume')} {...(site.resumeFile ? { download: true } : {})}>Résumé</a>
        </div>
        <dl className="facts">
          <div><dt>Alias</dt><dd>{site.alias}</dd></div>
          <div><dt>Location</dt><dd>{site.location}</dd></div>
          <div><dt>Status</dt><dd>{site.status}</dd></div>
          <div><dt>Currently</dt><dd>{experience[0].role}, {experience[0].org}</dd></div>
        </dl>
      </div>
    </header>
  )
}

export function About() {
  return (
    <Section id="about" title="About" lead="Where AI meets software engineering.">
      <div className="prose">{about.map((p, i) => <Reveal as="p" key={i} delay={i * 40}>{p}</Reveal>)}</div>
      <Reveal className="two">
        <div><h3>Career objective</h3><p>{objective}</p></div>
        <div><h3>Philosophy</h3>{philosophy.map((p, i) => <p key={i}>{p}</p>)}</div>
      </Reveal>
    </Section>
  )
}

export function Experience() {
  return (
    <Section id="experience" title="Experience" lead="Applied AI and backend work.">
      {experience.map((e) => (
        <Reveal as="article" className="job" key={e.org}>
          <div className="job-top"><h3>{e.role} <span className="at">at {e.org}</span></h3>{e.dates && <span className="mono muted">{e.dates}</span>}</div>
          <p className="muted">{e.summary}</p>
          <ul className="bullets">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <ul className="tags">{e.tags.map((t) => <Tag key={t}>{t}</Tag>)}</ul>
        </Reveal>
      ))}
    </Section>
  )
}

export function Projects() {
  const [cat, setCat] = useState('All')
  const [tech, setTech] = useState('All')
  const list = useMemo(() => projects.filter((p) => !p.hidden && (cat === 'All' || p.category.includes(cat)) && (tech === 'All' || p.tech.includes(tech))), [cat, tech])
  const Chips = ({ label, options, value, set }) => (
    <div className="chips" role="group" aria-label={label}>
      <span className="chips-label mono">{label}</span>
      {['All', ...options].map((o) => <button key={o} type="button" className="chip" aria-pressed={value === o} onClick={() => set(o)}>{o}</button>)}
    </div>
  )
  return (
    <Section id="projects" title="Projects" lead={`Ordered by relevance to AI research and software engineering. ${projects.filter((p) => !p.hidden).length} in total.`}>
      <Chips label="Category" options={projectFilters.category} value={cat} set={setCat} />
      <Chips label="Technology" options={projectFilters.tech} value={tech} set={setTech} />
      <p className="sr" aria-live="polite">{list.length} projects shown</p>
      <ul className="plist">
        {list.map((p) => (
          <Reveal as="li" key={p.slug}>
            <a className={'prow' + (p.image ? ' has-img' : '')} href={href('projects/' + p.slug)}>
              {p.image && <img className="pshot" src={p.image} alt={p.imageAlt} loading="lazy" width="1280" height="800" />}
              <div className="pmain">
                <div className="ptop"><h3>{p.name}</h3><span className="status">{p.status}</span></div>
                <p className="ptag">{p.tagline}</p>
                <ul className="tags small">{[...p.tech].map((t) => <Tag key={t}>{t}</Tag>)}</ul>
              </div>
              <span className="go" aria-hidden="true"><Arrow dir="up-right" /></span>
            </a>
          </Reveal>
        ))}
      </ul>
      {!list.length && <p className="muted">No project matches both filters. <button className="link" onClick={() => { setCat('All'); setTech('All') }}>Reset filters</button></p>}
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills" title="Technical skills" lead="Grouped by what I use them for. No percentages: skills are listed, not scored.">
      <div className="skgrid">
        {skills.map((g, i) => (
          <Reveal as="div" className="skgroup" key={g.group} delay={(i % 2) * 60}>
            <h3>{g.group}</h3>
            <ul className="skills">
              {g.items.map((s) => <li key={s.name} className={s.icon ? 'sk icon' : 'sk'}><Icon name={s.icon} />{s.name}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <Reveal as="article" className="job">
        <div className="job-top"><h3>{education.degree}</h3><span className="mono muted">{education.status}</span></div>
        <p>{education.school}<br /><span className="muted">{education.university}</span></p>
        <p className="muted">CGPA {education.cgpa}</p>
        <ul className="tags">{education.interests.map((t) => <Tag key={t}>{t}</Tag>)}</ul>
      </Reveal>
    </Section>
  )
}

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications" lead="Additional learning beyond the curriculum, from IBM, the University of Helsinki, MongoDB and others.">
      <ul className="certs">
        {certifications.map((c) => (
          <Reveal as="li" className="cert" key={c.title}>
            {c.image && <img src={c.image} alt={`${c.title} certificate`} loading="lazy" />}
            <div className="cert-main">
              <h3>{c.title}</h3>
              <p className="muted">{c.issuer} · Issued {c.issued}{c.credentialId && <> · <span className="mono">ID {c.credentialId}</span></>}</p>
              {c.skills.length > 0 && <p className="muted small">Skills: {c.skills.join(', ')}</p>}
            </div>
            {c.url ? <a className="btn sm" href={c.url} rel="noopener">Verify <Arrow dir="up-right" /></a> : <span className="pending mono">Verification link pending</span>}
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}

export function Research() {
  return (
    <Section id="interests" title="Research & technology interests">
      <Reveal><ul className="tags big">{interests.map((t) => <Tag key={t}>{t}</Tag>)}</ul></Reveal>
    </Section>
  )
}

export function Extracurricular() {
  return (
    <Section id="activities" title="Extracurricular">
      <Reveal as="article" className="job">
        <h3>{extracurricular.title}</h3>
        <p className="muted">{extracurricular.text}</p>
        <ul className="tags">{extracurricular.skills.map((t) => <Tag key={t}>{t}</Tag>)}</ul>
      </Reveal>
    </Section>
  )
}

function Heatmap({ events }) {
  // Use UTC for both GitHub event dates and calendar cells.
  const { cells, total } = useMemo(() => {
    const counts = {}
    events.forEach((event) => {
      const day = event.created_at.slice(0, 10)
      counts[day] = (counts[day] || 0) + 1
    })
    const today = new Date()
    today.setUTCHours(0, 0, 0, 0)
    const start = new Date(today)
    start.setUTCDate(start.getUTCDate() - 12 * 7 - start.getUTCDay())
    const out = []; let sum = 0
    for (let d = new Date(start); d <= today; d.setUTCDate(d.getUTCDate() + 1)) {
      const k = d.toISOString().slice(0, 10), n = counts[k] || 0; sum += n
      out.push({ k, n })
    }
    return { cells: out, total: sum }
  }, [events])
  const lvl = (n) => (n === 0 ? 0 : n < 3 ? 1 : n < 8 ? 2 : n < 16 ? 3 : 4)
  return (
    <figure className="heat">
      <div className="heat-grid" role="img" aria-label={`${total} sampled public events in the past 13 calendar weeks`}>
        {cells.map((c) => <i key={c.k} className={'l' + lvl(c.n)} title={`${c.n} on ${c.k}`} />)}
      </div>
      <figcaption className="muted small">{total} public events across portfolio repositories within the past 13 calendar weeks, sampled from GitHub’s latest 100 public events.</figcaption>
    </figure>
  )
}

export function GithubActivity() {
  const user = useGithub('users/' + ghUser)
  const repos = useGithub(`users/${ghUser}/repos?per_page=100&sort=pushed`)
  const events = useGithub(`users/${ghUser}/events/public?per_page=100`)
  const own = repos.data?.filter((r) => !r.fork) ?? []
  const stars = own.reduce((a, r) => a + r.stargazers_count, 0)
  const recent = useRecentCommits()
  const failed = user.error || repos.error
  return (
    <Section id="github" title="GitHub activity" lead="Live from the public GitHub API.">
      {failed ? (
        <p className="muted">GitHub data is unavailable right now{(user.error || repos.error) === 'rate-limited' ? ' (rate limit reached)' : ''}. See <a className="link" href={`https://github.com/${ghUser}`}>github.com/{ghUser}</a>.</p>
      ) : (
        <dl className="gstats">
          <div><dt>Public repositories</dt><dd>{user.data ? user.data.public_repos : <Skeleton w="2.5rem" h={28} />}</dd></div>
          <div><dt>Followers</dt><dd>{user.data ? user.data.followers : <Skeleton w="2.5rem" h={28} />}</dd></div>
          <div><dt>Stars on own repositories</dt><dd>{repos.data ? stars : <Skeleton w="2.5rem" h={28} />}</dd></div>
          <div><dt>On GitHub since</dt><dd>{user.data ? new Date(user.data.created_at).getFullYear() : <Skeleton w="3.5rem" h={28} />}</dd></div>
        </dl>
      )}
      <Reveal>{events.loading ? <Skeleton h={120} className="block" /> : events.error ? <p className="muted">Activity graph unavailable.</p> : <Heatmap events={portfolioEvents(events.data)} />}</Reveal>
      <h3 className="subhead">Recent commits</h3>
      <p className="muted small">Commits by {site.name} on the default branches of portfolio repositories.</p>
      {!recent && <p role="status" className="muted">Loading recent commits…</p>}
      {recent?.failedRepos > 0 && <p role="status" className="muted">Commit history is unavailable for {recent.failedRepos} {recent.failedRepos === 1 ? 'repository' : 'repositories'} right now.</p>}
      {recent && !recent.failedRepos && !recent.commits.length && <p className="muted">No public commits found.</p>}
      {recent?.commits.length > 0 && (
        <ul className="feed">
          {recent.commits.map(({ sha, repo, title, date }) => (
            <li key={`${repo}/${sha}`}>
              <span className="mono">{repo}</span>
              <span><a className="link" href={`https://github.com/${ghUser}/${repo}/commit/${sha}`}>{title || sha.slice(0, 7)}</a></span>
              <time className="muted mono" dateTime={date}>{fmtDate(date, { month: 'short', day: 'numeric' })}</time>
            </li>
          ))}
        </ul>
      )}
      <a className="btn sm" href={`https://github.com/${ghUser}`}>Open GitHub profile <Arrow dir="up-right" /></a>
    </Section>
  )
}

export function Contact() {
  const [state, setState] = useState('idle') // idle | sending | sent | error
  async function submit(e) {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    if (f.company) return // honeypot
    if (site.formEndpoint) {
      setState('sending')
      try {
        const r = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(f) })
        setState(r.ok ? 'sent' : 'error'); if (r.ok) e.currentTarget.reset()
      } catch { setState('error') }
    } else {
      const body = `${f.message}\n\n— ${f.name} (${f.email})`
      location.href = `mailto:${site.email}?subject=${encodeURIComponent('Portfolio message from ' + f.name)}&body=${encodeURIComponent(body)}`
      setState('sent')
    }
  }
  return (
    <Section id="contact" title="Let’s build something meaningful." lead="I’m interested in connecting with developers, researchers, recruiters and anyone who cares about technology and innovation.">
      <div className="contact">
        <ul className="clinks">
          <li><a href={`mailto:${site.email}`}><span><small className="muted">Email</small>{site.email}</span><Arrow dir="up-right" /></a></li>
          <li><a href={`https://github.com/${site.github}`}><span><small className="muted">GitHub</small>github.com/{site.github}</span><Arrow dir="up-right" /></a></li>
          <li><a href={site.linkedin}><span><small className="muted">LinkedIn</small>anand-krishna-k</span><Arrow dir="up-right" /></a></li>
        </ul>
        <form onSubmit={submit} noValidate={false}>
          <div className="hp" aria-hidden="true"><label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label></div>
          <label>Name<input name="name" required autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>Message<textarea name="message" rows="5" required minLength="10" /></label>
          <div className="form-foot">
            <button className="btn primary" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'}</button>
            <p className="muted small" role="status">
              {state === 'sent' ? (site.formEndpoint ? 'Thanks, your message was sent.' : 'Your email app should have opened with the message ready to send.') : state === 'error' ? 'Something went wrong. Please email me directly.' : site.formEndpoint ? '' : 'This opens your email app with the message filled in.'}
            </p>
          </div>
        </form>
      </div>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <p>{site.footer}</p>
        <p className="muted">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  )
}
