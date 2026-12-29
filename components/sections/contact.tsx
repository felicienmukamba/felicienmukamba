import { ArrowUpRight } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { Reveal } from "@/components/motion"
import { KivuContours, Scribble } from "@/components/illustrations"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import { site } from "@/lib/site"

export function Contact({ t }: { lang: Locale; t: Dictionary }) {
  const links = [
    { href: `mailto:${site.email}`, label: site.email, external: false },
    { href: site.social.linkedin, label: "LinkedIn", external: true },
    { href: site.social.github, label: "GitHub", external: true },
    { href: site.social.x, label: "X", external: true },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="container-page py-24 md:py-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-xl border border-line bg-surface px-5 py-12 sm:px-8 md:px-14 md:py-20">
          <KivuContours rings={14} className="pointer-events-none absolute -right-56 -top-56 size-[34rem] opacity-30" />

          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <p className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.16em] text-subtle-foreground">
                <span className="text-accent">04</span>
                <span aria-hidden className="h-px w-8 bg-line-strong" />
                {t.contact.kicker}
              </p>
              <h2
                id="contact-title"
                className="font-display mt-6 text-[clamp(2.4rem,7vw,4.6rem)] font-bold leading-[0.95] tracking-[-0.05em] [font-stretch:92%]"
              >
                {t.contact.title}{" "}
                <span className="relative inline-block text-accent">
                  {t.contact.titleAccent}
                  <Scribble variant={2} className="text-accent-2" />
                </span>
              </h2>
              <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted-foreground">{t.contact.description}</p>

              <ul className="mt-10 space-y-3">
                {links.map(({ href, label, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer me" } : {})}
                      className="group inline-flex max-w-full items-center gap-2 break-all text-[15px] font-medium transition-colors hover:text-accent"
                    >
                      {label}
                      <ArrowUpRight className="size-4 shrink-0 text-subtle-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden />
                      {external && <span className="sr-only">({t.a11y.newTab})</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <ContactForm labels={t.contact.form} />
          </div>
        </div>
      </Reveal>
    </section>
  )
}
