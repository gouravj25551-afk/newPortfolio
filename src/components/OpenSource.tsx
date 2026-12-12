import { ArrowUpRight, GitMerge } from 'lucide-react'
import { contributions, openSourceAllUrl, openSourceSummary } from '../data/site'
import { Section } from './ui/Section'

export function OpenSource() {
  return (
    <Section id="opensource" title="Open Source" flush>
      <dl className="grid grid-cols-3 border-b border-line">
        {openSourceSummary.map((s, i) => (
          <div key={s.label} className={`px-5 py-4 sm:px-8 ${i > 0 ? 'border-l border-line' : ''}`}>
            <dd className="text-2xl font-semibold tabular-nums">{s.value}</dd>
            <dt className="label mt-1">{s.label}</dt>
          </div>
        ))}
      </dl>

      <ul className="divide-y divide-line">
        {contributions.map((c) => (
          <li key={c.title} className="flex items-center gap-3 px-5 py-3 sm:px-8">
            <GitMerge size={14} className="shrink-0 text-violet-500" aria-label="Merged" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-fg">{c.title}</p>
              <p className="font-mono text-[11px] text-faint">{c.repo}</p>
            </div>
            <span className="shrink-0 font-mono text-[11px] text-faint">{c.date}</span>
          </li>
        ))}
      </ul>

      <a
        href={openSourceAllUrl}
        target="_blank"
        rel="noreferrer noopener"
        className="group flex items-center justify-center gap-1.5 border-t border-line py-4 text-xs text-muted transition-colors hover:bg-subtle/60 hover:text-fg"
      >
        All merged pull requests
        <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </Section>
  )
}
