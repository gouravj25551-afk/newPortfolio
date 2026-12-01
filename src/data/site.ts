/**
 * Single source of truth for every piece of content on the site.
 * Update this file to update the portfolio — no component edits required.
 *
 * URLs left as `null` are treated as "not provided yet". The UI hides or
 * disables the matching button instead of inventing a link. Fill them in
 * below (or via the VITE_* env vars) whenever the real URLs exist.
 */

const env = import.meta.env

/** Returns the env value if it is a real, non-empty string; otherwise null. */
const fromEnv = (value: unknown): string | null =>
  typeof value === 'string' && value.trim().length > 0 ? value.trim() : null

export const profile = {
  name: 'Gourav Jain',
  role: 'B.Tech in Computer Science & AI',
  institution: 'Rishihood University × Newton School of Technology',
  positioning:
    'Computer Science & AI student building real-world products, learning backend engineering, AI and competitive programming.',
  headline: {
    lead: 'Building products at the intersection of',
    highlight: ['Code', 'AI', 'Real World Problems'],
  },
  subheadline:
    "I'm building a full-stack product, exploring AI, and sharpening my problem solving through competitive programming — taking an idea from architecture all the way to deployment.",
  interests: [
    'Full-stack development',
    'Backend engineering',
    'Artificial Intelligence',
    'Competitive Programming',
    'Building startups & products',
  ],
} as const

export type SocialLink = {
  id: string
  label: string
  /** null = URL not provided yet; the UI marks it as a placeholder. */
  href: string | null
  /** Shown when href is null, so the gap is obvious rather than faked. */
  placeholderHint: string
}

export const socials: SocialLink[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: fromEnv(env.VITE_LINKEDIN_URL),
    placeholderHint: 'Add VITE_LINKEDIN_URL',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: fromEnv(env.VITE_GITHUB_URL),
    placeholderHint: 'Add VITE_GITHUB_URL',
  },
  {
    id: 'x',
    label: 'X / Twitter',
    href: fromEnv(env.VITE_X_URL),
    placeholderHint: 'Add VITE_X_URL',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    href: fromEnv(env.VITE_LEETCODE_URL),
    placeholderHint: 'Add VITE_LEETCODE_URL',
  },
  {
    id: 'email',
    label: 'Email',
    href: fromEnv(env.VITE_EMAIL) ? `mailto:${fromEnv(env.VITE_EMAIL)}` : null,
    placeholderHint: 'Add VITE_EMAIL',
  },
]

