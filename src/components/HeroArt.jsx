import { motion, useReducedMotion } from 'framer-motion'

const REVENUE = 'M40 360 C130 350 190 270 280 230 C370 190 440 130 560 80'
const COST = 'M40 370 C140 365 210 340 290 322 C370 304 450 290 560 280'
const AREA = `${REVENUE} L560 280 C450 290 370 304 290 322 C210 340 140 365 40 370 Z`

const chips = [
  { label: 'Search', dot: 'bg-coral', pos: 'left-[30%] -top-3', anim: 'animate-float' },
  { label: 'Social', dot: 'bg-amber', pos: 'right-[34%] -top-3', anim: 'animate-float-slow' },
  { label: 'Monetisation', dot: 'bg-amber', pos: 'left-[8%] -bottom-3', anim: 'animate-float-slow' },
  { label: 'Digital', dot: 'bg-coral', pos: 'right-[8%] -bottom-3', anim: 'animate-float' },
]

// Animated "spread" chart: revenue per click rising above cost per click. Purely illustrative.
const HeroArt = () => {
  const reduce = useReducedMotion()
  const draw = (delay) =>
    reduce
      ? {}
      : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 1.8, delay, ease: 'easeInOut' } }

  return (
    <div className="relative mx-auto w-full max-w-[640px]" aria-hidden="true">
      <div className="absolute inset-6 rounded-full bg-coral/10 blur-[80px]" />
      <div className="absolute -right-6 top-1/3 h-48 w-48 rounded-full bg-amber/15 blur-[70px]" />

      <div className="relative rounded-[2rem] border border-line bg-surface/85 p-3 shadow-2xl backdrop-blur-sm sm:p-5">
        <div className="mb-2 flex items-center justify-between px-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse-soft rounded-full bg-coral" />
            Spread monitor
          </span>
          <span className="rounded-full border border-line px-2 py-0.5 text-muted">Illustrative</span>
        </div>

        <svg viewBox="0 0 600 430" className="block h-auto w-full" role="presentation">
          <defs>
            <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FF5A4E" stopOpacity="0.34" />
              <stop offset="1" stopColor="#FFB547" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="hero-rev" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#FF5A4E" />
              <stop offset="1" stopColor="#FFB547" />
            </linearGradient>
          </defs>

          {[100, 170, 240, 310, 380].map((y) => (
            <line key={y} x1="30" x2="570" y1={y} y2={y} stroke="#ECE6E2" strokeDasharray="3 7" />
          ))}
          {[40, 175, 310, 445, 560].map((x) => (
            <line key={x} x1={x} x2={x} y1="60" y2="395" stroke="#ECE6E2" strokeOpacity="0.7" />
          ))}

          <motion.path
            d={AREA}
            fill="url(#hero-area)"
            {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1.2, delay: 1.2 } })}
          />

          <motion.path d={COST} fill="none" stroke="#4A4440" strokeWidth="3" strokeLinecap="round" {...draw(0.1)} />
          <motion.path d={REVENUE} fill="none" stroke="url(#hero-rev)" strokeWidth="4" strokeLinecap="round" {...draw(0.4)} />

          {/* spread bracket */}
          <line x1="560" x2="560" y1="84" y2="276" stroke="#FFB547" strokeWidth="1.5" strokeDasharray="4 5" />
          <circle cx="560" cy="80" r="5" fill="#FFB547" />
          <circle cx="560" cy="280" r="5" fill="#FFB547" />
          <text x="546" y="184" textAnchor="end" fill="#9A5208" fontFamily="JetBrains Mono, monospace" fontSize="13" letterSpacing="2.5">
            THE SPREAD
          </text>

          <text x="70" y="312" fill="#C73329" fontFamily="JetBrains Mono, monospace" fontSize="12" letterSpacing="1.5">
            REVENUE / CLICK
          </text>
          <text x="70" y="404" fill="#6B6460" fontFamily="JetBrains Mono, monospace" fontSize="12" letterSpacing="1.5">
            COST / CLICK
          </text>

          {!reduce && (
            <>
              <circle r="7" fill="#FF5A4E">
                <animateMotion dur="7s" repeatCount="indefinite" path={REVENUE} />
              </circle>
              <circle r="11" fill="#FF5A4E" fillOpacity="0.25">
                <animateMotion dur="7s" repeatCount="indefinite" path={REVENUE} />
              </circle>
              <circle r="6" fill="#4A4440">
                <animateMotion dur="9s" repeatCount="indefinite" path={COST} />
              </circle>
            </>
          )}
        </svg>
      </div>

      {chips.map((c) => (
        <span
          key={c.label}
          className={`absolute ${c.pos} ${c.anim} hidden items-center sm:inline-flex gap-2 rounded-full border border-line-strong bg-surface/95 px-3 py-1.5 font-mono text-[11px] text-strong shadow-lg backdrop-blur`}
        >
          <span className={`h-2 w-2 rounded-full ${c.dot}`} />
          {c.label}
        </span>
      ))}
    </div>
  )
}

export default HeroArt
