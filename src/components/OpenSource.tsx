import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, GitMerge } from 'lucide-react'
import { contributions, openSourceAllUrl, openSourceOrgs, openSourceSummary } from '../data/site'
import { Section } from './ui/Section'

/** Counts up from 0 the first time it scrolls into view. */
function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [inView, setInView] = useState(false)
  const [n, setN] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -60px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(to)
      return
    }
    const start = performance.now()
    const ms = 1400
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms)
      setN(Math.round(to * (1 - Math.pow(1 - t, 3))))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to])

  return (
    <span ref={ref} className="tabular-nums">
      {n}
    </span>
  )
}

const stat = (label: string) => Number(openSourceSummary.find((s) => s.label === label)?.value ?? 0)

function Headline() {
  return (
    <div className="px-5 pt-6 pb-5 sm:px-8">
      <p className="text-[1.65rem] leading-snug font-semibold tracking-tight sm:text-[2rem]">
        <span className="bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
          <CountUp to={stat('Merged upstream')} /> pull requests
        </span>{' '}
        <span className="text-muted">merged into</span> <CountUp to={stat('Organisations')} />{' '}
        <span className="text-muted">open-source organisations.</span>
      </p>
      <p className="mt-2 flex items-center gap-2 text-[13px] text-faint">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber-500 opacity-70" />
          <span className="relative inline-flex size-1.5 rounded-full bg-amber-500" />
        </span>
        <CountUp to={stat('In review')} /> more in review right now
      </p>
    </div>
  )
}

function Orgs() {
  return (
    <div className="grid gap-3 px-5 pb-6 sm:grid-cols-2 sm:px-8">
      {openSourceOrgs.map((o, i) => (
        <motion.a
          key={o.org}
          href={o.url}
          target="_blank"
          rel="noreferrer noopener"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="org-card group relative overflow-hidden rounded-xl border border-line bg-surface p-4"
          style={{ '--tint': o.tint } as CSSProperties}
        >
          <div className="flex items-center gap-3">
            <img
              src={`https://github.com/${o.org}.png?size=96`}
              alt=""
              width={40}
              height={40}
              loading="lazy"
              className="size-10 rounded-lg border border-line bg-subtle"
            />
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1 text-[15px] font-semibold">
                {o.name}
                <ArrowUpRight
                  size={13}
                  className="text-faint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                />
              </p>
              <p className="truncate font-mono text-[11px] text-faint">
                {o.org}/{o.repo}
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-semibold tabular-nums" style={{ color: o.tint }}>
                <CountUp to={o.merged} />
              </p>
              <p className="label">merged</p>
            </div>
          </div>
          <p className="mt-3 text-[13px] text-muted">{o.about}</p>
        </motion.a>
      ))}
    </div>
  )
}

/** Vertical timeline; the rail fills in as you scroll through it. */
function Timeline() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <div className="border-t border-line px-5 py-6 sm:px-8">
      <p className="label mb-4">Recently merged</p>
      <ol ref={ref} className="relative ml-[7px]">
        <span className="absolute top-1 bottom-1 left-0 w-px bg-line" aria-hidden="true" />
        <motion.span
          className="absolute top-1 bottom-1 left-0 w-px origin-top bg-gradient-to-b from-violet-500 to-fuchsia-500"
          style={{ scaleY: fill }}
          aria-hidden="true"
        />
        {contributions.map((c, i) => (
          <motion.li
            key={c.title}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.4, delay: Math.min(i, 4) * 0.04 }}
            className="group relative pb-5 pl-6 last:pb-0"
          >
            <span className="absolute top-0.5 -left-[7px] grid size-[15px] place-items-center rounded-full border border-line bg-surface transition-colors group-hover:border-violet-500">
              <GitMerge size={9} className="text-violet-500" aria-label="Merged" />
            </span>
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-[14px] text-fg transition-colors group-hover:text-violet-500">{c.title}</p>
              <span className="shrink-0 font-mono text-[11px] text-faint">{c.date}</span>
            </div>
            <p className="mt-0.5 font-mono text-[11px] text-faint">{c.repo}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}

export function OpenSource() {
  return (
    <Section id="opensource" title="Open Source" flush>
      <Headline />
      <Orgs />
      <Timeline />
      <a
        href={openSourceAllUrl}
        target="_blank"
        rel="noreferrer noopener"
        className="group flex items-center justify-center gap-1.5 border-t border-line py-4 text-xs text-muted transition-colors hover:bg-subtle/60 hover:text-fg"
      >
        See all merged pull requests
        <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </Section>
  )
}
