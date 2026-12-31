export type ApplicationStatus = "draft" | "applied" | "interview" | "offer" | "rejected"

/** What the vacancy notice says, and how to answer it. */
export type OfferInfo = {
  reference?: string
  /** Employer's local time: "2027-01-04" or "2027-01-11T17:00". */
  deadline: string
  deadlineNote?: string
  contract?: string
  requirements?: string[]
  documents: string[]
  /** Online form, or e-mail with the exact subject line. */
  applyUrl?: string
  email?: string
  subject?: string
  steps: string[]
  watch?: string[]
  verifiedOn?: string
  /** Paragraph of the letter written for this offer, and the achievements to list. */
  letter?: { focus: string; achievements: string[] }
}

export type ApplicationEntry = {
  id: string
  roleTitle: string
  company: string
  sector: "tech" | "ngo"
  location: string
  status: ApplicationStatus
  dateApplied?: string
  cvProfileId: string
  offerUrl?: string
  referencesProvided?: string[]
  notes?: string
  offer?: OfferInfo
  updatedAt: number
}

const deadlineDate = (deadline: string) => new Date(deadline.includes("T") ? deadline : `${deadline}T23:59`)

export function formatDeadline(deadline: string): string {
  const date = deadlineDate(deadline)
  const day = date.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })
  return deadline.includes("T") ? `${day}, ${date.getHours()} h${date.getMinutes() ? ` ${String(date.getMinutes()).padStart(2, "0")}` : ""}` : day
}

/** "J-4", "Dernier jour" or "Date passée". */
export function deadlineState(deadline: string, now = new Date()): { label: string; urgent: boolean; over: boolean } {
  const end = deadlineDate(deadline)
  if (end < now) return { label: "Date passée", urgent: false, over: true }
  const midnight = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
  const days = Math.round((midnight(end) - midnight(now)) / 86_400_000)
  return { label: days === 0 ? "Dernier jour" : `J-${days}`, urgent: days <= 5, over: false }
}

/** Nearest open deadline first; entries without a deadline, then expired ones, at the end. */
export function byDeadline(a: ApplicationEntry, b: ApplicationEntry): number {
  const rank = (e: ApplicationEntry) => (!e.offer ? 1 : deadlineState(e.offer.deadline).over ? 2 : 0)
  return rank(a) - rank(b) || (a.offer && b.offer ? deadlineDate(a.offer.deadline).getTime() - deadlineDate(b.offer.deadline).getTime() : 0)
}

export const STATUS_META: Record<
  ApplicationStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  draft: {
    label: "À postuler (Brouillon)",
    badgeClass: "border-line bg-surface-2 text-muted-foreground",
    dotClass: "bg-subtle-foreground",
  },
  applied: {
    label: "Candidature envoyée",
    badgeClass: "border-blue-500/30 bg-blue-500/10 text-blue-400",
    dotClass: "bg-blue-400",
  },
  interview: {
    label: "Entretien en cours",
    badgeClass: "border-amber-500/30 bg-amber-500/10 text-amber-400",
    dotClass: "bg-amber-400",
  },
  offer: {
    label: "Offre reçue",
    badgeClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    dotClass: "bg-emerald-400",
  },
  rejected: {
    label: "Sans suite",
    badgeClass: "border-rose-500/30 bg-rose-500/10 text-rose-400",
    dotClass: "bg-rose-400",
  },
}

export const INITIAL_APPLICATIONS: ApplicationEntry[] = [
  {
    id: "app-ocha-imo",
    roleTitle: "Information Management Officer (IMO)",
    company: "OCHA RDC / REACH Initiative",
    sector: "ngo",
    location: "Bukavu / Goma",
    status: "interview",
    dateApplied: "2026-08-10",
    cvProfileId: "ngo-meal",
    referencesProvided: ["Bivunga Missy (GEVAPOM)", "Papa Ibucwa (TRAFFED)"],
    notes: "Entretien technique sur la maîtrise de l'outil Ehtools, le package ERM et les dashboards Power BI.",
    updatedAt: Date.now(),
  },
  {
    id: "app-afedem-bdd-se",
    roleTitle: "Responsable base de données et suivi-évaluation",
    company: "AFEDEM asbl",
    sector: "ngo",
    location: "Nord-Kivu (Rutshuru, Rwanguba, Binza, Kibirizi, Kibua, Itebero)",
    status: "draft",
    cvProfileId: "ngo-bdd-se",
    referencesProvided: ["Bivunga Missy (GEVAPOM)", "MUHINDO Dieudonné (Aumsoft)", "Prof. Mbilizi (ISP)"],
    notes: "Date limite : 3 janvier 2027, 16 h 30 (heure de Goma). Dépôt par le formulaire en ligne uniquement, un seul PDF de 10 Mo maximum. À joindre : copies des diplômes et attestations de service.",
    offer: {
      deadline: "2027-01-03T16:30",
      deadlineNote: "Heure de Goma.",
      documents: ["Lettre de motivation et CV", "Copies des diplômes", "Attestations de service"],
      steps: ["Exportez « Un seul PDF » de 10 Mo maximum.", "Déposez-le par le formulaire en ligne de l'annonce, pas par e-mail."],
    },
    updatedAt: Date.now(),
  },
  {
    id: "app-fullstack-fintech",
    roleTitle: "Senior Fullstack Engineer (Java / Spring Boot / Next.js)",
    company: "FinTech Scale-up",
    sector: "tech",
    location: "Télétravail / Kigali / Kinshasa",
    status: "applied",
    dateApplied: "2026-08-18",
    cvProfileId: "bigtech-swe",
    referencesProvided: ["MUHINDO Dieudonné (Aumsoft)", "Prof. Mbilizi (ISP)"],
    notes: "Candidature avec mise en avant des plateformes PGCC (chiffrement AES-256) et Maago (offline-first).",
    updatedAt: Date.now(),
  },
  {
    id: "app-unicef-peace",
    roleTitle: "Peacebuilding & Community Engagement Officer",
    company: "UNICEF RDC",
    sector: "ngo",
    location: "Sud-Kivu, Bukavu",
    status: "draft",
    cvProfileId: "peace-comm",
    referencesProvided: ["Papa Ibucwa (A Rocha / TRAFFED)"],
    notes: "Mise en avant du titre de Jeune Ambassadeur de la Paix UNICEF et des actions de dialogue communautaire.",
    updatedAt: Date.now(),
  },
]
