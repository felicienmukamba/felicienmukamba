import type { Dictionary } from "./en"

export const fr: Dictionary = {
  meta: {
    title: "Félicien Mukamba — Ingénieur Logiciel, AI & Forward Deployed Engineer | Fondateur de SOSIDE (Bukavu, RDC)",
    description:
      "Ingénieur logiciel senior, AI Engineer, Forward Deployed Engineer et fondateur de SOSIDE à Bukavu, RDC. Plateformes web sur mesure, automatisation de processus, RAG et agents IA en production. Tarifs adaptés à votre budget.",
    keywords: [
      "Félicien Mukamba",
      "Ingénieur logiciel Bukavu",
      "AI Engineer RDC",
      "Forward Deployed Engineer",
      "AI Agent Manager",
      "Développeur full-stack Bukavu",
      "SOSIDE Bukavu",
      "Automatisation processus Bukavu",
      "Logiciel sur mesure RDC",
      "Solutions informatiques Sud-Kivu",
      "Caisse hors-ligne Mobile Money RDC",
      "RAG et LLM en production",
      "Spring Boot Next.js Congo",
      "Développeur Goma Kinshasa",
      "Transformation digitale PME ONG RDC",
    ],
    ogAlt: "Félicien Mukamba — Ingénieur Logiciel & AI Engineer à Bukavu, RDC",
  },

  a11y: {
    skip: "Aller au contenu",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    toggleTheme: "Basculer entre thème clair et sombre",
    language: "Langue",
    primaryNav: "Navigation principale",
    newTab: "s'ouvre dans un nouvel onglet",
  },

  nav: {
    about: "À propos",
    ai: "IA",
    services: "Services",
    ecosystem: "Écosystème",
    experience: "Parcours",
    projects: "Projets",
    skills: "Compétences",
    lab: "Lab",
    contact: "Contact",
  },

  hero: {
    available: "Disponible pour de nouveaux projets · Bukavu & à distance",
    eyebrow: "Ingénieur Logiciel & IA · Forward Deployed Engineer · Fondateur de SOSIDE",
    headlineStart: "Je conçois des plateformes sûres",
    headlineAccent: "et les agents IA",
    headlineEnd: "qui y travaillent.",
    intro:
      "J'aide PME, ONG, écoles et cliniques à dépasser Excel et le papier. Mes logiciels fonctionnent hors ligne, acceptent le Mobile Money et intègrent l'IA dans un cadre précis.",
    ctaPrimary: "Démarrer un projet",
    ctaWork: "Voir mes réalisations",
    ctaWhatsapp: "Écrire sur WhatsApp",
    waMessage: "Bonjour Félicien, j'ai consulté votre site et j'aimerais vous parler d'un projet.",
    trust: ["Premier échange sans engagement", "Un devis à la mesure de votre budget", "Hors ligne & Mobile Money"],
    proofLabel: "Plateformes conçues et architecturées",
    recruiter: "Recruteur ou partenaire technique ?",
    rolesLabel: "Aujourd'hui",
    roles: ["AI Engineer", "Forward Deployed Engineer", "Chef de projet", "AI Agent Manager", "Ingénieur Logiciel", "Architecte Système", "Fondateur"],
    location: "Bukavu, RD Congo",
    chips: { founder: "Fondateur · SOSIDE", gdsc: "GDSC Lead 2023" },
    scroll: "Défiler",
  },

  metrics: [
    { value: "3", label: "plateformes B2B livrées comme fondateur" },
    { value: "10K+", label: "dossiers étudiants gérés simultanément" },
    { value: "−40%", label: "de time-to-market grâce aux microservices" },
    { value: "200+", label: "développeurs réunis au DevFest KIVU" },
  ],

  about: {
    kicker: "À propos",
    title: "Une ingénierie qui",
    titleAccent: "inspire confiance.",
    paragraphs: [
      "J'ai fondé SOSIDE COMPANY SAS. Je suis aussi ingénieur full-stack senior chez Aumsoft Technology. Je mène les produits de la première esquisse à la production, et j'en reste responsable ensuite.",
      "Je travaille là où la fiabilité compte le plus : identité citoyenne (PGCC), hôpitaux (HMS), logiciels universitaires (UMS) et commerce hors ligne (Maago). Je construis avec Spring Boot, React, Next.js, PostgreSQL et Docker. Je me tourne vers Rust pour les composants où la vitesse est critique.",
      "Aujourd'hui, mon cap est l'IA. Je livre des fonctionnalités IA qui tiennent à l'usage réel. Je pilote les agents IA comme mes systèmes : des rôles clairs, un suivi attentif, l'humain aux commandes.",
      "Je travaille aussi comme Forward Deployed Engineer. Je rejoins l'équipe du client et j'apprends comment le travail se fait vraiment. Puis je construis, déploie et ajuste l'IA dans ses propres systèmes, jusqu'à ce qu'elle tienne au quotidien.",
    ],
    facts: [
      { label: "Basé à", value: "Bukavu, RD Congo · UTC+2" },
      { label: "Langues", value: "Français, anglais, swahili, lingala" },
      { label: "Focus", value: "Systèmes distribués · agents IA · IA déployée sur le terrain" },
      { label: "Actuellement", value: "Fondateur @ SOSIDE · Chef de projet & ingénieur @ Aumsoft" },
    ],
  },

  ai: {
    kicker: "Ingénierie IA",
    title: "Du premier prompt",
    titleAccent: "aux agents en production.",
    intro:
      "Deux rôles complémentaires. En tant qu'AI Engineer, je construis des fonctionnalités fondées sur les modèles de langage. En tant qu'AI Agent Manager, je pilote les agents : je fixe leurs limites, je mesure leur travail et l'humain garde la main.",
    roles: [
      {
        badge: "AI Engineer",
        title: "Des fonctionnalités IA qui tiennent en production.",
        points: [
          "Des réponses tirées de vos données privées (RAG) : embeddings, pgvector, recherche hybride et reranking.",
          "Tool use et function calling, branchés sur vos backends Spring Boot et Next.js existants.",
          "Sorties structurées, prompts versionnés et streaming instantané.",
          "Des tests intégrés : jeux de référence, LLM-as-judge et tests de régression en CI.",
        ],
      },
      {
        badge: "AI Agent Manager",
        title: "Des agents IA, pilotés comme une équipe solide.",
        points: [
          "Chaque agent reçoit un rôle clair, ses outils et les seuls accès nécessaires.",
          "Des workflows multi-agents avec des relais nets et une validation humaine.",
          "Qualité, vitesse et coût suivis par tâche, avec tracing et tableaux de bord.",
          "Garde-fous et gestion d'incidents : défense contre l'injection de prompt, masquage des données personnelles, journaux d'audit.",
        ],
      },
    ],
    pipeline: {
      title: "Le déroulé d'un workflow d'agents",
      request: "Demande",
      orchestrator: "Orchestrateur",
      agents: ["Recherche", "Build", "Revue"],
      human: "Validation humaine",
      ship: "Production",
      caption:
        "Chaque agent a un périmètre. Chaque étape est tracée. Rien n'atteint la production sans validation humaine.",
    },
  },

  services: {
    kicker: "Services & solutions SOSIDE",
    title: "Des solutions concrètes,",
    titleAccent: "des résultats mesurables.",
    intro:
      "Du diagnostic express aux plateformes complètes et aux agents IA en production. Tout est conçu pour les réseaux instables et les réalités du terrain en RDC.",
    negotiableNotice: {
      badge: "Un devis clair, à la mesure de votre budget",
      title: "Vous investissez dans un résultat, pas dans une grille tarifaire.",
      description:
        "PME, ONG, école, clinique ou grande institution : chaque projet est unique. Nous ne publions pas de tarifs fixes. Chaque devis suit votre périmètre, votre calendrier et votre trésorerie.",
      cta: "Discuter d'une proposition sur mesure",
    },
    filterAll: "Tous les services",
    filterCore: "Services principaux",
    filterSectors: "Solutions sectorielles",
    items: [
      {
        id: "diagnostic",
        category: "core",
        title: "Diagnostic Digital & IA",
        badge: "Le meilleur point de départ",
        pricingTag: "60–120 min",
        description:
          "En 60 à 120 minutes, nous cartographions vos processus et mesurons le temps perdu. Vous repartez avec les 3 chantiers où l'automatisation et l'IA comptent le plus.",
        deliverables: [
          "Une carte claire de vos flux de travail actuels",
          "Une estimation des heures et des coûts récupérables",
          "Un rapport de 3 à 7 pages avec recommandations",
          "Un plan d'action priorisé à 30 jours, devis sans engagement",
        ],
        tags: ["Audit 60–120 min", "Plan à 30 jours", "Estimation du ROI", "Cartographie des processus"],
        cta: "Demander un diagnostic",
        waPrompt: "Bonjour Félicien, je souhaite planifier un Diagnostic Digital & IA pour mon organisation. Quelles sont vos disponibilités ?",
        highlight: false,
      },
      {
        id: "automation",
        category: "core",
        title: "Automatisation Express",
        badge: "Livré en 7 à 10 jours",
        pricingTag: "7–10 jours",
        description:
          "Fini les ressaisies entre Excel, Google Sheets, WhatsApp, votre ERP et vos e-mails. Vos rapports et vos alertes tournent seuls.",
        deliverables: [
          "Rapports périodiques générés et envoyés à date fixe",
          "Données synchronisées entre vos outils, sans ressaisie",
          "Alertes de stock et relances de paiement par WhatsApp ou e-mail",
          "Testé et en service en moins de 10 jours",
        ],
        tags: ["Zéro ressaisie", "Rapports automatiques", "Alertes WhatsApp", "Opérations courantes"],
        cta: "Automatiser un processus",
        waPrompt: "Bonjour Félicien, j'ai des tâches répétitives à automatiser. Pouvons-nous parler d'une offre adaptée à mon budget ?",
        highlight: false,
      },
      {
        id: "software",
        category: "core",
        title: "Plateformes Web sur mesure",
        badge: "Spécialité principale",
        pricingTag: "Sur mesure",
        description:
          "Des logiciels web construits autour de vos propres règles. RH, stocks, caisse, comptabilité, scolarité ou portails B2B.",
        deliverables: [
          "Fonctionne hors ligne : vous continuez à vendre sans réseau",
          "Multi-devises (USD, CDF, EUR) et Mobile Money (M-Pesa, Orange, Airtel)",
          "Une architecture sécurisée et conteneurisée, avec une base de données rapide",
          "Une interface claire et une formation complète de vos équipes",
        ],
        tags: ["Spring Boot", "Next.js", "Caisse hors ligne", "Mobile Money", "PostgreSQL"],
        cta: "Concevoir votre plateforme",
        waPrompt: "Bonjour Félicien, j'ai un projet d'application web sur mesure. J'aimerais échanger sur le périmètre et le tarif.",
        highlight: true,
      },
      {
        id: "ai",
        category: "core",
        title: "Ingénierie IA, RAG & Agents",
        badge: "Expertise spécialisée",
        pricingTag: "Sur devis",
        description:
          "Des assistants et des agents qui s'appuient sur vos propres documents et données. Des limites strictes et une supervision humaine sont prévues dès le départ.",
        deliverables: [
          "RAG privé : recherche et réponses sur vos propres documents",
          "Des agents qui agissent à travers vos systèmes métiers",
          "Validation humaine, journalisation et masquage des données personnelles",
          "Confidentialité garantie pour vos données d'entreprise",
        ],
        tags: ["RAG documentaire", "Agents IA", "Garde-fous éthiques", "LangGraph / LLM"],
        cta: "Intégrer l'IA à vos outils",
        waPrompt: "Bonjour Félicien, je souhaite intégrer une solution IA ou un agent dans mes opérations. Pouvons-nous en étudier la faisabilité ?",
        highlight: false,
      },
      {
        id: "sectors",
        category: "sector",
        title: "Solutions Sectorielles Éprouvées",
        badge: "PME · ONG · Écoles · Cliniques",
        pricingTag: "Prêt à déployer",
        description:
          "Des modules prêts à l'emploi, éprouvés sur le terrain en RDC. Ils répondent aux besoins de votre secteur dès le premier jour.",
        deliverables: [
          "PME & commerces (SOSIDE Business) : boutiques en ligne, panier unique et facturation",
          "ONG & bailleurs (SOSIDE ONG) : conventions, budgets et états SYCEBNL / US GAAP",
          "Écoles (SOSIDE School · GEVAPOM) : frais en USD/CDF, bulletins officiels PDF et paie",
          "Mines & santé (SOSIDE Mine · HMS) : production et redevances SAEMAPE, ou dossier patient",
        ],
        tags: ["PME & Boutiques", "ONG Humanitaires", "Écoles & Universités", "Santé & Cliniques"],
        cta: "Découvrir la solution adaptée",
        waPrompt: "Bonjour Félicien, votre solution pour mon secteur m'intéresse (PME / ONG / École / Santé).",
        highlight: false,
      },
      {
        id: "maintenance",
        category: "core",
        title: "Maintenance, Supervision & Évolution",
        badge: "L'esprit tranquille",
        pricingTag: "Forfait flexible",
        description:
          "Après la livraison, nous veillons sur votre logiciel. Sauvegardes automatiques, supervision des serveurs, correctifs et support réactif.",
        deliverables: [
          "Sauvegardes quotidiennes externalisées et plan de reprise d'activité",
          "Supervision 24/7 de la disponibilité et des performances",
          "Support prioritaire WhatsApp & e-mail, avec un SLA écrit",
          "Mises à jour de sécurité et petites évolutions incluses",
        ],
        tags: ["Supervision 24/7", "Sauvegardes cloud", "SLA garanti", "Support réactif"],
        cta: "Sécuriser votre système",
        waPrompt: "Bonjour Félicien, je souhaite mettre en place un contrat de maintenance et de support pour mon organisation.",
        highlight: false,
      },
    ],
    methodTitle: "Notre méthode",
    methodSubtitle: "Quatre étapes. Un périmètre clair, des résultats tenus, une communication ouverte.",
    methodSteps: [
      {
        number: "01",
        title: "Diagnostic & Périmètre",
        description:
          "Nous cartographions vos processus réels, chiffrons les gains et fixons un périmètre précis.",
      },
      {
        number: "02",
        title: "Proposition & Négociation",
        description:
          "Un plan clair et un devis négocié selon votre budget. Aucun frais caché.",
      },
      {
        number: "03",
        title: "Développement & Recette",
        description:
          "Nous livrons par étapes, testons avec vos équipes et les formons avant la mise en service.",
      },
      {
        number: "04",
        title: "Suivi & Garantie",
        description:
          "Maintenance, sauvegardes et support continu, encadrés par un accord de niveau de service (SLA).",
      },
    ],
    guardrail: {
      title: "L'IA et la technologie, avec des garde-fous",
      description:
        "Chaque assistant et chaque automatisation agit dans des limites strictes. Toute décision critique passe par une validation humaine. Les données sont chiffrées, les actions journalisées, et le secret professionnel est respecté.",
    },
    ctaBanner: {
      title: "Parlons de votre projet, ou du premier processus à automatiser.",
      description:
        "Dites-nous ce qui vous prend le plus de temps, ou ce que vous voulez construire. Les tarifs se discutent, et l'offre s'adapte à votre situation.",
      waButton: "Discuter sur WhatsApp",
      emailButton: "Décrire mon projet",
      waMessage: "Bonjour Félicien, j'aimerais échanger sur vos services et recevoir une proposition personnalisée.",
    },
  },

  ecosystem: {
    kicker: "Écosystème SOSIDE",
    title: "Des plateformes construites",
    titleAccent: "et en service.",
    intro:
      "Au-delà du conseil, je conçois et j'opère l'écosystème SOSIDE. C'est une suite de plateformes pour les entreprises, les écoles, les ONG, les mines et le commerce en RDC.",
    hub: {
      badge: "Écosystème principal · En ligne",
      title: "SOSIDE — Solution side with AI",
      description:
        "Un écosystème international qui réunit technologie, intelligence artificielle, conseil, gestion de projets, impact durable (ODD/ESG), formation et incubation. Un seul objectif : des résultats mesurables.",
      divisionsLabel: "6 divisions stratégiques",
      cta: "Explorer www.soside.org",
    },
    liveBadge: "En ligne",
    visitLabel: "Ouvrir la plateforme",
    galleryLabel: "Aperçus de la plateforme",
    shotLabels: {
      shop: "Boutiques",
      catalog: "Catalogue",
      featured: "Produits",
      dashboard: "Tableau de bord",
      students: "Élèves",
      sync: "Sync hors ligne",
      grants: "Conventions",
      budget: "Budget",
      production: "Production",
      royalties: "Redevances",
      laptops: "Laptops & PC",
      accessories: "Écrans & accessoires",
      smartphones: "Smartphones",
      pos: "Caisse & stock",
      market: "Marché en ligne",
      storeHome: "Accueil",
      storeCatalog: "Catalogue",
      aiHome: "Accueil",
      civitas: "Civitas",
    } as Record<string, string>,
    items: {
      ai: {
        name: "SOSIDE AI",
        subtitle: "Une IA qui parle nos langues. Avec Civitas, la photo d'un acte devient une fiche.",
        badge: "IA · Langues locales",
        description: "Une IA qui parle nos langues. Avec Civitas, la photo d'un acte devient une fiche.",
        tags: ["Civitas", "Lugha"],
      },
      business: {
        name: "SOSIDE Business",
        subtitle: "Boutiques locales & panier unique",
        badge: "Commerce · Marketplace",
        description:
          "Les boutiques proches de chez vous, dans un seul panier. Les clients commandent sans compte et paient à la réception. Les commerçants gèrent catalogues et commandes par ville.",
        tags: ["Panier unique", "Paiement à la réception", "Sans compte", "Commerce local"],
      },
      school: {
        name: "SOSIDE School",
        subtitle: "Gestion scolaire hors ligne (RDC)",
        badge: "Éducation · Offline-First",
        description:
          "Toute l'école dans une seule application, même sans Internet. Inscriptions en 6 étapes, import Excel, notes, repêchage et bulletins officiels en PDF. S'y ajoutent les frais en USD et CDF, les horaires, les présences et la paie.",
        tags: ["Hors ligne", "Bulletins PDF", "Frais USD & CDF", "Accès par rôle"],
      },
      ong: {
        name: "SOSIDE ONG",
        subtitle: "Comptabilité ONG & conventions bailleurs",
        badge: "ONG · SYCEBNL & US GAAP",
        description:
          "La comptabilité des ONG et associations, du terrain au siège. Conventions des bailleurs, budget ligne par ligne, caisse multi-devises et cotisations. Des états SYCEBNL / US GAAP prêts pour l'audit.",
        tags: ["SYCEBNL · US GAAP", "Conventions & budgets", "Hors ligne", "Windows & Android"],
      },
      mine: {
        name: "SOSIDE Mine",
        subtitle: "Exploitation minière & redevances",
        badge: "Mines · SAEMAPE",
        description:
          "Pour les coopératives et sociétés minières, sur un ou plusieurs sites. Production journalière (lots, puits, teneurs), caisse en espèces et Mobile Money, redevances Mines & SAEMAPE. S'y ajoutent les partenariats et les rapports officiels.",
        tags: ["Production journalière", "Mines & SAEMAPE", "Mobile Money", "Terrain hors ligne"],
      },
      store: {
        name: "SOSIDE Store",
        subtitle: "Laptops, smartphones & gadgets",
        badge: "E-commerce · Goma · Bukavu · Uvira",
        description:
          "Laptops, smartphones (iPhone, Google Pixel, Samsung) et accessoires authentiques, testés et garantis, aux meilleurs prix. Livraison en 24–48 h à Goma, Bukavu et Uvira. Vous payez à la livraison.",
        tags: ["Laptops & PC", "Smartphones", "Livraison 24–48 h", "Paiement à la livraison"],
      },
    },
  },

  experience: {
    kicker: "Parcours",
    title: "Là où j'ai",
    titleAccent: "fait la différence.",
    items: {
      soside: {
        role: "Fondateur & Lead Software Engineer",
        period: "2024 — Aujourd'hui",
        location: "Bukavu",
        description:
          "Direction technique et stratégique d'une entreprise logicielle au service de clients institutionnels. De l'architecture à la livraison, IA comprise.",
        achievements: [
          "3 plateformes B2B majeures livrées, avec 100 % d'adoption chez les premiers clients. J'ai dirigé une équipe agile et standardisé les pipelines CI/CD.",
          "Time-to-market réduit de 40 %, mesuré par des cycles de release plus courts. La clé : une architecture microservices conteneurisée sous Docker.",
          "Pilotage de l'intégration de l'IA pour des clients institutionnels : assistants LLM et workflows d'agents, avec évaluation et revue humaine intégrées.",
        ],
      },
      aumsoft: {
        role: "Chef de projet · Ingénieur Logiciel & IA",
        period: "Déc. 2024 — Aujourd'hui",
        location: "Bukavu",
        description:
          "Je mène les produits du cahier des charges à la production. Je porte le pilotage, la livraison, le design system, l'architecture et les modèles de données.",
        achievements: [
          "Direction de bout en bout de HMS (gestion hospitalière), Maago (marketplace et caisse hors ligne) et Sili Kivu Hub (plateforme communautaire). Pour chacun : design system, architecture système et modélisation des données.",
          "Architecture de systèmes d'information pour plusieurs universités, avec plus de 10 000 dossiers étudiants gérés simultanément. Un backend réactif et une base de données optimisée.",
        ],
      },
      gevapom: {
        role: "Data Manager & Support IT",
        period: "2024",
        location: "Bukavu",
        description:
          "Gestion des données et support informatique pour une ONG éducative. J'ai piloté la transformation numérique de 8 écoles.",
        achievements: [
          "100 % des processus administratifs scolaires numérisés, et 60 % de temps administratif en moins grâce au suivi automatisé.",
          "Plus de 50 enseignants formés aux nouveaux outils numériques.",
        ],
      },
      gdsc: {
        role: "Community Lead (GDSC Lead)",
        period: "2023",
        location: "Bukavu",
        description:
          "Animation de l'une des plus grandes communautés de développeurs de l'Est du Congo. Organisation du DevFest KIVU 2023.",
        achievements: [
          "Plus de 200 développeurs réunis au DevFest KIVU 2023 et plus de 20 sessions de formation technique coordonnées.",
        ],
      },
    },
  },

  projects: {
    kicker: "Projets choisis",
    title: "Études de cas en",
    titleAccent: "systèmes critiques.",
    intro: "Des plateformes où la sécurité, la montée en charge et la clarté ne se négocient pas.",
    labels: { challenge: "Le défi", architecture: "L'architecture", impact: "L'impact" },
    statLabels: {
      interop: "Interopérabilité",
      encryption: "Chiffrement",
      access: "Contrôle d'accès",
      currencies: "Devises",
      wallets: "Portefeuilles mobile money",
      institutions: "Institutions",
      isolation: "Isolation des données",
      modules: "Modules",
      users: "Utilisateurs",
      latency: "Temps de réponse",
      uptime: "Disponibilité",
      efficiency: "Efficacité des tournées",
      coverage: "Couverture",
    },
    shotLabels: { landing: "Site", dashboard: "Back-office", pos: "Caisse desktop", login: "Connexion", services: "Services en ligne" },
    gallery: "Captures d'écran",
    roleLabel: "Mon rôle",
    role: "Chef de projet · Ingénieur logiciel & IA — design system, architecture système et modélisation des bases de données.",
    live: "Voir le site",
    code: "Voir le code",
    video: "Voir la démo",
    confidential: "Projet client · code confidentiel",
    more: "Plus sur GitHub",
    items: {
      hms: {
        title: "HMS",
        summary: "Un seul dossier hospitalier, de l'accueil à la caisse.",
        subtitle: "Système d'exploitation hospitalier",
        challenge:
          "Un système unique et sécurisé pour les cliniques et les hôpitaux, sur tout le parcours patient : admission, consultations, laboratoire, facturation et personnel. Il devait aussi dialoguer avec les logiciels médicaux existants et l'écosystème national ANICNS.",
        architecture:
          "Une plateforme multi-tenant, avec mises à jour en temps réel et contrôle d'accès fin (ABAC). Des passerelles HL7 / FHIR et REST la relient au dossier médical, au laboratoire (LIS) et à la facturation.",
        impact:
          "Les soignants partagent un dossier patient unique. La direction suit des tableaux de bord en temps réel. Les données sont chiffrées en AES-256 au repos et en TLS 1.3 en transit, et chaque action laisse une trace immuable.",
      },
      maago: {
        title: "Maago",
        summary: "Des boutiques en ligne et une caisse hors ligne pour les commerçants congolais.",
        subtitle: "Marketplace, back-office et caisse hors ligne",
        challenge:
          "Mettre en ligne les boutiques locales en RDC. Donner aux commerçants des outils qui vendent malgré les coupures réseau, en plusieurs devises et avec le mobile money.",
        architecture:
          "Une plateforme web pour la marketplace et le back-office marchand, avec des événements en temps réel. Une caisse desktop fonctionne hors ligne et se synchronise au retour du réseau.",
        impact:
          "Les commerçants suivent le stock par boutique et par extension, émettent des tickets avec TVA et vendent à crédit. Ils affichent leurs prix en USD, CDF ou EUR, au taux qu'ils fixent. Les clients paient par M-Pesa, Orange Money ou Airtel Money. La caisse est en service ; la marketplace ouvre bientôt.",
      },
      silikivu: {
        title: "Sili Kivu Hub",
        summary: "Un espace pour une communauté : membres, événements, discussions.",
        subtitle: "Plateforme de gestion de communautés",
        challenge: "Un seul espace pour qu'une organisation anime sa communauté : membres, rôles, discussions, événements et ressources partagées.",
        architecture: "Des accès par rôle pour membres, administrateurs, invités et coopératives, avec des discussions en temps réel.",
        impact: "Un hub communautaire à l'image de l'organisation, de l'inscription aux événements.",
      },
      ums: {
        title: "UMS — University Management System",
        summary: "Plusieurs universités sur une plateforme, chacune avec ses propres données.",
        subtitle: "SaaS multi-tenant de gestion académique",
        challenge:
          "Héberger de nombreuses universités indépendantes sur une même plateforme. Chacune exige des données isolées, sa propre configuration et de la stabilité lors des pics d'inscriptions et d'examens.",
        architecture:
          "Un schéma de base de données par université (tenant). Les requêtes sont routées par identifiant de tenant, et chaque environnement tourne en conteneurs.",
        impact:
          "Isolation des données à 100 % entre institutions, et des coûts d'infrastructure en forte baisse. Grâce au routage dynamique par tenant, aux pools de connexions optimisés et aux conteneurs standardisés.",
      },
      pgcc: {
        title: "PGCC",
        summary: "Identité, carte citoyenne, état civil, justice et santé, dans un seul registre national.",
        subtitle: "Gestion des citoyens : identité, cartes, justice, santé",
        challenge:
          "Un système d'identité numérique centralisé pour des données citoyennes sensibles, biométrie comprise. Il devait être sûr, fluide et résistant aux interceptions.",
        architecture:
          "Un backend Spring Boot découplé et un frontend Next.js rapide. Des pipelines de validation biométrique et un stockage relationnel optimisé sous PostgreSQL.",
        impact:
          "Des réponses sous 200 ms. Un chiffrement de bout en bout AES-256-GCM, un hachage renforcé des données biométriques et une API REST hautement disponible.",
      },
      mazingira: {
        title: "Mazingira Safi",
        summary: "Des tournées de collecte des déchets guidées par la donnée.",
        subtitle: "Logistique d'assainissement urbain pilotée par la donnée",
        challenge:
          "Rendre la collecte des déchets et le suivi environnemental plus efficaces à l'échelle d'une ville. En s'appuyant sur des données, non sur des suppositions.",
        architecture:
          "Une application full-stack avec géolocalisation en temps réel, prévision des flux de déchets et tableau de bord épuré.",
        impact:
          "Des tournées de collecte plus efficaces, grâce à l'optimisation des itinéraires et au suivi en temps réel.",
      },
    },
  },

  skills: {
    kicker: "Compétences",
    title: "Des outils pour",
    titleAccent: "chaque étape.",
    categories: [
      {
        name: "AI Engineering",
        description: "Des fonctionnalités IA mesurables et sûres.",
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
        description: "Des agents avec un périmètre, une supervision et des métriques.",
        items: [
          "Orchestration multi-agents",
          "Tool use & function calling",
          "Model Context Protocol (MCP)",
          "Human-in-the-loop",
          "Garde-fous & red-teaming",
          "Tracing & observabilité",
          "Maîtrise des coûts et de la latence",
        ],
        highlight: true,
      },
      {
        name: "Architecture & DevOps",
        description: "Des systèmes conçus pour grandir et durer.",
        items: ["Architecture système", "Modélisation de bases de données", "Systèmes distribués", "Microservices", "SaaS multi-tenant", "Temps réel (WebSockets)", "Synchronisation hors ligne", "HL7 / FHIR", "Docker", "CI/CD"],
        highlight: false,
      },
      {
        name: "Produit & Design",
        description: "Du cahier des charges au produit livré.",
        items: ["Gestion de projet (Agile / Scrum)", "Design systems", "UI/UX design", "Modélisation (UML, Merise)", "Leadership technique"],
        highlight: false,
      },
      {
        name: "Langages & Frameworks",
        description: "Le bon outil pour chaque couche.",
        items: ["TypeScript", "PHP", "Java", "Python", "Laravel", "Inertia.js", "React", "Next.js", "Angular", "Spring Boot", "Flutter", "Rust (en apprentissage)"],
        highlight: false,
      },
      {
        name: "Données",
        description: "Du stockage à la décision.",
        items: ["PostgreSQL", "Data science", "Power BI", "Firebase"],
        highlight: false,
      },
      {
        name: "Sécurité",
        description: "La protection dès la conception.",
        items: ["AES-256-GCM", "Biométrie", "OAuth 2.0", "JWT"],
        highlight: false,
      },
    ],
  },

  education: {
    kicker: "Formation",
    title: "Toujours",
    titleAccent: "en apprentissage.",
    items: [
      {
        degree: "Licence en Informatique de Gestion (L1–L2)",
        school: "Institut Supérieur Pédagogique de Bukavu",
        period: "2023 — 2025",
        description: "Développement logiciel et systèmes d'information.",
      },
      {
        degree: "Graduat en Informatique de Gestion (G1–G3)",
        school: "Institut Supérieur Pédagogique de Bukavu",
        period: "2020 — 2023",
        description: "Fondamentaux de la programmation et gestion des bases de données.",
      },
      {
        degree: "Diplôme d'État",
        school: "Institut Kele, Kamituga",
        period: "2014 — 2020",
        description: "Études secondaires.",
      },
    ],
    certificationsTitle: "Formations & certifications",
    certifications: [
      {
        name: "Package ERM (Évaluation Rapide Multisectorielle) — Ehtools, PSEA, AAP, Échantillonnage & Analyse",
        provider: "OCHA & REACH Initiative",
        year: "2026",
      },
      { name: "Gestion de projet — Agile, UML, GitHub, Merise", provider: "OpenClassrooms", year: "2024" },
      { name: "Jeune Ambassadeur de la Paix — Consolidation de la paix & médiation", provider: "UNICEF", year: "2023" },
      { name: "Leadership & community management", provider: "Google Developer Student Clubs", year: "2023" },
      { name: "Analyse de données, UI/UX design", provider: "Coursera", year: "2023" },
      { name: "Programmation — Angular, React, JavaScript, Python, Django", provider: "OpenClassrooms", year: "2022" },
    ],
    languagesTitle: "Langues",
    languages: [
      { name: "Français", level: "Langue maternelle" },
      { name: "Swahili", level: "Langue maternelle" },
      { name: "Lingala", level: "Courant" },
      { name: "Anglais", level: "Professionnel" },
    ],
    communityCaption: "Session de formation pratique à Bukavu",
  },

  lab: {
    kicker: "Lab",
    title: "Des outils pensés",
    titleAccent: "pour les créateurs.",
    intro:
      "Des outils gratuits, issus de mon propre travail : kits de marque, générateur SVG, outils de motion et de design. Tout fonctionne dans votre navigateur.",
    open: "Ouvrir le Lab",
    openTool: "Ouvrir l'outil",
    back: "Tous les outils",
    tools: {
      "logo-generator": {
        name: "Générateur de Logos & Publicités",
        description: "Nom, symbole, typographie, couleurs de marque. Le studio compose des logos modifiables, puis les décline en flyers, brochures et posts. Pack ZIP complet.",
      },
      "brand-kit": {
        name: "Brand kit & marketplace",
        description: "Déposez un logo et vos couleurs. Vous obtenez une charte, des visuels de boutique, des posts et un catalogue de démo.",
      },
      "app-icon": {
        name: "Générateur d'icônes & logos d'application",
        description: "Le moteur SOSIDE PAY, porté en TypeScript. Squircles façon Apple, cartes bancaires, mascottes et jeux d'icônes. Exports iOS, Android, macOS et Web, et animation des cartes.",
      },
      mascot: {
        name: "Générateur de Mascottes",
        description: "Créez des mascottes de marque dans de nombreux styles : minimaliste, 3D, croquis, cyberpunk. Réglez leur personnalité, composez des invites d'image IA et exportez en haute résolution.",
      },
      svg: {
        name: "Générateur SVG",
        description: "Blobs, vagues en couches, motifs répétables et dégradés granuleux. Export SVG, PNG ou CSS.",
      },
      motion: {
        name: "Motion Studio",
        description: "Un studio de motion design dans le navigateur. Importez vos vecteurs et animez-les sur une timeline à keyframes. Export en vidéo MP4/WebM ou en SVG animé.",
      },
      design: {
        name: "Outils design",
        description: "Palettes perceptuelles, contraste WCAG avec correction automatique, ombres en couches et dégradés.",
      },
    },
  },

  faq: {
    kicker: "Questions fréquentes",
    title: "Les réponses",
    titleAccent: "avant de vous engager.",
    intro: "Ce que les dirigeants me demandent le plus souvent, avant un projet.",
    items: [
      {
        q: "Combien coûte un projet ?",
        a: "Tout dépend du périmètre. Un diagnostic, une automatisation et une plateforme complète n'ont pas le même coût. Après un premier échange sans engagement, vous recevez un devis détaillé, adapté à votre budget. Sans frais cachés.",
      },
      {
        q: "En combien de temps est-ce livré ?",
        a: "Une automatisation ciblée se livre en 7 à 10 jours. Une plateforme sur mesure se construit par étapes. Vous testez tôt une première version, puis les modules s'ajoutent, jalon après jalon.",
      },
      {
        q: "Et si la connexion internet coupe ?",
        a: "Les logiciels sont conçus pour fonctionner hors ligne. Ventes, saisies et caisse continuent sans réseau. Tout se synchronise au retour de la connexion.",
      },
      {
        q: "Mes données restent-elles confidentielles ?",
        a: "Oui. Les données sont chiffrées et les accès journalisés. Les assistants IA n'accèdent qu'à ce que vous autorisez, et toute décision critique passe par une validation humaine. Le secret professionnel est strictement respecté.",
      },
      {
        q: "Que se passe-t-il après la livraison ?",
        a: "Vos équipes sont d'abord formées. Puis vous choisissez un suivi : sauvegardes quotidiennes, supervision, correctifs de sécurité et support WhatsApp & e-mail, encadré par un SLA écrit.",
      },
      {
        q: "Travaillez-vous en dehors de Bukavu ?",
        a: "Oui. J'accompagne à distance des organisations à Goma, Kinshasa, Lubumbashi et dans tout l'espace francophone. Des déplacements sont possibles selon le projet.",
      },
      {
        q: "Je ne suis pas technicien : est-ce un problème ?",
        a: "Pas du tout. Vous décrivez le problème avec vos mots. Je le traduis en solution, je chiffre les gains et j'explique chaque choix simplement.",
      },
    ],
  },

  brief: {
    title: "Décrivez votre projet",
    subtitle: "4 questions, 30 secondes. Votre message est ensuite prêt pour WhatsApp ou l'e-mail.",
    name: "Votre nom",
    org: "Organisation (facultatif)",
    need: "De quoi avez-vous besoin ?",
    needs: ["Logiciel / plateforme sur mesure", "Automatiser un processus", "Assistant IA / RAG", "Solution école, clinique, ONG ou commerce", "Diagnostic digital", "Maintenance & support", "Autre"],
    budget: "Budget indicatif (facultatif)",
    budgets: ["À discuter", "< 500 $", "500 – 2 000 $", "2 000 – 10 000 $", "> 10 000 $"],
    timeline: "Délai souhaité",
    timelines: ["Urgent", "Sous 1 mois", "1 à 3 mois", "Flexible"],
    message: "Votre besoin en quelques mots",
    placeholder: "Ex. : nous gérons les frais scolaires sur Excel et voulons des reçus et un suivi automatiques…",
    send: "Envoyer sur WhatsApp",
    sendEmail: "Par e-mail",
    note: "Rien n'est enregistré sur ce site. Le message s'ouvre dans votre WhatsApp ou votre messagerie.",
    greeting: "Bonjour Félicien, je vous écris depuis votre site.",
    fields: {
      name: "Nom",
      org: "Organisation",
      need: "Besoin",
      budget: "Budget",
      timeline: "Délai",
      details: "Détails",
    },
    emailSubject: "Nouveau projet",
    floating: "WhatsApp",
    required: "Choisissez au moins un besoin",
  },

  contact: {
    kicker: "Contact",
    title: "Parlons de",
    titleAccent: "votre projet.",
    description:
      "Un message suffit. Il arrive directement dans ma boîte mail.",
    cta: "Envoyer un e-mail",
    copy: "Copier l'e-mail",
    copied: "Copié",
    emailLabel: "E-mail",
    phoneLabel: "Téléphone",
    localTime: "Heure locale à Bukavu",
    form: {
      name: "Nom",
      email: "E-mail",
      message: "Message",
      send: "Envoyer",
      sending: "Envoi…",
      success: "Merci. Votre message est bien parti.",
      error: "Le message n'est pas parti. Écrivez-moi directement :",
      placeholder: "Parlez-moi de votre projet.",
    },
  },

  footer: {
    designed: "Conçu et développé par",
    built: "Construit avec Next.js, TypeScript, Tailwind CSS, Framer Motion & Three.js",
    ecosystemLabel: "Écosystème SOSIDE",
    backToTop: "Retour en haut",
  },

  cv: {
    download: "Télécharger le CV",
    generating: "Préparation…",
    error: "Le PDF n'a pas pu être généré. Veuillez réessayer.",
    headline: "Ingénieur Logiciel & IA · Chef de projet · AI Agent Manager",
    profileTitle: "Profil",
    profile:
      "Fondateur de SOSIDE COMPANY SAS. Chef de projet et ingénieur logiciel & IA chez Aumsoft Technology, où je porte les design systems, l'architecture système et la modélisation des bases de données. Je conçois des plateformes distribuées sécurisées : identité numérique (PGCC), logiciel hospitalier (HMS), SaaS universitaire (UMS), commerce et caisse hors ligne (Maago). Je mets en production des fonctionnalités LLM et des agents IA, avec évaluation, garde-fous et supervision humaine. Spring Boot, React, Next.js, PostgreSQL, Docker.",
    experienceTitle: "Expérience",
    projectsTitle: "Projets phares",
    skillsTitle: "Compétences",
    educationTitle: "Formation",
    certificationsTitle: "Certifications",
    languagesTitle: "Langues",
    referencesTitle: "Références",
    references: "Références disponibles sur demande.",
  },

  notFound: {
    title: "Cette page s'est perdue en orbite.",
    body: "Le lien est peut-être cassé, ou la page a changé d'adresse.",
    back: "Retour à l'accueil",
  },
}
