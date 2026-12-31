import type { SosideProjectKey } from "@/lib/cv/soside"
import type { CvDensity, CvTemplate, SectionId, SkillKey } from "@/lib/cv/types"
import type { Locale } from "@/lib/i18n"
import type { ExperienceId, ProjectId } from "@/lib/site"

/**
 * CV profiles for the private CV studio — plain data, hard-coded on purpose.
 * Each profile reorders, filters and rewrites the portfolio content for one kind of
 * employer. Text is given in English and French; Lingala falls back to French.
 * Everything stays editable in the studio after a profile is applied.
 */

export type Localized = { en: string; fr: string; ln?: string }

export type CvProfile = {
  id: string
  audience: "company" | "ngo" | "general"
  /** Studio label (French: the studio is for Félicien). */
  name: string
  target: string
  description: string
  lang: Locale
  template: CvTemplate
  density: CvDensity
  accent: string
  showPhoto: boolean
  headline?: Localized
  summary?: Localized
  /** Visible sections, in order. Unlisted sections are hidden. */
  sections?: SectionId[]
  /** Experiences to show, in order, with optional rewrites. Unlisted ones are hidden. */
  experience?: { id: ExperienceId; role?: Localized; bullets?: Localized[] }[]
  projects?: (ProjectId | SosideProjectKey)[]
  skills?: SkillKey[]
  /** Replaces a skill category's items (comma-separated). */
  skillItems?: Partial<Record<SkillKey, Localized>>
  /** References to show, in order. Unlisted ones are hidden. */
  references?: string[]
}

