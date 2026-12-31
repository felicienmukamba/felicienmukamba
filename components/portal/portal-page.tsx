import Link from "next/link"
import { ArrowLeft } from "lucide-react"

/** Shared frame of the portal tools: back link, title, introduction. */
export function PortalPage({ kicker, title, intro, children }: { kicker: string; title: string; intro: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <Link href="/portal" className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-3.5" aria-hidden /> Tableau de bord
      </Link>
      <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.16em] text-accent">{kicker}</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">{title}</h1>
      <p className="mt-2 max-w-2xl text-[14px] text-muted-foreground">{intro}</p>
      <div className="mt-10">{children}</div>
    </main>
  )
}
