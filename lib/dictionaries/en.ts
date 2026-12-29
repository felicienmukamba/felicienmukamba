export const en = {
  meta: {
    title: "Félicien Mukamba — Software, AI & Forward Deployed Engineer | Founder of SOSIDE (Bukavu, DR Congo)",
    description:
      "Senior software engineer, AI engineer, and founder of SOSIDE in Bukavu, DR Congo. Custom web platforms, process automation, production RAG & AI agents. Negotiable pricing tailored to your scale.",
    keywords: [
      "Félicien Mukamba",
      "Software Engineer Bukavu",
      "AI Engineer DR Congo",
      "Forward Deployed Engineer",
      "AI Agent Manager",
      "Full-stack developer Bukavu",
      "SOSIDE DR Congo",
      "Workflow automation Bukavu",
      "Custom software development Congo",
      "Offline-first POS Africa",
      "Mobile Money integration M-Pesa Airtel Orange",
      "Production LLM RAG systems",
      "Spring Boot Next.js developer",
      "Digital transformation DR Congo",
    ],
    ogAlt: "Félicien Mukamba — Software & AI Engineer in Bukavu, DR Congo",
  },

  a11y: {
    skip: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toggleTheme: "Switch between light and dark theme",
    language: "Language",
    primaryNav: "Primary",
    newTab: "opens in a new tab",
  },

  nav: {
    about: "About",
    ai: "AI",
    services: "Services",
    ecosystem: "Ecosystem",
    experience: "Experience",
    projects: "Work",
    skills: "Skills",
    lab: "Lab",
    contact: "Contact",
  },

  hero: {
    available: "Available for new projects · Bukavu & remote",
    eyebrow: "Software & AI Engineer · Forward Deployed Engineer · Founder of SOSIDE",
    headlineStart: "I build secure platforms",
    headlineAccent: "and the AI agents",
    headlineEnd: "that run on them.",
    intro:
      "I help SMEs, NGOs, schools and clinics replace spreadsheets, paper and double entry with reliable software — that keeps working offline, handles Mobile Money and brings in AI with guardrails. Software & AI engineer in Bukavu, founder of SOSIDE.",
    ctaPrimary: "Start a project",
    ctaWork: "See my work",
    ctaWhatsapp: "Message on WhatsApp",
    waMessage: "Hello Félicien, I visited your website and would like to discuss a project.",
    trust: ["First call, no commitment", "Quote fitted to your budget", "Offline & Mobile Money"],
    proofLabel: "Platforms designed and architected",
    recruiter: "Recruiter or technical partner?",
    rolesLabel: "Now",
    roles: ["AI Engineer", "Forward Deployed Engineer", "Project Manager", "AI Agent Manager", "Software Engineer", "Systems Architect", "Founder"],
    location: "Bukavu, DR Congo",
    chips: { founder: "Founder · SOSIDE", gdsc: "GDSC Lead 2023" },
    scroll: "Scroll",
  },

  metrics: [
    { value: "3", label: "B2B platforms shipped as founder" },
    { value: "10K+", label: "student records handled concurrently" },
    { value: "−40%", label: "time-to-market with containerized microservices" },
    { value: "200+", label: "developers gathered at DevFest KIVU" },
  ],

  about: {
    kicker: "About",
    title: "Engineering that",
    titleAccent: "earns trust.",
    paragraphs: [
      "I'm the founder of SOSIDE COMPANY SAS and a senior full-stack engineer at Aumsoft Technology. I take complex products from the first whiteboard sketch to production — and stay accountable for how they behave afterwards.",
      "My work sits where reliability matters most: citizen identity (PGCC), hospital operations (HMS Elite), multi-tenant SaaS for universities (UMS) and commerce with an offline-first point of sale (Maago). I work across Spring Boot, React, Next.js, PostgreSQL and Docker, with a growing focus on Rust for performance-critical components.",
      "Today I'm doubling down on AI engineering: shipping LLM features that hold up in production, and managing teams of AI agents with the same rigor I bring to distributed systems — clear roles, observability and human oversight.",
      "I also work as a Forward Deployed Engineer: I sit with a client's team, learn how their work really runs, then build, deploy and tune the AI solution inside their own systems until it delivers in day-to-day use.",
    ],
    facts: [
      { label: "Based in", value: "Bukavu, DR Congo · UTC+2" },
      { label: "Languages", value: "French, English, Swahili, Lingala" },
      { label: "Focus", value: "Distributed systems · AI agents · Forward deployed AI" },
      { label: "Now", value: "Founder @ SOSIDE · Project manager & engineer @ Aumsoft" },
    ],
  },

  ai: {
    kicker: "AI Engineering",
    title: "From prompts to",
    titleAccent: "production agents.",
    intro:
      "Two complementary roles. As an AI Engineer, I build the LLM-powered features. As an AI Agent Manager, I run the agents that do real work — defining what they may do, measuring how well they do it, and keeping humans in control.",
    roles: [
      {
        badge: "AI Engineer",
        title: "Ship LLM features that hold up in production.",
        points: [
          "Retrieval-augmented generation over private data: embeddings, pgvector, hybrid search and reranking.",
          "Tool use and function calling wired into existing Spring Boot and Next.js backends.",
          "Structured outputs, versioned prompts and streaming interfaces that feel instant.",
          "Evaluation harnesses — golden datasets, LLM-as-judge and regression tests in CI.",
        ],
      },
      {
        badge: "AI Agent Manager",
        title: "Run AI agents like a high-performing team.",
        points: [
          "Define each agent's role, tools and permissions on a least-privilege basis.",
          "Orchestrate multi-agent workflows with clear hand-offs and human approval gates.",
          "Track quality, latency and cost per task with tracing and dashboards.",
          "Guardrails and incident response: prompt-injection defenses, PII redaction, audit logs.",
        ],
      },
    ],
    pipeline: {
      title: "How I run an agent workflow",
      request: "Request",
      orchestrator: "Orchestrator",
      agents: ["Research", "Build", "Review"],
      human: "Human approval",
      ship: "Production",
      caption:
        "Every agent has a scope, every step is traced, and nothing reaches production without a human sign-off.",
    },
  },

  services: {
    kicker: "Services & Solutions SOSIDE",
    title: "Concrete solutions,",
    titleAccent: "designed for measurable impact.",
    intro:
      "From rapid diagnostic audits to full-scale custom distributed systems and production AI agents. We build resilient software engineered for challenging network conditions and local business realities in DR Congo and beyond.",
    negotiableNotice: {
      badge: "Clear quote, fitted to your budget",
      title: "You invest in an outcome, not in a rate card.",
      description:
        "Local SME, funded humanitarian NGO, school, healthcare clinic, or large institution: every project has unique constraints. We do not publish fixed rate tables because every engagement is discussed and negotiated based on your scope, schedule, and cash flow.",
      cta: "Discuss a tailored proposal",
    },
    filterAll: "All services",
    filterCore: "Core services",
    filterSectors: "Sector solutions",
    items: [
      {
        id: "diagnostic",
        category: "core",
        title: "Digital & AI Diagnostic Audit",
        badge: "Recommended starting point",
        pricingTag: "60–120 min",
        description:
          "In 60 to 120 minutes, we map your business workflows, quantify lost hours, and pinpoint the 3 highest-impact automation and AI opportunities.",
        deliverables: [
          "Detailed mapping of your current operational workflows",
          "Quantified estimate of recoverable hours and operational costs",
          "Comprehensive 3-to-7-page audit report with recommendations",
          "Prioritized 30-day action plan (no-obligation quote)",
        ],
        tags: ["60–120 min audit", "30-day roadmap", "ROI calculation", "Process mapping"],
        cta: "Request a diagnostic",
        waPrompt: "Hello Félicien, I would like to schedule a Digital & AI Diagnostic for my organization and discuss available slots.",
        highlight: false,
      },
      {
        id: "automation",
        category: "core",
        title: "Express Workflow Automation",
        badge: "Rapid turnaround (7-10d)",
        pricingTag: "7–10 days",
        description:
          "Eliminate repetitive manual data entry across Excel spreadsheets, Google Sheets, WhatsApp, ERPs, and mailboxes. Your reports and alerts run automatically.",
        deliverables: [
          "Automatic generation and scheduled delivery of periodic reports",
          "Zero-re-entry bidirectional data sync across your tools",
          "Automated stock threshold warnings and WhatsApp/email payment reminders",
          "Thorough quality check and deployment in under 10 days",
        ],
        tags: ["Zero data re-entry", "Auto reports", "WhatsApp alerts", "Ops workflows"],
        cta: "Automate a workflow",
        waPrompt: "Hello Félicien, I have repetitive manual tasks to automate and would like to negotiate a package that fits my budget.",
        highlight: false,
      },
      {
        id: "software",
        category: "core",
        title: "Custom Web Systems & Core Platforms",
        badge: "Core specialty & High reliability",
        pricingTag: "Custom build",
        description:
          "End-to-end design and engineering of custom web applications tailored to your business rules: HR, inventory, POS, accounting, education, or B2B portals.",
        deliverables: [
          "Offline-First architecture: keep selling and operating without internet",
          "Multi-currency (USD, CDF, EUR) & Mobile Money (M-Pesa, Orange, Airtel)",
          "Secure containerized microservices architecture with high-performance DB",
          "Clean ergonomic UI and comprehensive user training",
        ],
        tags: ["Spring Boot", "Next.js", "Offline POS", "Mobile Money", "PostgreSQL"],
        cta: "Build your custom system",
        waPrompt: "Hello Félicien, I have a custom web application project and would like to discuss specifications and negotiable pricing.",
        highlight: true,
      },
      {
        id: "ai",
        category: "core",
        title: "AI Engineering, RAG & Autonomous Agents",
        badge: "Cutting-edge expertise",
        pricingTag: "Custom quote",
        description:
          "Integrate intelligent assistants and autonomous agents grounded in your private documents and databases, backed by strict guardrails and human oversight.",
        deliverables: [
          "Private RAG: semantic search and question answering over private company documents",
          "Autonomous agents equipped with tool use wired into internal business APIs",
          "Strict guardrails: human-in-the-loop validation, auditing, and PII masking",
          "Guaranteed confidentiality: absolute protection of your enterprise data",
        ],
        tags: ["Document RAG", "AI agents", "Ethical guardrails", "LangGraph / LLM"],
        cta: "Integrate AI in your tools",
        waPrompt: "Hello Félicien, I want to integrate an AI solution or autonomous agent into my operations and discuss feasibility.",
        highlight: false,
      },
      {
        id: "sectors",
        category: "sector",
        title: "Field-Proven Sectoral Solutions",
        badge: "SMEs · NGOs · Schools · Healthcare",
        pricingTag: "Ready to deploy",
        description:
          "Pre-engineered software modules battle-tested on the ground in DR Congo to immediately meet the specific operational demands of your industry.",
        deliverables: [
          "SMEs & Retail (SOSIDE Business): inventory, unified local storefront, and fast invoicing",
          "NGOs & Donors (SOSIDE ONG): donor conventions, budget tracking, and SYCEBNL / US GAAP reports",
          "Schools (SOSIDE School · GEVAPOM): tuition fee tracking, official PDF report cards, and payroll",
          "Mining & Clinics (SOSIDE Mine · HMS): daily extraction & royalties or electronic patient records",
        ],
        tags: ["SME & Retail", "Humanitarian NGOs", "Schools & Higher Ed", "Healthcare & Clinics"],
        cta: "Explore sector solution",
        waPrompt: "Hello Félicien, I am interested in deploying your sector-specific solution (SME / NGO / School / Clinic).",
        highlight: false,
      },
      {
        id: "maintenance",
        category: "core",
        title: "Maintenance, Monitoring & Ongoing Support",
        badge: "Long-term peace of mind",
        pricingTag: "Flexible plan",
        description:
          "Post-launch, we safeguard your software infrastructure: automated cloud backups, proactive server monitoring, security patches, and rapid technical support.",
        deliverables: [
          "Daily offsite backups and automated disaster recovery plans",
          "Continuous 24/7 monitoring and uptime/performance telemetry",
          "Priority WhatsApp & email tech support with a written SLA commitment",
          "Regular security updates and minor feature upgrades included",
        ],
        tags: ["24/7 monitoring", "Cloud backups", "Guaranteed SLA", "Responsive support"],
        cta: "Secure your infrastructure",
        waPrompt: "Hello Félicien, I would like to set up an infrastructure maintenance and support agreement for my organization.",
        highlight: false,
      },
    ],
    methodTitle: "How we work",
    methodSubtitle: "A 4-step framework built on clear scopes, guaranteed outcomes, and transparent communication.",
    methodSteps: [
      {
        number: "01",
        title: "Diagnostic & Scoping",
        description:
          "We map your actual workflows, calculate potential gains, and define an exact project scope.",
      },
      {
        number: "02",
        title: "Proposal & Negotiation",
        description:
          "An actionable roadmap and a quote negotiated to match your budget, with zero hidden surprises.",
      },
      {
        number: "03",
        title: "Build & Acceptance",
        description:
          "Iterative delivery, real-world user acceptance testing, and hands-on staff training prior to release.",
      },
      {
        number: "04",
        title: "Monitoring & SLA",
        description:
          "Proactive maintenance, backups, and ongoing engineering support backed by a formal Service Level Agreement.",
      },
    ],
    guardrail: {
      title: "AI and technology with safety guardrails",
      description:
        "Every assistant and automated workflow operates within strictly bounded permissions. We systematically enforce human approval for critical decisions, end-to-end data encryption, audit logging, and absolute confidentiality of sensitive organizational data.",
    },
    ctaBanner: {
      title: "Let's talk about your project or the first process to automate.",
      description:
        "Tell us what takes up the most time or the system you need built. All pricing is negotiable and we design an engagement tailored to your reality.",
      waButton: "Chat on WhatsApp",
      emailButton: "Describe my project",
      waMessage: "Hello Félicien, I would like to discuss your services and receive a customized proposal.",
    },
  },

  ecosystem: {
    kicker: "SOSIDE Ecosystem",
    title: "Platforms built",
    titleAccent: "and live in production.",
    intro:
      "Beyond client consulting, I build and operate the SOSIDE ecosystem — a suite of specialized digital platforms and services engineered for businesses, schools, NGOs, mining operations, and retail in DR Congo.",
    hub: {
      badge: "Main ecosystem · Live",
      title: "SOSIDE — Solution side with AI",
      description:
        "An international solutions ecosystem uniting technology, artificial intelligence, consulting, project management, sustainable impact (SDG/ESG), and incubation around one goal: measurable operational outcomes.",
      divisionsLabel: "6 strategic divisions",
      cta: "Explore www.soside.org",
    },
    liveBadge: "Live",
    visitLabel: "Open platform",
    galleryLabel: "Platform previews",
    shotLabels: {
      shop: "Local shops",
      catalog: "Catalog",
      featured: "Products",
      dashboard: "Dashboard",
      students: "Students",
      sync: "Offline sync",
      grants: "Donor grants",
      budget: "Budget",
      production: "Production",
      royalties: "Royalties",
      laptops: "Laptops & PCs",
      accessories: "Displays & gear",
      smartphones: "Smartphones",
    } as Record<string, string>,
    items: {
      business: {
        name: "SOSIDE Business",
        subtitle: "Local shops & unified checkout",
        badge: "Commerce · Marketplace",
        description:
          "Local shops near you in a single basket. Customers order without creating an account and pay on delivery, while merchants manage catalogs and orders by city.",
        tags: ["Unified basket", "Pay on delivery", "No-account checkout", "Local retail"],
      },
      school: {
        name: "SOSIDE School",
        subtitle: "Offline-first school management (DRC)",
        badge: "Education · Offline-First",
        description:
          "Complete school operations even without internet: 6-step enrollment, Excel import, grades & official PDF report cards, class promotion, USD/CDF fees, attendance, and staff payroll.",
        tags: ["Offline-first", "Official PDF cards", "USD & CDF fees", "Role-based access"],
      },
      ong: {
        name: "SOSIDE ONG",
        subtitle: "NGO accounting & donor reporting",
        badge: "Non-Profit · SYCEBNL & US GAAP",
        description:
          "End-to-end accounting from field to HQ: donor grants, line-by-line budget execution, multi-currency cashbooks, member contributions, and audit-ready SYCEBNL / US GAAP statements.",
        tags: ["SYCEBNL · US GAAP", "Donor grants", "Offline sync", "Windows & Android"],
      },
      mine: {
        name: "SOSIDE Mine",
        subtitle: "Mining operations & compliance",
        badge: "Mining · Mines & SAEMAPE",
        description:
          "Built for mining cooperatives and companies across one or multiple sites: daily production lots & grades, Mobile Money cashbooks, Mines & SAEMAPE royalties, partnerships, and official reports.",
        tags: ["Daily production", "Mines & SAEMAPE", "Mobile Money", "Offline field app"],
      },
      store: {
        name: "SOSIDE Store",
        subtitle: "Laptops, smartphones & gadgets",
        badge: "E-commerce · Goma · Bukavu · Uvira",
        description:
          "Authentic, tested, and warrantied laptops, smartphones (iPhone, Google Pixel, Samsung), and accessories at competitive prices — delivered in 24–48h across Goma, Bukavu, and Uvira with pay on delivery.",
        tags: ["Laptops & PCs", "Smartphones", "24–48h delivery", "Pay on delivery"],
      },
    },
  },

  experience: {
    kicker: "Experience",
    title: "Where I've",
    titleAccent: "made an impact.",
    items: {
      soside: {
        role: "Founder & Lead Software Engineer",
        period: "2024 — Present",
        location: "Bukavu",
        description:
          "Technical and strategic leadership of a software company serving institutional clients — from architecture to delivery, now including AI integration.",
        achievements: [
          "Delivered 3 major B2B platforms with 100% adoption among launch clients by leading an agile team and standardizing CI/CD pipelines.",
          "Cut time-to-market by 40% — measured by shorter release cycles — by moving products to a containerized microservices architecture on Docker.",
          "Leading the integration of AI solutions for institutional clients: LLM assistants and agent workflows with evaluation and human review built in.",
        ],
      },
      aumsoft: {
        role: "Project Manager · Software & AI Engineer",
        period: "Dec 2024 — Present",
        location: "Bukavu",
        description:
          "I lead products from brief to production: planning and delivery, the design system, the system architecture and the database models.",
        achievements: [
          "Led HMS Elite (hospital operations), Maago (marketplace and offline POS) and Sili Kivu Hub (community platform) end to end — owning the design system, system architecture and database modeling for each.",
          "Architected multi-university information systems handling 10,000+ concurrent student records with a reactive backend and a tuned database layer.",
        ],
      },
      gevapom: {
        role: "Data Manager & IT Support",
        period: "2024",
        location: "Bukavu",
        description:
          "Data management and IT support for an education NGO — led the digital transformation of 8 schools.",
        achievements: [
          "Digitized 100% of school administrative processes, cutting administrative time by 60% with automated tracking tools.",
          "Trained 50+ teachers to adopt the new digital workflows.",
        ],
      },
      gdsc: {
        role: "Community Lead (GDSC Lead)",
        period: "2023",
        location: "Bukavu",
        description:
          "Led one of the largest developer communities in Eastern Congo and organized DevFest KIVU 2023.",
        achievements: [
          "Brought 200+ developers together at DevFest KIVU 2023 and coordinated 20+ technical training sessions.",
        ],
      },
    },
  },

  projects: {
    kicker: "Selected work",
    title: "Case studies in",
    titleAccent: "critical systems.",
    intro: "Platforms where security, scale and clarity are non-negotiable.",
    labels: { challenge: "Challenge", architecture: "Architecture", impact: "Impact" },
    statLabels: {
      interop: "Interoperability",
      encryption: "Encryption",
      access: "Access control",
      currencies: "Currencies",
      wallets: "Mobile-money wallets",
      institutions: "Institutions",
      isolation: "Data isolation",
      modules: "Modules",
      users: "Users",
      latency: "Response time",
      uptime: "Uptime",
      efficiency: "Route efficiency",
      coverage: "Coverage",
    } as Record<string, string>,
    shotLabels: { landing: "Website", dashboard: "Back-office", pos: "Desktop POS", login: "Sign-in" },
    gallery: "Screenshots",
    roleLabel: "My role",
    role: "Project manager · Software & AI engineer — design system, system architecture and database modeling.",
    live: "Visit live site",
    code: "View code",
    video: "Watch demo",
    confidential: "Client project · code confidential",
    more: "More on GitHub",
    items: {
      hms: {
        title: "HMS Elite",
        subtitle: "Hospital operating system",
        challenge:
          "Give clinics and hospitals one secure system for the whole patient journey — admission, consultations, lab, billing and staff — while staying interoperable with existing medical software and the national ANICNS ecosystem.",
        architecture:
          "A multi-tenant platform with real-time updates, attribute-based access control, and HL7 / FHIR and REST bridges to medical records, the lab (LIS) and billing.",
        impact:
          "Care teams work from one unified patient record and executives from live dashboards, on a platform with AES-256 encryption at rest, TLS 1.3 in transit and an immutable audit trail of every action.",
      },
      maago: {
        title: "Maago",
        subtitle: "Marketplace, back-office and offline point of sale",
        challenge:
          "Bring local shops in DR Congo online — and give merchants tools that keep selling through network outages, across several currencies and with mobile money.",
        architecture:
          "A web platform for the marketplace and merchant back-office with real-time events, plus a desktop point of sale that works offline and syncs when the network returns.",
        impact:
          "Merchants track stock per shop and branch, issue VAT receipts and credit sales, and price in USD, CDF or EUR at their own rate; buyers pay with M-Pesa, Orange Money or Airtel Money. The POS is live; the marketplace opens soon.",
      },
      silikivu: {
        title: "Sili Kivu Hub",
        subtitle: "Community management platform",
        challenge: "Give organizations one place to run their community: members, roles, discussions, events and shared resources.",
        architecture: "Role-based access for members, admins, guests and co-ops, with real-time discussions.",
        impact: "A branded community hub an organization can launch end to end — from sign-up to events.",
      },
      ums: {
        title: "UMS — University Management System",
        subtitle: "Multi-tenant SaaS for academic administration",
        challenge:
          "Host many independent universities on one shared platform — with strict data isolation, per-institution configuration and resilience during enrolment and exam peaks.",
        architecture:
          "A tenant-per-schema database model: requests are routed dynamically by tenant ID, and every environment is containerized.",
        impact:
          "100% data isolation between institutions and a sharp drop in infrastructure costs, thanks to dynamic tenant routing, tuned connection pools and standardized containers.",
      },
      pgcc: {
        title: "PGCC — Congolese Citizen Management Portal",
        subtitle: "Digital identity and secure public services",
        challenge:
          "Design a centralized digital identity system that manages sensitive citizen records — biometrics included — securely, fluidly and with resilience against interception.",
        architecture:
          "A decoupled Spring Boot backend and a fast Next.js frontend, with biometric validation pipelines and optimized relational storage in PostgreSQL.",
        impact:
          "Sub-200 ms responses and strong cryptographic compliance through end-to-end AES-256-GCM encryption, hardened hashing for biometric data and a highly available REST API.",
      },
      mazingira: {
        title: "Mazingira Safi",
        subtitle: "Data-driven urban sanitation logistics",
        challenge:
          "Make waste collection and environmental monitoring more efficient across an entire city — using data instead of guesswork.",
        architecture:
          "A full-stack app combining real-time geolocation, predictive analysis of waste flows and a minimalist analytics dashboard.",
        impact:
          "More efficient collection rounds, driven by route-optimization algorithms and real-time tracking interfaces.",
      },
      citizen: {
        title: "Citizen Management",
        subtitle: "Angular front-end for citizen records",
        challenge: "Give administrators a fast way to search and manage large citizen datasets.",
        architecture: "Angular with RxJS state streams and Material UI components.",
        impact: "An open-source reference front-end for citizen data management.",
      },
    },
  },

  skills: {
    kicker: "Skills",
    title: "A toolkit for",
    titleAccent: "the full lifecycle.",
    categories: [
      {
        name: "AI Engineering",
        description: "LLM features that are measurable and safe.",
        items: [
          "Claude & OpenAI APIs",
          "RAG",
          "Embeddings & pgvector",
          "Prompt engineering",
          "Structured outputs",
          "Evals & LLM-as-judge",
          "Vercel AI SDK",
          "LangChain / LangGraph",
        ],
        highlight: true,
      },
      {
        name: "AI Agent Management",
        description: "Agents with clear scopes, oversight and metrics.",
        items: [
          "Multi-agent orchestration",
          "Tool use & function calling",
          "Model Context Protocol (MCP)",
          "Human-in-the-loop",
          "Guardrails & red-teaming",
          "Tracing & observability",
          "Cost & latency governance",
        ],
        highlight: true,
      },
      {
        name: "Architecture & DevOps",
        description: "Systems designed to scale and to last.",
        items: ["System architecture", "Database modeling", "Distributed systems", "Microservices", "Multi-tenant SaaS", "Real-time (WebSockets)", "Offline-first sync", "HL7 / FHIR", "Docker", "CI/CD"],
        highlight: false,
      },
      {
        name: "Product & Design",
        description: "From brief to shipped product.",
        items: ["Project management (Agile / Scrum)", "Design systems", "UI/UX design", "Data modeling (UML, Merise)", "Technical leadership"],
        highlight: false,
      },
      {
        name: "Languages & Frameworks",
        description: "The right tool for each layer.",
        items: ["TypeScript", "PHP", "Java", "Python", "Laravel", "Inertia.js", "React", "Next.js", "Angular", "Spring Boot", "Flutter", "Rust (learning)"],
        highlight: false,
      },
      {
        name: "Data",
        description: "From storage to insight.",
        items: ["PostgreSQL", "Data science", "Power BI", "Firebase"],
        highlight: false,
      },
      {
        name: "Security",
        description: "Protection by design.",
        items: ["AES-256-GCM", "Biometrics", "OAuth 2.0", "JWT"],
        highlight: false,
      },
    ],
  },

  education: {
    kicker: "Education",
    title: "Always",
    titleAccent: "learning.",
    items: [
      {
        degree: "Licence in Management Computing (L1–L2)",
        school: "Institut Supérieur Pédagogique de Bukavu",
        period: "2023 — 2025",
        description: "Specialization in software development and information systems.",
      },
      {
        degree: "Graduat in Management Computing (G1–G3)",
        school: "Institut Supérieur Pédagogique de Bukavu",
        period: "2020 — 2023",
        description: "Programming fundamentals and database management.",
      },
      {
        degree: "State Diploma (High School)",
        school: "Institut Kele, Kamituga",
        period: "2014 — 2020",
        description: "Secondary education.",
      },
    ],
    certificationsTitle: "Training & certifications",
    certifications: [
      {
        name: "ERM Package (Multi-Sector Rapid Assessment) — Ehtools, PSEA, AAP, Sampling & Analysis",
        provider: "OCHA & REACH Initiative",
        year: "2026",
      },
      { name: "Project management — Agile, UML, GitHub, Merise", provider: "OpenClassrooms", year: "2024" },
      { name: "Youth Peace Ambassador — Peacebuilding & Mediation", provider: "UNICEF", year: "2023" },
      { name: "Leadership & community management", provider: "Google Developer Student Clubs", year: "2023" },
      { name: "Data analysis, UI/UX design", provider: "Coursera", year: "2023" },
      { name: "Programming — Angular, React, JavaScript, Python, Django", provider: "OpenClassrooms", year: "2022" },
    ],
    languagesTitle: "Languages",
    languages: [
      { name: "French", level: "Native" },
      { name: "Swahili", level: "Native" },
      { name: "Lingala", level: "Fluent" },
      { name: "English", level: "Professional" },
    ],
    communityCaption: "Hands-on training session in Bukavu",
  },

  lab: {
    kicker: "Lab",
    title: "Tools I build",
    titleAccent: "for makers.",
    intro:
      "Free tools from my own workflow — brand kits for marketplaces, SVG generators, motion and design utilities. Everything runs in your browser.",
    open: "Open the Lab",
    openTool: "Open tool",
    back: "All tools",
    tools: {
      "logo-generator": {
        name: "Logo & Brand Generator",
        description: "Name, symbol, typography, brand colours: the studio composes professional, fully editable logos, then rolls them out to flyers, brochures and social posts. Full ZIP pack.",
      },
      "brand-kit": {
        name: "Brand kit & marketplace",
        description: "Drop a logo and colors: get a brand chart, store visuals, social posts and demo catalogue data.",
      },
      "app-icon": {
        name: "App Icon & Logo Studio",
        description: "SOSIDE PAY engine ported to TypeScript: continuous Apple superellipse squircles, payment cards, mascots, multi-icon combiner, complete exports (iOS, Android, macOS, Web) & card motion.",
      },
      mascot: {
        name: "Mascot Generator",
        description: "Design brand mascot avatars with diverse styles (minimalist, 3D render, artistic sketch, cyberpunk), customizable personality traits, AI image prompt compiler, and high-res asset exports.",
      },
      svg: {
        name: "SVG generator",
        description: "Blobs, layered waves, seamless patterns and grainy mesh gradients — export SVG, PNG or CSS.",
      },
      motion: {
        name: "Motion Studio",
        description: "A real motion-design studio in the browser: import and combine vectors, animate them on a keyframe timeline, export MP4/WebM video or animated SVG.",
      },
      design: {
        name: "Design utilities",
        description: "Perceptual palettes, WCAG contrast with auto-fix, layered shadows and gradients.",
      },
    },
  },

  faq: {
    kicker: "FAQ",
    title: "The answers",
    titleAccent: "before you commit.",
    intro: "What decision-makers ask me most before starting a project.",
    items: [
      {
        q: "How much does a project cost?",
        a: "It depends on scope: a diagnostic, a targeted automation and a full platform don't cost the same. After a first call with no commitment, you get a detailed quote fitted to your budget, with no hidden fees.",
      },
      {
        q: "How long does delivery take?",
        a: "A targeted automation ships in 7 to 10 days. A custom platform is built in stages: you test a first version early, then modules are added milestone by milestone.",
      },
      {
        q: "What if the internet goes down?",
        a: "The software is built offline-first: sales, data entry and checkout keep running without a network and sync automatically when the connection returns.",
      },
      {
        q: "Does my data stay confidential?",
        a: "Yes. Encrypted data, logged access, and AI assistants that only reach what you authorise, with human approval for any critical decision — under strict professional confidentiality.",
      },
      {
        q: "What happens after delivery?",
        a: "Your team is trained, then you choose a support plan: daily backups, monitoring, security patches and WhatsApp & email support backed by a written SLA.",
      },
      {
        q: "Do you work outside Bukavu?",
        a: "Yes. I work with organisations in Goma, Kinshasa, Lubumbashi and across the French-speaking world, remotely, with on-site visits possible depending on the project.",
      },
      {
        q: "I'm not technical — is that a problem?",
        a: "Not at all. You describe your pain points in your own words; I turn them into a solution, estimate the gains and explain every choice without jargon.",
      },
    ],
  },

  brief: {
    title: "Describe your project",
    subtitle: "4 questions, 30 seconds. Your message is ready to send on WhatsApp or by email.",
    name: "Your name",
    org: "Organisation (optional)",
    need: "What do you need?",
    needs: ["Custom software / platform", "Automate a process", "AI assistant / RAG", "School, clinic, NGO or retail solution", "Digital diagnostic", "Maintenance & support", "Other"],
    budget: "Indicative budget (optional)",
    budgets: ["To discuss", "< $500", "$500 – 2,000", "$2,000 – 10,000", "> $10,000"],
    timeline: "Desired timeline",
    timelines: ["Urgent", "Within a month", "1 to 3 months", "Flexible"],
    message: "Your need in a few words",
    placeholder: "e.g. we track school fees in Excel and want automatic receipts and follow-up…",
    send: "Send on WhatsApp",
    sendEmail: "By email",
    note: "Nothing is stored on this site: the message opens in your WhatsApp or email app.",
    greeting: "Hello Félicien, I'm reaching out from your website.",
    fields: {
      name: "Name",
      org: "Organisation",
      need: "Need",
      budget: "Budget",
      timeline: "Timeline",
      details: "Details",
    },
    emailSubject: "New project",
    floating: "WhatsApp",
    required: "Pick at least one need",
  },

  contact: {
    kicker: "Contact",
    title: "Let's talk about",
    titleAccent: "your project.",
    description:
      "Describe what you need in 30 seconds: the message lands straight in my WhatsApp. Recruiters and technical partners: email and CV are right below.",
    cta: "Send an email",
    copy: "Copy email",
    copied: "Copied!",
    emailLabel: "Email",
    phoneLabel: "Phone",
    localTime: "Local time in Bukavu",
  },

  footer: {
    designed: "Designed & engineered by",
    built: "Built with Next.js, TypeScript, Tailwind CSS, Framer Motion & Three.js",
    ecosystemLabel: "SOSIDE Ecosystem",
    backToTop: "Back to top",
  },

  cv: {
    download: "Download CV",
    generating: "Preparing…",
    error: "Couldn't generate the PDF. Please try again.",
    headline: "Software & AI Engineer · Project Manager · AI Agent Manager",
    profileTitle: "Profile",
    profile:
      "Founder of SOSIDE COMPANY SAS, and project manager and software & AI engineer at Aumsoft Technology, where I own design systems, system architecture and database modeling. I design secure distributed platforms — digital identity (PGCC), hospital software (HMS Elite), university SaaS (UMS), commerce and offline POS (Maago) — and bring LLM features and AI agents into production with evaluation, guardrails and human oversight. Spring Boot, React, Next.js, PostgreSQL, Docker.",
    experienceTitle: "Experience",
    projectsTitle: "Selected projects",
    skillsTitle: "Skills",
    educationTitle: "Education",
    certificationsTitle: "Certifications",
    languagesTitle: "Languages",
    referencesTitle: "References",
    references: "References available on request.",
  },

  notFound: {
    title: "This page drifted out of orbit.",
    body: "The link may be broken or the page may have moved.",
    back: "Back to home",
  },
}

export type Dictionary = typeof en