export type SkillCategory = {
  id: string
  title: string
  blurb: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    blurb: 'Interfaces that stay fast and readable as they grow.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend',
    blurb: 'APIs, auth and the plumbing behind a working product.',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'API development', 'Authentication', 'Clerk'],
  },
  {
    id: 'databases',
    title: 'Databases',
    blurb: 'Schema design, relations and query-level thinking.',
    skills: ['PostgreSQL', 'MySQL', 'Prisma', 'Neon'],
  },
  {
    id: 'languages',
    title: 'Languages',
    blurb: 'The core toolkit I reach for, problem depending.',
    skills: ['Python', 'C++', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'ai',
    title: 'AI / ML',
    blurb: 'Fundamentals first, then building things on top of them.',
    skills: [
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Machine Learning fundamentals',
      'Linear Regression',
      'Logistic Regression',
      'LLM fundamentals',
      'RAG concepts',
      'Gemini API',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    blurb: 'How the work gets versioned, shipped and kept alive.',
    skills: ['Git', 'GitHub', 'Render', 'Capacitor', 'Postman'],
  },
  {
    id: 'cp',
    title: 'Competitive Programming',
    blurb: 'Where the algorithmic muscle actually gets built.',
    skills: [
      'Data Structures',
      'Algorithms',
      'Problem Solving',
      'LeetCode',
      'Codeforces',
      'CodeChef',
    ],
  },
]

export const problemSolving = {
  headline: 'Problem Solver',
  count: 350,
  countSuffix: '+',
  countLabel: 'Problems Solved',
  blurb:
    'Consistent practice across competitive programming platforms — building the kind of algorithmic instinct that shows up later in product code.',
  platforms: ['LeetCode', 'Codeforces', 'CodeChef'],
  focusAreas: ['Data Structures', 'Algorithms', 'Competitive Programming', 'Problem Solving'],
} as const

export type Project = {
  id: string
  name: string
  tagline: string
  description: string
  /** Short badge on the card — e.g. "Currently Building". Omit for no badge. */
  badge?: string
  /** One line under the badge on where the work actually stands. */
  status: string
  tech: string[]
  /** What's being built. Framed as scope in progress, not shipped features. */
  buildingNow: string[]
  liveUrl: string | null
  repoUrl: string | null
}

export const projects: Project[] = [
  {
    id: 'hasino',
    name: 'Hasino',
    tagline: 'Salon discovery & booking platform',
    description:
      'Currently building Hasino — a salon discovery and booking platform focused on making salon bookings simpler for customers and salon owners.',
    badge: 'Currently Building',
    status: 'In active development · not finished',
    tech: [
      'React',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Prisma',
      'Neon',
      'Clerk',
      'Capacitor',
      'Render',
    ],
    buildingNow: [
      'Customer booking flow — discovery through to a confirmed slot',
      'Salon owner panel for onboarding and managing services',
      'Role-based access across customer, owner and admin',
      'Chair-based capacity so a salon cannot be double-booked',
      'Authentication with Clerk, data in PostgreSQL via Prisma',
      'An Android build of the customer app through Capacitor',
    ],
    liveUrl: fromEnv(env.VITE_HASINO_LIVE_URL),
    repoUrl: fromEnv(env.VITE_HASINO_REPO_URL),
  },
]

export type Experience = {
  id: string
  title: string
  role: string
  /** Right-aligned status line. Kept factual — no invented dates. */
  when: string
  summary: string
  details: string[]
  tags: { label: string; items: string[] }[]
  /** Letters shown in the square logo tile. */
  mark: string
}

export const experience: Experience[] = [
  {
    id: 'hasino',
    title: 'Hasino',
    role: 'Founder & builder · Salon discovery and booking',
    when: 'Currently building',
    mark: 'H',
    summary:
      'Building a salon discovery and booking platform that makes bookings simpler for customers and salon owners.',
    details: projects[0].buildingNow,
    tags: [{ label: 'Tech', items: projects[0].tech }],
  },
  {
    id: 'university',
    title: 'Rishihood University × Newton School of Technology',
    role: 'B.Tech · Computer Science & AI',
    when: 'Student',
    mark: 'RU',
    summary: 'Studying computer science with a focus on AI, while building products alongside the coursework.',
    details: [
      'Learning backend engineering: Node.js, Express, auth and relational databases.',
      'AI foundations: Python data stack, ML fundamentals, LLMs, RAG and the Gemini API.',
    ],
    tags: [{ label: 'Interests', items: [...profile.interests] }],
  },
  {
    id: 'cp',
    title: 'Competitive Programming',
    role: 'LeetCode · Codeforces · CodeChef',
    when: 'Ongoing',
    mark: '{}',
    summary: '350+ problems solved, building the algorithmic instinct that shows up later in product code.',
    details: [
      'Consistent practice on data structures and algorithms.',
      'Contests on Codeforces and CodeChef alongside daily LeetCode.',
    ],
    tags: [{ label: 'Focus', items: [...problemSolving.focusAreas] }],
  },
  {
    id: 'docdoor',
    title: 'DocDoor',
    role: 'OPD booking & live queue for clinics',
    when: 'Earlier project',
    mark: 'D',
    summary:
      'Where I first worked through bookings, queues and the admin panels around them. The lessons carried into Hasino.',
    details: [
      'Designed booking and live-queue flows for clinic OPDs.',
      'Built the patient and clinic panels around the queue.',
    ],
    tags: [],
  },
]

export const nav = [
  { id: 'hero', label: 'Home' },
  { id: 'experience', label: 'Journey' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'activity', label: 'Activity' },
] as const

/** GitHub username, derived from VITE_GITHUB_URL, used for the contribution graph. */
export const githubUser: string | null = (() => {
  const url = socials.find((s) => s.id === 'github')?.href
  const match = url?.match(/github\.com\/([^/?#]+)/i)
  return match ? match[1] : null
})()
