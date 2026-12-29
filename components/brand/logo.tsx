"use client"

import { useId, type CSSProperties } from "react"
import { cn } from "@/lib/utils"

/**
 * The "Pont" monogram: one unbroken line draws the F and runs on into the M,
 * whose two peaks are the hills above Lake Kivu. The F's crossbar is the second
 * stroke; the lake-coloured dot under the arch is the person the work is for.
 *
 * Geometry lives on a 64-unit grid so the favicon, the header and the
 * preloader all share one drawing (see public/brand/*.svg for static files).
 */
export const markPath = "M13 49V15h11l8 13 8-13h11v34"
export const markBar = "M13 32h8"
const markLength = 121
const barLength = 8

export function LogoMark({
  className,
  tile = true,
  animate = false,
  delay = 0,
  title,
}: {
  className?: string
  /** Draw the dark rounded tile behind the mark. */
  tile?: boolean
  /** Draw the strokes in on mount. */
  animate?: boolean
  delay?: number
  title?: string
}) {
  const id = useId().replace(/:/g, "")
  const stroke = (len: number, d: number) =>
    animate ? ({ "--len": `${len}px`, "--d": `${delay + d}ms` } as CSSProperties) : undefined

  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("shrink-0", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id={`${id}-m`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#FF6A3D" />
          <stop offset="1" stopColor="#FFC36B" />
        </linearGradient>
      </defs>
      {tile && <rect width="64" height="64" rx="16" fill="#0B0C10" />}
      <path
        d={markPath}
        fill="none"
        stroke={`url(#${id}-m)`}
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={markLength}
        className={animate ? "draw-in" : undefined}
        style={stroke(markLength, 0)}
      />
      <path
        d={markBar}
        fill="none"
        stroke={tile ? "#F4F1EA" : "currentColor"}
        strokeWidth="5.2"
        strokeLinecap="round"
        pathLength={barLength}
        className={animate ? "draw-in" : undefined}
        style={stroke(barLength, 650)}
      />
      <circle
        cx="32"
        cy="45"
        r="3.4"
        fill="#3FE0D0"
        className={animate ? "animate-[pop_0.7s_var(--ease-out-expo)_both] [transform-box:fill-box] [transform-origin:center]" : undefined}
        style={animate ? { animationDelay: `${delay + 900}ms` } : undefined}
      />
    </svg>
  )
}

/** Mark + name, for the header and footer. */
export function Logo({ className, showName = true }: { className?: string; showName?: boolean }) {
  return (
    <span className={cn("group inline-flex items-center gap-2.5", className)}>
      <LogoMark className="size-8 transition-transform duration-700 ease-out-expo group-hover:-rotate-6 group-hover:scale-105" />
      {showName && (
        <span className="font-display text-[15px] font-semibold leading-none tracking-[-0.02em]">
          Félicien<span className="text-accent">.</span>
        </span>
      )}
    </span>
  )
}
