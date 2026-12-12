import { motion } from 'framer-motion'
import { nav } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'

/** Shorter labels so all tabs fit on a phone (Home is hidden there too). */
const short: Record<string, string> = { experience: 'Work', opensource: 'Open Source', activity: 'Stats' }

const tabs = [{ id: 'hero', label: 'Home' }, ...nav]
const ids = tabs.map((t) => t.id)

/** Floating pill of section tabs; the highlight slides to whichever section is on screen. */
export function TabNav() {
  const active = useActiveSection(ids)

  return (
    <nav aria-label="Sections" className="fixed top-3 left-1/2 z-40 -translate-x-1/2">
      <ul className="flex items-center gap-0.5 rounded-full border border-line bg-surface/75 p-1 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.35)] backdrop-blur-md">
        {tabs.map((t) => {
          const on = active === t.id
          return (
            <li key={t.id} className={t.id === 'hero' ? 'hidden sm:block' : undefined}>
              <a
                href={`#${t.id}`}
                aria-current={on ? 'true' : undefined}
                className={`relative block rounded-full px-2.5 py-1.5 text-[12px] whitespace-nowrap transition-colors sm:px-3.5 sm:text-[13px] ${
                  on ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full border border-line bg-subtle shadow-sm"
                  />
                )}
                <span className="relative">
                  <span className="sm:hidden">{short[t.id] ?? t.label}</span>
                  <span className="hidden sm:inline">{t.label}</span>
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
