import type { Dictionary } from "./en"

export const ln: Dictionary = {
  meta: {
    title: "Félicien Mukamba — Software, AI & Forward Deployed Engineer | Mokeli ya SOSIDE (Bukavu, RDC)",
    description:
      "Ingénieur logiciel senior, AI Engineer, Forward Deployed Engineer mpe mokeli ya SOSIDE na Bukavu, RDC. Ba plateformes sur mesure, automation ya misala, RAG mpe ba agents IA na production. Talo ya koyokana.",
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
    headlineEnd: "oyo esalaka na kati.",
    intro:
      "Nasalisaka ba PME, ba ONG, ba kelasi mpe ba clinique bátika Excel mpe mikanda. Ba logiciels na ngai esalaka ata réseau ezali te, endimaka Mobile Money mpe esalelaka IA na mibeko ya polele.",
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
      "Nakelaki SOSIDE COMPANY SAS. Nazali mpe ingénieur full-stack senior na Aumsoft Technology. Nakambaka ba produits kobanda na likanisi ya liboso tii na production, mpe nazalaka responsable sima.",
      "Nasalaka esika fiabilité eleki ntina: identité ya ba citoyens (PGCC), ba lopitalo (HMS), ba logiciels ya ba universités (UMS) mpe mombongo oyo esalaka sans internet (Maago). Natongaka na Spring Boot, React, Next.js, PostgreSQL mpe Docker. Nazali kobanda Rust mpo na biteni esika mbangu ezali ntina.",
      "Lelo, natii makasi na IA. Natindaka ba fonctionnalités IA oyo etelemaka malamu na mosala ya solo. Nakambaka ba agents IA lokola ba systèmes na ngai: ba rôles polele, bolandi ya malamu, bato bakambi.",
      "Nasalaka mpe lokola Forward Deployed Engineer. Nakotaka na équipe ya client mpe nayekolaka ndenge mosala esalemaka solo. Sima natongaka, natiaka mpe nabongisaka IA na kati ya ba systèmes na bango, tii ekosala malamu mokolo na mokolo.",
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
    title: "Kobanda na prompt",
    titleAccent: "tii na ba agents.",
    intro:
      "Ba rôles mibale oyo esangani. Lokola AI Engineer, natongaka ba fonctionnalités na ba modèles ya monoko (LLM). Lokola AI Agent Manager, nakambaka ba agents: natiaka bandelo na bango, namekaka mosala na bango mpe bato batikalaka bakambi.",
    roles: [
      {
        badge: "AI Engineer",
        title: "Ba fonctionnalités IA oyo etelemaka na production.",
        points: [
          "Biyano oyo euti na ba données na yo ya sekele (RAG): embeddings, pgvector, recherche hybride mpe reranking.",
          "Tool use mpe function calling, oyo ekangami na ba backends Spring Boot mpe Next.js.",
          "Sorties structurées, ba prompts versionnés mpe streaming ya mbangu.",
          "Ba tests na kati: ba datasets ya référence, LLM-as-judge mpe ba tests ya régression na CI.",
        ],
      },
      {
        badge: "AI Agent Manager",
        title: "Ba agents IA, lokola équipe ya makasi.",
        points: [
          "Agent moko na moko azwaka rôle polele, ba outils na ye mpe kaka ba accès oyo asengeli.",
          "Ba workflows multi-agents na ba hand-offs polele mpe validation ya bato.",
          "Qualité, mbangu mpe coût ya tâche moko na moko, na tracing mpe ba dashboards.",
          "Ba garde-fous mpe gestion ya ba incidents: kobatela na prompt injection, kobomba ba données personnelles, ba logs ya audit.",
        ],
      },
    ],
    pipeline: {
      title: "Ndenge workflow ya ba agents etambolaka",
      request: "Demande",
      orchestrator: "Orchestrateur",
      agents: ["Boluki", "Build", "Botali"],
      human: "Validation ya moto",
      ship: "Production",
      caption:
        "Agent moko na moko azali na périmètre na ye. Étape nyonso ekomami. Eloko moko te ekomaka na production soki moto andimi te.",
    },
  },

  services: {
    kicker: "Misala & Masolo SOSIDE",
    title: "Misala ya solo,",
    titleAccent: "matomba ya komona.",
    intro:
      "Kobanda na bopeti ya mbangu tii na ba plateformes mobimba mpe ba agents IA na production. Nyonso ebongisami mpo na réseau oyo ekatanaka mpe mosala ndenge esalemaka na RDC.",
    negotiableNotice: {
      badge: "Devis ya polele, na kolanda budget na yo",
      title: "Ofutaka mpo na lifuti, kasi mpo na liste ya ntalo te.",
      description:
        "PME, ONG, kelasi, lopitalo to structure ya monene: projet moko na moko ezali ndenge na yango. Tobimisaka talo ya kofungama te. Devis nyonso elandaka mosala, ntango mpe mbongo na yo.",
      cta: "Solola mpo na talo ya yo",
    },
    filterAll: "Misala nionso",
    filterCore: "Misala ya liboso",
    filterSectors: "Ndenge ya ba secteurs",
    items: [
      {
        id: "diagnostic",
        category: "core",
        title: "Diagnostic Digital & IA",
        badge: "Ebandeli ya malamu",
        pricingTag: "Miniti 60–120",
        description:
          "Na miniti 60 tii 120, totalaka ndenge misala na bino etambolaka mpe ntango oyo ebungaka. Okobima na bisika 3 esika automation mpe IA ekopesa litomba mingi.",
        deliverables: [
          "Elilingi ya polele ya ndenge misala etambolaka lelo",
          "Kotanga ntango mpe mbongo oyo ekoki kozongisama",
          "Rapport ya nkasa 3 tii 7 na ba toli",
          "Plan ya mikolo 30 mpo na kobanda (devis ya ofele)",
        ],
        tags: ["Bopeti 60–120 min", "Plan mikolo 30", "Litomba ya mbongo", "Misala"],
        cta: "Senga diagnostic",
        waPrompt: "Mbote Félicien, nalingi tosala Diagnostic Digital & IA mpo na structure na ngai. Ntango nini ozali libre?",
        highlight: false,
      },
      {
        id: "automation",
        category: "core",
        title: "Automation ya misala na mbangu",
        badge: "Mikolo 7–10",
        pricingTag: "Mikolo 7–10",
        description:
          "Kokoma ba données mbala na mbala kati na Excel, Sheets, WhatsApp, ERP mpe ba e-mails esili. Ba rapports mpe makebisi esalemaka yango moko.",
        deliverables: [
          "Ba rapports esalemaka mpe etindamaka yango moko na ntango oyo etiami",
          "Ba données ekokani na ba outils nyonso, kozongela kokoma te",
          "Makebisi ya stock mpe ya mbongo na WhatsApp to e-mail",
          "Emekami mpe ebandi kosala na se ya mikolo 10",
        ],
        tags: ["Kokoma mbala mibale te", "Ba rapports auto", "Makebisi WhatsApp", "Automation"],
        cta: "Bongisa mosala",
        waPrompt: "Mbote Félicien, nazali na misala oyo ezongaka mbala na mbala. Tokoki kosolola mpo na talo oyo ekokani na budget na ngai?",
        highlight: false,
      },
      {
        id: "software",
        category: "core",
        title: "Ba plateformes web sur mesure",
        badge: "Mayele ya liboso",
        pricingTag: "Sur mesure",
        description:
          "Ba logiciels web oyo etongami na kolanda mibeko na bino. RH, stocks, caisse, comptabilité, kelasi to ba portails B2B.",
        deliverables: [
          "Esalaka ata réseau ezali te: okobi koteka",
          "Multi-devises (USD, CDF, EUR) mpe Mobile Money (M-Pesa, Orange, Airtel)",
          "Architecture ya sécurité, na base de données ya mbangu",
          "Interface ya polele mpe formation mobimba mpo na bato na bino",
        ],
        tags: ["Spring Boot", "Next.js", "Caisse hors-ligne", "Mobile Money", "PostgreSQL"],
        cta: "Tonga plateforme na yo",
        waPrompt: "Mbote Félicien, nazali na projet ya application web sur mesure. Nalingi tosolola mpo na mosala mpe talo.",
        highlight: true,
      },
      {
        id: "ai",
        category: "core",
        title: "Ingénierie IA, RAG & Ba Agents",
        badge: "Mayele ya spécialiste",
        pricingTag: "Na devis",
        description:
          "Ba assistants mpe ba agents oyo esalaka na mikanda mpe ba données na bino moko. Mibeko ya makasi mpe bokengeli ya bato ezali kobanda na ebandeli.",
        deliverables: [
          "RAG ya sekele: koluka mpe koyanola na mikanda na bino",
          "Ba agents oyo esalaka na nzela ya ba systèmes na bino",
          "Validation ya moto, ba logs mpe kobomba ba données personnelles",
          "Sekele ya ba données ya entreprise na bino ebatelami",
        ],
        tags: ["RAG ya sekele", "Agents IA", "Bokengi IA", "LangGraph / LLM"],
        cta: "Tia IA na ba outils na yo",
        waPrompt: "Mbote Félicien, nalingi kotia IA to agent na misala na ngai. Tokoki kotala soki ekoki kosalema?",
        highlight: false,
      },
      {
        id: "sectors",
        category: "sector",
        title: "Ba solutions mpo na ba secteurs",
        badge: "PME · ONG · Kelasi · Lopitalo",
        pricingTag: "Pene mpo na kosala",
        description:
          "Ba modules oyo esili kobongisama mpe emekami na RDC. Ekokisaka posa ya secteur na yo kobanda mokolo ya liboso.",
        deliverables: [
          "PME & Boteki (SOSIDE Business): ba boutiques na ligne, panier moko mpe facturation",
          "ONG (SOSIDE ONG): ba conventions ya bailleurs, budget mpe rapports SYCEBNL / US GAAP",
          "Kelasi (SOSIDE School · GEVAPOM): mbongo na USD/CDF, ba bulletins PDF mpe paie",
          "Mines & Santé (SOSIDE Mine · HMS): production & redevances SAEMAPE to dossier ya mobeli",
        ],
        tags: ["PME & Magasin", "ONG", "Kelasi", "Lopitalo & Santé"],
        cta: "Tala solution oyo ebongi",
        waPrompt: "Mbote Félicien, nalingi solution mpo na secteur na ngai (PME / ONG / Kelasi / Santé).",
        highlight: false,
      },
      {
        id: "maintenance",
        category: "core",
        title: "Maintenance, Bokengi & Lisungi",
        badge: "Kimia ya motema",
        pricingTag: "Forfait flexible",
        description:
          "Sima ya kopesa logiciel, tobatelaka yango. Ba sauvegardes automatiques, kotala ba serveurs, ba correctifs mpe lisungi ya mbangu.",
        deliverables: [
          "Ba sauvegardes mokolo na mokolo na esika mosusu mpe plan ya kozongisa",
          "Kotala disponibilité mpe performance 24/7",
          "Lisungi ya liboso na WhatsApp mpe e-mail, na SLA ekomami",
          "Ba mises à jour ya sécurité mpe mbongwana ya mike ezali na kati",
        ],
        tags: ["Monitoring 24/7", "Sauvegarde", "SLA ya mikanda", "Lisungi ya mbangu"],
        cta: "Batela système na yo",
        waPrompt: "Mbote Félicien, nalingi tosala contrat ya maintenance mpe lisungi mpo na organisation na ngai.",
        highlight: false,
      },
    ],
    methodTitle: "Ndenge tosalaka",
    methodSubtitle: "Ba étapes 4. Mosala ya polele, matomba ya solo, masolo ya polele.",
    methodSteps: [
      {
        number: "01",
        title: "Diagnostic & Bopeti",
        description: "Totalaka ndenge mosala etambolaka solo, totangaka matomba mpe totiaka bandelo ya mosala.",
      },
      {
        number: "02",
        title: "Boyokani & Talo",
        description: "Plan ya polele mpe devis oyo toyokani na kolanda budget na yo. Frais ya kobombama te.",
      },
      {
        number: "03",
        title: "Kosala mosala & Komeka",
        description: "Topesaka na ba étapes, tomekaka elongo na bato na bino mpe toteyaka bango liboso ya kobanda.",
      },
      {
        number: "04",
        title: "Kobatela & Lisungi",
        description: "Maintenance, ba sauvegardes mpe lisungi ntango nyonso, na boyokani ya mikanda (SLA).",
      },
    ],
    guardrail: {
      title: "IA mpe technologie na bokengi",
      description:
        "Assistant mpe automation nyonso esalaka na kati ya bandelo ya makasi. Décision ya ntina esengaka ntango nyonso ndingisa ya moto. Ba données ebombami na chiffrement, ba actions ekomamaka, mpe sekele ebatelamaka.",
    },
    ctaBanner: {
      title: "Tosolola mpo na projet na yo, to mosala ya liboso ya kobongisa.",
      description:
        "Yebisa biso nini ezali kozwa ntango mingi, to nini olingi totonga. Talo ezali ya koyokana, mpe offre elandaka ndenge na yo.",
      waButton: "Solola na WhatsApp",
      emailButton: "Limbolá projet na ngai",
      waMessage: "Mbote Félicien, nalingi tosolola mpo na misala na bino mpe nazwa proposition ya ngai moko.",
    },
  },

  ecosystem: {
    kicker: "Écosystème SOSIDE",
    title: "Ba plateformes etongami",
    titleAccent: "mpe ezali kosala.",
    intro:
      "Longola mosala ya conseil, natongaka mpe nakambaka écosystème SOSIDE. Ezali ba plateformes mpo na ba entreprises, ba kelasi, ba ONG, ba mines mpe mombongo na RDC.",
    hub: {
      badge: "Écosystème ya liboso · En ligne",
      title: "SOSIDE — Solution side with AI",
      description:
        "Écosystème international oyo esangisi technologie, intelligence artificielle, conseil, gestion ya ba projets, impact durable (ODD/ESG), formation mpe incubation. Mokano moko: matomba ya komona.",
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
      pos: "Caisse & stock",
      market: "Zando ya internet",
      storeHome: "Ebandeli",
      storeCatalog: "Catalogue",
      aiHome: "Accueil",
      civitas: "Civitas",
    } as Record<string, string>,
    items: {
      ai: {
        name: "SOSIDE AI",
        subtitle: "IA oyo eloba minoko na biso. Na Civitas, foto ya acte ekomi fiche.",
        badge: "IA · Minoko ya mboka",
        description: "IA oyo eloba minoko na biso. Na Civitas, foto ya acte ekomi fiche.",
        tags: ["Civitas", "Lugha"],
      },
      business: {
        name: "SOSIDE Business",
        subtitle: "Ba boutiques pembeni na yo, panier moko",
        badge: "Mombongo · Marketplace",
        description:
          "Ba boutiques pembeni na yo, na panier moko. Bakiliya basombaka kozanga compte mpe bafutaka na livraison. Ba commerçants bakambaka catalogue mpe ba commandes na engumba.",
        tags: ["Panier moko", "Kofuta na livraison", "Kozanga compte", "Mombongo ya mboka"],
      },
      school: {
        name: "SOSIDE School",
        subtitle: "Kokamba kelasi ata internet ezali te",
        badge: "Kelasi · Offline-First",
        description:
          "Kelasi mobimba na application moko, ata réseau ezali te. Inscriptions, import Excel, ba points mpe ba bulletins officiels PDF. Lisusu frais na USD mpe CDF, horaires, présences mpe paie.",
        tags: ["Hors-ligne", "Bulletins PDF", "Frais USD & CDF", "Accès na rôle"],
      },
      ong: {
        name: "SOSIDE ONG",
        subtitle: "Comptabilité ya ba ONG & ba bailleurs",
        badge: "ONG · SYCEBNL & US GAAP",
        description:
          "Comptabilité ya ba ONG kobanda na terrain tii na siège. Ba conventions ya bailleurs, budget ligne na ligne mpe caisse multi-devises. États financiers SYCEBNL / US GAAP.",
        tags: ["SYCEBNL · US GAAP", "Ba bailleurs", "Hors-ligne", "Windows & Android"],
      },
      mine: {
        name: "SOSIDE Mine",
        subtitle: "Kokamba ba sites miniers & redevances",
        badge: "Mines · SAEMAPE",
        description:
          "Mpo na ba coopératives mpe ba sociétés minières. Production ya mokolo na mokolo, caisse na espèces mpe Mobile Money, redevances Mines & SAEMAPE. Lisusu ba partenariats mpe ba rapports officiels.",
        tags: ["Production ya mokolo", "Mines & SAEMAPE", "Mobile Money", "Terrain hors-ligne"],
      },
      store: {
        name: "SOSIDE Store",
        subtitle: "Laptops, smartphones & gadgets",
        badge: "E-commerce · Goma · Bukavu · Uvira",
        description:
          "Ba laptops, ba smartphones (iPhone, Google Pixel, Samsung) mpe ba accessoires ya solo, na garantie. Livraison na 24–48 h na Goma, Bukavu mpe Uvira. Ofutaka na livraison.",
        tags: ["Laptops & PC", "Smartphones", "Livraison 24–48 h", "Kofuta na livraison"],
      },
    },
  },

  experience: {
    kicker: "Misala",
    title: "Esika nasalaki",
    titleAccent: "bokeseni.",
    items: {
      soside: {
        role: "Mokeli & Lead Software Engineer",
        period: "2024 — Lelo",
        location: "Bukavu",
        description:
          "Bokambi technique mpe stratégique ya entreprise ya logiciel mpo na ba clients institutionnels. Kobanda na architecture tii na livraison, elongo na IA.",
        achievements: [
          "Natindaki ba plateformes B2B minene 3, na adoption ya 100% epai ya ba clients ya liboso. Nakambaki équipe agile mpe nabongisaki ba pipelines CI/CD.",
          "Nakitisaki time-to-market na 40%, na ba cycles ya release ya mokuse. Nzela ezalaki architecture microservices conteneurisée na Docker.",
          "Nakambaka intégration ya IA mpo na ba clients institutionnels: ba assistants LLM mpe ba workflows ya ba agents, na évaluation mpe botali ya bato.",
        ],
      },
      aumsoft: {
        role: "Mokambi ya projet · Software & AI Engineer",
        period: "Déc 2024 — Lelo",
        location: "Bukavu",
        description:
          "Nakambaka ba produits kobanda na cahier des charges tii na production. Nazalaka na bokambi, livraison, design system, architecture mpe ba modèles ya données.",
        achievements: [
          "Nakambaki mobimba HMS (lopitalo), Maago (marketplace mpe caisse hors-ligne) mpe Sili Kivu Hub (communauté). Mpo na moko na moko: design system, architecture système mpe modélisation ya ba données.",
          "Nasalaki architecture ya ba systèmes d'information mpo na ba universités ebele, na ba dossiers ya bayekoli koleka 10 000 na mbala moko. Backend réactif mpe base de données optimisée.",
        ],
      },
      gevapom: {
        role: "Data Manager & IT Support",
        period: "2024",
        location: "Bukavu",
        description:
          "Gestion ya ba données mpe support informatique mpo na ONG ya boyekoli. Nakambaki transformation numérique ya ba écoles 8.",
        achievements: [
          "Nadigitalisaki 100% ya ba processus administratifs ya ba écoles, mpe nakitisaki ntango ya administration na 60% na ba outils ya suivi automatisés.",
          "Nateyaki ba enseignants koleka 50 na ba outils ya sika.",
        ],
      },
      gdsc: {
        role: "Community Lead (GDSC Lead)",
        period: "2023",
        location: "Bukavu",
        description:
          "Nakambaki moko ya ba communautés ya ba développeurs ya minene na Est ya Congo. Nabongisaki DevFest KIVU 2023.",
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
    intro: "Ba plateformes esika sécurité, bonene mpe polele esengeli kozala.",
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
    shotLabels: { landing: "Site", dashboard: "Back-office", pos: "Caisse desktop", login: "Kokota", services: "Misala na internet" },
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
        title: "HMS",
        summary: "Dossier moko ya lopitalo, banda accueil tii na caisse.",
        subtitle: "Système ya kokamba ba lopitalo",
        challenge:
          "Système moko ya sécurité mpo na ba cliniques mpe ba lopitalo, na nzela mobimba ya mobeli: admission, consultations, laboratoire, facturation mpe basali. Esengelaki kosala elongo na ba logiciels médicaux mpe écosystème ANICNS.",
        architecture:
          "Plateforme multi-tenant na ba mises à jour na temps réel mpe contrôle ya accès (ABAC). Ba passerelles HL7 / FHIR mpe REST ekangisaka yango na dossier médical, laboratoire (LIS) mpe facturation.",
        impact:
          "Ba soignants basalaka na dossier moko ya mobeli. Bakambi balandaka ba tableaux de bord na temps réel. Ba données ezali na chiffrement AES-256 mpe TLS 1.3, mpe likambo nyonso etikaka elembo.",
      },
      maago: {
        title: "Maago",
        summary: "Ba boutiques na internet mpe caisse oyo esalaka sans internet mpo na ba mombongo ya Congo.",
        subtitle: "Marketplace, back-office mpe caisse oyo esalaka sans internet",
        challenge:
          "Kotia ba boutiques ya RDC na internet. Kopesa ba commerçants ba outils oyo ekobi koteka ata réseau ekati, na ba devises ebele mpe mobile money.",
        architecture:
          "Plateforme web mpo na marketplace mpe back-office, na ba événements na temps réel. Caisse desktop esalaka sans internet mpe e-synchroniser soki réseau ezongi.",
        impact:
          "Ba commerçants balandaka stock na boutique moko na moko, babimisaka ba tickets na TVA mpe bateki na crédit. Batiaka ntalo na USD, CDF to EUR. Ba clients bafutaka na M-Pesa, Orange Money to Airtel Money. Caisse ezali kosala; marketplace ekofungwama noki.",
      },
      silikivu: {
        title: "Sili Kivu Hub",
        summary: "Esika mpo na communauté: ba membres, ba événements mpe masolo.",
        subtitle: "Plateforme ya kokamba ba communautés",
        challenge: "Esika moko mpo na organisation ekamba communauté na yango: ba membres, ba rôles, masolo, ba événements mpe ba ressources.",
        architecture: "Ba rôles ya accès mpo na ba membres, ba admins, ba invités mpe ba coopératives, na masolo na temps réel.",
        impact: "Hub communautaire na elilingi ya organisation, kobanda na inscription tii na ba événements.",
      },
      ums: {
        title: "UMS — University Management System",
        summary: "Ba universités ebele na plateforme moko, moko na moko na ba données na yango.",
        subtitle: "SaaS multi-tenant mpo na gestion académique",
        challenge:
          "Kosimba ba universités ebele indépendantes na plateforme moko. Moko na moko esengaka ba données na yango moko, configuration na yango mpe bokasi na ntango ya ba inscriptions mpe ba examens.",
        architecture:
          "Schéma moko ya base de données mpo na université moko (tenant). Ba requêtes etambolaka na identifiant ya tenant, mpe environnement nyonso ezali na ba conteneurs.",
        impact:
          "Isolation ya ba données 100% kati na ba institutions, mpe ba coûts ya infrastructure ekiti makasi. Ezali na nzela ya routage dynamique, ba pools ya connexions optimisés mpe ba conteneurs standardisés.",
      },
      pgcc: {
        title: "PGCC",
        summary: "Identité, carte ya mokolo mboka, état civil, bosembo mpe bokolongono, na registre moko ya ekolo.",
        subtitle: "Bokambi ya bana mboka: identité, ba cartes, bosembo, bokolongono",
        challenge:
          "Système ya identité numérique centralisé mpo na ba données sensibles ya ba citoyens, biométrie mpe. Esengelaki kozala ya sécurité, ya pete mpe kobatela na ba interceptions.",
        architecture:
          "Backend Spring Boot découplé mpe frontend Next.js ya mbangu. Ba pipelines ya validation biométrique mpe stockage optimisé na PostgreSQL.",
        impact:
          "Ba réponses na se ya 200 ms. Chiffrement AES-256-GCM, hachage makasi ya ba données biométriques mpe API REST oyo ezalaka ntango nyonso.",
      },
      mazingira: {
        title: "Mazingira Safi",
        summary: "Ba tournées ya kolokota bosoto, oyo ba données etambwisaka.",
        subtitle: "Logistique ya bopeto ya engumba na nzela ya ba données",
        challenge:
          "Kosala ete bolongoli bosoto mpe bolandi ya environnement etambola malamu na engumba mobimba. Na ba données, kasi na makanisi te.",
        architecture:
          "Application full-stack na géolocalisation na temps réel, analyse prédictive ya ba flux mpe tableau de bord ya pete.",
        impact:
          "Ba tournées ya bolongoli bosoto oyo etambolaka malamu, na optimisation ya nzela mpe suivi na temps réel.",
      },
    },
  },

  skills: {
    kicker: "Mayele",
    title: "Ba outils mpo na",
    titleAccent: "étape nyonso.",
    categories: [
      {
        name: "AI Engineering",
        description: "Ba fonctionnalités IA oyo ekoki komekama mpe ya sécurité.",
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
        description: "Ba agents na bandelo, bokengeli mpe ba métriques.",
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
        description: "Ba systèmes oyo etongami mpo na kokola mpe koumela.",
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
    title: "Ntango nyonso",
    titleAccent: "koyekola.",
    items: [
      {
        degree: "Licence na Informatique ya Gestion (L1–L2)",
        school: "Institut Supérieur Pédagogique ya Bukavu",
        period: "2023 — 2025",
        description: "Développement logiciel mpe ba systèmes d'information.",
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
    titleAccent: "mpo na bakeli.",
    intro:
      "Ba outils ya ofele oyo nasalelaka ngai moko: kits ya marque, générateur SVG, ba outils ya motion mpe design. Nyonso esalaka na navigateur na yo.",
    open: "Fungola Lab",
    openTool: "Fungola outil",
    back: "Ba outils nyonso",
    tools: {
      "logo-generator": {
        name: "Générateur ya ba Logos mpe Publicités",
        description: "Nkombo, elembo, typographie mpe ba langi ya marque. Studio esalaka ba logos oyo okoki kobongola, sima ba flyers, ba brochures mpe ba posts. Pack ZIP mobimba.",
      },
      "brand-kit": {
        name: "Brand kit & marketplace",
        description: "Tia logo mpe ba langi na yo. Okozwa charte graphique, ba visuels ya boutique, ba posts mpe ba données ya démo.",
      },
      "app-icon": {
        name: "Générateur d'icônes & logos ya application",
        description: "Moteur SOSIDE PAY na TypeScript. Ba squircles ndenge ya Apple, ba cartes ya mbongo, ba mascottes mpe ba icônes ebele. Exports iOS, Android, macOS mpe Web, na motion ya ba cartes.",
      },
      mascot: {
        name: "Générateur ya Mascottes",
        description: "Bongisa ba mascottes ya marque na ba styles ndenge na ndenge: minimaliste, 3D, sketch, cyberpunk. Pona bizaleli, salá ba invites ya bililingi IA mpe kitisa yango na haute résolution.",
      },
      svg: {
        name: "Générateur SVG",
        description: "Ba blobs, ba vagues, ba motifs mpe ba dégradés. Export SVG, PNG to CSS.",
      },
      motion: {
        name: "Motion Studio",
        description: "Studio ya motion design na navigateur. Tia ba vecteurs mpe animer yango na timeline ya keyframes. Export vidéo MP4/WebM to SVG animé.",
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
        a: "Etaleli mosala. Diagnostic, automation moko mpe plateforme mobimba ezali na ntalo moko te. Sima ya lisolo ya liboso, engagement te, okozwa devis ya polele na kolanda budget na yo. Frais ya kobombama te.",
      },
      {
        q: "Ekozwa ntango boni mpo na kosilisa?",
        a: "Automation moko esilaka na mikolo 7 kino 10. Plateforme sur mesure etongamaka na ba étapes. Omekaka version ya liboso noki, sima ba modules ebakisamaka moko na moko.",
      },
      {
        q: "Soki internet ekati?",
        a: "Ba logiciels esalemi mpo na kosala sans internet. Koteka, kokoma mpe caisse ekobaka. Nyonso ekokani yango moko soki connexion ezongi.",
      },
      {
        q: "Ba données na ngai ekobatelama?",
        a: "Iyo. Ba données ebombami na chiffrement mpe ba accès ekomamaka. Ba assistants IA ekotaka kaka na oyo opesi ndingisa, mpe décision ya ntina esengaka validation ya moto.",
      },
      {
        q: "Sima ya kopesa logiciel, nini ekolanda?",
        a: "Liboso, ba équipes na yo bayekolaka. Sima opona suivi: sauvegardes mokolo na mokolo, supervision, correctifs ya sécurité mpe support na WhatsApp & e-mail na SLA ekomami.",
      },
      {
        q: "Osalaka libanda ya Bukavu?",
        a: "Iyo. Nasalaka na mosika na ba organisations na Goma, Kinshasa, Lubumbashi mpe na mokili mobimba ya francophone. Nakoki koya soki projet esengi.",
      },
      {
        q: "Nazali technicien te: ezali likambo?",
        a: "Ata moke te. Olimbolaka mokakatano na maloba na yo. Nabongolaka yango solution, nalakisaka matomba mpe nalimbolaka choix nyonso na pete.",
      },
    ],
  },

  brief: {
    title: "Limbolá projet na yo",
    subtitle: "Mituna 4, ba seconde 30. Sima, message na yo ezali pene mpo na WhatsApp to e-mail.",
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
    note: "Eloko moko te ebombamaka na site oyo. Message efungwamaka na WhatsApp to na messagerie na yo.",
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
      "Message moko ekoki. Ekokóma mbala moko na boîte mail na ngai.",
    cta: "Tinda e-mail",
    copy: "Kopia e-mail",
    copied: "Ekopiami",
    emailLabel: "E-mail",
    phoneLabel: "Telefone",
    localTime: "Ngonga na Bukavu",
    form: {
      name: "Nkombo",
      email: "E-mail",
      message: "Message",
      send: "Tinda",
      sending: "Ezali kokende…",
      success: "Matondo. Message na yo ekei.",
      error: "Message ekei te. Komelá ngai mbala moko:",
      placeholder: "Yebisá ngai projet na yo.",
    },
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
      "Mokeli ya SOSIDE COMPANY SAS. Mokambi ya projet mpe software & AI engineer na Aumsoft Technology, esika nakambaka design system, architecture système mpe modélisation ya ba bases de données. Natongaka ba plateformes distribuées sécurisées: identité numérique (PGCC), logiciel ya lopitalo (HMS), SaaS universitaire (UMS), mombongo mpe caisse (Maago). Natiaka ba fonctionnalités LLM mpe ba agents IA na production, na évaluation, ba garde-fous mpe bokengeli ya bato. Spring Boot, React, Next.js, PostgreSQL, Docker.",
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
    body: "Lien ekoki kozala ebukani, to lokasa ebongwani esika.",
    back: "Zonga na ebandeli",
  },
}
