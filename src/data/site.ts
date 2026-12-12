/**
 * Single source of truth for every piece of content on the site.
 * Update this file to update the portfolio — no component edits required.
 *
 * Every number here comes from GitHub (PR counts, repos) or the project's own
 * README. If a link is `null` the UI hides that button instead of faking it.
 */

const env = import.meta.env

/** Returns the env value if it is a real, non-empty string; otherwise null. */
const fromEnv = (value: unknown): string | null =>
  typeof value === 'string' && value.trim().length > 0 ? value.trim() : null

const GH = 'https://github.com/gouravj25551-afk'

export const profile = {
  name: 'Gourav Jain',
  age: 19,
  location: 'Haryana, India',
  role: 'Full-stack developer · AI',
  tagline: 'Full-stack developer who likes owning the whole thing, from the database schema to the deploy.',
  /** Path to a PDF in /public. Set to null to hide the Resume button. */
  resumeUrl: '/Gourav_Jain_Resume.pdf' as string | null,
}

export type SocialLink = { id: string; label: string; href: string | null }

export const socials: SocialLink[] = [
  { id: 'github', label: 'GitHub', href: fromEnv(env.VITE_GITHUB_URL) ?? GH },
  { id: 'linkedin', label: 'LinkedIn', href: fromEnv(env.VITE_LINKEDIN_URL) },
  { id: 'x', label: 'X', href: fromEnv(env.VITE_X_URL) },
  { id: 'leetcode', label: 'LeetCode', href: fromEnv(env.VITE_LEETCODE_URL) },
]

export const emailAddress: string | null = fromEnv(env.VITE_EMAIL)

/* ───────────────────────────── Experience ───────────────────────────── */

export type Stat = { value: string; label: string }

export type Experience = {
  id: string
  org: string
  role: string
  when: string
  where: string
  /** Letters shown in the square logo tile. */
  mark: string
  /** Accent colour for the logo tile. */
  tint: string
  stats: Stat[]
  points: string[]
  tags: string[]
  link?: string
}

export const experience: Experience[] = [
  {
    id: 'sugarlabs',
    org: 'Sugar Labs · Music Blocks',
    role: 'Open Source Contributor',
    when: 'Aug 2026 – Present',
    where: 'Remote',
    mark: 'SL',
    tint: '#f59e0b',
    link: 'https://github.com/sugarlabs/musicblocks/pulls?q=is%3Apr+author%3Agouravj25551-afk',
    stats: [
      { value: '30', label: 'Merged PRs' },
      { value: '3', label: 'In review' },
      { value: '4 mo', label: 'Active' },
    ],
    points: [
      'Shipped 30 merged pull requests to Music Blocks, a visual music-programming environment used in classrooms, working inside a large, long-lived JavaScript codebase.',
      'Fixed music-theory edge cases: MusicXML accidentals, microtonal sample notes, 21-EDO mode imports, invalid octave ratios and non-finite pitch values.',
      'Fixed the JavaScript exporter so switch default cases no longer fall through, and made named blocks run correctly.',
      'Improved the editor: Cmd+Z undo on macOS, toolbar and tooltip crashes, canvas buttons after fullscreen resize, and trash drops that respond instantly.',
      'Kept widget state reliable: tempo rows save before a widget closes, undo clears media previews, and legacy ensemble projects load correctly.',
    ],
    tags: ['JavaScript', 'Web Audio', 'MusicXML', 'Jest', 'Open Source'],
  },
  {
    id: 'webwatch',
    org: 'WebWatch',
    role: 'Founder & Sole Engineer',
    when: '2026 – Present',
    where: 'webwatch.site',
    mark: 'W',
    tint: '#22c55e',
    link: 'https://webwatch.site',
    stats: [
      { value: '1 min', label: 'Scheduler tick' },
      { value: '3x', label: 'Retry check' },
      { value: '2', label: 'Paid plans' },
    ],
    points: [
      'Built and run an uptime-monitoring SaaS end to end: one Cloudflare Worker serves the React app, the API and the cron scheduler, with Cloudflare D1 as the database.',
      'Designed the checker to confirm downtime with three attempts before opening an incident, then track recovery, uptime % and 1/7/30-day history.',
      'Added durable email alerts with Resend (recorded and retried once on failure), Slack alerts via OAuth, and team alerts for up to 5 people.',
      'Hardened it against SSRF: blocks private and reserved addresses, validates redirects and pins DNS addresses.',
      'Fixed production issues as usage grew: a scheduler that stopped after the first daily check, and a dashboard that used up the database read limit.',
      'Added secure email verification, password recovery, yearly paid plans, technical SEO and 8 guides.',
    ],
    tags: ['React', 'Cloudflare Workers', 'D1 (SQLite)', 'Cron', 'Resend', 'OAuth'],
  },
  {
    id: 'mentio',
    org: 'Mentio',
    role: 'Full-stack Developer',
    when: '2026',
    where: 'Mentorship marketplace',
    mark: 'M',
    tint: '#6366f1',
    link: 'https://mentio-lac.vercel.app',
    stats: [
      { value: '3', label: 'User roles' },
      { value: '0', label: 'Double bookings' },
      { value: 'Beta', label: 'Status' },
    ],
    points: [
      'Worked on a Next.js mentorship marketplace where students book 1:1 calls with GSoC mentors, maintainers and engineers.',
      'Built the launch foundation: Supabase, a mentor approval queue, transactional email and CI.',
      "Booking engine generates slots in the mentor's time zone and blocks double bookings with advisory locks plus a database exclusion constraint.",
      'Auth with NextAuth v5: email verification, hashed single-use reset tokens and database-backed rate limits; roles re-checked on the server every request.',
    ],
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase', 'NextAuth', 'Resend'],
  },
  {
    id: 'education',
    org: 'Rishihood University × Newton School of Technology',
    role: 'B.Tech · Computer Science & AI',
    when: 'Expected 2029',
    where: 'Haryana',
    mark: 'RU',
    tint: '#a1a1aa',
    stats: [{ value: '350+', label: 'DSA problems' }],
    points: [
      'Studying computer science with a focus on AI, and building real products alongside coursework.',
      'Solved 350+ data-structures and algorithms problems on LeetCode, Codeforces and CodeChef.',
    ],
    tags: ['DSA', 'C++', 'Python', 'Machine Learning'],
  },
]

