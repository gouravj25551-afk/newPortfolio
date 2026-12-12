import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { githubUser } from '../data/site'
import { Section } from './ui/Section'

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }
type Contributions = { total: number; days: Day[] }

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** Public, keyless mirror of the GitHub contribution calendar. */
function useContributions(user: string | null) {
  const [data, setData] = useState<Contributions | null>(null)
  const [failed, setFailed] = useState(!user)

  useEffect(() => {
    if (!user) return
    const ctrl = new AbortController()
    fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(user)}?y=last`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((json: { total: { lastYear: number }; contributions: Day[] }) =>
        setData({ total: json.total.lastYear, days: json.contributions }),
      )
      .catch(() => {
        if (!ctrl.signal.aborted) setFailed(true)
      })
    return () => ctrl.abort()
  }, [user])

  return { data, failed }
}

function streaks(days: Day[]) {
  let longest = 0
  let run = 0
  let best = 0
  for (const d of days) {
    run = d.count > 0 ? run + 1 : 0
    longest = Math.max(longest, run)
    best = Math.max(best, d.count)
  }
  // Current streak: count back from today; an empty today doesn't break it yet.
  let current = 0
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) current++
    else if (i !== days.length - 1) break
  }
  return { current, longest, best }
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="-mr-px -mb-px border-r border-b border-line px-5 py-4 sm:px-6">
      <p className="text-2xl font-semibold tabular-nums">{value}</p>
      <p className="label mt-1">{label}</p>
    </div>
  )
}

type Palette = 'heat' | 'lc'

function Heatmap({ days, palette = 'heat', unit = 'contribution', label }: { days: Day[]; palette?: Palette; unit?: string; label: string }) {
  // Pad the first week so every column starts on Sunday.
  const cells = useMemo(() => {
    const lead = new Date(days[0].date).getUTCDay()
    return [...Array<null>(lead).fill(null), ...days]
  }, [days])
  const weeks = Math.ceil(cells.length / 7)

  const monthLabels = useMemo(() => {
    const out: { col: number; label: string }[] = []
    let last = -1
    cells.forEach((d, i) => {
      if (!d) return
      const m = new Date(d.date).getUTCMonth()
      const col = Math.floor(i / 7)
      if (m !== last && new Date(d.date).getUTCDate() <= 7) {
        out.push({ col, label: MONTHS[m] })
        last = m
      }
    })
    return out
  }, [cells])

  return (
    <div className="overflow-x-auto px-5 py-5 sm:px-8">
      <div className="min-w-[620px]">
        <div className="relative mb-1.5 ml-8 h-3">
          {monthLabels.map((m) => (
            <span
              key={`${m.label}-${m.col}`}
              className="absolute font-mono text-[10px] text-faint"
              style={{ left: `${(m.col / weeks) * 100}%` }}
            >
              {m.label}
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <div className="grid w-6 grid-rows-7 gap-[3px] font-mono text-[9px] leading-none text-faint">
            {['', 'Mon', '', 'Wed', '', 'Fri', ''].map((d, i) => (
              <span key={i} className="flex items-center">
                {d}
              </span>
            ))}
          </div>
          <div
            className="grid flex-1 grid-flow-col grid-rows-7 gap-[3px]"
            style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
            role="img"
            aria-label={label}
          >
            {cells.map((d, i) =>
              d ? (
                <span
                  key={d.date}
                  title={`${d.count} ${unit}${d.count === 1 ? '' : 's'} on ${d.date}`}
                  className="aspect-square rounded-[3px]"
                  style={{ background: `var(--${palette}-${d.level})` }}
                />
              ) : (
                <span key={`pad-${i}`} />
              ),
            )}
          </div>
        </div>
        <div className="mt-3 flex items-center justify-end gap-1 font-mono text-[10px] text-faint">
          Less
          {[0, 1, 2, 3, 4].map((l) => (
            <span key={l} className="size-2.5 rounded-[3px]" style={{ background: `var(--${palette}-${l})` }} />
          ))}
          More
        </div>
      </div>
    </div>
  )
}

type LeetCode = {
  solved: { all: number; easy: number; medium: number; hard: number }
  maxStreak: number
  activeDays: number
  days: { date: string; count: number }[]
}

const lcLevel = (n: number): Day['level'] => (n === 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : n <= 9 ? 3 : 4)

/** Submission calendar and solved counts, via our /api/leetcode function. */
function useLeetCode() {
  const [data, setData] = useState<LeetCode | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const ctrl = new AbortController()
    fetch('/api/leetcode', { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((json: LeetCode) => setData(json))
      .catch(() => {
        if (!ctrl.signal.aborted) setFailed(true)
      })
    return () => ctrl.abort()
  }, [])

  return { data, failed }
}

function StatRow({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <div className="grid overflow-hidden" style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))` }}>
      {stats.map((st) => (
        <Stat key={st.label} {...st} />
      ))}
    </div>
  )
}

