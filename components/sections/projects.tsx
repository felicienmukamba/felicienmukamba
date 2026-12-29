import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/motion"
import { ProjectCover } from "@/components/project-cover"
import { Section, SectionHeading } from "@/components/ui-kit"
import type { Dictionary } from "@/lib/dictionaries"
import { projects, site, type ProjectMeta } from "@/lib/site"

/** One picture per project: the real app when there is one, the drawn cover otherwise. */
function ProjectImage({ project, alt, t }: { project: ProjectMeta; alt: string; t: Dictionary }) {
  const shot = project.screenshots?.[0]
  if (!shot) {
    return (
      <div className="overflow-hidden rounded-lg border border-line">
        <ProjectCover project={project} alt={alt} shotLabels={t.projects.shotLabels} galleryLabel={t.projects.gallery} />
      </div>
    )
  }
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-line bg-surface-2">
      <Image
        src={shot.src}
        alt={alt}
        fill
        sizes="(min-width: 768px) 36rem, 100vw"
        className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
      />
    </div>
  )
}

export function Projects({ t }: { t: Dictionary }) {
  return (
    <Section id="projects" labelledBy="projects-title">
      <SectionHeading id="projects-title" index="01" kicker={t.projects.kicker} title={t.projects.title} accent={t.projects.titleAccent} />

      <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 md:gap-y-16">
        {projects.map((project, i) => {
          const item = t.projects.items[project.id]
          const href = project.links.live ?? project.links.video ?? project.links.code
          const body = (
            <>
              <ProjectImage project={project} alt={`${item.title} — ${item.subtitle}`} t={t} />
              <div className="mt-5 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle-foreground">
                    <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
                    {project.org ? ` · ${project.org}` : ""}
                  </p>
                  <h3 id={`project-${project.id}`} className="font-display mt-2 text-[1.6rem] font-bold leading-tight tracking-[-0.035em] md:text-[1.85rem]">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-md text-[15.5px] leading-relaxed text-muted-foreground">{item.summary}</p>
                </div>
                {href && (
                  <ArrowUpRight
                    className="mt-7 size-5 shrink-0 text-subtle-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                    aria-hidden
                  />
                )}
              </div>
            </>
          )
          return (
            <li key={project.id}>
              <Reveal delay={(i % 2) * 0.06}>
                {href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="group block">
                    {body}
                    <span className="sr-only">({t.a11y.newTab})</span>
                  </a>
                ) : (
                  <article aria-labelledby={`project-${project.id}`} className="group">
                    {body}
                  </article>
                )}
              </Reveal>
            </li>
          )
        })}
      </ul>

      <Reveal className="mt-16">
        <a
          href={site.social.github}
          target="_blank"
          rel="noopener noreferrer me"
          className="group inline-flex items-center gap-2 border-b border-line-strong pb-1 text-[15px] font-medium transition-colors hover:border-accent hover:text-accent"
        >
          {t.projects.more}
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          <span className="sr-only">({t.a11y.newTab})</span>
        </a>
      </Reveal>
    </Section>
  )
}
