// ─────────────────────────────────────────────────────────────
// Single source of truth for the whole site. Edit this file only.
// Anything set to null is simply hidden until you fill it in.
// ─────────────────────────────────────────────────────────────
export const site = {
  name: 'Anand Krishna K',
  alias: 'Raiden',
  artwork: 'img/raiden-glass.webp',
  title: 'AI Researcher | Software Developer',
  status: 'Undergraduate student',
  location: 'Kerala, India',
  email: 'anandkrishna1900@gmail.com',
  github: 'raiden6767',
  linkedin: 'https://www.linkedin.com/in/anand-krishna-k-980a4322a/',
  x: 'https://x.com/AnandKrishnaK1',
  // Put a real PDF in /public (e.g. 'resume.pdf') and set it here to offer a file download.
  // While null, "Résumé" opens a print-ready page built from this file (Save as PDF).
  resumeFile: null,
  // Optional: a Formspree/Basin-style endpoint. While null, the form opens your email app.
  formEndpoint: null,
  headline: 'Building intelligent systems. Engineering meaningful solutions.',
  roles: ['AI Researcher', 'Software Developer', 'Full-stack development enthusiast', 'Technology innovator'],
  intro:
    "I'm a software developer and AI researcher who builds intelligent, secure and practical software. My interests span artificial intelligence, cybersecurity, financial technology, backend engineering and application development.",
  footer: 'Designed and built with curiosity, creativity, and code.',
}

export const about = [
  'I am a Bachelor of Computer Applications (Honours) student at Chinmaya College of Arts, Commerce & Science, affiliated with Mahatma Gandhi University.',
  'My passion lies at the intersection of artificial intelligence and software engineering. I enjoy exploring complex technical concepts and turning them into working applications that solve meaningful problems.',
  'As an AI researcher at Piree.ai I have worked on practical AI applications: persistent conversation memory, document-based question answering, backend development and software testing.',
  'Outside work I independently explore cybersecurity, financial technology, neural networks, cross-platform applications and privacy-focused software.',
  'I am also a member of my college football team, which has taught me teamwork, discipline, adaptability and communication.',
]

export const objective =
  'My goal is a career in software engineering and artificial intelligence, contributing to products that pair technical excellence with real-world use. I am especially interested in AI engineering, backend development, software engineering, cybersecurity and financial technology.'

export const philosophy = [
  'Technology should not exist simply because it can be built. It should be purposeful, accessible, secure, and capable of improving how people interact with the world.',
  'The best way to learn is to build, experiment, find the mistakes, and keep improving.',
]

export const experience = [
  {
    role: 'AI Researcher',
    org: 'Piree.ai',
    dates: null, // add e.g. 'Jan 2026 – Present' when you want it shown
    summary: 'Worked on AI applications and backend software in an AI-startup environment.',
    points: [
      'Developed Python-based backend functionality.',
      'Worked on persistent conversational memory systems.',
      'Contributed to document-based question-answering functionality.',
      'Worked on authentication mechanisms and activity logging.',
      'Contributed to automated software testing.',
      'Explored practical applications of AI and worked on the functionality and reliability of AI-powered applications.',
    ],
    tags: ['Python', 'Artificial Intelligence', 'Backend Development', 'Conversational AI', 'Authentication', 'Document Q&A', 'Automated Testing', 'AI Memory Systems'],
  },
]

export const education = {
  degree: 'Bachelor of Computer Applications (Honours)',
  school: 'Chinmaya College of Arts, Commerce & Science',
  university: 'Mahatma Gandhi University',
  cgpa: '7.79 / 10 through Semester 5',
  status: 'Currently pursuing',
  interests: ['Artificial Intelligence', 'Software Engineering', 'Computer Applications', 'Database Management', 'Web Development', 'Cybersecurity', 'Programming', 'Data Analysis'],
}

