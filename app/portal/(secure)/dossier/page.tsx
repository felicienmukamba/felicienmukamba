import type { Metadata } from "next"
import { DossierBuilder } from "@/components/portal/dossier-builder"
import { PortalPage } from "@/components/portal/portal-page"
import { requireSession } from "@/lib/portal/auth"

export const metadata: Metadata = { title: "Dossier de candidature" }

export default async function DossierPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireSession()
  const { candidature, poste } = await searchParams
  return (
    <PortalPage kicker="Export complet" title="Dossier de candidature" intro="Choisissez un poste : le CV, la lettre, les références et vos diplômes sont réunis dans un seul export.">
      <DossierBuilder applicationId={typeof candidature === "string" ? candidature : undefined} roleId={typeof poste === "string" ? poste : undefined} />
    </PortalPage>
  )
}
