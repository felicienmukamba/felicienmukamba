import type { Metadata } from "next"
import { DocumentsManager } from "@/components/portal/documents-manager"
import { PortalPage } from "@/components/portal/portal-page"
import { requireSession } from "@/lib/portal/auth"

export const metadata: Metadata = { title: "Mes documents" }

export default async function DocumentsPage() {
  await requireSession()
  return (
    <PortalPage kicker="Diplômes & attestations" title="Mes documents" intro="Vos diplômes, relevés de cotes et attestations, prêts à joindre à un CV ou à un dossier de candidature.">
      <DocumentsManager />
    </PortalPage>
  )
}
