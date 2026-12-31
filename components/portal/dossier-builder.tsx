"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { CircleAlert, CircleCheck, FileText, FolderArchive, LoaderCircle, Pencil, RotateCcw } from "lucide-react"
import { Button, Field, Panel, Segmented, Select, TextArea, TextInput, ToggleRow } from "@/components/kit/controls"
import { CompanyDetails, CompanyForm, useCompanies } from "@/components/portal/companies-manager"
import { DocumentPicker, pickedDocuments, useDocuments } from "@/components/portal/document-picker"
import { OfferDetails } from "@/components/portal/offer-details"
import { applyProfile } from "@/lib/cv/apply"
import type { CvDoc } from "@/lib/cv/types"
import { downloadBlob } from "@/lib/kit/download"
import { loadApplications } from "@/lib/portal/applications"
import { companyAddress, companyRecipient, findCompany } from "@/lib/portal/companies"
import { PORTAL_REFERENCES } from "@/lib/portal/directory"
import { formatSize } from "@/lib/portal/documents"
import { buildDossierZip, buildSinglePdf, dossierName, matchReferences, type DossierInput } from "@/lib/portal/dossier"
import { generateCoverLetter, type LetterTone } from "@/lib/portal/letters"
import { cvProfiles } from "@/lib/portal/profiles"
import { TARGET_CATEGORIES } from "@/lib/portal/roles"
import { STORAGE_KEYS, readStored, useStored } from "@/lib/portal/storage"
import { byDeadline, type ApplicationEntry } from "@/lib/portal/tracker"

const ROLES = TARGET_CATEGORIES.flatMap((c) => c.roles)
const ACHIEVEMENTS = {
  ngo: ["erm-ocha", "gevapom-schools", "unicef-peace", "soside-suite", "pgcc-biometrics"],
  tech: ["soside-platforms", "soside-suite", "pgcc-biometrics", "hms-ums", "gevapom-schools"],
}

type SavedCv = { id?: string; name?: string; profileId: string; lang: string; doc: CvDoc }

/** What the user changed for one application. Anything absent follows the defaults. */
type Settings = {
  companyName?: string
  cvSource?: string
  lang?: "fr" | "en"
  tone?: LetterTone
  /** Hand-edited letter; absent means "generated". */
  letter?: string
  references?: string[]
  documents?: string[]
  withCv?: boolean
  withLetter?: boolean
  maxMb?: number
}

const lines = (value: string) => value.split("\n").length

