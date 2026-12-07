import { useEffect, useState } from 'react'
import { site } from './content.js'

export const ghUser = site.github
export const fmtDate = (iso, opts = { month: 'short', year: 'numeric', timeZone: 'UTC' }) =>
  new Date(iso).toLocaleDateString('en', opts)

let snapshot
function loadSnapshot() {
  snapshot ??= fetch(import.meta.env.BASE_URL + 'github-snapshot.json')
    .then(response => response.ok ? response.json() : null)
    .catch(() => null)
  return snapshot
}

export function useRepoSnapshot(repo) {
  const [data, setData] = useState(null)
  useEffect(() => {
    let active = true
    loadSnapshot().then(result => { if (active) setData(result) })
    return () => { active = false }
  }, [])
  const stats = data?.repositories?.[repo]
  return stats ? { ...stats, updated: data.updated } : null
}
