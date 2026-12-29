import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import { Ecosystem } from "@/components/sections/ecosystem"
import { Footer } from "@/components/sections/footer"
import { Hero } from "@/components/sections/hero"
import { Projects } from "@/components/sections/projects"
import { getDictionary } from "@/lib/dictionaries"
import { headerLabels } from "@/lib/header-labels"
import { isLocale } from "@/lib/i18n"

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const t = getDictionary(lang)

  return (
    <>
      <SiteHeader lang={lang} labels={headerLabels(t)} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero lang={lang} t={t} />
        <Projects t={t} />
        <Ecosystem t={t} />
        <About t={t} />
        <Contact lang={lang} t={t} />
      </main>
      <Footer t={t} />
    </>
  )
}