/* ────────────────────────────── Projects ────────────────────────────── */

export type ProjectStatus = 'live' | 'beta' | 'building' | 'local'

export type Project = {
  id: string
  name: string
  tagline: string
  description: string
  status: ProjectStatus
  /** Shown big on the preview tile. */
  metric: string
  metricLabel: string
  tint: string
  ai?: boolean
  tech: string[]
  liveUrl: string | null
  repoUrl: string | null
  /** Full-page screenshot in /public, scrolled through on hover. */
  image?: string
}

export const projects: Project[] = [
  {
    id: 'webwatch',
    name: 'WebWatch',
    tagline: 'Uptime monitoring SaaS',
    description:
      'Monitors websites and APIs, confirms downtime with retries, and sends email, Slack and team alerts. One Cloudflare Worker runs the app, API and scheduler.',
    status: 'live',
    metric: '1 min',
    metricLabel: 'check interval',
    tint: '#22c55e',
    tech: ['React', 'Cloudflare Workers', 'D1', 'Resend'],
    liveUrl: 'https://webwatch.site',
    repoUrl: `${GH}/webwatch`,
    image: '/projects/webwatch.webp',
  },
  {
    id: 'mentio',
    name: 'Mentio',
    tagline: 'Mentorship marketplace',
    description:
      'Students book 1:1 calls with mentors. Time-zone aware slots, double-booking-proof bookings, mentor approval and an admin dashboard.',
    status: 'beta',
    metric: '1:1',
    metricLabel: 'booking engine',
    tint: '#6366f1',
    tech: ['Next.js', 'PostgreSQL', 'Supabase', 'NextAuth'],
    liveUrl: 'https://mentio-lac.vercel.app',
    repoUrl: `${GH}/mentio`,
    image: '/projects/mentio.webp',
  },
  {
    id: 'firstreach',
    name: 'FirstReach',
    tagline: 'AI job outreach, human approved',
    description:
      'Finds companies hiring in a niche, drafts a short cold email per role with an LLM, and sends only after you approve it. Respects robots.txt and blocks job portals in code.',
    status: 'local',
    metric: 'LLM',
    metricLabel: 'drafted emails',
    tint: '#ec4899',
    ai: true,
    tech: ['TypeScript', 'Node.js', 'LLM API', 'GitHub Actions'],
    liveUrl: null,
    repoUrl: `${GH}/FirstReach`,
  },
]