// `icon` maps to a simple-icons export in src/icons.js; items without one render as text chips.
export const skills = [
  { group: 'Programming languages', items: [
    { name: 'Python', icon: 'python' }, { name: 'Rust', icon: 'rust' }, { name: 'Java', icon: 'java' },
    { name: 'JavaScript', icon: 'javascript' }, { name: 'C', icon: 'c' }, { name: 'PHP', icon: 'php' },
    { name: 'R', icon: 'r' }, { name: 'HTML5', icon: 'html5' }, { name: 'CSS3', icon: 'css' } ] },
  { group: 'Frameworks & technologies', items: [
    { name: 'Flask', icon: 'flask' }, { name: 'Tauri', icon: 'tauri' }, { name: 'Android development', icon: 'android' },
    { name: 'REST API concepts' }, { name: 'Backend development' }, { name: 'Cross-platform development' } ] },
  { group: 'Databases', items: [ { name: 'PostgreSQL', icon: 'postgresql' }, { name: 'SQLite', icon: 'sqlite' } ] },
  { group: 'Artificial intelligence', items: [
    { name: 'Generative AI' }, { name: 'Large language models' }, { name: 'Conversational AI' }, { name: 'Persistent AI memory' },
    { name: 'Document question answering' }, { name: 'Neural networks' }, { name: 'AI ethics' }, { name: 'Responsible AI' }, { name: 'AI-assisted software development' } ] },
  { group: 'Cybersecurity', items: [
    { name: 'Threat detection' }, { name: 'Privacy-focused software' }, { name: 'Cryptography concepts' },
    { name: 'Secure application development' }, { name: 'Authentication systems' }, { name: 'Security testing' }, { name: 'Fuzz testing' } ] },
  { group: 'Development tools', items: [
    { name: 'Git', icon: 'git' }, { name: 'GitHub', icon: 'github' }, { name: 'GitHub Actions', icon: 'githubactions' },
    { name: 'Claude Code', icon: 'claude' }, { name: 'OpenAI Codex', icon: 'openai' }, { name: 'Google Antigravity' },
    { name: 'npm', icon: 'npm' }, { name: 'CI/CD workflows' }, { name: 'Automated testing' } ] },
]

// Exactly as listed on LinkedIn. `url` is the verification link: add it and a "Verify" link appears.
// `image` is an optional certificate image in /public/img.
export const certifications = [
  { title: 'Grok Bot for Marketing', issuer: 'SpaceX Super Intelligence', issued: 'Dec 2026', credentialId: '203047745', skills: ['Marketing'], url: 'https://www.credential.net/c1c50b60-4159-4427-8e56-767b89802698', image: null },
  { title: 'Directing Agents', issuer: 'SpaceX Super Intelligence', issued: 'Dec 2026', credentialId: '203046244', skills: ['Artificial Intelligence (AI)'], url: 'https://www.credential.net/46c73391-d7a3-4fa3-9755-dafccd8917bb', image: null },
  { title: 'Fundamentals of Predictive Project Management', issuer: 'Project Management Institute', issued: 'Dec 2026', credentialId: null, skills: ['Project Management'], url: 'https://www.credly.com/badges/c70384ad-a220-4c36-a376-e18915a6d042/linked_in_profile', image: null },
  { title: 'Deploying and Evaluating GenAI Apps with MongoDB', issuer: 'MongoDB', issued: 'Dec 2026', credentialId: null, skills: ['MongoDB', 'Artificial Intelligence (AI)'], url: 'https://www.credly.com/badges/36798b1f-59aa-41ae-8b9a-13c2ff6a8a32/linked_in_profile', image: null },
  { title: 'Ethics of AI', issuer: 'University of Helsinki', issued: 'Dec 2026', credentialId: null, skills: ['Artificial Intelligence (AI)', 'AI ethics'], url: null, image: null },
  { title: 'AI Literacy', issuer: 'IBM SkillsBuild', issued: 'Dec 2026', credentialId: null, skills: ['Artificial Intelligence (AI)'], url: 'https://www.credly.com/badges/097b7531-cb45-4ee5-b164-b136a7c0dd4e/linked_in_profile', image: null },
  { title: 'Getting Started with Generative AI', issuer: 'IBM SkillsBuild', issued: 'Dec 2026', credentialId: null, skills: [], url: 'https://www.credly.com/badges/a3f1490d-c5ea-4bf4-8ca4-6c0051c190a9/linked_in_profile', image: null },
]

