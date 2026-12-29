"use client"

import dynamic from "next/dynamic"
import Image from "next/image"
import { Suspense, useEffect, useState, type PointerEvent } from "react"
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion"
import { MapPin } from "lucide-react"
import { site } from "@/lib/site"
import { easeOutExpo } from "@/components/motion"
import { KivuContours, Spark } from "@/components/illustrations"

const AgentNetwork = dynamic(() => import("@/components/agent-network"), { ssr: false })

function RoleTicker({ roles, label }: { roles: string[]; label: string }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2600)
    return () => clearInterval(id)
  }, [roles.length])

  return (
    <p className="flex items-center gap-2 text-[13px]">
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle-foreground">{label}</span>
      <span className="relative inline-flex h-5 min-w-40 overflow-hidden font-medium">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={roles[index]}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="absolute inset-0 whitespace-nowrap"
          >
            {roles[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  )
}

/** Circular text badge that turns slowly, set on a path. */
function SpinningBadge({ text }: { text: string }) {
  return (
    <div className="relative grid size-28 place-items-center rounded-full border border-line bg-background/70 backdrop-blur-md md:size-32">
      <svg viewBox="0 0 120 120" className="absolute inset-0 size-full animate-spin-slow" aria-hidden>
        <defs>
          <path id="badge-circle" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
        </defs>
        <text className="fill-muted-foreground font-mono text-[9.5px] uppercase tracking-[0.3em]">
          <textPath href="#badge-circle" textLength="285" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <Spark className="size-7 text-accent" />
    </div>
  )
}

function useLayer(px: MotionValue<number>, py: MotionValue<number>, depth: number) {
  const x = useTransform(px, (v) => v * depth)
  const y = useTransform(py, (v) => v * depth)
  return { x, y }
}

const intro = (ms: number) => ({ animationDelay: `calc(${ms}ms + var(--intro, 0ms))` })
const rise = "animate-[rise_1.3s_var(--ease-out-expo)_both]"

export function HeroVisual({
  alt,
  roles,
  rolesLabel,
  location,
  chips,
}: {
  alt: string
  roles: string[]
  rolesLabel: string
  location: string
  chips: { founder: string; gdsc: string }
}) {
  // Pointer position in [-1, 1], smoothed; each layer moves by its own depth.
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const px = useSpring(rawX, { stiffness: 90, damping: 20 })
  const py = useSpring(rawY, { stiffness: 90, damping: 20 })
  const contours = useLayer(px, py, -14)
  const sun = useLayer(px, py, -24)
  const person = useLayer(px, py, 8)
  const front = useLayer(px, py, 20)

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return
    const r = e.currentTarget.getBoundingClientRect()
    rawX.set(((e.clientX - r.left) / r.width) * 2 - 1)
    rawY.set(((e.clientY - r.top) / r.height) * 2 - 1)
  }

  return (
    <div
      className="relative mx-auto aspect-[4/5] w-full max-w-[31rem]"
      onPointerMove={onMove}
      onPointerLeave={() => {
        rawX.set(0)
        rawY.set(0)
      }}
    >
      {/* Depth map of the lake, behind everything */}
      <motion.div style={contours} className="absolute inset-[-16%]">
        <div style={intro(150)} className={`size-full ${rise}`}>
          <KivuContours className="size-full opacity-75" />
        </div>
      </motion.div>
      <div className="absolute inset-[-6%] opacity-60">
        <Suspense fallback={null}>
          <AgentNetwork />
        </Suspense>
      </div>

      {/* Magma sun */}
      <motion.div style={sun} className="absolute left-[18%] top-[5%] aspect-square w-[64%]">
        <div style={intro(260)} className={`size-full ${rise}`}>
          <div className="size-full animate-sun rounded-full bg-[radial-gradient(circle_at_35%_30%,var(--accent-3),var(--accent)_58%,transparent_72%)] opacity-95" />
        </div>
      </motion.div>

      {/* Arch window, the shape of the logo's gateway */}
      <div
        style={intro(360)}
        className={`absolute inset-x-[10%] bottom-0 top-[32%] overflow-hidden rounded-t-full border border-line-strong bg-[linear-gradient(180deg,color-mix(in_oklch,var(--surface)_35%,transparent),var(--surface))] backdrop-blur-[2px] ${rise}`}
      >
        <div aria-hidden className="bg-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(180deg,black,transparent)]" />
      </div>

      {/* The portrait, popping out of the arch */}
      <motion.div style={person} className="absolute inset-x-[2%] bottom-0 top-[9%] [clip-path:inset(-40%_-40%_0_-40%)]">
        <div style={intro(460)} className={`relative size-full ${rise}`}>
          <Image
            src={site.cutout}
            alt={alt}
            fill
            priority
            sizes="(min-width: 1024px) 31rem, 92vw"
            className="object-contain object-bottom drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]"
          />
        </div>
      </motion.div>
      <div aria-hidden className="absolute inset-x-[-10%] bottom-0 h-1/4 bg-gradient-to-t from-background via-background/80 to-transparent" />

      {/* Floating labels */}
      <motion.div style={front} className="pointer-events-none absolute inset-0">
        <div style={intro(900)} className={`absolute left-[-4%] top-[36%] ${rise}`}>
          <span className="card inline-block animate-[float_7s_ease-in-out_infinite] rounded-full px-3.5 py-2 text-[12px] font-medium shadow-lg">
            {chips.founder}
          </span>
        </div>
        <div style={intro(1000)} className={`absolute right-[-3%] top-[60%] ${rise}`}>
          <span className="card inline-block animate-[float_8s_ease-in-out_-3s_infinite] rounded-full px-3.5 py-2 text-[12px] font-medium shadow-lg">
            {chips.gdsc}
          </span>
        </div>
        <div style={intro(700)} className={`absolute right-[-4%] top-[0%] hidden sm:block ${rise}`}>
          <SpinningBadge text={`${site.name} · Bukavu · Kivu · `} />
        </div>
      </motion.div>

      <div style={intro(1100)} className={`absolute bottom-[3%] left-1/2 z-10 -translate-x-1/2 ${rise}`}>
        <div className="card flex flex-col items-center gap-1 rounded-2xl px-4 py-2.5 shadow-lg">
          <RoleTicker roles={roles} label={rolesLabel} />
          <p className="flex items-center gap-1.5 text-[11px] text-subtle-foreground">
            <MapPin className="size-3" aria-hidden />
            {location}
          </p>
        </div>
      </div>
    </div>
  )
}
