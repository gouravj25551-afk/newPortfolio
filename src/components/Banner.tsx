import { useEffect, useRef, useState } from 'react'

/* ─────────────────────────────── Clock ─────────────────────────────── */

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

/* 5×7 dot-matrix glyphs. */
const FONT: Record<string, string[]> = {
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
  ':': ['0', '0', '1', '0', '1', '0', '0'],
}

/** IST time drawn as a dot-matrix display. */
function DotClock({ time }: { time: string }) {
  const cell = 4
  const dot = 2.6
  const cols: { x: number; rows: string[] }[] = []
  let x = 0
  for (const ch of time) {
    const rows = FONT[ch]
    cols.push({ x, rows })
    x += (rows[0].length + 1) * cell
  }
  const width = x - cell
  return (
    <svg viewBox={`0 0 ${width} ${7 * cell}`} className="h-full w-auto">
      {cols.map(({ x: ox, rows }, ci) =>
        rows.flatMap((row, r) =>
          [...row].map((bit, c) => (
            <rect
              key={`${ci}-${r}-${c}`}
              x={ox + c * cell}
              y={r * cell}
              width={dot}
              height={dot}
              rx="0.4"
              fill={bit === '1' ? 'rgba(226,232,255,0.85)' : 'rgba(226,232,255,0.07)'}
            />
          )),
        ),
      )}
    </svg>
  )
}

/* ───────────────────────────── Night field ─────────────────────────── */

