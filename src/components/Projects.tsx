import { ArrowUpRight, Sparkles } from 'lucide-react'
import { projects, socials, type Project, type ProjectStatus } from '../data/site'
import { GithubIcon } from './ui/BrandIcons'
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
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-2 py-0.5 text-[10.5px] text-muted">
      <span className="relative flex size-1.5">
        {s.ping && <span className={`absolute inline-flex size-full animate-ping rounded-full opacity-70 ${s.dot}`} />}
        <span className={`relative inline-flex size-1.5 rounded-full ${s.dot}`} />
      </span>
      {s.label}
    </span>
  )
}

/** A drawn-in-CSS preview tile, so every card has a visual without needing screenshots. */
function Preview({ p }: { p: Project }) {
  return (
    <div aria-hidden="true" className="relative h-32 overflow-hidden rounded-lg border border-line bg-[#0a0a0a]">
      <div className="dots absolute inset-0 opacity-60" />
      <div className="absolute -top-10 -right-10 size-40 rounded-full blur-2xl" style={{ background: `${p.tint}55` }} />
      <div className="absolute top-3 left-3 flex gap-1">
        <span className="size-1.5 rounded-full bg-white/25" />
        <span className="size-1.5 rounded-full bg-white/25" />
        <span className="size-1.5 rounded-full bg-white/25" />
      </div>
      {p.ai && (
        <span className="absolute top-2.5 right-3 inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 font-mono text-[9.5px] text-white/80">
          <Sparkles size={9} /> AI
        </span>
      )}
      <div className="absolute bottom-3 left-3">
        <p className="text-2xl font-semibold tracking-tight text-white">{p.metric}</p>
        <p className="font-mono text-[10px] tracking-wider text-white/45 uppercase">{p.metricLabel}</p>
      </div>
      <p className="absolute right-3 bottom-3 font-mono text-[10px] text-white/30">{p.id}</p>
    </div>
  )
}

function Card({ p }: { p: Project }) {
  return (
    <article className="flex flex-col rounded-xl border border-line bg-surface p-3 transition-colors hover:border-faint/60">
      <Preview p={p} />
      <div className="flex flex-1 flex-col px-1 pt-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[15px] font-semibold">{p.name}</h3>
          <Status status={p.status} />
        </div>
        <p className="mt-0.5 text-xs text-faint">{p.tagline}</p>
        <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-muted">{p.description}</p>
        <ul className="mt-3 flex flex-wrap gap-1">
          {p.tech.map((t) => (
            <li key={t} className="chip !px-1.5 !py-0.5 !text-[10.5px]">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-3.5 flex gap-3 border-t border-line pt-3 text-xs">
          {p.liveUrl && (
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-1 font-medium text-fg hover:underline"
            >
              Live{' '}
              <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          )}
          {p.repoUrl && (
            <a href={p.repoUrl} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 text-muted hover:text-fg">
              <GithubIcon width={12} height={12} /> Code
            </a>
          )}
          {!p.liveUrl && !p.repoUrl && <span className="text-faint">Private repo · demo on request</span>}
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  const github = socials.find((s) => s.id === 'github')?.href

  return (
    <Section id="projects" title="Projects" flush>
      <div className="grid gap-3 p-4 sm:grid-cols-2 sm:p-6">
        {projects.map((p) => (
          <Card key={p.id} p={p} />
        ))}
      </div>
      {github && (
        <a
          href={`${github}?tab=repositories`}
          target="_blank"
          rel="noreferrer noopener"
          className="group flex items-center justify-center gap-1.5 border-t border-line py-4 text-xs text-muted transition-colors hover:bg-subtle/60 hover:text-fg"
        >
          All repositories
          <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      )}
    </Section>
  )
}
