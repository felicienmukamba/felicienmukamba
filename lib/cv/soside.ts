import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import type { CvProject } from "./types"

/**
 * SOSIDE's own products, as listed on www.soside.org (`soside/src/content/site.ts`).
 * One line sums up the ecosystem on every CV; each product can be ticked on its own in the studio.
 * Products that are not online say so: update the status here when it changes.
 */

type Text = { fr: string; en: string }
type Product = { key: string; title: string; subtitle: Text; text: Text; status?: Text }

export type SosideProjectKey = "soside-suite" | (typeof SOSIDE_PRODUCTS)[number]["key"]

const OFFLINE: Text = { fr: "momentanément hors ligne", en: "temporarily offline" }
const IN_PROGRESS: Text = { fr: "en développement", en: "in development" }

const SOSIDE_PRODUCTS = [
  {
    key: "soside-school",
    title: "SOSIDE School",
    subtitle: { fr: "Gestion scolaire hors ligne", en: "Offline-first school management" },
    text: {
      fr: "Inscriptions, notes, bulletins PDF officiels, frais en USD et CDF, présences et paie, même sans Internet. En ligne : school.soside.org",
      en: "Enrolment, grades, official PDF report cards, fees in USD and CDF, attendance and payroll, even without internet. Live: school.soside.org",
    },
  },
  {
    key: "soside-business",
    title: "SOSIDE Business & POS",
    subtitle: { fr: "Caisse, stock et marché en ligne", en: "Point of sale, stock and marketplace" },
    text: {
      fr: "Ventes, stock et tickets hors ligne pour boutiques, pharmacies, restaurants et hôtels. Mobile Money et marché en ligne à panier unique. En ligne : business.soside.org",
      en: "Offline sales, stock and receipts for shops, pharmacies, restaurants and hotels. Mobile Money and a single-basket marketplace. Live: business.soside.org",
    },
  },
  {
    key: "soside-ong",
    title: "SOSIDE ONG",
    subtitle: { fr: "Comptabilité des ONG et suivi des bailleurs", en: "NGO accounting and donor reporting" },
    text: {
      fr: "Conventions, budgets ligne par ligne, circuit d'approbation des dépenses et états SYCEBNL / US GAAP, avec saisie hors ligne sur le terrain. En ligne : ong.soside.org",
      en: "Grant agreements, line-by-line budgets, expense approval and SYCEBNL / US GAAP statements, with offline entry in the field. Live: ong.soside.org",
    },
  },
  {
    key: "soside-mine",
    title: "SOSIDE Mine",
    subtitle: { fr: "Exploitation minière et redevances", en: "Mining operations and royalties" },
    text: {
      fr: "Production journalière par lot et par puits, caisse, redevances Mines et SAEMAPE, rapports officiels, sur un ou plusieurs sites. En ligne : mine.soside.org",
      en: "Daily production by lot and shaft, cashbook, Mines and SAEMAPE royalties and official reports, on one site or many. Live: mine.soside.org",
    },
  },
  {
    key: "soside-ai",
    title: "SOSIDE AI",
    subtitle: { fr: "Intelligence artificielle en langues congolaises", en: "Artificial intelligence for Congolese languages" },
    text: {
      fr: "Collecte et reconnaissance de langues locales, dont le mashi (Lugha), et lecture de photos d'actes transformées en fiches de registre (Civitas). En ligne : ai.soside.org",
      en: "Data collection and recognition of local languages, Mashi included (Lugha), and photos of certificates turned into registry records (Civitas). Live: ai.soside.org",
    },
  },
  {
    key: "soside-store",
    title: "SOSIDE Store",
    subtitle: { fr: "E-commerce informatique", en: "Electronics e-commerce" },
    text: {
      fr: "Vente en ligne d'ordinateurs, smartphones et accessoires, livrés à Goma, Bukavu et Uvira et payés à la livraison. En ligne : store.soside.org",
      en: "Online sale of laptops, smartphones and accessories, delivered in Goma, Bukavu and Uvira, paid on delivery. Live: store.soside.org",
    },
  },
  {
    key: "soside-company",
    title: "SOSIDE Company",
    status: OFFLINE,
    subtitle: { fr: "ERP, comptabilité et fiscalité OHADA", en: "ERP, accounting and OHADA tax" },
    text: {
      fr: "Ventes, achats, stocks et paie traduits en écritures SYSCOHADA, avec factures normalisées DGI.",
      en: "Sales, purchases, stock and payroll turned into SYSCOHADA entries, with DGI standard invoices.",
    },
  },
  {
    key: "soside-eco",
    title: "SOSIDE Eco",
    status: OFFLINE,
    subtitle: { fr: "Assainissement et économie circulaire", en: "Sanitation and circular economy" },
    text: {
      fr: "Vidange à la demande, suivi GPS des camions, traçabilité des boues jusqu'à la station et signalements citoyens.",
      en: "On-demand emptying, GPS truck tracking, sludge traceability to the plant and citizen reports.",
    },
  },
  {
    key: "soside-academy",
    title: "SOSIDE Academy",
    status: OFFLINE,
    subtitle: { fr: "Formation en ligne", en: "Online training" },
    text: {
      fr: "28 cours pour les ONG et les professionnels : gestion de projet, MEAL, intelligence artificielle, avec quiz de validation.",
      en: "28 courses for NGOs and professionals: project management, MEAL and artificial intelligence, with assessment quizzes.",
    },
  },
  {
    key: "soside-pay",
    title: "SOSIDE Pay",
    status: IN_PROGRESS,
    subtitle: { fr: "Paiements", en: "Payments" },
    text: {
      fr: "Traitement des transactions et API de paiement pour les plateformes de l'écosystème.",
      en: "Transaction processing and payment APIs for the platforms of the ecosystem.",
    },
  },
] as const satisfies readonly Product[]

const SUITE = {
  title: { fr: "Écosystème SOSIDE", en: "SOSIDE Ecosystem" },
  subtitle: { fr: "6 plateformes en ligne, conçues et exploitées par SOSIDE · soside.org", en: "6 live platforms, designed and run by SOSIDE · soside.org" },
  text: {
    fr: "School (gestion scolaire), Business (caisse, stock et marché), ONG (comptabilité et bailleurs), Mine (production et redevances), AI (langues congolaises) et Store (e-commerce).",
    en: "School (school management), Business (point of sale, stock and marketplace), ONG (NGO accounting and donors), Mine (production and royalties), AI (Congolese languages) and Store (e-commerce).",
  },
}

export function sosideProjects(lang: Locale, t: Dictionary): CvProject[] {
  const l = lang === "en" ? "en" : "fr"
  return [
    {
      key: "soside-suite",
      visible: true,
      title: SUITE.title[l],
      subtitle: SUITE.subtitle[l],
      // Lingala has its own sentence in the portfolio.
      text: lang === "ln" ? t.ecosystem.intro : SUITE.text[l],
      tech: "",
    },
    ...(SOSIDE_PRODUCTS as readonly Product[]).map((p) => ({
      key: p.key,
      visible: false,
      title: p.title,
      subtitle: p.status ? `${p.subtitle[l]} (${p.status[l]})` : p.subtitle[l],
      text: p.text[l],
      tech: "",
    })),
  ]
}