/* ───────────────────────────── Open source ──────────────────────────── */

export type Contribution = { repo: string; title: string; date: string }

export const openSourceSummary: Stat[] = [
  { value: '31', label: 'Merged upstream' },
  { value: '2', label: 'Organisations' },
  { value: '3', label: 'In review' },
]

export const contributions: Contribution[] = [
  { repo: 'sugarlabs/musicblocks', title: 'Run named blocks', date: 'Nov 2026' },
  { repo: 'sugarlabs/musicblocks', title: 'Return values from legacy ensemble reporters', date: 'Nov 2026' },
  { repo: 'sugarlabs/musicblocks', title: 'Save all tempo rows before the widget closes', date: 'Oct 2026' },
  { repo: 'sugarlabs/musicblocks', title: 'Reject invalid octave ratios', date: 'Oct 2026' },
  { repo: 'sugarlabs/musicblocks', title: 'Stop JS export default cases from falling through', date: 'Oct 2026' },
  { repo: 'sugarlabs/musicblocks', title: 'Preserve decimal integer accidentals in MusicXML', date: 'Oct 2026' },
  { repo: 'sugarlabs/musicblocks', title: 'Preserve 21-EDO mode imports', date: 'Sep 2026' },
  { repo: 'sugarlabs/musicblocks', title: 'Support Cmd+Z undo on macOS', date: 'Sep 2026' },
  { repo: 'json-schema-org/website', title: 'Fix a broken author avatar path in a blog post', date: '2026' },
]

export type OpenSourceOrg = {
  org: string
  name: string
  repo: string
  about: string
  merged: number
  tint: string
  url: string
}

const prsIn = (repo: string) =>
  `https://github.com/${repo}/pulls?q=is%3Apr+author%3Agouravj25551-afk+is%3Amerged`

export const openSourceOrgs: OpenSourceOrg[] = [
  {
    org: 'sugarlabs',
    name: 'Sugar Labs',
    repo: 'musicblocks',
    about: 'Visual music programming, used in classrooms',
    merged: 30,
    tint: '#f59e0b',
    url: prsIn('sugarlabs/musicblocks'),
  },
  {
    org: 'json-schema-org',
    name: 'JSON Schema',
    repo: 'website',
    about: 'The JSON Schema spec and its website',
    merged: 1,
    tint: '#3b82f6',
    url: prsIn('json-schema-org/website'),
  },
]

export const openSourceAllUrl =
  'https://github.com/pulls?q=is%3Apr+author%3Agouravj25551-afk+is%3Amerged+-user%3Agouravj25551-afk'

/* ─────────────────────────────── Skills ─────────────────────────────── */

export type SkillCategory = { id: string; title: string; skills: string[] }

export const skillCategories: SkillCategory[] = [
  { id: 'languages', title: 'Languages', skills: ['TypeScript', 'JavaScript', 'Python', 'C++', 'SQL'] },
  { id: 'frontend', title: 'Frontend', skills: ['React', 'Next.js', 'Tailwind CSS', 'Vite', 'Framer Motion'] },
  {
    id: 'backend',
    title: 'Backend',
    skills: ['Node.js', 'Express', 'REST APIs', 'NextAuth', 'Clerk', 'Cron jobs', 'Webhooks'],
  },
  { id: 'data', title: 'Databases', skills: ['PostgreSQL', 'Prisma', 'Supabase', 'Cloudflare D1', 'Neon'] },
  {
    id: 'ai',
    title: 'AI',
    skills: ['Claude API', 'Gemini API', 'LLM tool use', 'RAG', 'Prompt design', 'NumPy', 'Pandas'],
  },
  {
    id: 'cloud',
    title: 'Cloud & Tools',
    skills: ['Cloudflare Workers', 'Vercel', 'Render', 'GitHub Actions', 'Git', 'Docker', 'Resend'],
  },
]

export const problemSolving = { count: 350, countSuffix: '+' } as const

/* ─────────────────────────────── Nav ─────────────────────────────── */

export const nav = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'opensource', label: 'Open Source' },
  { id: 'skills', label: 'Skills' },
  { id: 'activity', label: 'Activity' },
] as const

/** GitHub username, used for the contribution graph. */
export const githubUser: string | null = (() => {
  const url = socials.find((s) => s.id === 'github')?.href
  const match = url?.match(/github\.com\/([^/?#]+)/i)
  return match ? match[1] : null
})()
