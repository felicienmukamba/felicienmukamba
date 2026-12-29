import type { ReactNode } from "react"
import { Scribble } from "@/components/illustrations"
import { Reveal, WordsReveal } from "@/components/motion"
import { cn } from "@/lib/utils"

export function SectionHeading({
  id,
  index,
  kicker,
  title,
  accent,
  intro,
  className,
}: {
  id: string
  index: string
  kicker: string
  title: string
  accent: string
  intro?: string
  className?: string
}) {
  return (
    <div className={cn("relative", className)}>
      <span
        aria-hidden
        className="text-outline font-display pointer-events-none absolute -left-1 -top-10 select-none text-[clamp(5rem,12vw,9.5rem)] font-bold leading-none tracking-[-0.06em] opacity-70 md:-top-16"
      >
        {index}
      </span>
      <Reveal className="relative">
        <p className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.16em] text-subtle-foreground">
          <span className="text-accent">{index}</span>
          <span aria-hidden className="h-px w-8 bg-gradient-to-r from-accent to-transparent" />
          {kicker}
        </p>
      </Reveal>
      <h2
        id={id}
        className="font-display relative mt-5 text-[clamp(2.3rem,5.2vw,4.3rem)] font-bold leading-[0.98] tracking-[-0.042em] [font-stretch:95%]"
      >
        <WordsReveal text={title} />{" "}
        <span className="relative inline-block text-accent">
          <WordsReveal text={accent} delay={0.12} />
          <Scribble variant={Number(index) || 0} delay={500} className="text-accent-2" />
        </span>
      </h2>
      {intro && (
        <Reveal delay={0.15} className="relative">
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
        </Reveal>
      )}
    </div>
  )
}

export function Section({
  id,
  labelledBy,
  className,
  children,
}: {
  id: string
  labelledBy: string
  className?: string
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("container-page py-24 md:py-32", className)}>
      {children}
    </section>
  )
}

export function Tag({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "accent" }) {
  return (
    <li
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-1 text-[12px] leading-none",
        tone === "accent" ? "border-accent/35 text-foreground" : "border-line-strong text-muted-foreground",
      )}
    >
      <span aria-hidden className={cn("size-1 rotate-45", tone === "accent" ? "bg-accent" : "bg-subtle-foreground")} />
      {children}
    </li>
  )
}

export function Marquee({ items }: { items: readonly string[] }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-12 pr-12">
      {items.map((item) => (
        <li key={item} className="whitespace-nowrap text-lg font-medium tracking-tight text-subtle-foreground md:text-xl">
          {item}
        </li>
      ))}
    </ul>
  )

  return (
    <div className="mask-fade-x group flex overflow-hidden py-2">
      <div className="flex animate-marquee group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
