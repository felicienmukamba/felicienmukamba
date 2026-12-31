import type { Metadata } from "next"
import { CompaniesManager } from "@/components/portal/companies-manager"
import { PortalPage } from "@/components/portal/portal-page"
import { requireSession } from "@/lib/portal/auth"

export const metadata: Metadata = { title: "Entreprises" }

export default async function CompaniesPage({ searchParams }: { searchParams: Promise<{ nom?: string | string[] }> }) {
  await requireSession()
  const { nom } = await searchParams
  return (
    <PortalPage kicker="Carnet d'adresses" title="Entreprises et ONG" intro="Adresse, contacts, lien et consignes de dépôt de chaque employeur. Ces coordonnées remplissent l'en-tête de vos lettres.">
      <CompaniesManager initialName={typeof nom === "string" ? nom : undefined} />
    </PortalPage>
  )
}
