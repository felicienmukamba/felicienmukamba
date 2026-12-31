import type { CvDoc } from "@/lib/cv/types"
import { slugify } from "@/lib/kit/download"
import type { ZipEntry } from "@/lib/kit/zip"
import { companyAddress, type Company } from "./companies"
import { PORTAL_REFERENCES, type ReferencePerson } from "./directory"
import { CATEGORY_ORDER, DOCUMENT_CATEGORIES, type StoredDocument } from "./documents"
import { STATUS_META, formatDeadline, type ApplicationEntry } from "./tracker"

export type DossierInput = {
  roleTitle: string
  companyName: string
  company?: Company
  application?: ApplicationEntry
  lang: "fr" | "en"
  /** Null leaves the piece out. */
  cv: CvDoc | null
  letter: string | null
  references: ReferencePerson[]
  documents: StoredDocument[]
}

const PERSON = "Felicien-Mukamba"

export function dossierName(input: Pick<DossierInput, "roleTitle" | "companyName">) {
  return ["Dossier", PERSON, slugify(input.companyName).slice(0, 40), slugify(input.roleTitle).slice(0, 50)].filter((p) => p && p !== "export").join("-")
}

/** The tracker stores reference names as free text ("Prof. Mbilizi (ISP)"): match them back to the directory. */
export function matchReferences(names: string[]): string[] {
  const words = (value: string) =>
    slugify(value.replace(/\(.*?\)/g, ""))
      .split("-")
      .filter((w) => w.length >= 4 && !["papa", "prof", "professeur"].includes(w))
  return PORTAL_REFERENCES.filter((r) => names.some((n) => words(n).some((w) => words(r.name).includes(w)))).map((r) => r.id)
}

const extension = (doc: StoredDocument) => /\.[^.]+$/.exec(doc.fileName)?.[0].toLowerCase() ?? ".pdf"

/** One PDF with everything to send: letter, CV, references, then the documents. */
export async function buildSinglePdf(input: DossierInput): Promise<Blob> {
  const [{ renderCvDoc }, { renderLetter, renderReferences }, { mergePdf }] = await Promise.all([
    import("@/components/cv-pdf"),
    import("@/components/portal/letter-pdf"),
    import("./merge-pdf"),
  ])
  const parts: { name: string; blob: Blob }[] = []
  if (input.letter) parts.push({ name: "Lettre", blob: await renderLetter(input.letter, input.lang) })
  if (input.cv) parts.push({ name: "CV", blob: await renderCvDoc(input.cv) })
  if (input.references.length) parts.push({ name: "Références", blob: await renderReferences(input.references, input.lang) })
  parts.push(...input.documents.map((d) => ({ name: d.title, blob: d.blob })))
  return mergePdf(parts, { title: `${input.roleTitle} — Félicien Mukamba Kazindja`, author: "Félicien Mukamba Kazindja" })
}

function memo(input: DossierInput) {
  const { application: app, company: c } = input
  const offer = app?.offer
  return import("@/lib/cv/docx").then(({ memoToDocx }) =>
    memoToDocx(`${input.roleTitle}${input.companyName ? ` — ${input.companyName}` : ""}`, [
      {
        title: "Candidature",
        rows: [
          ["Statut", app && STATUS_META[app.status].label],
          ["Lieu", app?.location],
          ["Date d'envoi", app?.dateApplied],
          ["Lien de l'offre", app?.offerUrl],
          ["Notes", app?.notes],
          ["Référence", offer?.reference],
          ["Date limite", offer && [formatDeadline(offer.deadline), offer.deadlineNote].filter(Boolean).join(". ")],
          ["Contrat", offer?.contract],
          ["Formulaire", offer?.applyUrl],
          ["E-mail de candidature", offer?.email],
          ["Objet exact de l'e-mail", offer?.subject],
          ["À faire", offer?.steps.join(" ")],
          ["Documents demandés", offer?.documents.join(" ; ")],
          ["Profil demandé", offer?.requirements?.join(" ; ")],
          ["À savoir", offer?.watch?.join(" ")],
        ],
      },
      {
        title: "Entreprise",
        rows: [
          ["Adresse", companyAddress(c)],
          ["Site web", c?.website],
          ["E-mail", c?.email],
          ["Téléphone", c?.phone],
          ["Contact", [c?.contactName, c?.contactRole].filter(Boolean).join(", ")],
          ["E-mail du contact", c?.contactEmail],
          ["Téléphone du contact", c?.contactPhone],
          ["Où postuler", c?.applyUrl],
          ["Consignes de dépôt", c?.applyInstructions],
          ["Notes", c?.notes],
        ],
      },
    ]),
  )
}

/** The whole application as a ZIP: the single PDF to send, then each piece in PDF and Word. */
export async function buildDossierZip(input: DossierInput): Promise<{ zip: Blob; pdfSize: number }> {
  const [{ renderCvDoc }, { renderLetter, renderReferences }, docx, { zip }] = await Promise.all([
    import("@/components/cv-pdf"),
    import("@/components/portal/letter-pdf"),
    import("@/lib/cv/docx"),
    import("@/lib/kit/zip"),
  ])
  const root = dossierName(input)
  const entries: ZipEntry[] = []
  const add = (path: string, data: Blob) => entries.push({ name: `${root}/${path}`, data })
  const en = input.lang === "en"

  const single = await buildSinglePdf(input)
  add(`00-${root}.pdf`, single)
  if (input.cv) {
    add(`01-CV/${PERSON}-CV.pdf`, await renderCvDoc(input.cv))
    add(`01-CV/${PERSON}-CV.docx`, await docx.cvToDocx(input.cv))
  }
  if (input.letter) {
    const name = en ? "Cover-Letter" : "Lettre-de-motivation"
    add(`02-Lettre/${PERSON}-${name}.pdf`, await renderLetter(input.letter, input.lang))
    add(`02-Lettre/${PERSON}-${name}.docx`, await docx.letterToDocx(input.letter, input.lang))
  }
  for (const category of CATEGORY_ORDER) {
    const docs = input.documents.filter((d) => d.category === category)
    docs.forEach((d, i) => add(`${DOCUMENT_CATEGORIES[category].folder}/${String(i + 1).padStart(2, "0")}-${slugify(d.title)}${extension(d)}`, d.blob))
  }
  if (input.references.length) {
    add(`09-References/${PERSON}-References.pdf`, await renderReferences(input.references, input.lang))
    add(`09-References/${PERSON}-References.docx`, await docx.referencesToDocx(input.references, input.lang))
  }
  add("_A-ne-pas-envoyer/Fiche-interne.docx", await memo(input))
  return { zip: await zip(entries), pdfSize: single.size }
}
