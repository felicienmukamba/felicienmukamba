import type { Dictionary } from "./en"

export const ln: Dictionary = {
  meta: {
    title: "Félicien Mukamba — Software, AI & Forward Deployed Engineer | Mokeli ya SOSIDE (Bukavu, RDC)",
    description:
      "Ingénieur logiciel senior, AI Engineer mpe mokeli ya SOSIDE na Bukavu, RDC. Ba plateformes sur mesure, kobongisa misala (automation), RAG mpe ba agents IA na production. Talos ya koyokana.",
    keywords: [
      "Félicien Mukamba",
      "Ingénieur logiciel Bukavu",
      "Mosali ya ba logiciels na RDC",
      "AI Engineer Congo",
      "AI Agent Manager",
      "Développeur full-stack Bukavu",
      "SOSIDE",
      "Kobongisa misala ya entreprise",
      "Kotonga site web na logiciel RDC",
      "Caisse hors-ligne Mobile Money",
      "Spring Boot Next.js Congo",
    ],
    ogAlt: "Félicien Mukamba — Software & AI Engineer na Bukavu, RDC",
  },

  a11y: {
    skip: "Kende na makambo ya ntina",
    openMenu: "Fungola menu",
    closeMenu: "Kanga menu",
    toggleTheme: "Bongola thème (pole to molili)",
    language: "Monoko",
    primaryNav: "Navigation ya liboso",
    newTab: "ekofungwama na onglet ya sika",
  },

  nav: {
    about: "Mpo na ngai",
    ai: "IA",
    services: "Services",
    ecosystem: "Écosystème",
    experience: "Parcours",
    projects: "Ba projets",
    skills: "Mayele",
    lab: "Lab",
    contact: "Kosolola",
  },

  hero: {
    available: "Nazali disponible mpo na ba projets ya sika · Bukavu & na mosika",
    eyebrow: "Software & AI Engineer · Forward Deployed Engineer · Mokeli ya SOSIDE",
    headlineStart: "Natongaka ba plateformes ya makasi",
    headlineAccent: "mpe ba agents IA",
    headlineEnd: "oyo ekambaka yango.",
    intro:
      "Nasalisaka ba PME, ba ONG, ba kelasi mpe ba clinique bátika Excel, mikanda mpe kokoma mbala mibale, bázwa ba logiciels ya solo — oyo esalaka ata soki réseau ezali te, endimaka Mobile Money mpe ekotisaka IA na ba garde-fous. Ingénieur logiciel & IA na Bukavu, mokeli ya SOSIDE.",
    ctaPrimary: "Tobanda projet",
    ctaWork: "Tala misala na ngai",
    ctaWhatsapp: "Koma na WhatsApp",
    waMessage: "Mbote Félicien, natali site na yo mpe nalingi tosolola mpo na projet moko.",
    trust: ["Lisolo ya liboso, engagement te", "Devis na kolanda budget na yo", "Hors-ligne & Mobile Money"],
    proofLabel: "Ba plateformes oyo nasalaki architecture",
    recruiter: "Recruteur to partenaire technique?",
    rolesLabel: "Lelo",
    roles: ["AI Engineer", "Forward Deployed Engineer", "Mokambi ya projet", "AI Agent Manager", "Software Engineer", "Architecte Système", "Mokeli"],
    location: "Bukavu, RD Congo",
    chips: { founder: "Mokeli · SOSIDE", gdsc: "GDSC Lead 2023" },
    scroll: "Kita",
  },

  metrics: [
    { value: "3", label: "ba plateformes B2B natindaki lokola mokeli" },
    { value: "10K+", label: "ba dossiers ya bayekoli na mbala moko" },
    { value: "−40%", label: "ya time-to-market na ba microservices" },
    { value: "200+", label: "ba développeurs na DevFest KIVU" },
  ],

  about: {
    kicker: "Mpo na ngai",
    title: "Ingénierie oyo",
    titleAccent: "epesaka confiance.",
    paragraphs: [
      "Nazali mokeli ya SOSIDE COMPANY SAS mpe ingénieur full-stack senior na Aumsoft Technology. Nakambaka ba produits ya makasi kobanda na likanisi ya liboso tii na production — mpe nazalaka responsable ya ndenge esalaka sima.",
      "Mosala na ngai ezali esika fiabilité eleki ntina: identité ya ba citoyens (PGCC), kokamba ba lopitalo (HMS Elite), SaaS multi-tenant mpo na ba universités (UMS) mpe mombongo na caisse oyo esalaka sans internet (Maago). Nasalaka na Spring Boot, React, Next.js, PostgreSQL mpe Docker, mpe nazali koyekola Rust mpo na ba composants critiques.",
      "Lelo, natii makasi na ingénierie IA: kotinda ba fonctionnalités LLM oyo etelemaka malamu na production, mpe kokamba ba équipes ya ba agents IA na rigueur moko lokola ba systèmes distribués — ba rôles polele, observabilité mpe bokengeli ya bato.",
      "Nasalaka mpe lokola Forward Deployed Engineer: nafandaka elongo na équipe ya client, nayekolaka ndenge mosala na bango esalemaka solo, sima natongaka, natiaka mpe nabongisaka solution IA na kati ya ba systèmes na bango tii ekosala malamu mokolo na mokolo.",
    ],
    facts: [
      { label: "Esika", value: "Bukavu, RD Congo · UTC+2" },
      { label: "Minoko", value: "Français, anglais, swahili, lingala" },
      { label: "Focus", value: "Systèmes distribués · ba agents IA · Forward deployed AI" },
      { label: "Lelo", value: "Mokeli @ SOSIDE · Mokambi ya projet & ingénieur @ Aumsoft" },
    ],
  },

  ai: {
    kicker: "Ingénierie IA",
    title: "Kobanda na prompt tii na",
    titleAccent: "ba agents na production.",
    intro:
      "Ba rôles mibale oyo esangani. Lokola AI Engineer, natongaka ba fonctionnalités oyo esalemi na ba LLM. Lokola AI Agent Manager, nakambaka ba agents oyo esalaka mosala ya solo — nalakisaka nini bakoki kosala, namekaka ndenge basalaka, mpe bato batikalaka bakambi.",
    roles: [
      {
        badge: "AI Engineer",
        title: "Ba fonctionnalités LLM oyo etelemaka na production.",
        points: [
          "RAG na ba données privées: embeddings, pgvector, recherche hybride mpe reranking.",
          "Tool use mpe function calling oyo ekangami na ba backends Spring Boot mpe Next.js.",
          "Sorties structurées, ba prompts versionnés mpe ba interfaces na streaming ya mbangu.",
          "Ba évaluations — ba datasets ya référence, LLM-as-judge mpe ba tests ya régression na CI.",
        ],
      },
      {
        badge: "AI Agent Manager",
        title: "Kokamba ba agents IA lokola équipe ya makasi.",
        points: [
          "Kolakisa rôle, ba outils mpe ba permissions ya agent moko na moko (moindre privilège).",
          "Kokamba ba workflows multi-agents na ba hand-offs polele mpe ba validations ya bato.",
          "Kolanda qualité, latence mpe coût ya tâche moko na moko na tracing mpe ba dashboards.",
          "Ba garde-fous mpe gestion ya ba incidents: kobatela na prompt injection, kobomba ba données personnelles, ba logs ya audit.",
        ],
      },
    ],
    pipeline: {
      title: "Ndenge nakambaka workflow ya ba agents",
      request: "Demande",
      orchestrator: "Orchestrateur",
      agents: ["Boluki", "Build", "Botali"],
      human: "Validation ya moto",
      ship: "Production",
      caption:
        "Agent moko na moko azali na périmètre na ye, étape nyonso ekomami, mpe eloko moko te ekomaka na production soki moto andimi te.",
    },
  },

  services: {
    kicker: "Misala & Masolo SOSIDE",
    title: "Misala ya solo solo,",
    titleAccent: "mpo na matomba ya mosala na yo.",
    intro:
      "Kobanda na bopeti ya mbangu tii na kotonga ba logiciels ya minene mpe ba agents IA na production. Misala na biso nionso ebongisami mpo na mikakatano ya réseau mpe ya mboka na RDC.",
    negotiableNotice: {
      badge: "Devis ya polele, na kolanda budget na yo",
      title: "Ofutaka mpo na lifuti, kasi mpo na liste ya ntalo te.",
      description:
        "PME, ONG, kelasi, lopitalo to structure ya monene : projet moko moko ezali ndenge mosusu. Tobimisaka talo ya kofungama te mpo misala nionso esalemaka na boyokani na kolanda budget na yo.",
      cta: "Solola mpo na talo ya yo",
    },
    filterAll: "Misala nionso",
    filterCore: "Misala ya liboso",
    filterSectors: "Ndenge ya ba secteurs",
    items: [
      {
        id: "diagnostic",
        category: "core",
        title: "Diagnostic Digital & Bopeti IA",
        badge: "Ebandeli ya malamu",
        pricingTag: "Miniti 60–120",
        description:
          "Na miniti 60 tii 120, totalaka ndenge misala na bino etambolaka, tozalaka kotala ngonga oyo ezali kobunga mpe topesi bino nzela misato ya liboso mpo na kozwa litomba ya mbangu.",
        deliverables: [
          "Botalisi ya solosolo ya ndenge misala etambolaka lelo",
          "Kotala ntango mpe mbongo oyo ekoki kobombama",
          "Rapport ya mikanda 3 tii 7 oyo epesi batoli ya malamu",
          "Plan ya mikolo 30 mpo na kobanda (devis ya ofele)",
        ],
        tags: ["Bopeti 60–120 min", "Plan mikolo 30", "Litomba ya mbongo", "Misala"],
        cta: "Senga diagnostic",
        waPrompt: "Mbote Félicien, nalingi tosalisa Diagnostic Digital & IA mpo na structure na ngai.",
        highlight: false,
      },
      {
        id: "automation",
        category: "core",
        title: "Bongisa misala na mbangu (Automation)",
        badge: "Mosala ya mbangu (7-10j)",
        pricingTag: "Mikolo 7–10",
        description:
          "Kolongola kotiaka ba donnes mbala na mbala na maboko kati na Excel, Sheets, WhatsApp mpe ba emails. Ba rapports na bino ekokoma kosalama yango moko.",
        deliverables: [
          "Ba rapports ya mikolo nyonso ekosala mpe ekotinda yango moko",
          "Kotinda ba informations na bisika nyonso kozanga kozongela kotia",
          "Kozwa makebisi ya stock mpe ya ba mbongo na WhatsApp / Email",
          "Mosala ya kolonga na se ya mikolo 10",
        ],
        tags: ["Kozanga kotiama na maboko", "Ba rapports auto", "Makebisi WhatsApp", "Automation"],
        cta: "Bongisa mosala",
        waPrompt: "Mbote Félicien, nazali na misala oyo nalingi ebongisama na mbangu mpe toyokana na talo ya malamu.",
        highlight: false,
      },
      {
        id: "software",
        category: "core",
        title: "Kotonga ba logiciels mpe ba sites web sur mesure",
        badge: "Mayele ya monene",
        pricingTag: "Sur mesure",
        description:
          "Kotonga ba systèmes ya makasi mpo na bino : RH, stocks, boteki, caisse esalaka ata réseau ezali te (offline), comptabilité mpe ba portails B2B.",
        deliverables: [
          "Esalaka ata réseau ezali te (Offline-First) mpo na kokoba koteka",
          "Multi-devises (USD, CDF, EUR) mpe Mobile Money (M-Pesa, Orange, Airtel)",
          "Architecture ya sécurité makasi (Spring Boot, Next.js, PostgreSQL)",
          "Koteya bato na bino ndenge ya kosalela yango malamu",
        ],
        tags: ["Spring Boot", "Next.js", "Caisse hors-ligne", "Mobile Money", "PostgreSQL"],
        cta: "Tonga logiciel na yo",
        waPrompt: "Mbote Félicien, nazali na projet ya kotonga logiciel / site web mpe nalingi toyokana na talo.",
        highlight: true,
      },
      {
        id: "ai",
        category: "core",
        title: "Ingénierie IA, RAG & Ba Agents Autonomes",
        badge: "Mayele ya sika",
        pricingTag: "Na devis",
        description:
          "Kotia ba assistants IA mpe ba agents oyo esalaka misala ya solo na kotala mikanda ya sekele ya ndako na bino, na kokengela mpe bokengi ya makasi.",
        deliverables: [
          "RAG ya sekele : koyanola mituna na kotala kaka mikanda na bino",
          "Ba agents autonomes oyo ekoki kosala misala na ba systèmes na bino",
          "Mibeko ya bokengi : moto nde aza na bokonzi ya suka, masumu te",
          "Bokengi ya sekele : mikanda na bino ekobima libanda ata moke te",
        ],
        tags: ["RAG ya sekele", "Agents IA", "Bokengi IA", "LangGraph / LLM"],
        cta: "Tia IA na misala na yo",
        waPrompt: "Mbote Félicien, nalingi natia IA to agent autonome na misala na ngai mpe tosolola.",
        highlight: false,
      },
      {
        id: "sectors",
        category: "sector",
        title: "Ba solutions oyo ebongisami mpo na ba secteurs",
        badge: "PME · ONG · Kelasi · Lopitalo",
        pricingTag: "Pene mpo na kosala",
        description:
          "Ba systèmes oyo esili kosalema mpe oyo emonani malamu na RDC mpo na kobanda kozanga kozela ntango molai.",
        deliverables: [
          "PME & Boteki (SOSIDE Business) : ba boutiques na ligne, panier moko mpe facturation",
          "ONG (SOSIDE ONG) : ba conventions ya bailleurs, budget mpe rapports SYCEBNL / US GAAP",
          "Kelasi (SOSIDE School · GEVAPOM) : mbongo na USD/CDF, ba bulletins PDF mpe paie",
          "Mines & Santé (SOSIDE Mine · HMS) : production & redevances SAEMAPE to dossier ya mobeli",
        ],
        tags: ["PME & Magasin", "ONG", "Kelasi", "Lopitalo & Santé"],
        cta: "Tala solution oyo ebongi",
        waPrompt: "Mbote Félicien, nalingi nazwa solution mpo na secteur na ngai (PME / ONG / Kelasi / Santé).",
        highlight: false,
      },
      {
        id: "maintenance",
        category: "core",
        title: "Bokengi, Kobatela mpe Kosunga mikolo nionso",
        badge: "Kimia ya motema",
        pricingTag: "Forfait flexible",
        description:
          "Sima ya kopesa bino logiciel, tozali kokoba kobatela yango : kosala ba sauvegardes, kotala ba serveurs mpe kopesa lisungi ya mbangu.",
        deliverables: [
          "Kobatela ba données mikolo nionso na esika ya bokengi",
          "Kotala fonctionnement 24/7 kozanga kokata",
          "Lisungi ya mbangu na WhatsApp mpe email na boyokani ya mikanda (SLA)",
          "Kobongisa mikakatano mpe kopesa ba mises à jour ya sika",
        ],
        tags: ["Monitoring 24/7", "Sauvegarde", "SLA ya mikanda", "Lisungi ya mbangu"],
        cta: "Batela système na yo",
        waPrompt: "Mbote Félicien, nalingi tosalisa contrat ya maintenance mpo na système informatique na ngai.",
        highlight: false,
      },
    ],
    methodTitle: "Ndenge tosalaka misala",
    methodSubtitle: "Nzela ya mikakatano te na mikolo 4 mpe boyokani ya polele.",
    methodSteps: [
      {
        number: "01",
        title: "Diagnostic & Bopeti",
        description: "Totalaka ndenge mosala etambolaka mpe toluki esika oyo ekoki kobongisama.",
      },
      {
        number: "02",
        title: "Boyokani & Talo",
        description: "Topesi plan ya mosala mpe toyokanaka na talo oyo ekobonga na mbongo na yo.",
      },
      {
        number: "03",
        title: "Kosala mosala & Komeka",
        description: "Totongi logiciel, tomeki yango elongo na bato na bino mpe toteyi bango.",
      },
      {
        number: "04",
        title: "Kobatela & Lisungi",
        description: "Tozali pembeni na bino mpo na kotala bokengi mpe kopesa lisungi mikolo nionso.",
      },
    ],
    guardrail: {
      title: "IA mpe technologie na bokengi",
      description:
        "Mosala nyonso ezali na mibeko ya bokengi makasi. Moto nde aza na bokonzi ya kotala makambo ya ntina liboso ya kondima, mpe ba données na bino ezali na sekele ya makasi.",
    },
    ctaBanner: {
      title: "Tobanda kosolola mpo na mosala na yo to mpo na kobongisa misala.",
      description:
        "Yebisa biso nini ezali kozwa ntango mingi to logiciel nini olingi totonga. Talos nionso ezali ya koyokana mpe tokotonga elongo na yo.",
      waButton: "Solola na WhatsApp",
      emailButton: "Limbolá projet na ngai",
      waMessage: "Mbote Félicien, nalingi tosolola mpo na misala na bino mpe tozwana talo ya malamu.",
    },
  },

  ecosystem: {
    kicker: "Écosystème SOSIDE",
    title: "Ba plateformes ya solo,",
    titleAccent: "oyo ezali kosala lelo.",
    intro:
      "Longola mosala ya conseil, natongaka mpe nakambaka écosystème SOSIDE — ba plateformes numériques mpo na ba entreprises, ba kelasi, ba ONG, ba sites miniers mpe mombongo na RDC.",
    hub: {
      badge: "Écosystème ya liboso · En ligne",
      title: "SOSIDE — Solution side with AI",
      description:
        "Écosystème international ya ba solutions oyo esangisi technologie, intelligence artificielle, conseil, gestion ya ba projets, impact durable (ODD/ESG), formation mpe incubation mpo na matomba ya solosolo.",
      divisionsLabel: "Ba divisions 6",
      cta: "Tala www.soside.org",
    },
    liveBadge: "En ligne",
    visitLabel: "Fungola plateforme",
    galleryLabel: "Bililingi ya plateforme",
    shotLabels: {
      shop: "Ba boutiques",
      catalog: "Catalogue",
      featured: "Biloko",
      dashboard: "Tableau de bord",
      students: "Bayekoli",
      sync: "Sync hors-ligne",
      grants: "Conventions",
      budget: "Budget",
      production: "Production",
      royalties: "Redevances",
      laptops: "Laptops & PC",
      accessories: "Écrans",
      smartphones: "Smartphones",
    } as Record<string, string>,
    items: {
      business: {
        name: "SOSIDE Business",
        subtitle: "Ba boutiques pembeni na yo na panier moko",
        badge: "Mombongo · Marketplace",
        description:
          "Ba boutiques pembeni na yo esangani na panier moko. Bakiliya basombaka kozanga kosala compte mpe bafutaka na tango ya kozwa biloko.",
        tags: ["Panier moko", "Kofuta na livraison", "Kozanga compte", "Mombongo ya mboka"],
      },
      school: {
        name: "SOSIDE School",
        subtitle: "Kokamba kelasi ata internet ezali te",
        badge: "Kelasi · Offline-First",
        description:
          "Kelasi na yo mobimba na application moko, ata réseau ezali te : inscriptions, import Excel, ba points, ba bulletins officiels PDF, frais na USD na CDF, horaires, présences mpe paie.",
        tags: ["Hors-ligne", "Bulletins PDF", "Frais USD & CDF", "Accès na rôle"],
      },
      ong: {
        name: "SOSIDE ONG",
        subtitle: "Comptabilité ya ba ONG & ba bailleurs",
        badge: "ONG · SYCEBNL & US GAAP",
        description:
          "Comptabilité mobimba ya ba ONG kobanda na terrain tii na siège : conventions ya ba bailleurs, budget ligne na ligne, caisse multi-devises mpe états financiers SYCEBNL / US GAAP.",
        tags: ["SYCEBNL · US GAAP", "Ba bailleurs", "Hors-ligne", "Windows & Android"],
      },
      mine: {
        name: "SOSIDE Mine",
        subtitle: "Kokamba ba sites miniers & redevances",
        badge: "Mines · SAEMAPE",
        description:
          "Mpo na ba coopératives mpe ba sociétés minières : production ya mokolo na mokolo, caisse na espèces mpe Mobile Money, redevances Mines & SAEMAPE, partenariats mpe ba rapports officiels.",
        tags: ["Production ya mokolo", "Mines & SAEMAPE", "Mobile Money", "Terrain hors-ligne"],
      },
      store: {
        name: "SOSIDE Store",
        subtitle: "Laptops, smartphones & gadgets",
        badge: "E-commerce · Goma · Bukavu · Uvira",
        description:
          "Ba laptops, ba smartphones (iPhone, Google Pixel, Samsung) mpe ba accessoires ya solo na garantie. Livraison na 24–48 h na Goma, Bukavu mpe Uvira na kofuta na livraison.",
        tags: ["Laptops & PC", "Smartphones", "Livraison 24–48 h", "Kofuta na livraison"],
      },
    },
  },

  experience: {
    kicker: "Misala",
    title: "Esika na",
    titleAccent: "salaki bokeseni.",
    items: {
      soside: {
        role: "Mokeli & Lead Software Engineer",
        period: "2024 — Lelo",
        location: "Bukavu",
        description:
          "Bokambi technique mpe stratégique ya entreprise ya logiciel mpo na ba clients institutionnels — kobanda na architecture tii na livraison, elongo na IA.",
        achievements: [
          "Natindaki ba plateformes B2B minene 3 na adoption ya 100% epai ya ba clients ya liboso, na kokamba équipe agile mpe na kostandardiser ba pipelines CI/CD.",
          "Nakitisaki time-to-market na 40% na nzela ya architecture microservices conteneurisée na Docker.",
          "Nakambaka intégration ya ba solutions IA mpo na ba clients institutionnels: ba assistants LLM mpe ba workflows ya ba agents na évaluation mpe botali ya bato.",
        ],
      },
      aumsoft: {
        role: "Mokambi ya projet · Software & AI Engineer",
        period: "Déc 2024 — Lelo",
        location: "Bukavu",
        description:
          "Nakambaka ba produits kobanda na cahier des charges tii na production: bokambi, design system, architecture système mpe modélisation ya ba bases de données.",
        achievements: [
          "Nakambaki HMS Elite (lopitalo), Maago (marketplace mpe caisse) mpe Sili Kivu Hub (communauté) mobimba — design system, architecture système mpe modélisation ya ba bases de données.",
          "Nasalaki architecture ya ba systèmes d'information multi-universitaires oyo esimbaka ba dossiers ya bayekoli koleka 10 000 na mbala moko, na backend réactif mpe couche ya données optimisée.",
        ],
      },
      gevapom: {
        role: "Data Manager & IT Support",
        period: "2024",
        location: "Bukavu",
        description:
          "Gestion ya ba données mpe support informatique mpo na ONG ya boyekoli — nakambaki transformation numérique ya ba écoles 8.",
        achievements: [
          "Nadigitalisaki 100% ya ba processus administratifs ya ba écoles, mpe nakitisaki tango ya administration na 60% na ba outils ya suivi automatisés.",
          "Nateyaki ba enseignants koleka 50 na ba outils ya sika.",
        ],
      },
      gdsc: {
        role: "Community Lead (GDSC Lead)",
        period: "2023",
        location: "Bukavu",
        description:
          "Nakambaki moko ya ba communautés ya ba développeurs ya minene na Est ya Congo mpe nabongisaki DevFest KIVU 2023.",
        achievements: [
          "Nasangisaki ba développeurs koleka 200 na DevFest KIVU 2023 mpe nakambaki ba sessions ya formation koleka 20.",
        ],
      },
    },
  },

  projects: {
    kicker: "Misala eponami",
    title: "Ba études de cas na",
    titleAccent: "ba systèmes critiques.",
    intro: "Ba plateformes esika sécurité, bonene mpe polele ezali ntina mingi.",
    labels: { challenge: "Mokakatano", architecture: "Architecture", impact: "Impact" },
    statLabels: {
      interop: "Interopérabilité",
      encryption: "Chiffrement",
      access: "Contrôle ya accès",
      currencies: "Ba devises",
      wallets: "Ba portefeuilles mobile money",
      institutions: "Ba institutions",
      isolation: "Isolation ya données",
      modules: "Ba modules",
      users: "Basaleli",
      latency: "Temps ya réponse",
      uptime: "Disponibilité",
      efficiency: "Efficacité ya ba tournées",
      coverage: "Couverture",
    },
    shotLabels: { landing: "Site", dashboard: "Back-office", pos: "Caisse desktop", login: "Kokota" },
    gallery: "Ba captures",
    roleLabel: "Rôle na ngai",
    role: "Mokambi ya projet · Software & AI engineer — design system, architecture système mpe modélisation ya ba bases de données.",
    live: "Tala site",
    code: "Tala code",
    video: "Tala démo",
    confidential: "Projet ya client · code ya sekele",
    more: "Mingi na GitHub",
    items: {
      hms: {
        title: "HMS Elite",
        subtitle: "Système ya kokamba ba lopitalo",
        challenge:
          "Kopesa ba cliniques mpe ba lopitalo système moko ya sécurité mpo na nzela mobimba ya mobeli — admission, consultations, laboratoire, facturation mpe basali — oyo esalaka elongo na ba logiciels médicaux mpe écosystème ANICNS.",
        architecture:
          "Plateforme multi-tenant na ba mises à jour na temps réel, contrôle ya accès (ABAC), mpe ba passerelles HL7 / FHIR mpe REST.",
        impact:
          "Ba soignants basalaka na dossier moko ya mobeli mpe bakambi na ba tableaux de bord na temps réel, na chiffrement AES-256, TLS 1.3 mpe traçabilité ya likambo nyonso.",
      },
      maago: {
        title: "Maago",
        subtitle: "Marketplace, back-office mpe caisse oyo esalaka sans internet",
        challenge:
          "Kotia ba boutiques ya RDC na internet — mpe kopesa ba commerçants ba outils oyo ekobi koteka ata réseau ekati, na ba devises ebele mpe mobile money.",
        architecture:
          "Plateforme web mpo na marketplace mpe back-office na ba événements na temps réel, mpe caisse desktop oyo esalaka sans internet mpe e-synchroniser soki réseau ezongi.",
        impact:
          "Ba commerçants balandaka stock na boutique moko na moko, babimisaka ba tickets na TVA mpe ba ventes à crédit, na USD, CDF to EUR; ba clients bafutaka na M-Pesa, Orange Money to Airtel Money. Caisse ezali kosala; marketplace ekofungwama noki.",
      },
      silikivu: {
        title: "Sili Kivu Hub",
        subtitle: "Plateforme ya kokamba ba communautés",
        challenge: "Kopesa ba organisations esika moko ya kokamba communauté na bango: ba membres, ba rôles, masolo, ba événements mpe ba ressources.",
        architecture: "Ba rôles ya accès mpo na ba membres, ba admins, ba invités mpe ba coopératives, na masolo na temps réel.",
        impact: "Hub communautaire na elilingi ya organisation, kobanda na inscription tii na ba événements.",
      },
      ums: {
        title: "UMS — University Management System",
        subtitle: "SaaS multi-tenant mpo na gestion académique",
        challenge:
          "Kosimba ba universités ebele indépendantes na plateforme moko — na isolation makasi ya ba données, configuration mpo na institution moko na moko, mpe bokasi na tango ya ba inscriptions mpe ba examens.",
        architecture:
          "Modèle ya données « schéma moko mpo na tenant moko »: ba requêtes etambolaka na identifiant ya tenant, mpe environnement nyonso ezali conteneurisé.",
        impact:
          "Isolation ya ba données 100% kati na ba institutions mpe bokitisi makasi ya ba coûts ya infrastructure, na routage dynamique, ba pools ya connexions optimisés mpe ba conteneurs standardisés.",
      },
      pgcc: {
        title: "PGCC — Portail ya Gestion ya ba Citoyens Congolais",
        subtitle: "Identité numérique mpe ba services publics sécurisés",
        challenge:
          "Kosala système ya identité numérique centralisé oyo esimbaka ba données sensibles ya ba citoyens — biométrie mpe — na sécurité, na pete mpe na kobatela na ba interceptions.",
        architecture:
          "Backend Spring Boot découplé mpe frontend Next.js ya mbangu, na ba pipelines ya validation biométrique mpe stockage optimisé na PostgreSQL.",
        impact:
          "Ba réponses na se ya 200 ms mpe conformité cryptographique ya likolo na chiffrement AES-256-GCM, hachage makasi ya ba données biométriques mpe API REST oyo ezalaka tango nyonso.",
      },
      mazingira: {
        title: "Mazingira Safi",
        subtitle: "Logistique ya bopeto ya engumba na nzela ya ba données",
        challenge:
          "Kosala ete bolongoli bosoto mpe bolandi ya environnement etambola malamu na engumba mobimba — na ba données, kasi na makanisi te.",
        architecture:
          "Application full-stack oyo esangisi géolocalisation na temps réel, analyse prédictive ya ba flux mpe tableau de bord minimaliste.",
        impact:
          "Ba tournées ya bolongoli bosoto oyo etambolaka malamu na ba algorithmes ya optimisation ya nzela mpe ba interfaces ya suivi na temps réel.",
      },
      citizen: {
        title: "Citizen Management",
        subtitle: "Front-end Angular mpo na ba données ya ba citoyens",
        challenge: "Kopesa ba administrateurs nzela ya mbangu ya koluka mpe kokamba ba données ebele ya ba citoyens.",
        architecture: "Angular na ba flux RxJS mpe ba composants Material UI.",
        impact: "Front-end open source ya référence mpo na gestion ya ba données ya ba citoyens.",
      },
    },
  },

  skills: {
    kicker: "Mayele",
    title: "Ba outils mpo na",
    titleAccent: "cycle mobimba.",
    categories: [
      {
        name: "AI Engineering",
        description: "Ba fonctionnalités LLM oyo ekoki komekama mpe ya sécurité.",
        items: [
          "API Claude & OpenAI",
          "RAG",
          "Embeddings & pgvector",
          "Prompt engineering",
          "Sorties structurées",
          "Évals & LLM-as-judge",
          "Vercel AI SDK",
          "LangChain / LangGraph",
        ],
        highlight: true,
      },
      {
        name: "AI Agent Management",
        description: "Ba agents na périmètre, bokengeli mpe ba métriques.",
        items: [
          "Orchestration multi-agents",
          "Tool use & function calling",
          "Model Context Protocol (MCP)",
          "Human-in-the-loop",
          "Garde-fous & red-teaming",
          "Tracing & observabilité",
          "Bokambi ya coûts mpe latence",
        ],
        highlight: true,
      },
      {
        name: "Architecture & DevOps",
        description: "Ba systèmes oyo etongami mpo na koumela.",
        items: ["Architecture système", "Modélisation ya ba bases de données", "Systèmes distribués", "Microservices", "SaaS multi-tenant", "Temps réel (WebSockets)", "Synchronisation hors ligne", "HL7 / FHIR", "Docker", "CI/CD"],
        highlight: false,
      },
      {
        name: "Produit & Design",
        description: "Kobanda na cahier des charges tii na produit.",
        items: ["Gestion ya projet (Agile / Scrum)", "Design systems", "UI/UX design", "Modélisation (UML, Merise)", "Leadership technique"],
        highlight: false,
      },
      {
        name: "Minoko & Frameworks",
        description: "Esaleli ya malamu mpo na couche moko na moko.",
        items: ["TypeScript", "PHP", "Java", "Python", "Laravel", "Inertia.js", "React", "Next.js", "Angular", "Spring Boot", "Flutter", "Rust (koyekola)"],
        highlight: false,
      },
      {
        name: "Ba données",
        description: "Kobanda na stockage tii na mikano.",
        items: ["PostgreSQL", "Data science", "Power BI", "Firebase"],
        highlight: false,
      },
      {
        name: "Sécurité",
        description: "Kobatela kobanda na conception.",
        items: ["AES-256-GCM", "Biométrie", "OAuth 2.0", "JWT"],
        highlight: false,
      },
    ],
  },

  education: {
    kicker: "Boyekoli",
    title: "Tango nyonso",
    titleAccent: "koyekola.",
    items: [
      {
        degree: "Licence na Informatique ya Gestion (L1–L2)",
        school: "Institut Supérieur Pédagogique ya Bukavu",
        period: "2023 — 2025",
        description: "Spécialisation na développement logiciel mpe ba systèmes d'information.",
      },
      {
        degree: "Graduat na Informatique ya Gestion (G1–G3)",
        school: "Institut Supérieur Pédagogique ya Bukavu",
        period: "2020 — 2023",
        description: "Ba fondamentaux ya programmation mpe ba bases ya données.",
      },
      {
        degree: "Diplôme d'État",
        school: "Institut Kele, Kamituga",
        period: "2014 — 2020",
        description: "Boyekoli ya secondaire.",
      },
    ],
    certificationsTitle: "Ba formations & certifications",
    certifications: [
      {
        name: "Package ERM (Évaluation Rapide Multisectorielle) — Ehtools, PSEA, AAP, Échantillonnage & Analyse",
        provider: "OCHA & REACH Initiative",
        year: "2026",
      },
      { name: "Gestion ya projet — Agile, UML, GitHub, Merise", provider: "OpenClassrooms", year: "2024" },
      { name: "Jeune Ambassadeur de la Paix — Consolidation de la paix & médiation", provider: "UNICEF", year: "2023" },
      { name: "Leadership & community management", provider: "Google Developer Student Clubs", year: "2023" },
      { name: "Analyse ya données, UI/UX design", provider: "Coursera", year: "2023" },
      { name: "Programmation — Angular, React, JavaScript, Python, Django", provider: "OpenClassrooms", year: "2022" },
    ],
    languagesTitle: "Minoko",
    languages: [
      { name: "Français", level: "Monoko ya mama" },
      { name: "Swahili", level: "Monoko ya mama" },
      { name: "Lingala", level: "Malamu mingi" },
      { name: "Anglais", level: "Ya mosala" },
    ],
    communityCaption: "Session ya formation na Bukavu",
  },

  lab: {
    kicker: "Lab",
    title: "Ba outils",
    titleAccent: "mpo na kosala noki.",
    intro:
      "Ba outils ya ofele oyo nasalelaka ngai moko — kits ya marque mpo na ba marketplaces, générateur SVG, ba outils ya motion mpe design. Nyonso esalaka na navigateur na yo.",
    open: "Fungola Lab",
    openTool: "Fungola outil",
    back: "Ba outils nyonso",
    tools: {
      "logo-generator": {
        name: "Générateur ya ba Logos mpe Publicités",
        description: "Koma ba infos ya marque na yo, pona to importé ba icônes mpe ba langi: kosala noki ya ba logos, ba brochures, ba flyers mpe ba affiches na ba formats nyonso.",
      },
      "brand-kit": {
        name: "Brand kit & marketplace",
        description: "Tia logo mpe ba langi na yo: charte graphique, ba visuels ya boutique, ba posts mpe ba données ya démo.",
      },
      "app-icon": {
        name: "Générateur d'icônes & logos ya application",
        description: "Moteur SOSIDE PAY na TypeScript: superellipse Apple, ba cartes ya mbongo, ba mascottes, multi-icônes mpe exports complets mpo na ba applications mobimba.",
      },
      mascot: {
        name: "Générateur ya Mascottes",
        description: "Bongisa ba mascottes mpe ba avatars ya marque: ba styles ndenge na ndenge (3D, minimaliste, sketch, cyberpunk), bizaleli mpe compilation ya ba invites d'images.",
      },
      svg: {
        name: "Générateur SVG",
        description: "Ba blobs, ba vagues, ba motifs mpe ba dégradés — export SVG, PNG to CSS.",
      },
      motion: {
        name: "Motion Studio",
        description: "Salá ba courbes ya easing, ba ressorts mpe ba keyframes — kopia CSS to Framer Motion.",
      },
      design: {
        name: "Ba outils ya design",
        description: "Ba palettes, contraste WCAG, ba ombres mpe ba dégradés.",
      },
    },
  },

  faq: {
    kicker: "Mituna oyo batunaka mingi",
    title: "Ba eyano",
    titleAccent: "liboso ya kokota.",
    intro: "Oyo bakambi batunaka ngai mingi liboso ya kobanda projet.",
    items: [
      {
        q: "Projet ekosala ntalo boni?",
        a: "Etaleli périmètre: diagnostic, automatisation moko mpe plateforme mobimba ezali na ntalo moko te. Sima ya lisolo ya liboso, engagement te, okozwa devis ya polele na kolanda budget na yo, frais ya kobombama te.",
      },
      {
        q: "Ekozwa ntango boni mpo na kosilisa?",
        a: "Automatisation moko esilaka na mikolo 7 kino 10. Plateforme sur mesure etongamaka na etape: omekaka version ya liboso noki, sima ba modules ebakisamaka na jalon moko moko.",
      },
      {
        q: "Soki internet ekati?",
        a: "Ba logiciels esalemi « offline-first »: koteka, kokoma mpe caisse ekobi ata réseau ezali te, mpe ekosangana yango moko soki connexion ezongi.",
      },
      {
        q: "Ba données na ngai ekobatelama?",
        a: "Iyo. Ba données ebombami na chiffrement, ba accès ekomamaka, mpe ba assistants IA ekoki kokota kaka na oyo opesi ndingisa, na validation ya moto mpo na décision nyonso ya ntina.",
      },
      {
        q: "Sima ya kopesa logiciel, nini ekolanda?",
        a: "Ba équipes na yo bakoyekola, sima opona suivi: sauvegardes mokolo na mokolo, supervision, correctifs ya sécurité mpe support na WhatsApp & e-mail na SLA ekomami.",
      },
      {
        q: "Osalaka libanda ya Bukavu?",
        a: "Iyo. Nasalaka na ba organisations na Goma, Kinshasa, Lubumbashi mpe na mokili mobimba ya francophone, na mosika, mpe nakoki koya soki projet esengi.",
      },
      {
        q: "Nazali technicien te: ezali likambo?",
        a: "Ata moke te. Olimboli mikakatano na yo na maloba na yo; nabongolaka yango na solution, nalakisaka matomba mpe nalimbolaka choix nyonso kozanga jargon.",
      },
    ],
  },

  brief: {
    title: "Limbolá projet na yo",
    subtitle: "Mituna 4, ba seconde 30. Message na yo ekozala pene mpo na kotinda na WhatsApp to na e-mail.",
    name: "Nkombo na yo",
    org: "Organisation (soki olingi)",
    need: "Ozali na posa ya nini?",
    needs: ["Logiciel / plateforme sur mesure", "Automatiser processus", "Assistant IA / RAG", "Solution kelasi, clinique, ONG to mombongo", "Diagnostic digital", "Maintenance & support", "Mosusu"],
    budget: "Budget (soki olingi)",
    budgets: ["Tokosolola", "< 500 $", "500 – 2 000 $", "2 000 – 10 000 $", "> 10 000 $"],
    timeline: "Ntango olingi",
    timelines: ["Mbangu", "Liboso ya sanza 1", "Sanza 1 kino 3", "Ntango nyonso"],
    message: "Posa na yo na maloba moke",
    placeholder: "Ndakisa: tokomaka frais scolaires na Excel mpe tolingi ba reçus mpe suivi automatique…",
    send: "Tinda na WhatsApp",
    sendEmail: "Na e-mail",
    note: "Eloko moko te ebombamaka na site oyo: message efungwamaka na WhatsApp to na messagerie na yo.",
    greeting: "Mbote Félicien, nakomeli yo uta na site na yo.",
    fields: {
      name: "Nkombo",
      org: "Organisation",
      need: "Posa",
      budget: "Budget",
      timeline: "Ntango",
      details: "Ba détails",
    },
    emailSubject: "Projet ya sika",
    floating: "WhatsApp",
    required: "Pona ata posa moko",
  },

  contact: {
    kicker: "Kosolola",
    title: "Tosolola mpo na",
    titleAccent: "projet na yo.",
    description:
      "Limbolá posa na yo na ba seconde 30: message ekoya mbala moko na WhatsApp na ngai. Ba recruteurs mpe ba partenaires techniques: e-mail mpe CV ezali na se.",
    cta: "Tinda e-mail",
    copy: "Kopia e-mail",
    copied: "Ekopiami!",
    emailLabel: "E-mail",
    phoneLabel: "Telefone",
    localTime: "Ngonga na Bukavu",
  },

  footer: {
    designed: "Esalemi mpe etongami na",
    built: "Etongami na Next.js, TypeScript, Tailwind CSS, Framer Motion & Three.js",
    ecosystemLabel: "Écosystème SOSIDE",
    backToTop: "Zonga likolo",
  },

  cv: {
    download: "Kokitisa CV",
    generating: "Ezali kobongisama…",
    error: "PDF ekoki kosalema te. Meka lisusu.",
    headline: "Software & AI Engineer · Mokambi ya projet · AI Agent Manager",
    profileTitle: "Profil",
    profile:
      "Mokeli ya SOSIDE COMPANY SAS, mokambi ya projet mpe software & AI engineer na Aumsoft Technology, esika nasalaka design system, architecture système mpe modélisation ya ba bases de données. Natongaka ba plateformes distribuées sécurisées — identité numérique (PGCC), logiciel ya lopitalo (HMS Elite), SaaS universitaire (UMS), mombongo mpe caisse (Maago) — mpe natiaka ba fonctionnalités LLM na ba agents IA na production na évaluation, ba garde-fous mpe bokengeli ya bato. Spring Boot, React, Next.js, PostgreSQL, Docker.",
    experienceTitle: "Misala",
    projectsTitle: "Ba projets minene",
    skillsTitle: "Mayele",
    educationTitle: "Boyekoli",
    certificationsTitle: "Ba certifications",
    languagesTitle: "Minoko",
    referencesTitle: "Ba références",
    references: "Ba références ezali soki osengi.",
  },

  notFound: {
    title: "Lokasa oyo ebungi.",
    body: "Lien ekoki kozala ebukani to lokasa ebongwani esika.",
    back: "Zonga na ebandeli",
  },
}
