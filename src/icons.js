import { siPython, siRust, siOpenjdk, siJavascript, siC, siPhp, siR, siHtml5, siCss, siFlask, siTauri, siAndroid,
  siPostgresql, siSqlite, siGit, siGithub, siGithubactions, siClaude, siOpenai, siNpm } from 'simple-icons'

const map = { python: siPython, rust: siRust, java: siOpenjdk, javascript: siJavascript, c: siC, php: siPhp, r: siR, html5: siHtml5,
  css: siCss, flask: siFlask, tauri: siTauri, android: siAndroid, postgresql: siPostgresql, sqlite: siSqlite, git: siGit,
  github: siGithub, githubactions: siGithubactions, claude: siClaude, openai: siOpenai, npm: siNpm }

export const iconPath = (key) => map[key]?.path ?? null
