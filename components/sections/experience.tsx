import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/motion"
import { Section, SectionHeading, Tag } from "@/components/ui-kit"
import type { Dictionary } from "@/lib/dictionaries"
import { experience } from "@/lib/site"

/**
 * Career as a ledger: one ruled row per role, the dates set large on the left
 * like the margin of a notebook, the story on the right.
 */
export function Experience({ t }: { t: Dictionary }) {
  return (
    <Section id="experience" labelledBy="experience-title">
      <SectionHeading
        id="experience-title"
        index="06"
        kicker={t.experience.kicker}
        title={t.experience.title}
        accent={t.experience.titleAccent}
      />

      <ol className="mt-14 border-t border-line-strong">
        {experience.map((job, i) => {
          const item = t.experience.items[job.id]
          return (
            <li key={job.id} className="border-b border-line-strong">
              <Reveal delay={0.04} className="grid gap-6 py-10 md:grid-cols-[13rem_1fr] md:gap-12 md:py-12">
                <div>
                  <p className="font-display text-[1.7rem] font-semibold leading-none tracking-[-0.03em] tabular-nums md:text-[2rem]">
                    {item.period}
                  </p>
                  <p className="mt-3 text-[14px] text-muted-foreground">{item.location}</p>
                  {i === 0 && (
                    <p className="mt-4 inline-flex items-center gap-2 text-[13px] text-accent">
                      <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                      {t.hero.rolesLabel}
                    </p>
                  )}
                </div>

                <div className="max-w-3xl">
                  <h3 className="font-display text-[1.45rem] font-semibold leading-tight tracking-[-0.025em] md:text-[1.7rem]">
                    {item.role}
                  </h3>
                  <p className="mt-1.5 text-[15px] font-medium text-accent">
                    {job.url ? (
                      <a
                        href={job.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
                      >
                        {job.company}
                        <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                        <span className="sr-only">({t.a11y.newTab})</span>
                      </a>
                    ) : (
                      job.company
                    )}
                  </p>
                  <p className="mt-4 text-[16px] leading-relaxed text-muted-foreground">{item.description}</p>
                  <ul className="mt-5 space-y-2.5">
                    {item.achievements.map((a) => (
                      <li key={a} className="grid grid-cols-[1.25rem_1fr] text-[15.5px] leading-relaxed">
                        <span aria-hidden className="mt-[0.7em] h-px w-3 bg-accent" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                  {job.tech && (
                    <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Stack">
                      {job.tech.map((tech) => (
                        <Tag key={tech}>{tech}</Tag>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
