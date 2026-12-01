import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { experience, type Experience } from '../data/site'
import { Section } from './ui/Section'

function Row({ item, open, onToggle }: { item: Experience; open: boolean; onToggle: () => void }) {
  const panelId = `xp-${item.id}`

  return (
    <li className="border-t border-line first:border-t-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="group flex w-full items-start gap-4 px-5 py-4 text-left transition-colors hover:bg-subtle/60 sm:px-8"
      >
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-lg bg-solid font-mono text-xs font-semibold text-on-solid"
        >
          {item.mark}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
            <span className="text-sm font-semibold text-fg">{item.title}</span>
            <span className="font-mono text-[11px] text-faint">{item.when}</span>
          </span>
          <span className="mt-0.5 block text-xs text-faint">{item.role}</span>
          <span className="mt-2 block text-sm leading-relaxed text-muted">{item.summary}</span>
        </span>
        <ChevronDown
          size={16}
          aria-hidden="true"
          className={`mt-1 shrink-0 rounded-full text-faint transition-transform duration-300 group-hover:text-fg ${
            open ? 'rotate-180' : ''
          }`}
        />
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
            <div className="space-y-4 pr-5 pb-5 pl-[4.75rem] sm:pr-8 sm:pl-[5.75rem]">
              <ul className="space-y-1.5 text-sm text-muted">
                {item.details.map((d) => (
                  <li key={d} className="flex gap-2.5">
                    <span className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-faint" aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
              {item.tags.map((group) => (
                <div key={group.label}>
                  <p className="label mb-2">{group.label}</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {group.items.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export function Journey() {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <Section id="experience" title="Journey" flush>
      <ul>
        {experience.map((item) => (
          <Row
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
