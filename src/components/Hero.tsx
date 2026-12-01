import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, Mail } from 'lucide-react'
import { profile, socials } from '../data/site'

const roles = ['CS & AI Student', 'Full-stack Builder', 'Competitive Programmer', 'Exploring AI']

function RotatingRole() {
  const [i, setI] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setI((n) => (n + 1) % roles.length), 2600)
    return () => window.clearInterval(id)
  }, [])

  return (
    <span className="relative inline-flex h-5 overflow-hidden text-sm text-muted">
      <span className="sr-only">{roles.join(', ')}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={roles[i]}
          aria-hidden="true"
          initial={{ y: 14, opacity: 0, filter: 'blur(4px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: -14, opacity: 0, filter: 'blur(4px)' }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export function Hero() {
  const email = socials.find((s) => s.id === 'email')?.href

  return (
    <section id="hero" aria-label="Introduction" className="px-5 pb-7 sm:px-8">
      <div className="-mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-5">
        <div
          aria-hidden="true"
          className="relative z-10 grid size-20 shrink-0 place-items-center rounded-2xl border-4 border-surface bg-solid font-mono text-2xl font-semibold text-on-solid shadow-sm sm:size-24"
        >
          GJ
        </div>
        <div className="pb-1">
          <h1 className="text-2xl font-semibold sm:text-[1.7rem]">{profile.name}</h1>
          <RotatingRole />
        </div>
      </div>

      <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted">{profile.positioning}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {email && (
          <a href={email} className="btn-solid">
            <Mail size={14} /> Send an email
          </a>
        )}
        <a href="#projects" className="btn-ghost">
          <ArrowDown size={14} /> See what I'm building
        </a>
      </div>
    </section>
  )
}
