import type { ComponentType, CSSProperties, SVGProps } from 'react'
import { Braces, Clock, Database, FileSearch, KeyRound, Sparkles, Webhook, Wrench } from 'lucide-react'
import {
  siClaude,
  siClerk,
  siCloudflare,
  siCloudflareworkers,
  siCplusplus,
  siDocker,
  siExpress,
  siFramer,
  siGit,
  siGithubactions,
  siGooglegemini,
  siJavascript,
  siNeon,
  siNextdotjs,
  siNodedotjs,
  siNumpy,
  siPandas,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siRender,
  siResend,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
  type SimpleIcon,
} from 'simple-icons'
import { skillCategories } from '../data/site'
import { Section } from './ui/Section'

type Lucide = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>

const brand: Record<string, SimpleIcon> = {
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Python: siPython,
  'C++': siCplusplus,
  React: siReact,
  'Next.js': siNextdotjs,
  'Tailwind CSS': siTailwindcss,
  Vite: siVite,
  'Framer Motion': siFramer,
  'Node.js': siNodedotjs,
  Express: siExpress,
  Clerk: siClerk,
  PostgreSQL: siPostgresql,
  Prisma: siPrisma,
  Supabase: siSupabase,
  'Cloudflare D1': siCloudflare,
  Neon: siNeon,
  'Claude API': siClaude,
  'Gemini API': siGooglegemini,
  NumPy: siNumpy,
  Pandas: siPandas,
  'Cloudflare Workers': siCloudflareworkers,
  Vercel: siVercel,
  Render: siRender,
  'GitHub Actions': siGithubactions,
  Git: siGit,
  Docker: siDocker,
  Resend: siResend,
}

const generic: Record<string, Lucide> = {
  SQL: Database,
  'REST APIs': Braces,
  NextAuth: KeyRound,
  'Cron jobs': Clock,
  Webhooks: Webhook,
  'LLM tool use': Wrench,
  RAG: FileSearch,
  'Prompt design': Sparkles,
}

/** Near-black brand colours vanish on the dark theme, so those follow the text colour instead. */
function colourOf(hex: string) {
  const n = parseInt(hex, 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 70 ? null : `#${hex}`
}

function Chip({ name }: { name: string }) {
  const si = brand[name]
  const Icon = generic[name]
  const colour = si ? colourOf(si.hex) : null

  return (
    <li
      className="skill-chip flex shrink-0 items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 text-[13px] text-muted"
      style={{ '--c': colour ?? 'var(--color-fg)' } as CSSProperties}
    >
      {si ? (
        <svg viewBox="0 0 24 24" width={14} height={14} fill={colour ?? 'currentColor'} aria-hidden="true" className="skill-icon text-fg">
          <path d={si.path} />
        </svg>
      ) : (
        Icon && <Icon size={14} aria-hidden="true" className="skill-icon text-fg" />
      )}
      {name}
    </li>
  )
}

/** One endlessly scrolling row. The list is drawn twice so the loop has no seam. */
function Row({ items, reverse, seconds }: { items: string[]; reverse?: boolean; seconds: number }) {
  return (
    <div className="marquee-mask overflow-hidden py-1">
      <ul
        className="marquee flex w-max gap-2 pr-2"
        style={{ animationDuration: `${seconds}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {[...items, ...items].map((s, i) => (
          <Chip key={`${s}-${i}`} name={s} />
        ))}
      </ul>
    </div>
  )
}

const byId = Object.fromEntries(skillCategories.map((c) => [c.id, c]))
const rows = [
  { label: 'Languages · Frontend', ids: ['languages', 'frontend'], seconds: 38 },
  { label: 'Backend · Databases', ids: ['backend', 'data'], seconds: 44, reverse: true },
  { label: 'AI · Cloud & tools', ids: ['ai', 'cloud'], seconds: 40 },
]

export function Skills() {
  return (
    <Section id="skills" title="Skills" flush>
      <div className="space-y-4 py-6" aria-hidden="true">
        {rows.map((r) => (
          <div key={r.label}>
            <p className="label mb-2 px-5 sm:px-8">{r.label}</p>
            <Row items={r.ids.flatMap((id) => byId[id]?.skills ?? [])} reverse={r.reverse} seconds={r.seconds} />
          </div>
        ))}
      </div>
      {/* Screen readers get one plain list instead of the doubled, moving rows. */}
      <ul className="sr-only">
        {skillCategories
          .flatMap((c) => c.skills)
          .map((s) => (
            <li key={s}>{s}</li>
          ))}
      </ul>
    </Section>
  )
}
