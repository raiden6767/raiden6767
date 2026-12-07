import { useEffect, useState } from 'react'
import { site } from './content.js'

const TTL = 10 * 60 * 1000 // 10 min: keeps us well inside GitHub's 60 req/hour unauthenticated limit

async function cached(path) {
  const key = 'gh:' + path
  try {
    const hit = JSON.parse(sessionStorage.getItem(key) || 'null')
    if (hit && Date.now() - hit.t < TTL) return hit.d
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
