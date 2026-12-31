import type { Localized } from "@/lib/portal/profiles"
import type { ExperienceId } from "@/lib/site"

/**
 * Facts taken from Félicien's PDF CV and its certificates, applied in the private studio only
 * (the public site keeps its own wording). Extra entries start hidden: tick them when useful.
 */

/** Same order as `education.items` in the dictionaries. Source: ISP/Bukavu certificate, 24 October 2025. */
export const ATTESTED_DEGREES: Localized[] = [
  {
    fr: "Licence en Informatique de Gestion (L1–L2) — Distinction, diplôme en cours d'entérinement",
    en: "Licence in Management Computing (L1–L2) — Distinction, diploma being validated",
  },
  { fr: "Graduat en Informatique de Gestion (G1–G3) — Distinction", en: "Graduat in Management Computing (G1–G3) — Distinction" },
  { fr: "Diplôme d'État, option Commerciale et Gestion", en: "State Diploma (High School), Commerce and Management" },
]

/** Source: GEVAPOM certificate of service, 3 September 2025. */
export const ATTESTED_PERIODS: Partial<Record<ExperienceId, Localized>> = {
  gevapom: { fr: "Avril 2024 — Mai 2025", en: "April 2024 — May 2025" },
}

export const EXTRA_EXPERIENCE: { key: string; role: Localized; company: string; period: string; location: string }[] = [
  {
    key: "dgda",
    role: { fr: "Stage professionnel", en: "Professional internship" },
    company: "Direction Générale des Douanes et Accises (DGDA)",
    period: "2023",
    location: "Bukavu",
  },
]

export const EXTRA_PROJECTS: { key: string; title: Localized; subtitle: Localized; text: Localized }[] = [
  {
    key: "school-app",
    title: { fr: "Application de gestion scolaire", en: "School management application" },
    subtitle: { fr: "Inscriptions, délibérations, bulletins", en: "Enrolment, grading, report cards" },
    text: {
      fr: "Logiciel installé dans plusieurs écoles, avec formation des utilisateurs. Démonstration : youtube.com/watch?v=wI4-VEPmgwA",
      en: "Software installed in several schools, with user training. Demo: youtube.com/watch?v=wI4-VEPmgwA",
    },
  },
]
