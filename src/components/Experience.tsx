import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { experience, type Experience as Item } from '../data/site'
import { Section } from './ui/Section'

function Card({ item, open, onToggle }: { item: Item; open: boolean; onToggle: () => void }) {
  const panelId = `xp-${item.id}`

  return (
    <li className="border-t border-line first:border-t-0">
      <div className="px-5 pt-5 sm:px-8">
        <div className="flex items-start gap-4">
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-lg font-mono text-xs font-semibold text-white"
            style={{ background: item.tint }}
          >
            {item.mark}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
              <h3 className="flex items-center gap-1 text-sm font-semibold text-fg">
                {item.link ? (
                  <a href={item.link} target="_blank" rel="noreferrer noopener" className="group inline-flex items-center gap-1 hover:underline">
                    {item.org}
                    <ArrowUpRight size={12} className="text-faint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ) : (
                  item.org
                )}
              </h3>
              <span className="font-mono text-[11px] text-faint">{item.when}</span>
            </div>
            <div className="mt-0.5 flex flex-wrap justify-between gap-x-4 text-xs text-faint">
              <span>{item.role}</span>
              <span>{item.where}</span>
            </div>
          </div>
        </div>

        {item.stats.length > 0 && (
          <dl
            className="mt-4 grid overflow-hidden rounded-lg border border-line"
            style={{ gridTemplateColumns: `repeat(${item.stats.length}, minmax(0, 1fr))` }}
          >
            {item.stats.map((s, i) => (
              <div key={s.label} className={`px-3 py-2.5 ${i > 0 ? 'border-l border-line' : ''}`}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-base font-semibold tabular-nums text-fg">{s.value}</dd>
                <dd className="label mt-0.5 !text-[9.5px]">{s.label}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="group mt-2 flex w-full items-center gap-1.5 px-5 py-2.5 text-xs text-faint transition-colors hover:text-fg sm:px-8"
      >
        {open ? 'Hide details' : `Show what I did (${item.points.length})`}
        <ChevronDown size={14} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="space-y-4 px-5 pb-6 sm:px-8">
              <ul className="space-y-2 text-sm leading-relaxed text-muted">
                {item.points.map((d) => (
                  <li key={d} className="flex gap-2.5">
                    <span className="mt-[0.6rem] size-1 shrink-0 rounded-full bg-faint" aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
              <ul className="flex flex-wrap gap-1.5">
                {item.tags.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export function Experience() {
  const [open, setOpen] = useState<string | null>(experience[0].id)

  return (
    <Section id="experience" title="Experience" flush>
      <ul>
        {experience.map((item) => (
          <Card
            key={item.id}
            item={item}
            open={open === item.id}
            onToggle={() => setOpen((cur) => (cur === item.id ? null : item.id))}
          />
        ))}
      </ul>
    </Section>
  )
}
