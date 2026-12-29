import { ArrowRight, Check, Github, Linkedin, MessageCircle } from "lucide-react"
import { Fragment, type CSSProperties } from "react"
import { CvDownloadButton } from "@/components/cv-download-button"
import { Magnetic } from "@/components/experience"
import { HeroVisual } from "@/components/hero-visual"
import { Scribble, Spark } from "@/components/illustrations"
import { XIcon } from "@/components/icons"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import { site } from "@/lib/site"
import { whatsappUrl } from "@/lib/whatsapp"

const delay = (ms: number) => ({ "--d": `calc(${ms}ms + var(--intro, 0ms))` }) as CSSProperties
const rise = "animate-[rise_1s_var(--ease-out-expo)_var(--d)_both]"

function Words({ text, start, className }: { text: string; start: number; className?: string }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={`${word}-${i}`}>
      <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
        <span
          className={`inline-block animate-[word_1s_var(--ease-out-expo)_var(--d)_both] ${className ?? ""}`}
          style={delay(start + i * 55)}
        >
          {word}
        </span>
      </span>{" "}
    </Fragment>
  ))
}

export function Hero({ lang, t }: { lang: Locale; t: Dictionary }) {
  const socials = [
    { href: site.social.github, label: "GitHub", Icon: Github },
    { href: site.social.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: site.social.x, label: "X", Icon: XIcon },
  ]
  const startWords = t.hero.headlineStart.split(" ").length
  const accentWords = t.hero.headlineAccent.split(" ").length

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-28 md:pt-32">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-60" />
      {/* Marginalia, like the edge of a survey map */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-5 top-[34rem] hidden origin-top-left whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.3em] text-subtle-foreground xl:block"
        style={{ transform: "rotate(-90deg)" }}
      >
        02°30′31″S — 28°51′39″E · Bukavu · Lac Kivu
      </div>

      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <div>
          <p
            className={`inline-flex items-center gap-2.5 border-l-2 border-accent py-0.5 pl-3 text-[13px] text-muted-foreground ${rise}`}
            style={delay(0)}
          >
            <span className="relative grid size-2 place-items-center">
              <span className="absolute size-2 animate-pulse-ring rounded-full bg-success" />
              <span className="size-2 rounded-full bg-success" />
            </span>
            {t.hero.available}
          </p>

          <p
            className={`mt-8 flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.16em] text-subtle-foreground ${rise}`}
            style={delay(80)}
          >
            <Spark className="size-3 text-accent" />
            {t.hero.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="font-display mt-4 text-[clamp(2.7rem,6vw,5.4rem)] font-bold leading-[0.95] tracking-[-0.042em] [font-stretch:94%]"
          >
            <span className="sr-only">{site.name} — </span>
            <Words text={t.hero.headlineStart} start={150} />
            <br className="hidden sm:block" />
            <span className="relative inline-block text-accent">
              <Words text={t.hero.headlineAccent} start={150 + startWords * 55} />
              <Scribble delay={900} className="text-accent-2" />
            </span>{" "}
            <Words text={t.hero.headlineEnd} start={150 + (startWords + accentWords) * 55} />
          </h1>

          <p
            className={`mt-7 max-w-xl text-[17px] leading-relaxed text-muted-foreground md:text-lg ${rise}`}
            style={delay(700)}
          >
            {t.hero.intro}
          </p>

          <div className={`mt-9 flex flex-wrap items-center gap-3 ${rise}`} style={delay(820)}>
            <Magnetic>
              <a
                href="#brief"
                className="group relative inline-flex h-13 items-center gap-2 overflow-hidden rounded-[9px] bg-foreground px-7 text-[15px] font-medium text-background transition-transform duration-300 active:scale-[0.98]"
              >
                <span aria-hidden className="absolute inset-0 translate-y-full rounded-full bg-accent transition-transform duration-500 ease-out-expo group-hover:translate-y-0" />
                <span className="relative">{t.hero.ctaPrimary}</span>
                <ArrowRight className="relative size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
            <a
              href={whatsappUrl(t.hero.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-[9px] border border-line-strong bg-surface/70 px-5 text-[15px] font-medium backdrop-blur transition-colors hover:border-[#25D366] hover:text-foreground"
            >
              <MessageCircle className="size-4 text-[#25D366]" aria-hidden />
              {t.hero.ctaWhatsapp}
            </a>
            </Magnetic>
            <a href="#projects" className="px-2 text-[14px] font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline">
              {t.hero.ctaWork}
            </a>
          </div>

          <ul className={`mt-5 flex flex-wrap gap-x-5 gap-y-2 ${rise}`} style={delay(870)}>
            {t.hero.trust.map((item) => (
              <li key={item} className="flex items-center gap-1.5 text-[13px] text-muted-foreground">
                <Check className="size-3.5 text-success" aria-hidden />
                {item}
              </li>
            ))}
          </ul>

          <ul className={`mt-9 flex items-center gap-1 ${rise}`} style={delay(920)}>
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label={`${label} (${t.a11y.newTab})`}
                  className="grid size-10 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground"
                >
                  <Icon className="size-[18px]" aria-hidden />
                </a>
              </li>
            ))}
            <li aria-hidden className="mx-2 h-4 w-px bg-line-strong" />
            <li className="flex items-center gap-2.5">
              <span className="hidden text-[13px] text-subtle-foreground sm:inline">{t.hero.recruiter}</span>
              <CvDownloadButton lang={lang} labels={{ download: t.cv.download, generating: t.cv.generating, error: t.cv.error }} variant="compact" />
            </li>
          </ul>
        </div>

        <HeroVisual
          alt={`${site.name}, ${t.hero.eyebrow}`}
          roles={t.hero.roles}
          rolesLabel={t.hero.rolesLabel}
          location={t.hero.location}
          chips={t.hero.chips}
        />
      </div>

      <div className="container-page mt-20 md:mt-24">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-4">
          {t.metrics.map((metric, i) => (
            <div
              key={metric.label}
              className={`flex flex-col-reverse justify-end gap-2 bg-background p-5 md:p-7 ${rise}`}
              style={delay(1000 + i * 90)}
            >
              <dt className="text-[13px] leading-snug text-muted-foreground">{metric.label}</dt>
              <dd className="font-display text-4xl font-bold tracking-[-0.04em] tabular-nums md:text-5xl">
                <span className="text-gradient">{metric.value}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle-foreground">{t.hero.proofLabel}</span>
          {Object.entries(t.projects.items).slice(0, 6).map(([id, project]) => (
            <a key={id} href="#projects" className="text-[14px] font-semibold tracking-tight text-muted-foreground transition-colors hover:text-foreground">
              {project.title.split(" — ")[0]}
            </a>
          ))}
        </p>
      </div>
    </section>
  )
}
