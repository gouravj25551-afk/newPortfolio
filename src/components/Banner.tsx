import { Moon, Sun } from 'lucide-react'
import { motion } from 'framer-motion'
import { nav } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { useTheme } from '../hooks/useTheme'

const ids = nav.map((n) => n.id)

/** Floating pill navigation. Sticky with zero height, so it overlays the banner and then the page. */
function Nav() {
  const active = useActiveSection(ids)
  const { theme, toggle } = useTheme()

  return (
    <div className="sticky top-3 z-40 h-0">
      <nav
        aria-label="Primary"
        className="mx-auto mt-3 flex w-fit max-w-[calc(100%-1.5rem)] items-center gap-0.5 rounded-full border border-line bg-surface/85 p-1 shadow-sm backdrop-blur-md"
      >
        <a
          href="#hero"
          aria-label="Gourav Jain, back to top"
          className="mr-1 grid size-8 shrink-0 place-items-center rounded-full bg-solid font-mono text-[11px] font-semibold text-on-solid"
        >
          GJ
        </a>
        <ul className="flex items-center overflow-x-auto [scrollbar-width:none]">
          {nav.map((item) => (
            <li key={item.id} className="relative">
              {active === item.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-subtle"
                  transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                />
              )}
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                className={`relative block rounded-full px-3 py-1.5 text-xs whitespace-nowrap transition-colors sm:px-4 ${
                  active === item.id ? 'font-medium text-fg' : 'text-faint hover:text-fg'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <span className="mx-1 h-5 w-px shrink-0 bg-line" aria-hidden="true" />
        <button
          type="button"
          onClick={toggle}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className="grid size-8 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-subtle hover:text-fg"
        >
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>
      </nav>
    </div>
  )
}

/** Dark dot-matrix banner with a terminal prompt. Always dark, in both themes. */
export function Banner() {
  return (
    <>
      <Nav />
      <div className="relative h-44 overflow-hidden bg-[#0a0a0a] sm:h-56" aria-hidden="true">
        <div className="dots absolute inset-0 [mask-image:radial-gradient(ellipse_80%_90%_at_70%_40%,black,transparent)]" />
        <div className="absolute -top-24 right-[-10%] size-80 rounded-full bg-white/10 blur-3xl" />
        <pre className="absolute top-16 right-5 left-5 font-mono text-[11px] leading-relaxed text-white/45 sm:top-auto sm:right-8 sm:bottom-6 sm:left-36 sm:text-xs">
          <span className="text-white/25">// gourav@jain</span>
          {'\n'}
          <span className="text-[#4ade80]">~</span> <span className="text-white/70">$</span> building{' '}
          <span className="text-white">hasino</span> --with react node postgres
          <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 animate-blink bg-white/70" />
        </pre>
      </div>
    </>
  )
}
