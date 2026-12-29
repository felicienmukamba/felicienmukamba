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
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--accent)" />
          <stop offset="0.55" stopColor="var(--accent-3)" />
          <stop offset="1" stopColor="var(--accent-2)" />
        </linearGradient>
      </defs>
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
        <clipPath id="hh-lake">
          <rect x="0" y="250" width="1200" height="110" />
        </clipPath>
      </defs>
      <circle cx="600" cy="230" r="150" fill="url(#hh-sun)" opacity="0.55" className="origin-[600px_230px] animate-sun" />
      <circle cx="600" cy="230" r="70" fill="var(--accent)" opacity="0.9" />
      <path d="M0 250 L260 120 L430 210 L600 70 L770 210 L940 120 L1200 250 Z" fill="url(#hh-hill)" stroke="var(--line-strong)" />
      <path d="M260 120 L430 210 L600 70 L770 210 L940 120" fill="none" stroke="var(--accent)" strokeOpacity="0.5" strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="0" y="250" width="1200" height="110" fill="var(--background)" />
      <g clipPath="url(#hh-lake)">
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

/** Small decorative sparkle used beside headings. */
export function Spark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("shrink-0", className)} aria-hidden>
      <path d="M12 1c.6 5.6 4.4 9.4 11 11-6.6 1.6-10.4 5.4-11 11-.6-5.6-4.4-9.4-11-11 6.6-1.6 10.4-5.4 11-11Z" fill="currentColor" />
    </svg>
  )
}
