import { useEffect, useMemo, useRef, useState, type ComponentType, type SVGProps } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Copy, CornerDownLeft, FileText, Hash, Mail, Moon, Search } from 'lucide-react'
import { emailAddress, nav, profile, projects, socials } from '../data/site'
import { socialIcons } from './ui/Icons'
import { OPEN_PALETTE_EVENT as OPEN_EVENT } from '../lib/palette'


type Command = {
  id: string
  group: string
  label: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  run: () => void
}

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
const open = (url: string) => window.open(url, '_blank', 'noopener,noreferrer')

function buildCommands(close: () => void, toast: (m: string) => void): Command[] {
  const list: Command[] = [
    ...nav.map((n) => ({ id: `go-${n.id}`, group: 'Go to', label: n.label, icon: Hash, run: () => go(n.id) })),
    ...projects
      .filter((p) => p.liveUrl || p.repoUrl)
      .map((p) => ({
        id: `p-${p.id}`,
        group: 'Projects',
        label: `Open ${p.name}`,
        icon: ArrowUpRight,
        run: () => open((p.liveUrl ?? p.repoUrl)!),
      })),
    ...socials
      .filter((s) => s.href)
      .map((s) => ({ id: `s-${s.id}`, group: 'Links', label: s.label, icon: socialIcons[s.id], run: () => open(s.href!) })),
    {
      id: 'theme',
      group: 'General',
      label: 'Toggle theme',
      icon: Moon,
      run: () => {
        const dark = !document.documentElement.classList.contains('dark')
        document.documentElement.classList.toggle('dark', dark)
        try {
          localStorage.setItem('theme', dark ? 'dark' : 'light')
        } catch {
          /* ignore */
        }
        window.dispatchEvent(new Event('theme-change'))
      },
    },
  ]
  const email = emailAddress
  if (email) {
    list.push(
      { id: 'mail', group: 'General', label: 'Send an email', icon: Mail, run: () => (window.location.href = `mailto:${email}`) },
      {
        id: 'copy',
        group: 'General',
        label: 'Copy email address',
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(email).then(() => toast('Email copied'))
        },
      },
    )
  }
  if (profile.resumeUrl) {
    list.push({ id: 'resume', group: 'General', label: 'Open resume', icon: FileText, run: () => open(profile.resumeUrl!) })
  }
  return list.map((c) => ({ ...c, run: () => (close(), c.run()) }))
}

export function CommandPalette() {
  const [isOpen, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const [msg, setMsg] = useState<string | null>(null)
  const input = useRef<HTMLInputElement>(null)

  const toast = (m: string) => {
    setMsg(m)
    window.setTimeout(() => setMsg(null), 1600)
  }
  const commands = useMemo(() => buildCommands(() => setOpen(false), toast), [])
  const results = useMemo(() => {
    const s = q.trim().toLowerCase()
    return s ? commands.filter((c) => `${c.group} ${c.label}`.toLowerCase().includes(s)) : commands
  }, [q, commands])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      } else if (e.key === 'Escape') setOpen(false)
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener(OPEN_EVENT, onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener(OPEN_EVENT, onOpen)
    }
  }, [])

  useEffect(() => {
    if (isOpen) {
      setQ('')
      setSel(0)
      window.setTimeout(() => input.current?.focus(), 10)
    }
  }, [isOpen])

  useEffect(() => setSel(0), [q])

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSel((s) => Math.min(s + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSel((s) => Math.max(s - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      results[sel]?.run()
    }
  }

  let lastGroup = ''

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-start justify-center bg-black/40 px-4 pt-[15vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onMouseDown={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              className="w-full max-w-md overflow-hidden rounded-xl border border-line bg-surface shadow-2xl"
              initial={{ scale: 0.96, y: -8 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: -8 }}
              transition={{ duration: 0.15 }}
              onMouseDown={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2 border-b border-line px-3">
                <Search size={14} className="text-faint" />
                <input
                  ref={input}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onKeyDown={onListKey}
                  placeholder="Type a command or search…"
                  className="h-11 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-faint"
                  aria-label="Search commands"
                />
                <kbd className="rounded border border-line px-1 font-mono text-[10px] text-faint">esc</kbd>
              </div>
              <ul className="max-h-80 overflow-y-auto p-1.5" role="listbox">
                {results.length === 0 && <li className="px-3 py-6 text-center text-xs text-faint">No results</li>}
                {results.map((c, i) => {
                  const header = c.group !== lastGroup ? c.group : null
                  lastGroup = c.group
                  const Icon = c.icon
                  return (
                    <li key={c.id}>
                      {header && <p className="label px-2 pt-2 pb-1 !text-[10px]">{header}</p>}
                      <button
                        type="button"
                        role="option"
                        aria-selected={i === sel}
                        onMouseEnter={() => setSel(i)}
                        onClick={c.run}
                        className={`flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-left text-sm ${
                          i === sel ? 'bg-subtle text-fg' : 'text-muted'
                        }`}
                      >
                        <Icon width={14} height={14} />
                        <span className="flex-1">{c.label}</span>
                        {i === sel && <CornerDownLeft size={12} className="text-faint" />}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {msg && (
          <motion.div
            role="status"
            className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-md bg-solid px-3 py-1.5 text-xs text-on-solid shadow-lg"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
          >
            {msg}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
