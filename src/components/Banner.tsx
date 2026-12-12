import { useEffect, useRef, useState } from 'react'

const fmtIst = () =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date())

/** Current time in India, ticking every second. */
function useIstClock() {
  const [time, setTime] = useState(fmtIst)
  useEffect(() => {
    const id = window.setInterval(() => setTime(fmtIst()), 1000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

/* Code lines on the wall monitor: [indent, width, colour]. Drawn twice so the scroll loops. */
const C = { kw: '#c084fc', fn: '#4ade80', str: '#fbbf24', dim: 'rgba(255,255,255,0.28)', var: '#60a5fa' }
const lines: [number, number, string][] = [
  [0, 34, C.kw], [0, 18, C.dim],
  [8, 46, C.fn], [16, 30, C.var], [16, 52, C.str], [8, 20, C.dim],
  [0, 0, ''],
  [0, 28, C.kw], [8, 60, C.var], [8, 38, C.fn], [16, 44, C.str], [8, 14, C.dim],
  [0, 0, ''],
  [0, 40, C.fn], [8, 26, C.kw], [8, 54, C.var],
]
const LINE_H = 6.5
const BLOCK_H = lines.length * LINE_H

const glyphs = [
  { t: '{ }', x: 112, d: '0s' },
  { t: '</>', x: 128, d: '1.4s' },
  { t: '=>', x: 118, d: '2.8s' },
  { t: '( )', x: 134, d: '4.2s' },
]

const SKIN = '#e8b48a'
const HOODIE = '#6366f1'

/** A developer at a desk, sipping coffee and typing, with code scrolling on the monitor behind. */
function Scene() {
  const svg = useRef<SVGSVGElement>(null)

  // SMIL animations ignore prefers-reduced-motion, so pause them by hand.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) svg.current?.pauseAnimations()
  }, [])

  const sip = {
    dur: '7s',
    repeatCount: 'indefinite',
    calcMode: 'spline',
    keyTimes: '0;0.55;0.66;0.8;0.9;1',
    keySplines: '0 0 1 1;.45 0 .2 1;0 0 1 1;.45 0 .2 1;0 0 1 1',
  } as const
  const armRest = 'M90 128 Q74 140 72 152'
  const armSip = 'M90 128 Q80 150 99 114'

  return (
    <svg ref={svg} viewBox="0 0 320 200" className="h-full w-auto">
      {/* Wall monitor with scrolling code */}
      <rect x="176" y="22" width="128" height="88" rx="6" fill="#0f0f10" stroke="#2a2a2e" />
      <circle cx="185" cy="30" r="1.8" fill="#f87171" />
      <circle cx="191" cy="30" r="1.8" fill="#fbbf24" />
      <circle cx="197" cy="30" r="1.8" fill="#4ade80" />
      <clipPath id="banner-screen">
        <rect x="182" y="36" width="116" height="68" />
      </clipPath>
      <g clipPath="url(#banner-screen)">
        <g className="code-scroll" style={{ ['--block' as string]: `-${BLOCK_H}px` }}>
          {[0, 1].map((copy) =>
            lines.map(([indent, w, color], i) =>
              w ? (
                <rect
                  key={`${copy}-${i}`}
                  x={186 + indent}
                  y={38 + copy * BLOCK_H + i * LINE_H}
                  width={w}
                  height="3"
                  rx="1.5"
                  fill={color}
                  opacity="0.85"
                />
              ) : null,
            ),
          )}
        </g>
      </g>
      <rect x="236" y="110" width="8" height="58" fill="#1f1f22" />
      <rect x="222" y="166" width="36" height="4" rx="2" fill="#1f1f22" />

      {/* Plant */}
      <g className="sway">
        <path d="M296 156 Q286 140 288 128 Q296 140 296 156" fill="#22c55e" />
        <path d="M296 156 Q306 138 304 124 Q296 138 296 156" fill="#16a34a" />
        <path d="M296 156 Q296 136 297 120 Q300 140 296 156" fill="#4ade80" />
      </g>
      <path d="M287 155 H305 L302 170 H290 Z" fill="#292524" />

      {/* Chair back */}
      <rect x="74" y="96" width="72" height="76" rx="12" fill="#18181b" />

      {/* Torso (hoodie) */}
      <path d="M79 172 L82 134 Q85 120 100 117 L120 117 Q135 120 138 134 L141 172 Z" fill={HOODIE} />
      <path d="M101 118 Q110 128 119 118" fill="none" stroke="#4f46e5" strokeWidth="3" strokeLinecap="round" />

      {/* Head, bobbing to the music */}
      <g className="head-bob">
        <rect x="105" y="108" width="10" height="11" fill="#d9a07a" />
        <rect x="93.5" y="80" width="33" height="35" rx="14" fill={SKIN} />
        {/* Short sides, swept-up quiff on top */}
        <path d="M94 92 Q92 80 98 75 Q105 69 115 70 Q125 71 127.5 79 Q129 85 126 92 Q125 85 120 83.5 Q112 82.5 105 84 Q98 85.5 94 92 Z" fill="#1c1917" />
        <path d="M99 81 Q103 66 121 68 Q127 69 128 74 Q120 70.5 113 73 Q107 75 104 82 Z" fill="#292524" />
        <path d="M106 75 Q112 70 120 70.5" fill="none" stroke="#44403c" strokeWidth="1" strokeLinecap="round" />
        {/* Eyebrows */}
        <rect x="101.5" y="92.2" width="5.5" height="1.4" rx="0.7" fill="#1c1917" />
        <rect x="113" y="92.2" width="5.5" height="1.4" rx="0.7" fill="#1c1917" />
        <g className="blink">
          <rect x="102.5" y="96" width="2.6" height="4" rx="1.3" fill="#1c1917" />
          <rect x="114.9" y="96" width="2.6" height="4" rx="1.3" fill="#1c1917" />
        </g>
        <path d="M106 104.5 Q110 108 114 104.5" fill="none" stroke="#7c2d12" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M91 98 A19 19 0 0 1 129 98" fill="none" stroke="#27272a" strokeWidth="3.2" />
        <rect x="87" y="92" width="7" height="13" rx="3" fill="#4ade80" />
        <rect x="126" y="92" width="7" height="13" rx="3" fill="#4ade80" />
      </g>

      {/* Typing arm, poking out beside the laptop */}
      <path d="M130 128 Q152 136 156 158" fill="none" stroke={HOODIE} strokeWidth="9" strokeLinecap="round" />
      <circle className="type-tap" cx="157" cy="161" r="4" fill={SKIN} />

      {/* Laptop, back of the lid towards us */}
      <rect x="94" y="131" width="58" height="39" rx="3" fill="#27272a" stroke="#3f3f46" />
      <text x="123" y="154" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="9" fill="#4ade80" className="glow">
        {'</>'}
      </text>

      {/* Glyphs drifting up from the laptop */}
      {glyphs.map((g) => (
        <text
          key={g.t}
          x={g.x}
          y="128"
          fontFamily="ui-monospace, monospace"
          fontSize="8"
          fill="rgba(255,255,255,0.55)"
          className="float-up"
          style={{ animationDelay: g.d }}
        >
          {g.t}
        </text>
      ))}

      {/* Coffee arm: rests, then lifts the mug for a sip */}
      <path fill="none" stroke={HOODIE} strokeWidth="9" strokeLinecap="round" d={armRest}>
        <animate attributeName="d" {...sip} values={[armRest, armRest, armSip, armSip, armRest, armRest].join(';')} />
      </path>
      <g>
        <animateTransform attributeName="transform" type="translate" {...sip} values="72 152;72 152;99 114;99 114;72 152;72 152" />
        <g>
          <animateTransform attributeName="transform" type="rotate" {...sip} values="0;0;28;28;0;0" />
          <g fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.3" strokeLinecap="round">
            <path className="steam" d="M-12 -16 q-3 -4 0 -8 q3 -4 0 -8" />
            <path className="steam" style={{ animationDelay: '0.9s' }} d="M-6 -16 q-3 -4 0 -8 q3 -4 0 -8" />
          </g>
          <path d="M-1 -9 q6 0 6 5 q0 5 -6 5" fill="none" stroke="#f5f5f4" strokeWidth="2.2" />
          <rect x="-17" y="-13" width="16" height="17" rx="2.5" fill="#f5f5f4" />
          <rect x="-17" y="-9" width="16" height="3" fill="#f97316" />
          <circle cx="0" cy="-3" r="4" fill={SKIN} />
        </g>
      </g>
    </svg>
  )
}

/** Dark animated banner: a dev at work, plus a live IST clock. Always dark, in both themes. */
export function Banner() {
  const time = useIstClock()

  return (
    <div className="relative h-44 overflow-hidden bg-[#0a0a0a] sm:h-56" aria-hidden="true">
      <div className="dots absolute inset-0 [mask-image:radial-gradient(ellipse_70%_90%_at_25%_30%,black,transparent)]" />
      <div className="absolute -top-24 right-[5%] size-80 rounded-full bg-indigo-500/15 blur-3xl" />
      <div className="absolute -bottom-32 left-[-10%] size-72 rounded-full bg-emerald-400/10 blur-3xl" />

      {/* Desk surface, full width; the scene's desk line sits at 85% height */}
      <div className="absolute inset-x-0 bottom-0 h-[15%] border-t-2 border-[#26262a] bg-[#111113]" />

      <div className="absolute right-0 bottom-0 h-full sm:right-6">
        <Scene />
      </div>

      <div className="absolute top-4 left-5 font-mono text-[11px] leading-relaxed sm:left-8">
        <p className="tracking-widest text-white/40 tabular-nums">IST {time}</p>
        <p className="text-white/30">
          <span className="text-[#4ade80]">●</span> coding · coffee #3
        </p>
      </div>
    </div>
  )
}
