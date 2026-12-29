import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/motion"
import { Section, SectionHeading } from "@/components/ui-kit"
import type { Dictionary } from "@/lib/dictionaries"
import { ecosystemPlatforms, sosideHub } from "@/lib/site"

/** SOSIDE: one line for the company, then one picture and one line per live platform. */
export function Ecosystem({ t }: { t: Dictionary }) {
  const { ecosystem } = t

  return (
    <Section id="ecosystem" labelledBy="ecosystem-title">
      <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <SectionHeading
          id="ecosystem-title"
          index="02"
          kicker={ecosystem.kicker}
          title={ecosystem.title}
          accent={ecosystem.titleAccent}
          intro={ecosystem.intro}
        />
        <Reveal>
          <a
            href={sosideHub.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border-b border-line-strong pb-1 text-[15px] font-medium transition-colors hover:border-accent hover:text-accent"
          >
            {sosideHub.domain}
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            <span className="sr-only">({t.a11y.newTab})</span>
          </a>
        </Reveal>
      </div>

      <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {ecosystemPlatforms.map((platform, i) => {
          const item = ecosystem.items[platform.id]
          const shot = platform.screenshots[0]
          return (
            <li key={platform.id}>
              <Reveal delay={(i % 3) * 0.05}>
                <a href={platform.url} target="_blank" rel="noopener noreferrer" className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-line bg-surface-2">
                    <Image
                      src={shot.src}
                      alt={`${item.name} — ${item.subtitle}`}
                      fill
                      sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-display text-[1.25rem] font-bold tracking-[-0.03em]">{item.name}</h3>
                      <p className="mt-1 text-[14.5px] leading-snug text-muted-foreground">{item.subtitle}</p>
                    </div>
                    <ArrowUpRight
                      className="mt-1 size-4 shrink-0 text-subtle-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden
                    />
                  </div>
                  <span className="sr-only">({t.a11y.newTab})</span>
                </a>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
