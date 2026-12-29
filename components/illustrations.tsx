/**
 * Original, code-drawn illustrations for the "Kivu" identity.
 * Everything is deterministic (no Math.random at render) so server and client agree.
 */
import { cn } from "@/lib/utils"

function ring(cx: number, cy: number, r: number, k: number, wobble: number, points = 96) {
  let d = ""
  for (let i = 0; i <= points; i++) {
    const a = (i / points) * Math.PI * 2
    const n =
      Math.sin(a * 3 + k * 0.7) * 0.5 +
      Math.sin(a * 5 - k * 0.45) * 0.3 +
      Math.cos(a * 2 + k * 1.3) * 0.35
    const rr = r + n * wobble * (1 + k * 0.08)
    const x = cx + Math.cos(a) * rr
    const y = cy + Math.sin(a) * rr * 0.92
    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`
  }
  return `${d}Z`
}

/** Topographic contour lines, like a depth map of Lake Kivu. Slowly turns. */
export function KivuContours({
  className,
  rings = 14,
  spin = true,
}: {
  className?: string
  rings?: number
  spin?: boolean
}) {
  const gid = `kc-${rings}-${spin ? 1 : 0}`
  return (
    <svg viewBox="0 0 600 600" className={cn("pointer-events-none", className)} aria-hidden>
      <defs>
        <InkFilter id={`${gid}-ink`} scale={3} />
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--accent)" />
          <stop offset="0.55" stopColor="var(--accent-3)" />
          <stop offset="1" stopColor="var(--accent-2)" />
        </linearGradient>
      </defs>
      <g filter={`url(#${gid}-ink)`}>
      <g className={spin ? "origin-center animate-spin-slow" : undefined} style={{ transformBox: "fill-box" }}>
        {Array.from({ length: rings }, (_, k) => (
          <path
            key={k}
            d={ring(300, 300, 40 + k * 18, k, 10 + k * 1.4)}
            fill="none"
            stroke={`url(#${gid})`}
            strokeOpacity={Math.max(0.08, 0.7 - k * 0.045)}
            strokeWidth={k % 4 === 0 ? 1.6 : 1}
            strokeDasharray={k % 3 === 1 ? "2 7" : undefined}
          />
        ))}
      </g>
      </g>
    </svg>
  )
}

/** The two hills of the logo over the lake, with a rising sun. For the footer and contact. */
export function HillsHorizon({ className }: { className?: string }) {
  const waves = Array.from({ length: 7 }, (_, i) => i)
  const wave = (y: number, amp: number, len: number) => {
    let d = `M0 ${y}`
    for (let x = 0; x <= 2400; x += len) d += ` q ${len / 4} ${-amp} ${len / 2} 0 t ${len / 2} 0`
    return d
  }
  return (
    <svg viewBox="0 0 1200 360" preserveAspectRatio="xMidYMax slice" className={cn("pointer-events-none", className)} aria-hidden>
      <defs>
        <radialGradient id="hh-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="var(--accent-3)" />
          <stop offset="0.55" stopColor="var(--accent)" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hh-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--surface-2)" />
          <stop offset="1" stopColor="var(--background)" />
        </linearGradient>
        <InkFilter id="hh-ink" scale={2.5} />
        <clipPath id="hh-lake">
          <rect x="0" y="250" width="1200" height="110" />
        </clipPath>
      </defs>
      <circle cx="600" cy="230" r="150" fill="url(#hh-sun)" opacity="0.55" className="origin-[600px_230px] animate-sun" />
      <circle cx="600" cy="230" r="70" fill="var(--accent)" opacity="0.9" />
      <path d="M0 250 L260 120 L430 210 L600 70 L770 210 L940 120 L1200 250 Z" fill="url(#hh-hill)" stroke="var(--line-strong)" />
      <path d="M260 120 L430 210 L600 70 L770 210 L940 120" fill="none" stroke="var(--accent)" strokeOpacity="0.6" strokeWidth="1.5" strokeLinejoin="round" filter="url(#hh-ink)" />
      <rect x="0" y="250" width="1200" height="110" fill="var(--background)" />
      <g clipPath="url(#hh-lake)" filter="url(#hh-ink)">
        {waves.map((i) => (
          <path
            key={i}
            d={wave(262 + i * 14, 3 + i * 0.6, 120 + i * 30)}
            fill="none"
            stroke={i % 2 ? "var(--accent-2)" : "var(--accent)"}
            strokeOpacity={0.45 - i * 0.05}
            strokeWidth="1.2"
            style={{ animation: `wave-drift ${22 + i * 6}s linear infinite` }}
          />
        ))}
      </g>
    </svg>
  )
}

/**
 * A hand-drawn underline: a slightly uneven brush stroke that draws itself in.
 * Several shapes, chosen by `variant`, so two headings never get the same line.
 */
const scribbles = [
  "M2 9c18-4 40-6 62-4 21 2 40 1 58-2 19-3 39-3 54 1 12 3 25 4 42 0",
  "M3 7c22 3 44 4 66 1 24-3 43-5 66-2 20 3 39 3 58-1 8-2 16-2 25 0",
  "M2 10c16-6 36-7 55-5s37 3 57 0 42-5 62-3c14 1 26 3 42 1",
]

export function Scribble({ className, variant = 0, delay = 0 }: { className?: string; variant?: number; delay?: number }) {
  return (
    <svg
      viewBox="0 0 220 14"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute -bottom-[0.12em] left-0 h-[0.22em] w-full overflow-visible", className)}
      aria-hidden
    >
      <path
        d={scribbles[variant % scribbles.length]}
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        pathLength={100}
        className="draw-in"
        style={{ ["--len" as string]: "100px", ["--d" as string]: `calc(${delay}ms + var(--intro, 0ms))` }}
      />
    </svg>
  )
}

/** SVG filter that makes machine-perfect strokes wobble like ink on paper. */
export function InkFilter({ id, scale = 2.2 }: { id: string; scale?: number }) {
  return (
    <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
      <feDisplacementMap in="SourceGraphic" scale={scale} xChannelSelector="R" yChannelSelector="G" />
    </filter>
  )
}

/** Survey benchmark: the small surveyor's mark used beside labels (not a sparkle). */
export function Spark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("shrink-0", className)} aria-hidden>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 1.5v6M12 16.5v6M1.5 12h6M16.5 12h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
    </svg>
  )
}
