import { writeFile } from 'node:fs/promises'
import { projects, site } from '../src/content.js'

const token = process.env.PORTFOLIO_GITHUB_TOKEN
const headers = {
  Accept: 'application/vnd.github+json',
  ...(token && { Authorization: 'Bearer ' + token }),
}
const publicProjects = projects.filter(project => !project.hidden && project.repo)
const excludedMention = /security[ _-]*agent|threat[ _-]*detection/i

async function fetchGitHub(path) {
  const response = await fetch('https://api.github.com/' + path, {
    headers,
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error('HTTP ' + response.status)
  return response.json()
}

const repositories = {}
// Keep requests sequential so the snapshot avoids bursting against GitHub.
for (const { repo } of publicProjects) {
  const path = 'repos/' + site.github + '/' + repo
  try {
    const info = await fetchGitHub(path)
    if (info.private) continue
    repositories[repo] = { stars: info.stargazers_count, pushed: info.pushed_at, commits: [] }
    const rows = await fetchGitHub(path + '/commits?author=' + site.github + '&per_page=6')
    repositories[repo].commits = rows
      .filter(({ commit }) => commit.author?.date && !excludedMention.test(commit.message))
      .slice(0, 3)
      .map(({ sha, commit }) => ({ sha, title: commit.message.split('\n')[0], date: commit.author.date }))
  } catch (error) {
    console.warn('GitHub snapshot skipped unavailable data for ' + repo + ': ' + error.message)
  }
}
await writeFile(new URL('../dist/github-snapshot.json', import.meta.url), JSON.stringify({
  updated: new Date().toISOString(),
  repositories,
}))
console.log('GitHub snapshot contains ' + Object.keys(repositories).length + ' repositories.')
