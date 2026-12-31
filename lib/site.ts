/**
 * Language-independent facts about the site and its owner.
 * Everything that needs translating lives in `lib/dictionaries`.
 */

function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")
  if (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}`
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  return "http://localhost:3000"
}

export const site = {
  url: resolveSiteUrl(),
  name: "Félicien Mukamba",
  fullName: "Félicien Mukamba Kazindja",
  initials: "FM",
  email: "felicienmukamba.cd@gmail.com",
  phone: "+243 995 209 133",
  phoneHref: "+243995209133",
  city: "Bukavu",
  region: "South Kivu",
  country: "DR Congo",
  countryCode: "CD",
  timezone: "Africa/Lubumbashi",
  coordinates: {
    latitude: -2.5085,
    longitude: 28.8608,
  },
  geoRegion: "CD-SK",
  geoPlacename: "Bukavu, Sud-Kivu, République Démocratique du Congo",
  areasServed: [
    "Bukavu",
    "Sud-Kivu",
    "Nord-Kivu",
    "Goma",
    "Kinshasa",
    "Lubumbashi",
    "République démocratique du Congo",
    "Afrique centrale",
    "Espace francophone (à distance)",
  ],
  portrait: "/images/felicien-portrait.jpg",
  avatar: "/images/felicien-avatar.jpg",
  /** Retouched portrait with the background removed (hero). */
  cutout: "/images/felicien-cutout.webp",
  social: {
    github: "https://github.com/felicienmukamba",
    linkedin: "https://www.linkedin.com/in/felicien-mukamba-5b49ab252/",
    x: "https://x.com/felicienmukamb",
  },
  twitterHandle: "@felicienmukamb",
} as const

export type ProjectId = "hms" | "maago" | "ums" | "pgcc" | "silikivu" | "mazingira"

export type ShotKind = "landing" | "dashboard" | "pos" | "login" | "services"

export type Screenshot = {
  src: string
  kind: ShotKind
  /** Shown in the fake browser bar: a domain, or the app name for desktop software. */
  url: string
}

export type ProjectMeta = {
  id: ProjectId
  /** Company the product was built at, when known. */
  org?: string
  /** Omitted for Aumsoft products: their stack is not disclosed. */
  tech?: string[]
  /** Real product screenshots. Projects without any get a drawn cover. */
  screenshots?: Screenshot[]
  cover: "identity" | "saas" | "city" | "records"
  links: { live?: string; code?: string; video?: string }
  stats?: { value: string; key: string }[]
  featured: boolean
  /** Products Félicien led end to end (PM, design system, architecture, data model). */
  led?: boolean
}

export const projects: ProjectMeta[] = [
  {
    id: "pgcc",
    tech: ["Spring Boot", "Next.js", "PostgreSQL", "Biometrics", "AES-256-GCM"],
    screenshots: [
      { src: "/images/projects/pgcc.webp", kind: "landing", url: "pgcc-soside.vercel.app" },
      { src: "/images/projects/pgcc-services.webp", kind: "services", url: "pgcc-soside.vercel.app/#demarches" },
    ],
    cover: "identity",
    links: { live: "https://pgcc-soside.vercel.app/", video: "https://www.youtube.com/watch?v=zPOI5yNTQFs" },
    stats: [
      { value: "10K+", key: "users" },
      { value: "<200ms", key: "latency" },
      { value: "99.9%", key: "uptime" },
    ],
    featured: true,
  },
  {
    id: "hms",
    led: true,
    org: "Aumsoft Technology",
    screenshots: [{ src: "/images/projects/hms.webp", kind: "landing", url: "hms.aumsoft.net" }],
    cover: "saas",
    links: { live: "https://hms.aumsoft.net/" },
    stats: [
      { value: "HL7 / FHIR", key: "interop" },
      { value: "AES-256", key: "encryption" },
      { value: "ABAC", key: "access" },
    ],
    featured: true,
  },
  {
    id: "maago",
    led: true,
    org: "Aumsoft Technology",
    screenshots: [
      { src: "/images/projects/maago.jpg", kind: "landing", url: "maago.shop" },
      { src: "/images/projects/maago-dashboard.jpg", kind: "dashboard", url: "maago.shop/products" },
      { src: "/images/projects/maago-pos.jpg", kind: "pos", url: "Maago POS — Windows" },
    ],
    cover: "saas",
    links: { live: "https://maago.shop/marketplace-bientot" },
    stats: [
      { value: "3", key: "currencies" },
      { value: "3", key: "wallets" },
    ],
    featured: true,
  },
  {
    id: "ums",
    org: "Aumsoft Technology",
    screenshots: [{ src: "/images/projects/ums.jpg", kind: "landing", url: "umsaap.com" }],
    cover: "saas",
    links: { live: "https://umsaap.com" },
    stats: [
      { value: "5+", key: "institutions" },
      { value: "100%", key: "isolation" },
      { value: "50+", key: "modules" },
    ],
    featured: true,
  },
  {
    id: "silikivu",
    led: true,
    org: "Aumsoft Technology",
    screenshots: [
      { src: "/images/projects/silikivu.jpg", kind: "landing", url: "silikivu.aumsoft.net" },
      { src: "/images/projects/silikivu-login.jpg", kind: "login", url: "silikivu.aumsoft.net/login" },
    ],
    cover: "saas",
    links: { live: "https://silikivu.aumsoft.net/" },
    featured: false,
  },
  {
    id: "mazingira",
    tech: ["Next.js", "Python", "Data Science", "PostgreSQL", "Geolocation"],
    cover: "city",
    links: {},
    stats: [{ value: "+40%", key: "efficiency" }],
    featured: false,
  },
]

export type EcosystemId = "ai" | "business" | "school" | "ong" | "mine" | "store"

export type EcosystemShot = {
  src: string
  url: string
  key: string
  fit?: "top" | "center" | "contain"
}

export type EcosystemPlatformMeta = {
  id: EcosystemId
  domain: string
  url: string
  screenshots: EcosystemShot[]
}

export const sosideHub = {
  name: "SOSIDE",
  domain: "www.soside.org",
  url: "https://www.soside.org/",
  image: "/images/ecosystem/soside-hub.png",
  divisions: ["Technologies", "Consulting", "Ventures", "Projects", "SDG · Impact", "Academy"],
} as const

export const ecosystemPlatforms: EcosystemPlatformMeta[] = [
  {
    id: "ai",
    domain: "ai.soside.org",
    url: "https://ai.soside.org/",
    screenshots: [
      { src: "/images/ecosystem/ai-home.webp", url: "ai.soside.org", key: "aiHome", fit: "top" },
      { src: "/images/ecosystem/ai-civitas.webp", url: "ai.soside.org/solutions/civitas", key: "civitas", fit: "top" },
    ],
  },
  // {
  //   id: "business",
  //   domain: "business.soside.org",
  //   url: "https://business.soside.org/",
  //   screenshots: [
  //     { src: "/images/ecosystem/business-app.webp", url: "business.soside.org", key: "pos", fit: "top" },
  //     { src: "/images/ecosystem/business-market.webp", url: "business.soside.org/marche", key: "market", fit: "top" },
  //   ],
  // },
  {
    id: "school",
    domain: "school.soside.org",
    url: "https://school.soside.org/",
    screenshots: [
      { src: "/images/ecosystem/school-dashboard.png", url: "school.soside.org", key: "dashboard", fit: "top" },
      { src: "/images/ecosystem/school-students.png", url: "school.soside.org/eleves", key: "students", fit: "top" },
      { src: "/images/ecosystem/school-sync.png", url: "school.soside.org/sync", key: "sync", fit: "top" },
    ],
  },
  {
    id: "ong",
    domain: "ong.soside.org",
    url: "https://ong.soside.org/",
    screenshots: [
      { src: "/images/ecosystem/ong-dashboard.webp", url: "ong.soside.org", key: "dashboard", fit: "top" },
      { src: "/images/ecosystem/ong-conventions.webp", url: "ong.soside.org/conventions", key: "grants", fit: "top" },
      { src: "/images/ecosystem/ong-budget.webp", url: "ong.soside.org/budget", key: "budget", fit: "top" },
    ],
  },
  {
    id: "mine",
    domain: "mine.soside.org",
    url: "https://mine.soside.org/",
    screenshots: [
      { src: "/images/ecosystem/mine-dashboard.webp", url: "mine.soside.org", key: "dashboard", fit: "top" },
      { src: "/images/ecosystem/mine-production.webp", url: "mine.soside.org/production", key: "production", fit: "top" },
      { src: "/images/ecosystem/mine-royalties.webp", url: "mine.soside.org/redevances", key: "royalties", fit: "top" },
    ],
  },
  {
    id: "store",
    domain: "store.soside.org",
    url: "https://store.soside.org/",
    screenshots: [
      { src: "/images/ecosystem/store-home.webp", url: "store.soside.org", key: "storeHome", fit: "top" },
      { src: "/images/ecosystem/store-catalog.webp", url: "store.soside.org/produits", key: "storeCatalog", fit: "top" },
    ],
  },
]

export type ExperienceId = "soside" | "aumsoft" | "gevapom" | "gdsc"

export const experience: { id: ExperienceId; company: string; url?: string; tech?: string[] }[] = [
  {
    id: "soside",
    company: "SOSIDE COMPANY SAS",
    url: "https://www.soside.org/",
    tech: ["Next.js", "Spring Boot", "LLM Agents", "Docker", "Rust"],
  },
  {
    id: "aumsoft",
    company: "Aumsoft Technology",
    url: "https://aumsoft.net",
  },
  {
    id: "gevapom",
    company: "GEVAPOM ASBL",
    tech: ["Python", "PostgreSQL", "Power BI", "Excel"],
  },
  {
    id: "gdsc",
    company: "Google Developer Student Clubs",
    url: "https://developers.google.com/community/gdsc",
    tech: ["Flutter", "Firebase", "Angular", "Google Cloud"],
  },
]

/** Scrolling marquee under the hero. */
export const stack = [
  "TypeScript",
  "Next.js",
  "React",
  "Spring Boot",
  "Laravel",
  "Java",
  "Python",
  "PostgreSQL",
  "pgvector",
  "Docker",
  "Claude API",
  "OpenAI API",
  "LangGraph",
  "MCP",
  "Angular",
  "Flutter",
  "Rust",
]
