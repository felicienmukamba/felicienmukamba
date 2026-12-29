import { Reveal } from "@/components/motion"
import { Section, SectionHeading } from "@/components/ui-kit"
import type { Dictionary } from "@/lib/dictionaries"
import { experience } from "@/lib/site"

/** Who I am in three short paragraphs, then the career as a ruled list: dates, role, company. */
export function About({ t }: { t: Dictionary }) {
  const paragraphs = [t.about.paragraphs[0], t.about.paragraphs[2], t.about.paragraphs[3]].filter(Boolean)

  return (
    <Section id="about" labelledBy="about-title">
      <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <SectionHeading id="about-title" index="03" kicker={t.about.kicker} title={t.about.title} accent={t.about.titleAccent} />
          <div className="mt-10 max-w-xl space-y-5 text-[17px] leading-[1.75] text-muted-foreground">
            {paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.06 * i}>
                <p className={i === 0 ? "text-foreground" : undefined}>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1} className="lg:pt-28">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle-foreground">{t.experience.kicker}</h3>
          <ol className="mt-4 border-t border-line-strong">
            {experience.map((job) => {
              const item = t.experience.items[job.id]
              return (
                <li key={job.id} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                  <p className="text-[14px] tabular-nums text-subtle-foreground">{item.period}</p>
                  <div className="min-w-0">
                    <p className="font-display text-[1.1rem] font-semibold leading-snug tracking-[-0.02em]">{item.role}</p>
                    <p className="mt-0.5 text-[14.5px] text-muted-foreground">
                      {job.url ? (
                        <a href={job.url} target="_blank" rel="noopener noreferrer" className="underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent">
                          {job.company}
                          <span className="sr-only"> ({t.a11y.newTab})</span>
                        </a>
                      ) : (
                        job.company
                      )}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        </Reveal>
      </div>
    </Section>
  )
}