export const interests = [
  'Artificial intelligence', 'Generative AI', 'Large language models', 'AI memory systems', 'Neural networks', 'Responsible AI', 'AI ethics',
  'Cybersecurity', 'Privacy-preserving technology', 'Cryptography', 'Financial technology', 'Algorithmic trading concepts', 'Financial market simulations',
  'Full-stack development', 'Backend engineering', 'Cross-platform applications', 'Open-source software', 'Software architecture',
]

export const extracurricular = {
  title: 'College football team',
  text: 'Active participant in my college football team.',
  skills: ['Teamwork', 'Leadership', 'Communication', 'Discipline', 'Strategic thinking', 'Adaptability', 'Time management', 'Performing under pressure'],
}

// Order reflects relevance to AI research and software engineering, then project depth.
// Set repo only for projects whose repository can be linked publicly.
export const projects = [
  {
    slug: 'privcord', repo: 'PrivCord', name: 'PrivCord', featured: true,
    tagline: 'End-to-end encrypted peer-to-peer messenger for Android, Windows and Linux.',
    category: ['Cybersecurity', 'Apps'],
    tech: ['Rust', 'TypeScript', 'Kotlin', 'Tauri', 'WebRTC'],
    status: 'Active · not yet independently audited',
    site: 'https://raiden6767.github.io/PrivCord/',
    resources: [
      { label: 'Architecture', url: 'https://raiden6767.github.io/PrivCord/architecture/' },
      { label: 'Self-hosting guide', url: 'https://raiden6767.github.io/PrivCord/server/' },
      { label: 'Downloads', url: 'https://github.com/raiden6767/PrivCord/releases' },
    ],
    image: 'img/privcord.webp', imageAlt: 'PrivCord desktop app showing an encrypted group chat in the dark theme',
    summary: 'A messenger with no phone number or email sign-up. Friends are added with a QR code or six words, and messages travel device to device over WebRTC, with optional self-hosted relays for offline delivery. The apps share a Rust messaging engine.',
    highlights: [
      'Post-quantum hybrid handshake (ML-KEM-768 with P-256) for one-to-one chats.',
      'Multi-device accounts that sync without a central server; the account key stays on the first device.',
      'Groups of up to 10, file transfer up to 50 MB, scheduled messages and passphrase-locked backups.',
      'Experimental Bluetooth mesh on Android for messaging without internet (tested in simulation only, per the README).',
      'App lock with Windows Hello and Android biometrics; 16 built-in themes.',
      'Rust engine, Android and desktop apps, Windows installer, shared test vectors, fuzzing and cross-platform CI.',
    ],
    note: 'The README keeps an explicit table of what is and is not tested (for example, Bluetooth and Android groups are not yet verified on real hardware) and states the project has not been independently audited.',
  },
  {
    slug: "piree", name: "Piree",
    tagline: "AI workspace with persistent conversation memory, document retrieval and task automation.",
    category: ["Artificial Intelligence"], tech: ["Python", "FastAPI", "Next.js"], status: "Private repository",
  },
  {
    slug: 'flymind', repo: 'neuronactivation', name: 'FlyMind', featured: true,
    tagline: 'Connectome-based artificial fly: real fruit-fly brain wiring driving a simulated agent.',
    category: ['Artificial Intelligence'],
    tech: ['Python', 'NumPy'],
    status: 'Research in progress',
    summary: 'A research-oriented computational neuroscience project that uses real Drosophila melanogaster connectome data (Janelia FlyEM Hemibrain) to build a biologically grounded agent that learns to navigate a virtual arena. The README separates empirical biology from modelling assumptions and engineering components.',
    highlights: [
      'Synapse-level graph from published electron-microscopy reconstructions; rate-based and leaky integrate-and-fire dynamics.',
      'Local plasticity hypotheses (Hebbian, STDP, reward-modulated) with no global backpropagation in the primary model.',
      'Baselines (random walk, MLP/RL) and ablation controls (shuffled weights, randomised graph, lesions).',
      'A synchronized viewer shows movement in the 2D arena alongside neural activation. Simplified visual inputs drive ring-neuron currents, and premotor activity maps to movement and turns.',
      'Reproducible experiment runs, figures and tests are kept in the repository.',
    ],
    note: 'It is an experiment in whether biological wiring helps. The repository makes no claim of matching real fly behaviour.',
  },
  {
    slug: 'finos', repo: 'FinOS', name: 'FinOS', featured: true,
    tagline: 'Paper-trading terminal for learning markets without risking real money.',
    category: ['FinTech'],
    tech: ['Python', 'Flask', 'SQLite', 'JavaScript'],
    status: 'In development',
    summary: 'Each account opens with $10,000 in virtual USD to trade 107 synthetic instruments across stocks, ETFs, mutual funds, bonds, forex, crypto and commodity futures, plus fictional IPOs. Prices follow a fixed, offline synthetic scenario; there is no live feed or broker connection.',
    highlights: [
      'Market, limit, stop and stop-limit orders; bracket, OCO and trailing orders; IOC and FOK on a simulated order book.',
      'Short selling with margin and long/spread options priced with Black-Scholes.',
      'Balanced cash journals, FIFO lot accounting, simulated fees and settlement rules, reconciled by a built-in command.',
      'Charts with SMA, EMA, Bollinger and other indicators, a historical replay mode, equity curve, drawdown and Sharpe analytics, and a leaderboard.',
      'The simulator uses four predefined market sessions. Display ticks animate the terminal, while order fills use the current session price.',
      'Trading state persists in SQLite. The repository includes a test suite, database migrations and a Windows launcher.',
    ],
    note: 'AI mentoring is not built. The README describes it as a possible future, optional integration.',
  },
  {
    slug: "enterprise-control-plane", name: "Enterprise Control Plane",
    tagline: "Desktop workspace for reviewing infrastructure inventory, alerts, findings and audit evidence in one place.",
    category: ["Developer Tools"], tech: ["Go", "C#", "PostgreSQL"], status: "Private repository",
  },
  {
    slug: "failurelab", name: "FailureLab",
    tagline: "Simulates service failures and replays repeatable scenarios to check whether a system recovers as expected.",
    category: ["Developer Tools"], tech: ["Go"], status: "Private repository",
  },
  {
    slug: "scope", name: "Scope",
    tagline: "Maps infrastructure dependencies and shows which services could be affected by a proposed change.",
    category: ["Developer Tools"], tech: ["Go", "PostgreSQL"], status: "Private repository",
  },
  {
    slug: 'universal-text-parser', repo: 'textparser', name: 'Universal Text Parser', featured: false,
    tagline: 'Local natural-language command parser for Python, with no LLM or cloud API.',
    category: ['Artificial Intelligence', 'Developer Tools'],
    tech: ['Python'],
    status: 'Built',
    summary: 'A deterministic intent-matching pipeline (exact, alias, fuzzy and optional TF-IDF) with entity extraction, compound-command parsing, a query generator for database filters and an agent bridge that exports tool-calling schemas.',
    highlights: ['Strict thresholds to avoid false positives.', 'Exports registered intents as OpenAI, Anthropic and LangChain tool schemas, and produces structured filters for SQL, MongoDB and Elasticsearch.', 'Examples, tests and benchmarks are included.'],
    note: null,
  },
  {
    slug: "content-moderation-api", name: "Content Moderation API",
    tagline: "Self-hosted API that checks images, GIFs and videos for explicit content and returns a moderation decision.",
    category: ["Artificial Intelligence"], tech: ["ONNX Runtime"], status: "Private repository",
  },
  {
    slug: 'evenbetterdiscord', repo: 'EvenBetterDiscord', name: 'EvenBetterDiscord', featured: false,
    tagline: 'Rust-first, sandboxed plugin and theme platform built around a replaceable client adapter.',
    category: ['Developer Tools'],
    tech: ['Rust', 'WebAssembly'],
    status: 'Foundation built',
    summary: 'A Rust workspace with a capability-gated adapter manager, WASM plugin runtime with fuel and memory limits, theme validation, and a local marketplace with SHA-256 integrity checks and Ed25519 publisher signatures. It runs against an offline mock client; Discord integration is intentionally disabled.',
    highlights: ['Plugin manifests with explicit permission grants.', 'Native egui desktop window and a CLI with self-check and diagnostics.', 'Publisher tools generate signing keys and pack signed plugins. An adapter conformance check exercises the client interface against a deterministic mock.', 'Format, lint, MSRV and test CI on Linux, Windows and macOS.'],
    note: 'The README states plainly that this is a working foundation, not a claim of Discord compatibility.',
  },
  {
    slug: 'deal-analysis', repo: 'dealanalysis', name: 'M&A Deal Analysis & Optimization Engine', featured: false,
    tagline: 'Models valuation, financing and accretion/dilution for acquisitions, then searches for the best structure.',
    category: ['FinTech'],
    tech: ['Python', 'Jupyter'],
    status: 'Built',
    summary: 'Integrates multi-year financial statement modelling, DCF and trading comparables, a sources-and-uses financing engine, pro-forma accretion/dilution with phased synergies, and an optimisation engine scanning premium, leverage, rate and synergy scenarios against credit and dilution constraints.',
    highlights: ['Generates charts, tables and reports from the model.', 'Includes notebooks and a pytest suite.'],
    note: 'Case data is illustrative; this is a modelling project, not investment advice.',
  },
  {
    slug: 'valuation-engine', repo: 'valuationengine', name: 'Valuation & M&A Analysis Engine', featured: false,
    tagline: 'Excel-style investment-banking valuation, rebuilt as an auditable Python toolkit.',
    category: ['FinTech'],
    tech: ['Python', 'Jupyter'],
    status: 'Built',
    summary: 'Builds five-year projections, a DCF valuation, comparable-company analysis and EPS accretion/dilution for a hypothetical acquisition. Uses Apple Inc. as a case study with financials from SEC 10-K filings (FY2020–FY2024).',
    highlights: ['Explicit formulas in code for auditability and reproducibility.', 'Unit tests check identities such as sources equal uses.', 'Notebooks walk through each module.'],
    note: null,
  },
  {
    slug: "recovery-ledger", name: "Recovery Ledger",
    tagline: "Verifies that PostgreSQL backups can be restored, checks data integrity and records signed recovery evidence.",
    category: ["Developer Tools"], tech: ["Python", "PostgreSQL", "Docker"], status: "Private repository",
  },
  {
    slug: "costsignal", name: "CostSignal",
    tagline: "Windows app for reviewing AWS spending anomalies, forecasting budgets and identifying potentially idle resources.",
    category: ["FinTech"], tech: ["C#", "WPF"], status: "Private repository",
  },
  {
    slug: "machine-identity-governance", name: "Machine Identity Governance",
    tagline: "Inventories service identities, flags credential risks and routes remediation to owners.",
    category: ["Cybersecurity"], tech: ["C#", "WPF"], status: "Private repository",
  },
  {
    slug: "governance", name: "Governance",
    tagline: "Evaluates audit evidence against versioned rules and produces signed records that reviewers can verify.",
    category: ["Developer Tools"], tech: ["Python", "Flask"], status: "Private repository",
  },
  {
    slug: "supply-chain-risk", name: "Supply Chain Risk",
    tagline: "Links software bills of materials and advisories to deployed Kubernetes workloads to support release decisions.",
    category: ["Cybersecurity"], tech: ["Kubernetes"], status: "Private repository",
  },
  {
    slug: "data-lineage", name: "Data Lineage & Change Impact",
    tagline: "Traces dbt and OpenLineage dependencies to identify datasets that a schema change could affect.",
    category: ["Developer Tools"], tech: ["Python", "dbt"], status: "Private repository",
  },
  {
    slug: "network-segmentation-verification", name: "Network Segmentation Verification",
    tagline: "Checks whether an AWS network policy snapshot permits a specific connection and records the evidence.",
    category: ["Cybersecurity"], tech: ["Python", "AWS"], status: "Private repository",
  },
  {
    slug: 'payrollpro', repo: 'salary', name: 'PayrollPro', featured: false,
    tagline: 'Native desktop payroll manager with LAN auto-discovery and sync.',
    category: ['Apps'],
    tech: ['Python', 'PyQt6', 'SQLite', 'Flask'],
    status: 'Built · v2.1.0',
    summary: 'A PyQt6 desktop app with attendance-based salary calculation, bulk PDF payslips, Excel/CSV import, rolling database backups, and a LAN engine that elects a host and syncs a SQLite database to other machines over a Flask API.',
    highlights: ['Smart payroll engine covering categories, allowances and deductions.', 'Automated backup and recovery.', 'Bulk PDF payslip generation with fpdf2, plus roster and attendance imports from Excel and CSV.', 'UDP broadcasts discover nearby instances. The first instance hosts the database and subsequent instances connect over the LAN.'],
    note: null,
  },
  {
    slug: "discord-economy-bot", name: "Discord Economy Bot",
    tagline: "Adds a virtual economy to Discord servers with rewards, shops, trading, quests and mini-games.",
    category: ["Apps"], tech: ["Python", "discord.py"], status: "Private repository",
  },
  {
    slug: "tsundere-simulator", name: "Tsundere Simulator",
    tagline: "Java desktop visual novel with branching chapters, saved progress and fallback graphics when assets are missing.",
    category: ["Apps"], tech: ["Java", "Swing"], status: "Private repository",
  },
  {
    slug: "portfolio", repo: "raiden6767", name: "Portfolio Website",
    tagline: "React portfolio with project pages, a printable r\u00e9sum\u00e9 and repository snapshots.",
    category: ["Apps"], tech: ["React", "Vite", "JavaScript"], status: "Active site",
  },
  {
    slug: 'batter', repo: 'Batter', name: 'Battery Inspector', featured: false,
    tagline: 'Android app with a background monitoring service, built into an APK by CI.',
    category: ['Apps'],
    tech: ['Java', 'Gradle', 'GitHub Actions'],
    status: 'Early version · v1.0',
    summary: 'A small Android application (package com.batter.inspector, targeting Android 15) with a main activity and a monitoring service. A GitHub Actions workflow builds the debug APK and runs unit tests on every push.',
    highlights: ['Automated APK build workflow.'],
    note: 'The repository has no README yet, so this description comes from its code and CI configuration.',
  },
  {
    slug: 'whatsapp-username-checker', repo: 'usernsiperwhatsapp', name: 'WhatsApp Username Checker', featured: false,
    tagline: 'ADB-driven automation that checks username availability on a connected Android phone.',
    category: ['Developer Tools'],
    tech: ['Python', 'ADB'],
    status: 'Built',
    summary: 'A Python-standard-library tool that drives the WhatsApp UI over a persistent ADB shell, with several generation modes, a live terminal dashboard, throttling intervals, checkpointing and de-duplication.',
    highlights: ['No root, modified APKs or third-party dependencies.', 'Resumable runs with persisted state.'],
    note: null,
    hidden: false, // set true to remove it from the site
  },
  {
    slug: "privcord-prototype", name: "PrivCord Prototype",
    tagline: "Earlier version of PrivCord that explored QR pairing, encrypted direct messaging and experimental Bluetooth messaging.",
    category: ["Apps"], tech: ["Rust"], status: "Private repository",
  },
  {
    slug: "content-moderation-api-prototype", name: "Content Moderation API Prototype",
    tagline: "Earlier version of the local media scanner with allow, review and block decisions for moderation tools.",
    category: ["Artificial Intelligence"], tech: ["ONNX Runtime"], status: "Private repository",
  },
  {
    slug: "discord-message-cleanup", name: "Discord Message Cleanup",
    tagline: "Utility that automates bulk deletion of Discord messages.",
    category: ["Developer Tools"], tech: ["Python", "JavaScript"], status: "Private repository",
  },
  {
    slug: "sharex-fork", repo: "ShareX", name: "ShareX Fork",
    tagline: "Personal fork of ShareX, the open-source Windows tool for screen capture, recording and file sharing.",
    category: ["Apps"], tech: ["C#"], status: "Public fork",
  },
]

export const projectFilters = {
  category: [...new Set(projects.flatMap((p) => p.category))],
  // only technologies used by 2+ projects, so the filter stays short
  tech: [...new Set(projects.flatMap((p) => p.tech))].filter((t) => projects.filter((p) => p.tech.includes(t)).length > 1),
}
