import { Reveal } from "@/components/motion"
import { Section, SectionHeading } from "@/components/ui-kit"
import type { Dictionary } from "@/lib/dictionaries"
import { cn } from "@/lib/utils"

/**
 * Skills as an index, like the contents page of a field notebook:
 * a number, the discipline, one plain sentence, then the tools.
 */
export function Skills({ t }: { t: Dictionary }) {
  return (
    <Section id="skills" labelledBy="skills-title">
      <SectionHeading id="skills-title" index="07" kicker={t.skills.kicker} title={t.skills.title} accent={t.skills.titleAccent} />

      <ol className="mt-14 border-t border-line-strong">
        {t.skills.categories.map((category, i) => (
          <li key={category.name} className="border-b border-line-strong">
            <Reveal
              delay={(i % 3) * 0.05}
              className="group grid gap-4 py-8 transition-colors md:grid-cols-[4rem_minmax(0,18rem)_1fr] md:gap-10 md:py-9"
            >
              <span
                aria-hidden
                className={cn(
                  "font-display text-[1.6rem] font-semibold leading-none tabular-nums tracking-[-0.03em] transition-colors",
                  category.highlight ? "text-accent" : "text-subtle-foreground group-hover:text-accent",
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-[1.35rem] font-semibold leading-tight tracking-[-0.02em]">{category.name}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-muted-foreground">{category.description}</p>
              </div>
              <ul className="flex flex-wrap content-start gap-x-1 gap-y-2 text-[15px] md:pt-1">
                {category.items.map((skill, j) => (
                  <li key={skill} className="inline-flex items-center">
                    {skill}
                    {j < category.items.length - 1 && (
                      <span aria-hidden className="mx-2 text-accent/70">
                        /
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