export function DossierBuilder({ applicationId, roleId }: { applicationId?: string; roleId?: string }) {
  const [applications, setApplications] = useState<ApplicationEntry[]>([])
  const [target, setTarget] = useState("")
  const [savedCvs, setSavedCvs] = useState<{ draft: SavedCv | null; versions: SavedCv[] }>({ draft: null, versions: [] })
  const { value: all, save, ready } = useStored<Record<string, Settings>>(STORAGE_KEYS.dossiers, {})
  const { companies, upsert } = useCompanies()
  const { documents } = useDocuments()
  const [editingCompany, setEditingCompany] = useState(false)
  const [busy, setBusy] = useState<"zip" | "pdf" | null>(null)
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null)

  useEffect(() => {
    const list = loadApplications().sort(byDeadline)
    setApplications(list)
    setSavedCvs({ draft: readStored<SavedCv>(STORAGE_KEYS.cvDraft), versions: readStored<SavedCv[]>(STORAGE_KEYS.cvVersions) ?? [] })
    if (list.some((a) => a.id === applicationId)) setTarget(`app:${applicationId}`)
    else if (ROLES.some((r) => r.id === roleId)) setTarget(`role:${roleId}`)
    else setTarget(list[0] ? `app:${list[0].id}` : `role:${ROLES[0].id}`)
  }, [applicationId, roleId])

  const application = applications.find((a) => `app:${a.id}` === target)
  const role = ROLES.find((r) => `role:${r.id}` === target)
  const settings: Settings = all[target] ?? {}
  const set = (patch: Settings) => {
    setResult(null)
    save({ ...all, [target]: { ...settings, ...patch } })
  }

  const profile = cvProfiles.find((p) => p.id === (application?.cvProfileId ?? role?.recommendedProfileId)) ?? cvProfiles[0]
  const sector = application?.sector ?? role?.sector ?? "ngo"
  const lang = settings.lang ?? "fr"
  const roleTitle = application?.roleTitle ?? (lang === "en" ? role?.titleEn : role?.title) ?? ""
  const companyName = application?.company ?? settings.companyName ?? ""
  const company = findCompany(companies, companyName)
  const tone = settings.tone ?? (sector === "ngo" ? "institutionnel" : "startup")
  const referenceIds = settings.references ?? (application?.referencesProvided?.length ? matchReferences(application.referencesProvided) : (profile.references ?? []).slice(0, 3))
  const cvSource = settings.cvSource ?? "profile"
  const maxMb = settings.maxMb ?? 10

  const cvOptions = [
    { value: "profile", label: `Profil « ${profile.name} »` },
    ...(savedCvs.draft?.doc?.version === 1 ? [{ value: "draft", label: "Brouillon en cours dans le Studio CV" }] : []),
    ...savedCvs.versions.filter((v) => v.id && v.doc?.version === 1).map((v) => ({ value: v.id as string, label: `Version enregistrée : ${v.name}` })),
  ]
  const cv = useMemo(() => {
    if (cvSource === "draft" && savedCvs.draft) return savedCvs.draft.doc
    return savedCvs.versions.find((v) => v.id === cvSource)?.doc ?? applyProfile(profile, lang)
  }, [cvSource, savedCvs, profile, lang])

  const generated = useMemo(
    () =>
      generateCoverLetter({
        roleTitle,
        roleEn: roleTitle,
        sector,
        companyName,
        location: application?.location ?? "",
        lang,
        tone,
        selectedAchievements: application?.offer?.letter?.achievements ?? ACHIEVEMENTS[sector],
        selectedReferences: referenceIds,
        recipient: companyRecipient(company),
        address: companyAddress(company),
        reference: application?.offer?.reference,
        focus: application?.offer?.letter?.focus,
      }),
    // `referenceIds` is a fresh array on each render: compare its content.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [roleTitle, sector, companyName, application, lang, tone, referenceIds.join(), company],
  )
  const letter = settings.letter ?? generated

  const picked = pickedDocuments(documents ?? [], settings.documents)
  const withCv = settings.withCv ?? true
  const withLetter = settings.withLetter ?? true
  const input: DossierInput = {
    roleTitle,
    companyName,
    company,
    application,
    lang,
    cv: withCv ? cv : null,
    letter: withLetter ? letter : null,
    references: PORTAL_REFERENCES.filter((r) => referenceIds.includes(r.id)),
    documents: picked,
  }
  const empty = !withCv && !withLetter && !picked.length && !input.references.length

  async function exportAs(kind: "zip" | "pdf") {
    setBusy(kind)
    setResult(null)
    try {
      let size: number
      if (kind === "zip") {
        const { zip, pdfSize } = await buildDossierZip(input)
        downloadBlob(zip, `${dossierName(input)}.zip`)
        size = pdfSize
      } else {
        const pdf = await buildSinglePdf(input)
        downloadBlob(pdf, `${dossierName(input)}.pdf`)
        size = pdf.size
      }
      const tooBig = size > maxMb * 1024 * 1024
      setResult({
        ok: !tooBig,
        text: tooBig
          ? `Exporté, mais le PDF unique pèse ${formatSize(size)} : au-dessus de la limite de ${maxMb} Mo. Décochez un document lourd.`
          : `Exporté. PDF unique : ${formatSize(size)}, sous la limite de ${maxMb} Mo.`,
      })
    } catch (error) {
      console.error(error)
      setResult({ ok: false, text: error instanceof Error ? error.message : "L'export a échoué." })
    } finally {
      setBusy(null)
    }
  }

  if (!ready || !target) return <p className="text-[13px] text-muted-foreground">Chargement…</p>

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px]">
      <div className="min-w-0 space-y-5">
        <Panel title="1. Poste">
          <Field label="Candidature ou poste visé">
            <Select
              value={target}
              onChange={(v) => {
                setTarget(v)
                setEditingCompany(false)
                setResult(null)
              }}
              options={[
                ...applications.map((a) => ({ value: `app:${a.id}`, label: `${a.roleTitle} — ${a.company}`, group: "Mes candidatures" })),
                ...ROLES.map((r) => ({ value: `role:${r.id}`, label: r.title, group: r.sector === "ngo" ? "Postes visés — ONG" : "Postes visés — Tech" })),
              ]}
            />
          </Field>
          {!application && (
            <Field label="Entreprise" hint="Pour garder ce dossier dans votre suivi, créez plutôt une candidature.">
              <TextInput list="portal-companies" value={companyName} onChange={(e) => set({ companyName: e.target.value })} placeholder="Nom de l'entreprise ou de l'ONG" />
              <datalist id="portal-companies">
                {companies.map((c) => (
                  <option key={c.id} value={c.name} />
                ))}
              </datalist>
            </Field>
          )}
          {application?.notes && <p className="rounded-lg bg-surface-2 p-3 text-[12.5px]">{application.notes}</p>}
          {application?.offer && <OfferDetails application={application} />}
        </Panel>

        <Panel
          title="2. Coordonnées de l'entreprise"
          actions={
            companyName && !editingCompany ? (
              <Button size="sm" onClick={() => setEditingCompany(true)}>
                <Pencil className="size-3.5" aria-hidden /> {company ? "Modifier" : "Ajouter"}
              </Button>
            ) : undefined
          }
        >
          {editingCompany ? (
            <CompanyForm
              key={target}
              initial={company ?? { name: companyName, sector }}
              onCancel={() => setEditingCompany(false)}
              onSave={(c) => {
                upsert(c)
                setEditingCompany(false)
              }}
            />
          ) : company ? (
            <CompanyDetails company={company} />
          ) : (
            <p className="text-[12.5px] text-muted-foreground">
              {companyName ? `Pas encore de coordonnées pour « ${companyName} ». Ajoutez-les pour que la lettre porte le bon destinataire et la bonne adresse.` : "Indiquez d'abord l'entreprise."}
            </p>
          )}
        </Panel>

        <Panel title="3. CV">
          <ToggleRow label="Joindre le CV" checked={withCv} onChange={(v) => set({ withCv: v })} />
          <Field label="Quel CV ?">
            <Select value={cvSource} onChange={(v) => set({ cvSource: v })} options={cvOptions} />
          </Field>
          <Link href={`/portal/cv?profile=${profile.id}`} className="inline-block text-[12px] font-medium text-accent hover:underline">
            Adapter ce CV dans le Studio
          </Link>
        </Panel>

        <Panel title="4. Lettre de motivation">
          <ToggleRow label="Joindre la lettre" checked={withLetter} onChange={(v) => set({ withLetter: v })} />
          <div className="flex flex-wrap items-end gap-3">
            <Segmented
              label="Langue"
              value={lang}
              onChange={(v) => set({ lang: v, letter: undefined })}
              options={[
                { value: "fr", label: "Français" },
                { value: "en", label: "English" },
              ]}
            />
            <Select
              aria-label="Ton"
              className="w-auto"
              value={tone}
              onChange={(v) => set({ tone: v as LetterTone, letter: undefined })}
              options={[
                { value: "institutionnel", label: "Institutionnel" },
                { value: "startup", label: "Startup" },
                { value: "technique", label: "Technique" },
              ]}
            />
            {settings.letter !== undefined && (
              <Button size="sm" onClick={() => set({ letter: undefined })}>
                <RotateCcw className="size-3.5" aria-hidden /> Revenir au texte proposé
              </Button>
            )}
          </div>
          <TextArea aria-label="Texte de la lettre" rows={Math.min(24, lines(letter) + 4)} value={letter} onChange={(e) => set({ letter: e.target.value })} />
          <p className="text-[11px] text-subtle-foreground">Relisez la lettre avant l'envoi : changer la langue ou le ton remplace vos retouches.</p>
        </Panel>

        <Panel title="5. Documents à joindre">
          <DocumentPicker documents={documents} selected={settings.documents} onChange={(ids) => set({ documents: ids })} />
        </Panel>

        <Panel title="6. Références">
          <ul className="grid gap-1.5 sm:grid-cols-2">
            {PORTAL_REFERENCES.map((r) => (
              <li key={r.id}>
                <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-line p-2.5 text-[12.5px] hover:bg-surface-2">
                  <input
                    type="checkbox"
                    checked={referenceIds.includes(r.id)}
                    onChange={(e) => set({ references: e.target.checked ? [...referenceIds, r.id] : referenceIds.filter((id) => id !== r.id) })}
                    className="mt-0.5 accent-[var(--accent)]"
                  />
                  <span>
                    <span className="block font-medium">{r.name}</span>
                    <span className="block text-[11px] text-subtle-foreground">{r.organization}</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <aside className="space-y-4 lg:sticky lg:top-20">
        <Panel title="Dossier à exporter">
          <ul className="space-y-1.5 text-[12.5px]">
            {withLetter && <Included>Lettre de motivation</Included>}
            {withCv && <Included>CV</Included>}
            {input.references.length > 0 && <Included>{input.references.length} référence(s)</Included>}
            {picked.map((d) => (
              <Included key={d.id}>{d.title}</Included>
            ))}
            {empty && <li className="text-muted-foreground">Le dossier est vide.</li>}
          </ul>
          <Button variant="primary" className="w-full" disabled={busy !== null || empty || !documents} onClick={() => void exportAs("zip")}>
            {busy === "zip" ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : <FolderArchive className="size-4" aria-hidden />} Tout le dossier (.zip)
          </Button>
          <Button className="w-full" disabled={busy !== null || empty || !documents} onClick={() => void exportAs("pdf")}>
            {busy === "pdf" ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : <FileText className="size-4" aria-hidden />} Un seul PDF
          </Button>
          <p className="text-[11px] text-subtle-foreground">
            Le ZIP contient le PDF unique, puis chaque pièce séparée : CV, lettre et références en Word et en PDF, documents d'origine, et une fiche interne à garder pour vous.
          </p>
          <Field label="Taille maximale demandée (Mo)">
            <TextInput type="number" min={1} max={100} value={maxMb} onChange={(e) => set({ maxMb: Math.max(1, Number(e.target.value) || 10) })} />
          </Field>
          <div role="status">
            {result && (
              <p className={`flex items-start gap-2 text-[12.5px] ${result.ok ? "text-success" : "text-destructive"}`}>
                {result.ok ? <CircleCheck className="mt-0.5 size-4 shrink-0" aria-hidden /> : <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />}
                {result.text}
              </p>
            )}
          </div>
        </Panel>
      </aside>
    </div>
  )
}

function Included({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <CircleCheck className="mt-0.5 size-3.5 shrink-0 text-success" aria-hidden /> <span>{children}</span>
    </li>
  )
}