/** Easy / medium / hard split as one thin bar with a legend. */
function Difficulty({ solved }: { solved: LeetCode['solved'] }) {
  const parts = [
    { key: 'Easy', n: solved.easy, c: '#1cbaba' },
    { key: 'Medium', n: solved.medium, c: '#ffb800' },
    { key: 'Hard', n: solved.hard, c: '#f63737' },
  ]
  const total = Math.max(1, solved.easy + solved.medium + solved.hard)
  return (
    <div className="border-t border-line px-5 py-4 sm:px-8">
      <div className="flex h-1.5 overflow-hidden rounded-full bg-subtle">
        {parts.map((p) => (
          <motion.span
            key={p.key}
            initial={{ width: 0 }}
            whileInView={{ width: `${(p.n / total) * 100}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: p.c }}
          />
        ))}
      </div>
      <div className="mt-2.5 flex gap-4 font-mono text-[11px] text-faint">
        {parts.map((p) => (
          <span key={p.key} className="flex items-center gap-1.5">
            <span className="size-2 rounded-full" style={{ background: p.c }} />
            {p.key} <span className="text-fg tabular-nums">{p.n}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

const sources = [
  { id: 'github', label: 'GitHub' },
  { id: 'leetcode', label: 'LeetCode' },
] as const
type Source = (typeof sources)[number]['id']

export function Activity() {
  const [source, setSource] = useState<Source>('github')
  const gh = useContributions(githubUser)
  const lc = useLeetCode()
  const s = gh.data ? streaks(gh.data.days) : null
  const dash = '—'

  const ghStats = gh.failed
    ? [{ value: '31', label: 'Upstream PRs' }]
    : [
        { value: gh.data ? gh.data.total.toLocaleString() : dash, label: 'Contributions' },
        { value: s ? `${s.current} day${s.current === 1 ? '' : 's'}` : dash, label: 'Current streak' },
        { value: s ? `${s.longest} days` : dash, label: 'Longest streak' },
      ]
  const lcStats = [
    { value: lc.data ? String(lc.data.solved.all) : dash, label: 'Problems solved' },
    { value: lc.data ? `${lc.data.maxStreak} days` : dash, label: 'Max streak' },
    { value: lc.data ? String(lc.data.activeDays) : dash, label: 'Active days' },
  ]
  const lcDays = useMemo<Day[]>(
    () => (lc.data ? lc.data.days.map((d) => ({ ...d, level: lcLevel(d.count) })) : []),
    [lc.data],
  )

  return (
    <Section id="activity" title="Activity" flush>
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3 sm:px-8">
        <div role="tablist" aria-label="Activity source" className="flex rounded-full border border-line bg-subtle/60 p-0.5">
          {sources.map((src) => {
            const on = source === src.id
            return (
              <button
                key={src.id}
                role="tab"
                type="button"
                aria-selected={on}
                onClick={() => setSource(src.id)}
                className={`relative rounded-full px-3.5 py-1 text-[12.5px] transition-colors ${on ? 'text-fg' : 'text-muted hover:text-fg'}`}
              >
                {on && (
                  <motion.span
                    layoutId="activity-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full border border-line bg-surface shadow-sm"
                  />
                )}
                <span className="relative">{src.label}</span>
              </button>
            )
          })}
        </div>
        <span className="font-mono text-[10.5px] tracking-widest text-faint uppercase">Last 12 months</span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={source}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          {source === 'github' ? (
            <>
              <StatRow stats={ghStats} />
              {gh.data && gh.data.days.length > 0 && (
                <div className="border-t border-line">
                  <Heatmap days={gh.data.days} label="GitHub contributions over the last year" />
                </div>
              )}
            </>
          ) : lc.failed ? (
            <p className="px-5 py-8 text-center text-sm text-faint sm:px-8">LeetCode stats are unavailable right now.</p>
          ) : (
            <>
              <StatRow stats={lcStats} />
              {lc.data && <Difficulty solved={lc.data.solved} />}
              {lcDays.length > 0 && (
                <div className="border-t border-line">
                  <Heatmap days={lcDays} palette="lc" unit="submission" label="LeetCode submissions over the last year" />
                </div>
              )}
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </Section>
  )
}
