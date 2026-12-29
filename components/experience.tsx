"use client"

import { motion, useMotionValue, useSpring } from "framer-motion"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"

/**
 * A two-part cursor (dot + lagging ring) for mouse users only.
 * Over links and buttons the ring grows; elements with data-cursor="label" show that label.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [hover, setHover] = useState<string | boolean>(false)
  const [down, setDown] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 420, damping: 38, mass: 0.6 })
  const ry = useSpring(y, { stiffness: 420, damping: 38, mass: 0.6 })

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!fine || reduced) return
    setEnabled(true)
    document.documentElement.classList.add("has-cursor")

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      x.set(e.clientX)
      y.set(e.clientY)
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("a, button, [data-cursor], input, textarea, select, label")
      if (!el) return setHover(false)
      if (el.matches("input, textarea, select")) return setHover("text")
      setHover(el.dataset.cursor || true)
    }
    const leave = () => {
      x.set(-100)
      y.set(-100)
    }
    const press = () => setDown(true)
    const release = () => setDown(false)
    window.addEventListener("pointermove", move, { passive: true })
    document.addEventListener("pointerleave", leave)
    window.addEventListener("pointerdown", press)
    window.addEventListener("pointerup", release)
    return () => {
      document.documentElement.classList.remove("has-cursor")
      window.removeEventListener("pointermove", move)
      document.removeEventListener("pointerleave", leave)
      window.removeEventListener("pointerdown", press)
      window.removeEventListener("pointerup", release)
    }
  }, [x, y])

  if (!enabled) return null
  const label = typeof hover === "string" && hover !== "text" ? hover : null
  const size = label ? 84 : hover === "text" ? 4 : hover ? 52 : 30

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[150]">
      <motion.div
        className="absolute left-0 top-0 grid place-items-center rounded-full border border-accent/70 text-[11px] font-medium uppercase tracking-[0.12em] text-accent-foreground"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: size,
          height: hover === "text" ? 26 : size,
          backgroundColor: label ? "var(--accent)" : hover ? "color-mix(in oklch, var(--accent) 14%, transparent)" : "rgba(0,0,0,0)",
          scale: down ? 0.85 : 1,
        }}
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
      >
        {label}
      </motion.div>
      <motion.div
        className="absolute left-0 top-0 size-1.5 rounded-full bg-accent"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: label ? 0 : 1 }}
      />
    </div>
  )
}

/** Pulls its child a little toward the pointer, like a magnet. */
export function Magnetic({ children, strength = 0.28, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(0, { stiffness: 260, damping: 18 })
  const y = useSpring(0, { stiffness: 260, damping: 18 })

  return (
    <motion.div
      ref={ref}
      className={cn("inline-flex", className)}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}