/** Small seeded PRNG so the field looks the same on every visit. */
function rng(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Top edge of the field: a gentle hill that rises to the right. */
const horizon = (x: number, w: number, h: number) =>
  h * (0.6 - 0.12 * (x / w)) - Math.sin((x / w) * Math.PI) * h * 0.04

/** Stars, drifting clouds, a moonlit flower field and falling petals, on a canvas. */
function NightField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let raf = 0
    let field: HTMLCanvasElement | null = null

    const r = rng(7)
    const stars = Array.from({ length: 140 }, () => ({
      x: r(),
      y: r() * 0.55,
      s: r() * 1.1 + 0.3,
      p: r() * Math.PI * 2,
      v: 0.6 + r() * 1.8,
    }))
    const clouds = Array.from({ length: 5 }, (_, i) => ({
      x: i / 5 + r() * 0.1,
      y: 0.18 + r() * 0.22,
      scale: 0.7 + r() * 0.6,
      puffs: Array.from({ length: 7 }, (_, k) => ({ dx: k * 14 - 42 + r() * 8, dy: -Math.sin((k / 6) * Math.PI) * 14 + r() * 6, rad: 12 + r() * 12 })),
    }))
    const flowers = Array.from({ length: 90 }, () => ({ x: r(), d: r(), p: r() * Math.PI * 2 }))
      .map((f) => ({ ...f, d: Math.pow(f.d, 0.8) }))
      .sort((a, b) => a.d - b.d)
    const petals = Array.from({ length: 22 }, () => ({
      x: r(),
      y: r(),
      vx: 0.012 + r() * 0.02,
      vy: 0.03 + r() * 0.04,
      a: r() * Math.PI,
      va: (r() - 0.5) * 2,
      s: 1.5 + r() * 2.2,
    }))

    /** The field itself never changes, so draw it once per size. */
    const drawField = () => {
      field = document.createElement('canvas')
      field.width = canvas.width
      field.height = canvas.height
      const f = field.getContext('2d')!
      const dpr = canvas.width / w
      f.scale(dpr, dpr)
      f.beginPath()
      f.moveTo(0, h)
      for (let x = 0; x <= w; x += 4) f.lineTo(x, horizon(x, w, h))
      f.lineTo(w, h)
      f.closePath()
      const g = f.createLinearGradient(0, h * 0.45, 0, h)
      g.addColorStop(0, '#3a4a78')
      g.addColorStop(0.35, '#1c2a52')
      g.addColorStop(1, '#0a1230')
      f.fillStyle = g
      f.fill()
      // Speckled far field, moonlit
      const fr = rng(11)
      for (let i = 0; i < w * 3; i++) {
        const x = fr() * w
        const top = horizon(x, w, h)
        const depth = Math.pow(fr(), 1.6)
        const y = top + depth * (h - top) * 0.55
        f.fillStyle = `rgba(200,212,245,${0.35 * (1 - depth)})`
        f.fillRect(x, y, 1, 1)
      }
      // Grass blades in the foreground
      f.strokeStyle = 'rgba(8,14,36,0.9)'
      f.lineWidth = 1
      for (let i = 0; i < w * 0.8; i++) {
        const x = fr() * w
        const y = h * (0.8 + fr() * 0.22)
        f.beginPath()
        f.moveTo(x, y)
        f.quadraticCurveTo(x + (fr() - 0.5) * 4, y - 6, x + (fr() - 0.5) * 6, y - 8 - fr() * 8)
        f.stroke()
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      drawField()
      if (still) frame(0)
    }

    const flower = (x: number, y: number, size: number, sway: number) => {
      ctx.strokeStyle = 'rgba(20,34,70,0.9)'
      ctx.lineWidth = Math.max(0.6, size * 0.18)
      ctx.beginPath()
      ctx.moveTo(x, y + size * 2.2)
      ctx.quadraticCurveTo(x, y + size, x + sway, y)
      ctx.stroke()
      const cx = x + sway
      ctx.fillStyle = '#f1e4c3'
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2
        ctx.beginPath()
        ctx.ellipse(cx + Math.cos(a) * size * 0.55, y + Math.sin(a) * size * 0.35, size * 0.55, size * 0.38, a, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.fillStyle = '#d9b45e'
      ctx.beginPath()
      ctx.arc(cx, y, size * 0.28, 0, Math.PI * 2)
      ctx.fill()
    }

    let last = 0
    const frame = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000 || 0)
      last = t
      const s = t / 1000
      ctx.clearRect(0, 0, w, h)

      for (const st of stars) {
        ctx.globalAlpha = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin(s * st.v + st.p))
        ctx.fillStyle = '#e6ecff'
        ctx.fillRect(st.x * w, st.y * h, st.s, st.s)
      }
      ctx.globalAlpha = 1

      for (const c of clouds) {
        const span = w + 240
        const cx = ((c.x * span + s * 4 * c.scale) % span) - 120
        const cy = c.y * h + h * 0.18
        for (const [fill, lift] of [['#14224a', 0], ['#22356b', -3]] as const) {
          ctx.fillStyle = fill
          for (const p of c.puffs) {
            ctx.beginPath()
            ctx.arc(cx + p.dx * c.scale, cy + (p.dy + lift) * c.scale, p.rad * c.scale * (lift ? 0.8 : 1), 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }

      if (field) ctx.drawImage(field, 0, 0, w, h)

      for (const f of flowers) {
        const x = f.x * w
        const top = horizon(x, w, h)
        const y = top + 8 + f.d * (h - top - 4)
        const size = 0.8 + f.d * f.d * 5.5
        flower(x, y, size, Math.sin(s * 1.1 + f.p) * size * 0.25)
      }

      ctx.fillStyle = 'rgba(235,240,255,0.8)'
      for (const p of petals) {
        if (!still) {
          p.x += p.vx * dt * (1 + 0.5 * Math.sin(s + p.a))
          p.y += p.vy * dt
          p.a += p.va * dt
          if (p.y > 1.05) {
            p.y = -0.05
            p.x = Math.random()
          }
          if (p.x > 1.05) p.x = -0.05
        }
        ctx.beginPath()
        ctx.ellipse(p.x * w, p.y * h, p.s, p.s * 0.45, p.a, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!still) raf = requestAnimationFrame(frame)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()
    if (!still) raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])

  return <canvas ref={ref} className="absolute inset-0 size-full" />
}

/* ───────────────────────────── The coder ───────────────────────────── */

const SKIN = '#d7a98a'
const HOODIE = '#34457a'

/** A guy sitting cross-legged in the field, laptop on his lap, sipping coffee between keystrokes. */
function Coder() {
  const svg = useRef<SVGSVGElement>(null)

  // SMIL animations ignore prefers-reduced-motion, so pause them by hand.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) svg.current?.pauseAnimations()
  }, [])

  const sip = {
    dur: '8s',
    repeatCount: 'indefinite',
    calcMode: 'spline',
    keyTimes: '0;0.55;0.66;0.8;0.9;1',
    keySplines: '0 0 1 1;.45 0 .2 1;0 0 1 1;.45 0 .2 1;0 0 1 1',
  } as const
  const armRest = 'M90 128 Q72 146 72 164'
  const armSip = 'M90 128 Q80 150 99 114'

  return (
    <svg ref={svg} viewBox="52 58 116 132" className="h-full w-auto overflow-visible">
      <defs>
        <radialGradient id="screen-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#a5c8ff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#a5c8ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Shadow on the ground */}
      <ellipse cx="110" cy="184" rx="44" ry="5" fill="#050a1e" opacity="0.7" />

      {/* Torso (hoodie) with a moonlit rim on one side */}
      <path d="M80 174 L83 134 Q86 120 100 117 L120 117 Q135 120 138 134 L141 174 Z" fill={HOODIE} />
      <path d="M120 117 Q135 120 138 134 L141 174" fill="none" stroke="#6b80c4" strokeWidth="1.4" opacity="0.7" />
      <path d="M101 117 Q110 127 119 117" fill="none" stroke="#25335e" strokeWidth="3" strokeLinecap="round" />

      {/* Crossed legs */}
      <path d="M70 178 Q74 164 110 166 Q146 164 150 178 Q148 187 110 186 Q72 187 70 178 Z" fill="#1d2747" />
      <path d="M110 170 Q128 168 146 176" fill="none" stroke="#141c38" strokeWidth="1.5" />

      {/* Head, bobbing to the music */}
      <g className="head-bob">
        <rect x="105" y="108" width="10" height="11" fill="#b98c70" />
        <rect x="93.5" y="80" width="33" height="35" rx="14" fill={SKIN} />
        <path d="M94 92 Q92 80 98 75 Q105 69 115 70 Q125 71 127.5 79 Q129 85 126 92 Q125 85 120 83.5 Q112 82.5 105 84 Q98 85.5 94 92 Z" fill="#14110f" />
        <path d="M99 81 Q103 66 121 68 Q127 69 128 74 Q120 70.5 113 73 Q107 75 104 82 Z" fill="#221d1a" />
        <path d="M106 75 Q112 70 120 70.5" fill="none" stroke="#4a4f6a" strokeWidth="1" strokeLinecap="round" />
        <rect x="101.5" y="92.2" width="5.5" height="1.4" rx="0.7" fill="#14110f" />
        <rect x="113" y="92.2" width="5.5" height="1.4" rx="0.7" fill="#14110f" />
        <g className="blink">
          <rect x="102.5" y="96" width="2.6" height="4" rx="1.3" fill="#14110f" />
          <rect x="114.9" y="96" width="2.6" height="4" rx="1.3" fill="#14110f" />
        </g>
        <path d="M106 104.5 Q110 108 114 104.5" fill="none" stroke="#6b2a14" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M91 98 A19 19 0 0 1 129 98" fill="none" stroke="#1a1f33" strokeWidth="3.2" />
        <rect x="87" y="92" width="7" height="13" rx="3" fill="#4ade80" />
        <rect x="126" y="92" width="7" height="13" rx="3" fill="#4ade80" />
      </g>

      {/* Laptop glow on his face and chest */}
      <ellipse className="glow" cx="112" cy="120" rx="30" ry="26" fill="url(#screen-glow)" />

      {/* Typing arm */}
      <path d="M130 128 Q150 140 152 158" fill="none" stroke={HOODIE} strokeWidth="9" strokeLinecap="round" />
      <circle className="type-tap" cx="153" cy="161" r="4" fill={SKIN} />

      {/* Laptop on his lap, back of the lid towards us */}
      <rect x="92" y="138" width="58" height="34" rx="3" fill="#1e2440" stroke="#3a4570" />
      <text x="121" y="159" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="9" fill="#4ade80" className="glow">
        {'</>'}
      </text>

      {/* Coffee arm: rests on his knee, then lifts the mug for a sip */}
      <path fill="none" stroke={HOODIE} strokeWidth="9" strokeLinecap="round" d={armRest}>
        <animate attributeName="d" {...sip} values={[armRest, armRest, armSip, armSip, armRest, armRest].join(';')} />
      </path>
      <g>
        <animateTransform attributeName="transform" type="translate" {...sip} values="72 164;72 164;99 114;99 114;72 164;72 164" />
        <g>
          <animateTransform attributeName="transform" type="rotate" {...sip} values="0;0;28;28;0;0" />
          <g fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.3" strokeLinecap="round">
            <path className="steam" d="M-12 -16 q-3 -4 0 -8 q3 -4 0 -8" />
            <path className="steam" style={{ animationDelay: '0.9s' }} d="M-6 -16 q-3 -4 0 -8 q3 -4 0 -8" />
          </g>
          <path d="M-1 -9 q6 0 6 5 q0 5 -6 5" fill="none" stroke="#e7e5e4" strokeWidth="2.2" />
          <rect x="-17" y="-13" width="16" height="17" rx="2.5" fill="#e7e5e4" />
          <rect x="-17" y="-9" width="16" height="3" fill="#f97316" />
          <circle cx="0" cy="-3" r="4" fill={SKIN} />
        </g>
      </g>
    </svg>
  )
}

/** Moonlit banner: a flower field at night, a coder sitting in it, and a dot-matrix IST clock. */
export function Banner() {
  const time = useIstClock()

  return (
    <div
      className="relative h-48 overflow-hidden bg-[linear-gradient(180deg,#040817_0%,#0a1433_55%,#14224a_100%)] sm:h-60"
      aria-hidden="true"
    >
      <NightField />
      <div className="absolute right-[34%] bottom-[4%] h-[52%] sm:right-[28%]">
        <Coder />
      </div>
      <div className="absolute right-4 bottom-3 h-4 opacity-90 sm:right-6 sm:bottom-4 sm:h-6">
        <DotClock time={time} />
      </div>
    </div>
  )
}
