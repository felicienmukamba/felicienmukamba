import { ArrowUp, ArrowUpRight } from "lucide-react"
import type { Dictionary } from "@/lib/dictionaries"
import { LogoMark } from "@/components/brand/logo"
import { HillsHorizon } from "@/components/illustrations"
import { ecosystemPlatforms, site, sosideHub } from "@/lib/site"

export function Footer({ t }: { t: Dictionary }) {
  const ecosystemLinks = [
    { name: sosideHub.name, url: sosideHub.url },
    ...ecosystemPlatforms.map((platform) => ({
      name: t.ecosystem.items[platform.id].name,
      url: platform.url,
    })),
  ]

  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="relative">
        <HillsHorizon className="h-[14rem] w-full md:h-[20rem]" />
        <p
          aria-hidden
          className="font-display pointer-events-none absolute inset-x-0 bottom-[-0.18em] select-none whitespace-nowrap text-center text-[clamp(3.5rem,13.5vw,12.5rem)] font-bold leading-none tracking-[-0.065em] text-foreground/[0.07] [font-stretch:88%]"
        >
          Félicien Mukamba
        </p>
      </div>
      <div className="container-page relative flex flex-col gap-6 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle-foreground">
            {t.footer.ecosystemLabel}
          </span>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {ecosystemLinks.map((item) => (
              <li key={item.url}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.name}
                  <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  <span className="sr-only">({t.a11y.newTab})</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <LogoMark className="size-9" />
            <div className="text-[13px] leading-snug">
              <p>
                {t.footer.designed} <span className="font-medium">{site.name}</span>
              </p>
              <p className="text-subtle-foreground">
                © {new Date().getFullYear()} · {t.footer.built}
              </p>
            </div>
          </div>
          <a
            href="#main"
            className="group inline-flex items-center gap-2 self-start text-[13px] text-muted-foreground transition-colors hover:text-foreground md:self-auto"
          >
            {t.footer.backToTop}
            <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  )
}
