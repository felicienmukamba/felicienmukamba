import {
  ArrowUpRight,
  Gem,
  Globe,
  GraduationCap,
  HeartHandshake,
  Laptop,
  ShoppingBag,
  Sparkles,
} from "lucide-react"
import { Reveal, Spotlight } from "@/components/motion"
import { Section, SectionHeading, Tag } from "@/components/ui-kit"
import type { Dictionary } from "@/lib/dictionaries"
import { ecosystemPlatforms, sosideHub, type EcosystemId } from "@/lib/site"
import { cn } from "@/lib/utils"

const platformIcons: Record<EcosystemId, typeof Globe> = {
  business: ShoppingBag,
  school: GraduationCap,
  ong: HeartHandshake,
  mine: Gem,
  store: Laptop,
}

/** 6-column bento: 2 wide flagship cards on top, 3 sector cards on the second row. */
function bentoSpan(index: number) {
  if (index < 2) return "lg:col-span-3"
  if (index === 4) return "md:col-span-2 lg:col-span-2"
  return "lg:col-span-2"
}

export function Ecosystem({ t }: { t: Dictionary }) {
  const { ecosystem } = t

  return (
    <Section id="ecosystem" labelledBy="ecosystem-title">
      <SectionHeading
        id="ecosystem-title"
        index="02"
        kicker={ecosystem.kicker}
        title={ecosystem.title}
        accent={ecosystem.titleAccent}
        intro={ecosystem.intro}
      />

      {/* Main SOSIDE Hub card */}
      <Reveal className="mt-12">
        <Spotlight className="card relative overflow-hidden rounded-[2rem] border-accent/40 bg-[linear-gradient(155deg,var(--accent-soft),transparent_60%)] p-7 md:p-9">
          <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-45" />
          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent-soft px-3.5 py-1 font-mono text-[12px] font-medium text-accent">
                  <Sparkles className="size-3.5" aria-hidden />
                  {ecosystem.hub.badge}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2/80 px-3 py-1 font-mono text-[11px] text-muted-foreground">
                  <span className="size-1.5 rounded-full bg-success" aria-hidden />
                  {sosideHub.domain}
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] md:text-3xl">
                {ecosystem.hub.title}
              </h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-muted-foreground">
                {ecosystem.hub.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.14em] text-subtle-foreground">
                  {ecosystem.hub.divisionsLabel}
                </span>
                <ul className="flex flex-wrap gap-1.5" aria-label={ecosystem.hub.divisionsLabel}>
                  {sosideHub.divisions.map((division) => (
                    <Tag key={division} tone="accent">
                      {division}
                    </Tag>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href={sosideHub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-[14px] font-medium text-background transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              <Globe className="size-4" aria-hidden />
              {ecosystem.hub.cta}
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              <span className="sr-only">({t.a11y.newTab})</span>
            </a>
          </div>
        </Spotlight>
      </Reveal>

      {/* 5 Live Ecosystem Platforms Bento Grid */}
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {ecosystemPlatforms.map((platform, i) => {
          const Icon = platformIcons[platform.id]
          const item = ecosystem.items[platform.id]

          return (
            <Reveal key={platform.id} delay={i * 0.05} className={cn("h-full", bentoSpan(i))}>
              <Spotlight className="card flex h-full flex-col justify-between rounded-3xl p-7 transition-all duration-300">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid size-11 place-items-center rounded-2xl border border-line bg-surface-2 text-foreground">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface-2/80 px-3 py-1 font-mono text-[11px] font-medium text-muted-foreground">
                      <span className="size-1.5 rounded-full bg-success" aria-hidden />
                      {platform.domain}
                    </span>
                  </div>

                  <div className="mt-5">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      {item.badge}
                    </span>
                    <h3 className="mt-1.5 text-xl font-semibold leading-snug tracking-[-0.02em]">
                      {item.name}
                    </h3>
                    <p className="mt-0.5 text-[13.5px] font-medium text-muted-foreground">
                      {item.subtitle}
                    </p>
                  </div>

                  <p className="mt-3.5 text-[14.5px] leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-5">
                  <ul className="flex flex-wrap gap-1.5" aria-label={item.name}>
                    {item.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </ul>

                  <div className="mt-5 border-t border-line pt-4">
                    <a
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex w-full items-center justify-between rounded-2xl border border-line bg-surface-2/60 px-4 py-2.5 text-[13px] font-medium text-foreground transition-colors hover:border-accent/40 hover:bg-surface-2"
                    >
                      <span>{ecosystem.visitLabel}</span>
                      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                      <span className="sr-only">({t.a11y.newTab})</span>
                    </a>
                  </div>
                </div>
              </Spotlight>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