export const cvProfiles: CvProfile[] = [
  {
    id: "complete",
    audience: "general",
    name: "Profil complet",
    target: "Portfolio, candidature spontanée",
    description: "Le CV public du portfolio, sans filtre : toutes les expériences, tous les projets phares.",
    lang: "en",
    template: "modern",
    density: "comfortable",
    accent: "#5a4bd6",
    showPhoto: false,
    references: ["ref-muhindo", "ref-bivunga", "ref-ibucwa", "ref-mbilizi", "ref-raymond", "ref-dede", "ref-lukungukilwa"],
  },

  // ─── Companies ───────────────────────────────────────────────────────────
  {
    id: "bigtech-swe",
    audience: "company",
    name: "Big Tech — Software Engineer",
    target: "Google · Microsoft · Apple · Meta · Amazon",
    description: "Une colonne, lisible par les ATS, sans photo. Met en avant l'impact mesurable, l'architecture et la montée en charge.",
    lang: "en",
    template: "classic",
    density: "comfortable",
    accent: "#1d4ed8",
    showPhoto: false,
    headline: {
      en: "Software Engineer — Distributed Systems, Data Modeling & Applied AI",
      fr: "Ingénieur logiciel — Systèmes distribués, modélisation de données & IA appliquée",
    },
    summary: {
      en: "Software engineer and founder who ships secure, multi-tenant platforms used by universities, hospitals and public institutions. I own system architecture and data models end to end, lead delivery with small teams, and bring LLM features into production with evaluation and guardrails. Measured results: 10,000+ concurrent records handled, 40% faster time-to-market, 3 B2B platforms delivered with full client adoption.",
      fr: "Ingénieur logiciel et fondateur, je livre des plateformes multi-tenant sécurisées utilisées par des universités, des hôpitaux et des institutions publiques. Je porte l'architecture système et les modèles de données de bout en bout, je pilote la livraison avec de petites équipes et je mets des fonctionnalités LLM en production avec évaluation et garde-fous. Résultats mesurés : plus de 10 000 dossiers gérés simultanément, time-to-market réduit de 40 %, 3 plateformes B2B livrées et adoptées.",
    },
    sections: ["summary", "experience", "projects", "skills", "education", "languages"],
    experience: [{ id: "aumsoft" }, { id: "soside" }, { id: "gdsc" }, { id: "gevapom" }],
    projects: ["ums", "soside-suite", "pgcc", "hms"],
    skills: ["languages", "architecture", "ai", "agents", "data", "security"],
    references: ["ref-muhindo", "ref-mbilizi"],
  },
  {
    id: "ai-engineer",
    audience: "company",
    name: "AI Engineer / AI Agent Manager",
    target: "Labs IA, scale-ups, équipes produit IA",
    description: "Met l'IA en premier : LLM en production, agents, évaluations, garde-fous — adossés à un solide socle systèmes.",
    lang: "en",
    template: "modern",
    density: "comfortable",
    accent: "#5a4bd6",
    showPhoto: false,
    headline: {
      en: "AI Engineer · AI Agent Manager — LLM products, agents & evaluation",
      fr: "AI Engineer · AI Agent Manager — Produits LLM, agents & évaluation",
    },
    summary: {
      en: "AI engineer with a distributed-systems background. I build LLM features that hold up in production — retrieval over private data, tool use wired into existing backends, structured outputs — and I manage AI agents like a team: clear scopes and permissions, traced runs, quality and cost metrics, and human approval before anything ships. Founder of SOSIDE, where I lead AI integration for institutional clients.",
      fr: "AI engineer issu des systèmes distribués. Je construis des fonctionnalités LLM solides en production — recherche sur données privées, tool use branché sur les backends existants, sorties structurées — et je pilote les agents IA comme une équipe : périmètres et permissions clairs, exécutions tracées, métriques de qualité et de coût, validation humaine avant toute mise en production. Fondateur de SOSIDE, où je mène l'intégration de l'IA pour des clients institutionnels.",
    },
    sections: ["summary", "skills", "experience", "projects", "education", "certifications", "languages"],
    experience: [
      {
        id: "soside",
        bullets: [
          {
            en: "Leading the integration of AI solutions for institutional clients: LLM assistants and agent workflows with evaluation and human review built in.",
            fr: "Pilotage de l'intégration de solutions IA pour des clients institutionnels : assistants LLM et workflows d'agents avec évaluation et revue humaine intégrées.",
          },
          {
            en: "Delivered 3 major B2B platforms with 100% adoption among launch clients by leading an agile team and standardizing CI/CD pipelines.",
            fr: "Livraison de 3 plateformes B2B majeures avec 100 % d'adoption chez les clients initiaux, en dirigeant une équipe agile et en standardisant les pipelines CI/CD.",
          },
          {
            en: "Cut time-to-market by 40% by moving products to a containerized microservices architecture.",
            fr: "Time-to-market réduit de 40 % grâce à une architecture microservices conteneurisée.",
          },
        ],
      },
      { id: "aumsoft" },
      { id: "gdsc" },
    ],
    projects: ["hms", "soside-suite", "soside-ai", "maago", "pgcc", "ums"],
    skills: ["ai", "agents", "architecture", "languages", "data", "security"],
    references: ["ref-muhindo", "ref-mbilizi"],
  },
  {
    id: "project-manager",
    audience: "company",
    name: "Chef de projet technique / Tech Lead",
    target: "ESN, éditeurs de logiciels, DSI",
    description: "Met en avant le pilotage : cadrage, planning, équipes agiles, design system, architecture et livraison.",
    lang: "fr",
    template: "modern",
    density: "comfortable",
    accent: "#0f766e",
    showPhoto: false,
    headline: {
      en: "Technical Project Manager · Tech Lead — from brief to production",
      fr: "Chef de projet technique · Tech Lead — du cahier des charges à la production",
    },
    summary: {
      en: "Technical project manager who still designs and builds. I scope products with stakeholders, plan and run agile delivery, and personally own the design system, system architecture and database modeling. I have led hospital, commerce and community platforms end to end, delivered 3 B2B platforms with full client adoption, and cut time-to-market by 40%.",
      fr: "Chef de projet technique qui conçoit et développe encore. Je cadre les produits avec les parties prenantes, planifie et pilote la livraison en agile, et porte moi-même le design system, l'architecture système et la modélisation des bases de données. J'ai mené de bout en bout des plateformes hospitalière, de commerce et communautaire, livré 3 plateformes B2B adoptées à 100 % et réduit le time-to-market de 40 %.",
    },
    sections: ["summary", "experience", "projects", "skills", "certifications", "education", "languages"],
    experience: [
      { id: "aumsoft" },
      { id: "soside" },
      {
        id: "gdsc",
        bullets: [
          {
            en: "Organized DevFest KIVU 2023 end to end — 200+ developers, 20+ technical sessions, speakers, partners and logistics.",
            fr: "Organisation complète du DevFest KIVU 2023 — plus de 200 développeurs, plus de 20 sessions techniques, intervenants, partenaires et logistique.",
          },
        ],
      },
      { id: "gevapom" },
    ],
    projects: ["hms", "soside-suite", "soside-business", "maago", "ums", "silikivu"],
    skills: ["product", "architecture", "ai", "languages", "data"],
    references: ["ref-muhindo", "ref-bivunga", "ref-mbilizi"],
  },
  {
    id: "startup-fullstack",
    audience: "company",
    name: "Startup — Full-stack Engineer",
    target: "Startups, scale-ups, équipes produit",
    description: "Profil « builder » : livrer vite et bien, du design system au déploiement, web, mobile et desktop hors ligne.",
    lang: "en",
    template: "modern",
    density: "compact",
    accent: "#e4572e",
    showPhoto: false,
    headline: {
      en: "Product-minded Full-stack Engineer — web, mobile & offline-first",
      fr: "Ingénieur full-stack orienté produit — web, mobile & hors ligne",
    },
    summary: {
      en: "Full-stack engineer who ships whole products: design system, architecture, data model, front-end, back-end and deployment. I have built marketplace and point-of-sale software that keeps working offline, hospital and university SaaS, and AI features — and I like owning a product from first sketch to real users.",
      fr: "Ingénieur full-stack qui livre des produits entiers : design system, architecture, modèle de données, front-end, back-end et déploiement. J'ai construit une marketplace et une caisse qui fonctionne hors ligne, des SaaS hospitalier et universitaire, et des fonctionnalités IA — et j'aime porter un produit du premier croquis jusqu'aux vrais utilisateurs.",
    },
    sections: ["summary", "projects", "experience", "skills", "education", "languages"],
    experience: [{ id: "soside" }, { id: "aumsoft" }, { id: "gdsc" }],
    projects: ["maago", "soside-suite", "soside-business", "hms", "ums", "silikivu"],
    skills: ["languages", "architecture", "product", "data", "ai"],
    references: ["ref-muhindo", "ref-mbilizi"],
  },

  {
    id: "forward-deployed",
    audience: "company",
    name: "Forward Deployed Engineer",
    target: "Labs IA, éditeurs B2B, équipes « solutions » chez les clients",
    description: "Met en avant le terrain : rejoindre l'équipe du client, comprendre son travail, puis construire, déployer et ajuster la solution chez lui.",
    lang: "en",
    template: "modern",
    density: "comfortable",
    accent: "#e4572e",
    showPhoto: false,
    headline: {
      en: "Forward Deployed Engineer — software and AI built inside the client's work",
      fr: "Forward Deployed Engineer — logiciel et IA construits au cœur du travail du client",
    },
    summary: {
      en: "Software and AI engineer who works next to the people who use the product. I join the client's team, learn how the work is really done, then build, deploy and tune the solution in their own systems until it holds up every day. Founder of SOSIDE, where I deliver platforms and AI for institutional clients, and project manager at Aumsoft Technology, where I led hospital, commerce and community products from brief to production.",
      fr: "Ingénieur logiciel et IA qui travaille aux côtés des personnes qui utilisent le produit. Je rejoins l'équipe du client, j'apprends comment le travail se fait vraiment, puis je construis, déploie et ajuste la solution dans ses propres systèmes, jusqu'à ce qu'elle tienne au quotidien. Fondateur de SOSIDE, où je livre plateformes et IA pour des clients institutionnels, et chef de projet chez Aumsoft Technology, où j'ai mené des produits hospitalier, de commerce et communautaire du cahier des charges à la production.",
    },
    sections: ["summary", "experience", "projects", "skills", "education", "certifications", "languages"],
    experience: [
      {
        id: "soside",
        bullets: [
          {
            en: "Leading AI integration for institutional clients: LLM assistants and agent workflows, with evaluation and human review built in.",
            fr: "Pilotage de l'intégration de l'IA pour des clients institutionnels : assistants LLM et workflows d'agents, avec évaluation et revue humaine intégrées.",
          },
          {
            en: "Built SOSIDE AI: tools for families, NGOs, businesses and the state that start from local languages. Its Civitas tool turns a photo of a civil-status record into a register entry that an agent checks before it is saved.",
            fr: "Création de SOSIDE AI : des outils pour les familles, les ONG, les entreprises et l'État, qui partent des langues locales. Son outil Civitas transforme la photo d'un acte d'état civil en fiche du registre, qu'un agent vérifie avant l'enregistrement.",
          },
          {
            en: "Delivered 3 major B2B platforms with 100% adoption among launch clients, leading an agile team and standardizing CI/CD.",
            fr: "Livraison de 3 plateformes B2B majeures adoptées à 100 % par les clients initiaux, en dirigeant une équipe agile et en standardisant la CI/CD.",
          },
        ],
      },
      {
        id: "aumsoft",
        bullets: [
          {
            en: "Led HMS (hospital operations), Maago (marketplace and offline POS) and Sili Kivu Hub end to end, from scoping with the client to production.",
            fr: "Direction de bout en bout de HMS (gestion hospitalière), Maago (marketplace et caisse hors ligne) et Sili Kivu Hub, du cadrage avec le client à la production.",
          },
          {
            en: "Building Liche Collect, an offline-first Flutter app for field surveys, MEAL and nutrition, connected to a Laravel back office, for NGOs and ministries.",
            fr: "Développement de Liche Collect, une application Flutter hors ligne pour les enquêtes de terrain, le MEAL et la nutrition, reliée à un back-office Laravel, pour des ONG et des ministères.",
          },
        ],
      },
      { id: "gevapom" },
      { id: "gdsc" },
    ],
    projects: ["pgcc", "soside-suite", "soside-business", "hms", "maago", "ums"],
    skills: ["ai", "agents", "architecture", "product", "languages", "data"],
    references: ["ref-muhindo", "ref-mbilizi"],
  },
  {
    id: "mobile-flutter",
    audience: "company",
    name: "Mobile Developer — Flutter",
    target: "Éditeurs d'apps, ONG et startups qui travaillent sur le terrain",
    description: "Met en avant le mobile hors ligne : Flutter, synchronisation, collecte de terrain et back-office.",
    lang: "en",
    template: "modern",
    density: "comfortable",
    accent: "#0f766e",
    showPhoto: false,
    headline: {
      en: "Mobile Developer (Flutter) — offline-first apps for the field",
      fr: "Développeur mobile (Flutter) — applications hors ligne pour le terrain",
    },
    summary: {
      en: "Mobile and full-stack developer who builds apps that keep working without a network. I am building Liche Collect, an offline-first Flutter app for field surveys and nutrition programs, synced to a Laravel back office, and I have shipped an offline point-of-sale that syncs when the network returns.",
      fr: "Développeur mobile et full-stack, je construis des applications qui fonctionnent sans réseau. Je développe Liche Collect, une application Flutter hors ligne pour les enquêtes de terrain et les programmes de nutrition, synchronisée avec un back-office Laravel, et j'ai livré une caisse hors ligne qui se synchronise au retour du réseau.",
    },
    sections: ["summary", "experience", "projects", "skills", "education", "languages"],
    experience: [
      {
        id: "aumsoft",
        bullets: [
          {
            en: "Building Liche Collect: offline-first Flutter app for field surveys, MEAL and nutrition, talking to a Laravel REST API.",
            fr: "Développement de Liche Collect : application Flutter hors ligne pour les enquêtes de terrain, le MEAL et la nutrition, reliée à une API REST Laravel.",
          },
          {
            en: "Led Maago end to end: marketplace, merchant back office and a desktop POS that works offline and syncs later.",
            fr: "Direction de bout en bout de Maago : marketplace, back-office marchand et caisse desktop qui fonctionne hors ligne puis se synchronise.",
          },
        ],
      },
      { id: "soside" },
      { id: "gdsc" },
    ],
    projects: ["maago", "soside-suite", "soside-school", "hms", "pgcc"],
    skills: ["languages", "architecture", "data", "product"],
    skillItems: {
      languages: {
        en: "Flutter, Dart, TypeScript, Java, PHP, Laravel, React, Next.js",
        fr: "Flutter, Dart, TypeScript, Java, PHP, Laravel, React, Next.js",
      },
    },
    references: ["ref-muhindo", "ref-mbilizi"],
  },

  // ─── NGOs ────────────────────────────────────────────────────────────────
  {
    id: "ngo-it",
    audience: "ngo",
    name: "ONG — Responsable SI & transformation digitale",
    target: "ONG internationales, agences onusiennes, ASBL",
    description: "Colonne colorée avec photo (usage courant en ONG). Met en avant l'impact terrain, le renforcement des capacités et les contraintes locales.",
    lang: "fr",
    template: "sidebar",
    density: "comfortable",
    accent: "#0e7490",
    showPhoto: true,
    headline: {
      en: "IT & Digital Transformation Manager",
      fr: "Responsable Systèmes d'Information & Transformation Digitale",
    },
    summary: {
      en: "IT professional and digital project manager supporting organizations through their digital transformation: needs assessment, tool design, team training and adoption follow-up. I digitized the processes of 8 schools for an education NGO, trained 50+ teachers and brought together 200+ developers in Kivu. I build secure, simple systems that fit field realities — unstable connectivity, several currencies, mobile money.",
      fr: "Informaticien de gestion et chef de projet digital, j'accompagne les organisations dans leur transformation numérique : diagnostic des besoins, conception des outils, formation des équipes et suivi de l'adoption. J'ai digitalisé les processus de 8 établissements scolaires pour une ONG éducative, formé plus de 50 enseignants et fédéré plus de 200 développeurs au Kivu. Je conçois des systèmes sécurisés et simples, adaptés aux réalités du terrain : connexion instable, multi-devises, mobile money.",
    },
    sections: ["summary", "experience", "projects", "education", "skills", "languages", "certifications", "references"],
    experience: [
      {
        id: "gevapom",
        role: { en: "Data Manager & IT Support", fr: "Data Manager & Support informatique" },
        bullets: [
          {
            en: "Led the digital transformation of 8 schools: needs assessment, tool selection, rollout and change management.",
            fr: "Pilotage de la transformation numérique de 8 établissements scolaires : diagnostic, choix des outils, déploiement et accompagnement au changement.",
          },
          {
            en: "Digitized 100% of administrative processes, cutting administrative time by 60% with automated tracking tools.",
            fr: "Digitalisation de 100 % des processus administratifs, avec 60 % de temps administratif en moins grâce à des outils de suivi automatisés.",
          },
          {
            en: "Capacity building: trained 50+ teachers to use the new digital tools.",
            fr: "Renforcement des capacités : formation de plus de 50 enseignants aux outils numériques.",
          },
        ],
      },
      { id: "aumsoft" },
      { id: "soside" },
      {
        id: "gdsc",
        bullets: [
          {
            en: "Mobilized the local tech community: 200+ developers at DevFest KIVU 2023 and 20+ free training sessions.",
            fr: "Mobilisation de la communauté tech locale : plus de 200 développeurs au DevFest KIVU 2023 et plus de 20 sessions de formation gratuites.",
          },
        ],
      },
    ],
    projects: ["maago", "soside-suite", "soside-ong", "hms", "ums", "mazingira"],
    skills: ["product", "data", "architecture", "security", "ai"],
    references: ["ref-bivunga", "ref-ibucwa", "ref-mbilizi"],
  },
  {
    id: "ngo-data",
    audience: "ngo",
    name: "ONG — Data Manager / Suivi-évaluation",
    target: "Programmes humanitaires et de développement (MEAL, gestion de l'information)",
    description: "Oriente tout vers la donnée : collecte, bases de données, tableaux de bord, qualité et protection des données.",
    lang: "fr",
    template: "sidebar",
    density: "comfortable",
    accent: "#15803d",
    showPhoto: true,
    headline: {
      en: "Data Manager — Monitoring, Evaluation & Information Management",
      fr: "Data Manager — Suivi-évaluation & Gestion de l'information",
    },
    summary: {
      en: "Data manager and developer who turns field data into reliable information for program management: database design, data collection tools, dashboards and automated reporting. Experience with an education NGO (8 schools, 50+ teachers trained) and with large-scale systems (10,000+ student records). Committed to data quality, confidentiality and protection.",
      fr: "Data manager et développeur, je transforme les données de terrain en informations fiables pour le pilotage des programmes : conception de bases de données, outils de collecte, tableaux de bord et automatisation des rapports. Expérience en ONG éducative (8 écoles, plus de 50 enseignants formés) et sur des systèmes à grande échelle (plus de 10 000 dossiers étudiants). Attaché à la qualité, à la confidentialité et à la protection des données.",
    },
    sections: ["summary", "experience", "skills", "projects", "education", "languages", "certifications", "references"],
    experience: [
      {
        id: "gevapom",
        bullets: [
          {
            en: "Designed automated tracking tools and dashboards covering 8 schools.",
            fr: "Conception d'outils de suivi automatisés et de tableaux de bord couvrant 8 établissements scolaires.",
          },
          {
            en: "Cut administrative time by 60% by fully digitizing data collection and reporting processes.",
            fr: "Réduction de 60 % du temps administratif grâce à la digitalisation complète de la collecte et du reporting.",
          },
          {
            en: "Trained 50+ teachers in data entry and in using the new tools.",
            fr: "Formation de plus de 50 enseignants à la saisie des données et à l'utilisation des nouveaux outils.",
          },
        ],
      },
      { id: "aumsoft" },
      { id: "soside" },
    ],
    projects: ["mazingira", "soside-suite", "soside-ong", "ums", "hms", "pgcc"],
    skills: ["data", "product", "security", "architecture", "ai"],
    skillItems: {
      data: {
        en: "PostgreSQL, Database design, Power BI, Advanced Excel, Python (data analysis), Dashboards, Data quality",
        fr: "PostgreSQL, Modélisation de bases de données, Power BI, Excel avancé, Python (analyse de données), Tableaux de bord, Qualité des données",
      },
    },
    references: ["ref-bivunga", "ref-ibucwa", "ref-mbilizi"],
  },
  {
    id: "ngo-bdd-se",
    audience: "ngo",
    name: "ONG — Responsable base de données & suivi-évaluation",
    target: "Projets de santé, nutrition et urgence (AFEDEM, ONG nationales et internationales)",
    description: "Pour les postes qui réunissent la tenue de la base de données du projet et le suivi des indicateurs. DHIS2 et SINUT n'y figurent pas : à ajouter seulement après une prise en main réelle.",
    lang: "fr",
    template: "sidebar",
    density: "comfortable",
    accent: "#0f766e",
    showPhoto: true,
    headline: {
      en: "Database & Monitoring-Evaluation Manager",
      fr: "Responsable base de données & suivi-évaluation",
    },
    summary: {
      en: "Management information systems graduate and database developer working in monitoring and evaluation with local organizations in South Kivu. I cover the full data cycle: form design (KoboCollect), database modelling (PostgreSQL), quality checks and cleaning (Excel, Python), analysis and dashboards (Power BI), and training of the people who enter the data. Data Manager for an education NGO: 8 schools, 50+ teachers trained. Trained on the ERM package by OCHA and REACH Initiative (PSEA, AAP, sampling and analysis).",
      fr: "Informaticien de gestion et concepteur de bases de données, je travaille au suivi-évaluation avec des organisations locales du Sud-Kivu. Je couvre tout le cycle de la donnée : formulaires (KoboCollect), modélisation de la base (PostgreSQL), contrôle de qualité et nettoyage (Excel, Python), analyse et tableaux de bord (Power BI), formation des personnes qui saisissent. Data Manager en ONG éducative : 8 écoles, plus de 50 enseignants formés. Formé au package ERM par OCHA et REACH Initiative (PSEA, AAP, échantillonnage et analyse).",
    },
    sections: ["summary", "experience", "skills", "education", "certifications", "projects", "languages", "references"],
    experience: [
      {
        id: "gevapom",
        bullets: [
          {
            en: "Designed the tracking database, entry tools and dashboards covering 8 schools.",
            fr: "Conception de la base de suivi, des outils de saisie et des tableaux de bord couvrant 8 établissements scolaires.",
          },
          {
            en: "Trained 50+ teachers in data entry and in using the tools.",
            fr: "Formation de plus de 50 enseignants à la saisie des données et à l'utilisation des outils.",
          },
          {
            en: "Cut administrative time by 60% by digitizing collection and reporting.",
            fr: "Réduction de 60 % du temps administratif grâce à la digitalisation de la collecte et du reporting.",
          },
        ],
      },
      { id: "aumsoft" },
      { id: "soside" },
    ],
    projects: ["mazingira", "soside-suite", "soside-ong", "ums", "hms"],
    skills: ["data", "security", "product", "architecture"],
    skillItems: {
      data: {
        en: "PostgreSQL, Database design, KoboCollect, Advanced Excel, Power BI, Python (Pandas), R, Data quality, Dashboards",
        fr: "PostgreSQL, Modélisation de bases de données, KoboCollect, Excel avancé, Power BI, Python (Pandas), R, Qualité des données, Tableaux de bord",
      },
    },
    references: ["ref-bivunga", "ref-muhindo", "ref-mbilizi"],
  },
  {
    id: "ngo-meal",
    audience: "ngo",
    name: "ONG — MEAL / Information Management Officer (IMO)",
    target: "Clusters humanitaires, agences ONU, ONG internationales (MEAL, IM)",
    description: "Centré sur la gestion de l'information humanitaire, KoboCollect, Ehtools, tableaux de bord interactifs (Power BI) et redevabilité (AAP/PSEA).",
    lang: "fr",
    template: "sidebar",
    density: "comfortable",
    accent: "#0284c7",
    showPhoto: true,
    headline: {
      en: "Information Management Officer (IMO) · MEAL Officer",
      fr: "Information Management Officer (IMO) · Chargé MEAL & Données Humanitaires",
    },
    summary: {
      en: "Information Management and MEAL professional with a software engineering background. Trained on the ERM package by OCHA and REACH Initiative, I own the full data lifecycle: mobile data collection (KoboCollect, Google Forms), automated cleaning and analysis (Python, Pandas, Excel), interactive dashboards (Power BI) and strict integration of accountability (AAP) and protection (PSEA) mechanisms. Former Data Manager for an education NGO covering 8 schools.",
      fr: "Spécialiste de la gestion de l'information (IMO) et du suivi-évaluation (MEAL) alliant ingénierie logicielle et expérience terrain. Formé au package ERM par OCHA et REACH Initiative, je maîtrise le cycle complet de la donnée : collecte mobile (KoboCollect, Google Forms), nettoyage et analyse automatisés (Python, Pandas, Excel avancé), tableaux de bord décisionnels (Power BI) et intégration stricte de la redevabilité (AAP) et de la protection (PSEA). Ancien Data Manager en ONG couvrant 8 écoles.",
    },
    sections: ["summary", "experience", "skills", "projects", "certifications", "education", "languages", "references"],
    experience: [
      {
        id: "gevapom",
        role: { en: "Data Manager & M&E Lead", fr: "Data Manager & Responsable Suivi-Évaluation" },
        bullets: [
          {
            en: "Designed automated data collection tools and interactive monitoring dashboards covering 8 schools.",
            fr: "Conception d'outils de collecte automatisés et de tableaux de bord de suivi couvrant 8 établissements scolaires.",
          },
          {
            en: "Ensured 100% data quality, confidentiality and integrity across 10,000+ records.",
            fr: "Garantie de la qualité, de la confidentialité et de l'intégrité des données sur plus de 10 000 dossiers.",
          },
          {
            en: "Trained 50+ field staff and teachers in digital data collection and reporting.",
            fr: "Formation de plus de 50 acteurs de terrain et enseignants aux outils de collecte et de rapportage.",
          },
        ],
      },
      { id: "aumsoft" },
      { id: "soside" },
    ],
    projects: ["mazingira", "soside-suite", "soside-ong", "ums", "hms", "pgcc"],
    skills: ["data", "product", "security", "ai", "architecture"],
    skillItems: {
      data: {
        en: "KoboToolbox, Ehtools, Power BI, Python (Pandas), Advanced Excel, PostgreSQL, Sampling, Data Quality, AAP/PSEA",
        fr: "KoboToolbox, Ehtools, Power BI, Python (Pandas), Excel avancé, PostgreSQL, Échantillonnage, Qualité des données, AAP/PSEA",
      },
    },
    references: ["ref-bivunga", "ref-ibucwa", "ref-mbilizi"],
  },
  {
    id: "ngo-emergency",
    audience: "ngo",
    name: "ONG — Évaluation Rapide & Urgence (ERM Assessor)",
    target: "Équipes de réponse rapide, mécanismes d'urgence, évaluations multisectorielles",
    description: "Taillé pour les déploiements d'urgence : package ERM OCHA/REACH, outil Ehtools, enquêtes terrain, échantillonnage et rapports d'alerte.",
    lang: "fr",
    template: "sidebar",
    density: "comfortable",
    accent: "#dc2626",
    showPhoto: true,
    headline: {
      en: "Multi-Sector Rapid Assessment Specialist (ERM Assessor) · Field Officer",
      fr: "Spécialiste Évaluation Rapide Multisectorielle (ERM Assessor) · Officier de Terrain",
    },
    summary: {
      en: "Rapid response and field assessment specialist certified on the new ERM package by OCHA and REACH Initiative (Bukavu, 2026). Operational for emergency deployments: crisis context analysis, sampling, field household surveys, Ehtools mastery, rapid report drafting, and systematic mainstreaming of PSEA, AAP, Gender and Disability indicators.",
      fr: "Spécialiste des interventions d'urgence et de l'évaluation rapide de terrain, certifié sur le nouveau package ERM par OCHA et REACH Initiative (Bukavu, 2026). Immédiatement opérationnel pour les déploiements d'urgence : analyse du contexte de crise, échantillonnage statistique, enquêtes ménages terrain, maîtrise de l'outil Ehtools, rédaction de rapports d'alerte et intégration systématique des indicateurs PSEA, AAP, Genre et Handicap.",
    },
    sections: ["summary", "certifications", "experience", "skills", "projects", "education", "languages", "references"],
    experience: [
      {
        id: "gevapom",
        role: { en: "Field Data & Operations Support", fr: "Appui aux opérations de terrain & Données" },
        bullets: [
          {
            en: "Conducted field surveys and assessments in vulnerable communities in South Kivu.",
            fr: "Conduite d'enquêtes terrain et d'évaluations diagnostiques auprès des communautés vulnérables au Sud-Kivu.",
          },
          {
            en: "Deployed mobile data collection tools under low connectivity constraints.",
            fr: "Déploiement d'outils de collecte mobile adaptés aux contraintes d'accès et de faible connectivité.",
          },
          {
            en: "Produced rapid quantitative briefs for program coordinators.",
            fr: "Production de synthèses quantitatives rapides pour la coordination des programmes.",
          },
        ],
      },
      { id: "aumsoft" },
      { id: "gdsc" },
    ],
    projects: ["mazingira", "soside-suite", "soside-ong", "ums", "hms"],
    skills: ["data", "product", "security", "architecture"],
    skillItems: {
      data: {
        en: "Package ERM OCHA/REACH, Ehtools, KoboCollect, Statistical Sampling, Emergency Reporting, PSEA, AAP",
        fr: "Package ERM OCHA/REACH, Ehtools, KoboCollect, Échantillonnage statistique, Rapports d'urgence, PSEA, AAP",
      },
    },
    references: ["ref-ibucwa", "ref-bivunga", "ref-mbilizi"],
  },
  {
    id: "peace-comm",
    audience: "ngo",
    name: "ONG — Communication, Plaidoyer & Consolidation de la Paix",
    target: "Programmes jeunesse, cohésion sociale, plaidoyer, agences de développement (UNICEF, PNUD)",
    description: "Met en avant le titre de Jeune Ambassadeur de la Paix UNICEF, la médiation communautaire, le leadership GDSC et la création de contenus visuels d'impact.",
    lang: "fr",
    template: "sidebar",
    density: "comfortable",
    accent: "#7c3aed",
    showPhoto: true,
    headline: {
      en: "Communications, Advocacy & Peacebuilding Officer · Youth Peace Ambassador",
      fr: "Chargé de Communication, Plaidoyer & Consolidation de la Paix · Jeune Ambassadeur UNICEF",
    },
    summary: {
      en: "Communications, advocacy and community engagement professional certified as Youth Peace Ambassador by UNICEF. I combine visual storytelling skills (UI/UX, graphic design, video) with proven community mobilization leadership (DevFest Kivu organizer, GDSC Lead, community coordination with A Rocha and TRAFFED). Committed to conflict mediation, youth empowerment and amplifying program impact.",
      fr: "Professionnel de la communication, du plaidoyer et de l'engagement communautaire, certifié Jeune Ambassadeur de la Paix par l'UNICEF. J'associe des compétences visuelles de haut niveau (UI/UX, infographie, multimédia) à une solide expérience de mobilisation citoyenne (organisateur du DevFest Kivu, Lead GDSC, animation de projets chez A Rocha et TRAFFED). Engagé pour la médiation des conflits, la cohésion sociale et la valorisation de l'impact des projets auprès des bailleurs.",
    },
    sections: ["summary", "experience", "skills", "projects", "certifications", "education", "languages", "references"],
    experience: [
      {
        id: "gdsc",
        role: { en: "Community Lead & Youth Organizer", fr: "Community Lead & Organisateur Jeunesse" },
        bullets: [
          {
            en: "Mobilized 200+ youth and developers for DevFest Kivu, coordinating 20+ technical and soft-skill workshops.",
            fr: "Mobilisation de plus de 200 jeunes et développeurs pour le DevFest Kivu, avec plus de 20 ateliers techniques et citoyens.",
          },
          {
            en: "Led peace and digital inclusion campaigns across universities and youth clubs.",
            fr: "Pilotage de campagnes de cohésion sociale et d'inclusion numérique auprès des universités et cercles de jeunes.",
          },
        ],
      },
      { id: "gevapom" },
      { id: "soside" },
    ],
    projects: ["mazingira", "soside-suite", "silikivu", "ums"],
    skills: ["product", "data", "security", "ai"],
    references: ["ref-ibucwa", "ref-bivunga", "ref-mbilizi"],
  },
  {
    id: "ngo-db-manager",
    audience: "ngo",
    name: "ONG — Database Manager",
    target: "ONG nationales et internationales, agences onusiennes",
    description: "Centré sur la base de données du projet : modélisation, saisie, qualité, sécurité et rapports.",
    lang: "fr",
    template: "sidebar",
    density: "comfortable",
    accent: "#15803d",
    showPhoto: true,
    headline: {
      en: "Database Manager — design, quality and protection of program data",
      fr: "Database Manager — conception, qualité et protection des données de programme",
    },
    summary: {
      en: "Database developer and data manager. I design the database, the entry forms and the checks that keep data clean, then build the reports and dashboards that programs use. Data Manager for an education NGO covering 8 schools, with 50+ teachers trained in data entry. I also build large systems, such as university software handling 10,000+ student records.",
      fr: "Concepteur de bases de données et data manager. Je conçois la base, les formulaires de saisie et les contrôles qui gardent les données propres, puis les rapports et tableaux de bord dont les programmes ont besoin. Data Manager en ONG éducative sur 8 écoles, avec plus de 50 enseignants formés à la saisie. Je construis aussi de grands systèmes, comme un logiciel universitaire qui gère plus de 10 000 dossiers étudiants.",
    },
    sections: ["summary", "experience", "skills", "education", "certifications", "projects", "languages", "references"],
    experience: [
      {
        id: "gevapom",
        bullets: [
          {
            en: "Designed the tracking database, entry tools and dashboards covering 8 schools.",
            fr: "Conception de la base de suivi, des outils de saisie et des tableaux de bord couvrant 8 établissements scolaires.",
          },
          {
            en: "Cut administrative time by 60% by digitizing collection and reporting.",
            fr: "Réduction de 60 % du temps administratif grâce à la digitalisation de la collecte et du reporting.",
          },
          {
            en: "Trained 50+ teachers in data entry and in using the tools.",
            fr: "Formation de plus de 50 enseignants à la saisie des données et à l'utilisation des outils.",
          },
        ],
      },
      {
        id: "aumsoft",
        bullets: [
          {
            en: "Owned the database models of HMS, Maago and Sili Kivu Hub.",
            fr: "Responsable de la modélisation des bases de données de HMS, Maago et Sili Kivu Hub.",
          },
          {
            en: "Designed information systems for several universities, handling 10,000+ student records at once.",
            fr: "Conception de systèmes d'information pour plusieurs universités, gérant plus de 10 000 dossiers étudiants simultanément.",
          },
        ],
      },
      { id: "soside" },
    ],
    projects: ["ums", "soside-suite", "soside-ong", "pgcc", "hms", "mazingira"],
    skills: ["data", "security", "architecture", "product"],
    skillItems: {
      data: {
        en: "PostgreSQL, Database design, KoboCollect, Advanced Excel, Power BI, Python (Pandas), Data quality, Dashboards",
        fr: "PostgreSQL, Modélisation de bases de données, KoboCollect, Excel avancé, Power BI, Python (Pandas), Qualité des données, Tableaux de bord",
      },
    },
    references: ["ref-bivunga", "ref-muhindo", "ref-mbilizi"],
  },
  {
    id: "ngo-imo",
    audience: "ngo",
    name: "ONG — Information Management Officer",
    target: "Clusters, agences onusiennes, ONG humanitaires (IM, MEAL)",
    description: "Pour les postes IMO : outils de collecte, bases, tableaux de bord et diffusion de l'information aux équipes.",
    lang: "fr",
    template: "sidebar",
    density: "comfortable",
    accent: "#0f766e",
    showPhoto: true,
    headline: {
      en: "Information Management Officer — field data to clear information",
      fr: "Information Management Officer — des données de terrain à une information claire",
    },
    summary: {
      en: "Information manager and developer in South Kivu. I set up the data collection tools, the databases and the dashboards, and train the people who use them. Data Manager for an education NGO (8 schools, 50+ teachers trained). I am building Liche Collect, an offline field survey app for MEAL and nutrition. Trained on the ERM package by OCHA and REACH Initiative.",
      fr: "Gestionnaire de l'information et développeur au Sud-Kivu. Je mets en place les outils de collecte, les bases de données et les tableaux de bord, et je forme les personnes qui les utilisent. Data Manager en ONG éducative (8 écoles, plus de 50 enseignants formés). Je développe Liche Collect, une application de collecte hors ligne pour le MEAL et la nutrition. Formé au package ERM par OCHA et REACH Initiative.",
    },
    sections: ["summary", "experience", "skills", "education", "certifications", "projects", "languages", "references"],
    experience: [
      { id: "gevapom" },
      {
        id: "aumsoft",
        bullets: [
          {
            en: "Building Liche Collect: offline-first field survey app for MEAL and nutrition, for NGOs and ministries.",
            fr: "Développement de Liche Collect : application de collecte hors ligne pour le MEAL et la nutrition, pour des ONG et des ministères.",
          },
        ],
      },
      { id: "soside" },
    ],
    projects: ["mazingira", "soside-suite", "soside-ong", "pgcc", "ums"],
    skills: ["data", "product", "security", "ai"],
    references: ["ref-bivunga", "ref-ibucwa", "ref-mbilizi"],
  },
]
