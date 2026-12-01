import { useEffect, useMemo, useState } from 'react'
import { githubUser, problemSolving } from '../data/site'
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

function Heatmap({ days }: { days: Day[] }) {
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
            aria-label={`GitHub contributions over the last year`}
          >
            {cells.map((d, i) =>
              d ? (
                <span
                  key={d.date}
                  title={`${d.count} contribution${d.count === 1 ? '' : 's'} on ${d.date}`}
                  className="aspect-square rounded-[3px]"
                  style={{ background: `var(--heat-${d.level})` }}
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
            <span key={l} className="size-2.5 rounded-[3px]" style={{ background: `var(--heat-${l})` }} />
          ))}
          More
        </div>
      </div>
    </div>
  )
}

export function Activity() {
  const { data, failed } = useContributions(githubUser)
  const s = data ? streaks(data.days) : null
  const dash = failed ? null : '—'

  const stats = [
    { value: `${problemSolving.count}${problemSolving.countSuffix}`, label: 'Problems solved' },
    s ? { value: data!.total.toLocaleString(), label: 'Contributions' } : dash && { value: dash, label: 'Contributions' },
    s ? { value: `${s.current} day${s.current === 1 ? '' : 's'}`, label: 'Current streak' } : dash && { value: dash, label: 'Current streak' },
    s ? { value: `${s.longest} days`, label: 'Longest streak' } : dash && { value: dash, label: 'Longest streak' },
  ].filter(Boolean) as { value: string; label: string }[]

  // Without GitHub data, fill the row with the competitive-programming platforms instead.
  if (failed) stats.push({ value: String(problemSolving.platforms.length), label: 'CP platforms' })

  return (
    <Section id="activity" title="Activity" flush>
      <div className={`grid grid-cols-2 overflow-hidden ${stats.length === 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-2'}`}>
        {stats.map((st) => (
          <Stat key={st.label} {...st} />
        ))}
      </div>
      {data && data.days.length > 0 && (
        <div className="border-t border-line">
          <Heatmap days={data.days} />
        </div>
      )}
    </Section>
  )
}
