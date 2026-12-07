import { useEffect, useState } from 'react'
import { projects, site } from './content.js'

const TTL = 10 * 60 * 1000
const COMMIT_TTL = 30 * 60 * 1000

async function cached(path, ttl = TTL) {
  const key = 'gh:' + path
  try {
    const hit = JSON.parse(sessionStorage.getItem(key) || 'null')
    if (hit && Date.now() - hit.t < ttl) return hit.d
  } catch {}
  const res = await fetch('https://api.github.com/' + path, { headers: { Accept: 'application/vnd.github+json' } })
  if (!res.ok) throw new Error(res.status === 403 ? 'rate-limited' : 'http-' + res.status)
  const d = await res.json()
  try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d })) } catch {}
  return d
}

// Returns { data, error, loading }. Everything shown comes from the public GitHub API; nothing is invented.
export function useGithub(path) {
  const [s, set] = useState({ data: null, error: null, loading: true })
  useEffect(() => {
    let live = true
    set({ data: null, error: null, loading: true })
    cached(path).then((d) => live && set({ data: d, error: null, loading: false }), (e) => live && set({ data: null, error: e.message, loading: false }))
    return () => { live = false }
  }, [path])
  return s
}

export const ghUser = site.github
export const fmtDate = (iso, opts = { month: 'short', year: 'numeric' }) => new Date(iso).toLocaleDateString('en', opts)

const activityProjects = projects.filter((project) => !project.hidden)
const activityRepos = [...activityProjects.map((project) => project.repo), site.github]
const activityRepoNames = new Set(activityRepos.map((repo) => `${ghUser}/${repo}`.toLowerCase()))
const excludedText = /security[ _-]*agent|threat[ _-]*detection/i

export function portfolioEvents(events) {
  return events.filter((event) => activityRepoNames.has(event.repo?.name?.toLowerCase()))
}

async function loadRecentCommits() {
  const results = await Promise.allSettled(activityRepos.map(async (repo) => {
    const rows = await cached(`repos/${ghUser}/${repo}/commits?author=${ghUser}&per_page=6`, COMMIT_TTL)
    return rows.flatMap(({ sha, commit }) => {
      if (excludedText.test(commit.message) || !commit.author?.date) return []
      return [{ sha, repo, title: commit.message.split('\n')[0], date: commit.author.date }]
    })
  }))
  const commits = results.flatMap((result) => result.status === 'fulfilled' ? result.value : [])
  commits.sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
  return {
    commits: commits.slice(0, 6),
    failedRepos: results.filter((result) => result.status === 'rejected').length,
  }
}

let pendingCommits
export function useRecentCommits() {
  const [result, setResult] = useState(null)
  useEffect(() => {
    let live = true
    pendingCommits ??= loadRecentCommits().finally(() => { pendingCommits = undefined })
    pendingCommits.then((data) => { if (live) setResult(data) })
    return () => { live = false }
  }, [])
  return result
}
