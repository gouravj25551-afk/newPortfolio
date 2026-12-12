import { nav } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'

const ids = nav.map((n) => n.id)

/** Sticky section index to the right of the content column. Wide screens only. */
export function IndexNav() {
  const active = useActiveSection(ids)

  return (
    <nav
      aria-label="Sections"
      className="fixed top-1/3 left-[calc(50%+380px)] z-30 hidden w-40 xl:block"
    >
      <p className="label mb-3">Index</p>
      <ul className="space-y-1.5">
        {nav.map((item) => {
          const on = active === item.id
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={on ? 'true' : undefined}
                className={`flex items-center gap-2 text-xs transition-colors ${on ? 'text-fg' : 'text-faint hover:text-muted'}`}
              >
                <span className={`h-px bg-current transition-all duration-300 ${on ? 'w-5' : 'w-2'}`} aria-hidden="true" />
                {item.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
