import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { projects, socials, type Project, type ProjectStatus } from '../data/site'
import { GithubIcon } from './ui/BrandIcons'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/Section'

const statusStyle: Record<ProjectStatus, { label: string; dot: string; ping?: boolean }> = {
  live: { label: 'Live', dot: 'bg-emerald-500', ping: true },
  beta: { label: 'Beta', dot: 'bg-sky-500', ping: true },
  building: { label: 'Building', dot: 'bg-amber-500', ping: true },
  local: { label: 'Runs locally', dot: 'bg-zinc-400' },
}

function Status({ status }: { status: ProjectStatus }) {
  const s = statusStyle[status]
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-widest text-faint uppercase">
      <span className="relative flex size-1.5">
        {s.ping && <span className={`absolute inline-flex size-full animate-ping rounded-full opacity-70 ${s.dot}`} />}
        <span className={`relative inline-flex size-1.5 rounded-full ${s.dot}`} />
      </span>
      {s.label}
    </span>
  )
}

/* ───────────────────────── FirstReach terminal ───────────────────────── */

const script = [
  { t: '$ firstreach run --niche "ai startups"', c: 'text-white' },
  { t: '→ reading careers pages (robots.txt respected)', c: 'text-white/50' },
  { t: '✓ 14 companies hiring for your role', c: 'text-emerald-400' },
  { t: '→ drafting one short email per role with the LLM', c: 'text-white/50' },
  { t: '✓ 14 drafts ready for review', c: 'text-emerald-400' },
  { t: '? send 14 emails? waiting for your approval', c: 'text-amber-300' },
]

/** Types the script out line by line, then starts over. Runs only while on screen. */
function Terminal() {
  const ref = useRef<HTMLDivElement>(null)
  const [line, setLine] = useState(0)
  const [chars, setChars] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!visible) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const done = line >= script.length
    if (still && done) return
    const full = !done && chars >= script[line].t.length
    const id = window.setTimeout(
      () => {
        if (still) {
          setLine(script.length)
        } else if (done) {
          setLine(0)
          setChars(0)
        } else if (full) {
          setLine(line + 1)
          setChars(0)
        } else setChars(chars + 1)
      },
      still ? 0 : done ? 2600 : full ? 380 : line === 0 ? 38 : 14,
    )
    return () => window.clearTimeout(id)
  }, [visible, line, chars])

  return (
    <div ref={ref} className="absolute inset-0 bg-[#0b0b0d] p-4 font-mono text-[10.5px] leading-[1.9] sm:p-5 sm:text-[12px]">
      {script.map((l, i) =>
        i < line ? (
          <p key={i} className={l.c}>
            {l.t}
          </p>
        ) : i === line ? (
          <p key={i} className={l.c}>
            {l.t.slice(0, chars)}
            <span className="ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 animate-blink bg-white/70" />
          </p>
        ) : null,
      )}
    </div>
  )
}

/* ─────────────────────────────── Preview ─────────────────────────────── */

const host = (url: string | null, fallback: string) => (url ? new URL(url).host : fallback)

/** A browser window floating on a drifting dot field. Screenshots scroll top to bottom on hover. */
function Preview({ p }: { p: Project }) {
  return (
    <div
      aria-hidden="true"
      className="project-field relative overflow-hidden rounded-xl border border-line px-6 pt-6 sm:px-10 sm:pt-8"
      style={{ '--tint': p.tint } as CSSProperties}
    >
      <div className="relative mx-auto overflow-hidden rounded-t-lg border border-b-0 border-line bg-surface shadow-[0_-8px_40px_-12px_rgba(0,0,0,0.35)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
          <span className="size-2 rounded-full bg-[#ff5f57]" />
          <span className="size-2 rounded-full bg-[#febc2e]" />
          <span className="size-2 rounded-full bg-[#28c840]" />
          <span className="ml-3 truncate rounded bg-subtle px-2 py-0.5 font-mono text-[10px] text-faint">
            {host(p.liveUrl, `${p.id} — terminal`)}
          </span>
        </div>
        <div className="relative aspect-[16/9] overflow-hidden">
          {p.image ? (
            <img
              src={p.image}
              alt=""
              loading="lazy"
              className="absolute top-0 left-0 w-full transition-[top,translate] duration-[6s] ease-in-out group-hover:top-full group-hover:-translate-y-full"
            />
          ) : (
            <Terminal />
          )}
        </div>
      </div>
    </div>
  )
}

/* ──────────────────────────────── Card ──────────────────────────────── */

function Card({ p }: { p: Project }) {
  return (
    <article className="group border-b border-line px-5 py-6 sm:px-8 sm:py-8">
      <Preview p={p} />
      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1">
        <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
        <Status status={p.status} />
        {p.ai && (
          <span className="inline-flex items-center gap-1 rounded-full border border-line px-2 py-0.5 font-mono text-[10px] text-muted">
            <Sparkles size={10} /> AI
          </span>
        )}
      </div>
      <p className="mt-2 text-[14px] leading-relaxed text-muted">{p.description}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {p.tech.map((t) => (
          <li key={t} className="chip">
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-2">
        {p.liveUrl && (
          <a href={p.liveUrl} target="_blank" rel="noreferrer noopener" className="btn-solid group/btn">
            {p.status === 'live' ? 'Live' : 'Visit'}
            <ArrowUpRight size={13} className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </a>
        )}
        {p.repoUrl && (
          <a href={p.repoUrl} target="_blank" rel="noreferrer noopener" className="btn-ghost">
            <GithubIcon width={13} height={13} /> Code
          </a>
        )}
      </div>
    </article>
  )
}

export function Projects() {
  const github = socials.find((s) => s.id === 'github')?.href

  return (
    <Section id="projects" title="Projects" flush>
      {projects.map((p, i) => (
        <Reveal key={p.id} delay={i * 0.05} y={24}>
          <Card p={p} />
        </Reveal>
      ))}
      {github && (
        <a
          href={`${github}?tab=repositories`}
          target="_blank"
          rel="noreferrer noopener"
          className="group flex items-center justify-center gap-1.5 py-4 text-xs text-muted transition-colors hover:bg-subtle/60 hover:text-fg"
        >
          All repositories
          <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      )}
    </Section>
  )
}
