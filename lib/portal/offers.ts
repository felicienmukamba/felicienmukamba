import type { Company } from "./companies"
import type { ApplicationEntry, OfferInfo } from "./tracker"

/**
 * Open vacancies, read at their source. Everything here is public recruitment information: this
 * repository is public, so personal contacts and remarks stay out of it.
 */
const VERIFIED = "2026-12-31"

const ADRA_NAME = "ADRA RDC"
const ADRA_EMAIL = "ADRADRCRecruit@adradrcongo.org"
const ADRA_DOCUMENTS = [
  "Lettre de motivation et CV",
  "Copies des diplômes, attestations de formation et certificats de travail",
  "Carte ONEM",
  "Trois références : nom, fonction, lien professionnel, e-mail et téléphone",
]
const ADRA_LOCAL = "Statut du poste : « Local, non éligible à la délocalisation ». Demandez à ADRA ce que cela change pour un candidat d'une autre province."
const ADRA_RELOCATION = "Statut du poste : « National, éligible à la délocalisation »."

function adra(offer: Pick<OfferInfo, "reference" | "requirements" | "letter"> & { subject: string; status: string; posts?: number }): OfferInfo {
  return {
    reference: offer.reference,
    deadline: "2027-01-04",
    deadlineNote: "L'avis ne donne pas d'heure : envoyez au plus tard la veille.",
    contract: `${offer.posts ?? 1} poste${offer.posts ? "s" : ""}, CDD, projet d'urgence RISE, déplacements à Moba et Kalemie`,
    requirements: offer.requirements,
    documents: ADRA_DOCUMENTS,
    email: ADRA_EMAIL,
    subject: offer.subject,
    steps: ["Exportez « Un seul PDF » : ADRA n'accepte qu'un fichier.", "Envoyez-le par e-mail, avec l'objet exact ci-dessous. Un autre objet peut faire rejeter le dossier."],
    watch: [offer.status, "Les candidatures féminines sont vivement encouragées."],
    verifiedOn: VERIFIED,
    letter: offer.letter,
  }
}

const REFERENCES = ["Bivunga Missy (GEVAPOM)", "MUHINDO Dieudonné (Aumsoft)", "Prof. Mbilizi (ISP)"]
const entry = (e: Omit<ApplicationEntry, "sector" | "status" | "updatedAt" | "referencesProvided">): ApplicationEntry => ({
  ...e,
  sector: "ngo",
  status: "draft",
  referencesProvided: REFERENCES,
  updatedAt: Date.parse(VERIFIED),
})

export const OFFER_APPLICATIONS: ApplicationEntry[] = [
  entry({
    id: "offer-adra-014-it-lmms",
    roleTitle: "Spécialiste IT / LMMS",
    company: ADRA_NAME,
    location: "Tanganyika (Kalemie, Moba)",
    cvProfileId: "ngo-it",
    offerUrl: "https://www.tala-com.com/offres-emploi/it-lmms-specialist/",
    offer: adra({
      reference: "014/RH/12-26",
      subject: "ADRA DRC – IT/LMMS Specialist /014/HR/12-26",
      status: ADRA_RELOCATION,
      requirements: [
        "Licence en informatique, systèmes d'information, télécommunications, gestion des données ou domaine proche",
        "3 à 5 ans d'expérience en informatique dans des programmes humanitaires ou de développement",
        "Pratique de LMMS ou d'un système comparable de gestion des bénéficiaires",
        "Bureautique ; Power BI ou collecte mobile en atout",
        "Français obligatoire ; anglais et swahili en atout",
      ],
      letter: {
        focus:
          "Administrer LMMS demande des appareils prêts pour le terrain, une synchronisation fiable et des données de bénéficiaires protégées. C'est mon travail quotidien : je conçois des logiciels qui enregistrent les données hors ligne et les synchronisent au retour du réseau, avec des accès par rôle et des données sensibles chiffrées. Avec le GEVAPOM ASBL, j'ai déployé des outils numériques dans 8 écoles et formé plus de 50 enseignants à leur usage. Formé au package ERM d'OCHA et de REACH, je connais la collecte avec KoboToolbox et les exigences de redevabilité (AAP) et de protection (PSEA). Je me formerai à LMMS dès la prise de poste.",
        achievements: ["gevapom-schools", "pgcc-biometrics", "maago-pos", "erm-ocha"],
      },
    }),
  }),
  entry({
    id: "offer-adra-010-database",
    roleTitle: "Chargé de base de données (Database Officer)",
    company: ADRA_NAME,
    location: "Tanganyika (Kalemie, Moba)",
    cvProfileId: "ngo-db-manager",
    offerUrl: "https://www.tala-com.com/offres-emploi/database-officer/",
    offer: adra({
      reference: "010/RH/12-26",
      subject: "ADRA DRC – RISE - Database Officer /010/HR/12-26",
      status: ADRA_LOCAL,
      requirements: [
        "Licence en informatique, systèmes d'information, bases de données, statistique ou domaine connexe",
        "Au moins 3 ans dans l'administration de bases de données ou la gestion de l'information, en programme de développement ou humanitaire",
        "Nettoyage, analyse et documentation de grands jeux de données d'enquête",
        "SQL, Power BI ou Tableau ; SurveyCTO, Stata, Kobo Collect ou autres",
        "Français obligatoire ; swahili et anglais en atout",
      ],
      letter: {
        focus:
          "Votre avis demande des bases de données propres, des contrôles de qualité et des tableaux de bord utiles aux équipes. Je modélise les bases (Merise, UML), je les construis en SQL avec PostgreSQL, je nettoie les données avec Python et Pandas, et je les présente dans Power BI. Chez Aumsoft Technology, j'ai conçu des systèmes d'information universitaires qui gèrent plus de 10 000 dossiers étudiants. Avec le GEVAPOM ASBL, j'ai organisé les données de 8 écoles et formé plus de 50 enseignants à la saisie. Formé au package ERM d'OCHA et de REACH, je connais aussi KoboToolbox, l'échantillonnage et la protection des données des personnes affectées.",
        achievements: ["gevapom-schools", "erm-ocha", "hms-ums", "pgcc-biometrics"],
      },
    }),
  }),
  entry({
    id: "offer-adra-011-meal-officer",
    roleTitle: "Chargé MEAL (MEAL Officer)",
    company: ADRA_NAME,
    location: "Tanganyika (Kalemie, Moba)",
    cvProfileId: "ngo-meal",
    offerUrl: "https://www.tala-com.com/offres-emploi/meal-officer-2/",
    offer: adra({
      reference: "011/RH/12-26",
      subject: "ADRA DRC – RISE – MEAL Officer /011/HR/12-26",
      status: ADRA_LOCAL,
      requirements: [
        "Licence en sciences sociales, statistique, économie, suivi-évaluation ou domaine connexe",
        "Au moins 3 ans d'expérience MEAL en programme de développement ou humanitaire",
        "SurveyCTO, Kobo Collect ; analyse quantitative et qualitative ; visualisation des données",
        "Encadrement d'équipes de terrain (les assistants MEAL)",
        "Français obligatoire ; swahili et anglais en atout",
      ],
      letter: {
        focus:
          "Un bon système MEAL repose sur des outils de collecte clairs, des données vérifiées et des retours communautaires suivis d'effets. Formé au package ERM d'OCHA et de REACH, je connais ce cycle : outils KoboToolbox et Ehtools, échantillonnage, contrôle de la qualité, analyse et rapport, avec la redevabilité (AAP) et la protection (PSEA) à chaque étape. J'y ajoute mes compétences d'informaticien : nettoyage des données avec Python et tableaux de suivi des indicateurs dans Power BI. Avec le GEVAPOM ASBL, j'ai suivi la digitalisation de 8 écoles et formé plus de 50 enseignants. Le swahili est ma langue maternelle, ce qui facilite les échanges avec les communautés.",
        achievements: ["erm-ocha", "gevapom-schools", "unicef-peace"],
      },
    }),
  }),
  entry({
    id: "offer-adra-012-meal-assistant",
    roleTitle: "Assistant MEAL",
    company: ADRA_NAME,
    location: "Tanganyika (Kalemie, Moba)",
    cvProfileId: "ngo-meal",
    offerUrl: "https://www.tala-com.com/offres-emploi/meal-assistant/",
    offer: adra({
      reference: "012/RH/12-26",
      posts: 2,
      subject: "ADRA DRC – RISE - MEAL Assistant /012/HR/12-26",
      status: ADRA_LOCAL,
      requirements: [
        "Diplôme de premier cycle en sciences sociales, statistique, économie, suivi-évaluation ou domaine connexe ; licence bac+5 en atout",
        "Au moins 2 ans d'expérience MEAL en programme de développement ou humanitaire",
        "Appui à la recherche, aux enquêtes et aux évaluations",
        "SurveyCTO, Kobo Collect ; très bon niveau d'Excel et des outils d'analyse",
        "Français obligatoire ; swahili et anglais en atout",
      ],
      letter: {
        focus:
          "Le suivi de terrain exige des données exactes, saisies à temps et recueillies avec le consentement des personnes. Formé au package ERM d'OCHA et de REACH, je connais la collecte avec KoboToolbox, l'échantillonnage, la vérification des données et les règles de redevabilité (AAP) et de protection (PSEA). Avec le GEVAPOM ASBL, j'ai organisé les données de 8 écoles et formé plus de 50 enseignants à la saisie. Je maîtrise Excel, Power BI et le nettoyage de données avec Python. Le swahili est ma langue maternelle, ce qui facilite les visites, les enquêtes et l'écoute des plaintes.",
        achievements: ["erm-ocha", "gevapom-schools", "unicef-peace"],
      },
    }),
  }),
  entry({
    id: "offer-givedirectly-001-agent-terrain",
    roleTitle: "Agent de terrain",
    company: "GiveDirectly RDC",
    location: "Lukula, Kongo Central",
    cvProfileId: "ngo-emergency",
    offerUrl: "https://job-boards.greenhouse.io/givedirectly/jobs/4766992005",
    offer: {
      reference: "001-12-2026/GD-RDC",
      deadline: "2027-01-11T17:00",
      deadlineNote: "17 h précises, heure de l'Ouest (18 h à Bukavu).",
      requirements: [
        "Diplôme universitaire dans un domaine pertinent",
        "Sans expérience professionnelle exigée ; expérience de terrain souhaitée",
        "Collecte de données sur tablette ou téléphone ; Word et Excel",
        "Déplacements réguliers en zone rurale",
        "Français ; kikongo, kiyombe ou autre langue du Kongo Central en atout",
      ],
      documents: ["CV à jour avec trois références", "Lettre de motivation", "Copie du diplôme", "Certificat de fin de service du dernier employeur"],
      applyUrl: "https://job-boards.greenhouse.io/givedirectly/jobs/4766992005",
      steps: [
        "Postulez uniquement par le formulaire en ligne : joignez le CV et la lettre.",
        "Le formulaire n'a que deux emplacements de fichier : joignez comme CV le PDF unique, qui contient aussi le diplôme et le certificat.",
        "Préparez vos réponses : prétention salariale annuelle brute, langues parlées, secteurs d'expérience, disponibilité.",
      ],
      watch: ["Un dossier incomplet n'est pas examiné.", "Difficulté technique : drc-recruitment@givedirectly.org. N'écrivez pas à l'adresse whistleblower, réservée aux signalements."],
      verifiedOn: VERIFIED,
      letter: {
        focus:
          "Vos transferts d'argent dépendent d'enquêtes justes et d'un dialogue franc avec les ménages. Formé au package ERM d'OCHA et de REACH, je connais la conduite d'enquêtes de terrain, la collecte sur téléphone ou tablette avec KoboToolbox, et les règles de redevabilité (AAP) et de protection (PSEA). Jeune Ambassadeur de la Paix de l'UNICEF, j'ai l'habitude d'animer des échanges communautaires et d'écouter les plaintes avec respect. Avec le GEVAPOM ASBL, j'ai travaillé avec 8 écoles et formé plus de 50 enseignants à des outils numériques.",
        achievements: ["erm-ocha", "unicef-peace", "gevapom-schools"],
      },
    },
  }),
  entry({
    id: "offer-socha-tpm-ebola",
    roleTitle: "Enquêteur / Chercheur de terrain (riposte Ebola)",
    company: "SoCha LLC",
    location: "Ituri, Nord-Kivu, Tshopo, Bas-Uele, Haut-Uele",
    cvProfileId: "ngo-emergency",
    offerUrl: "https://reliefweb.int/job/4244019/enqueteurs-chercheurs-de-terrain-riposte-ebola-republique-democratique-du-congo",
    offer: {
      deadline: "2027-01-15",
      contract: "Roster de préqualification : missions ponctuelles, sans garantie d'emploi immédiat",
      requirements: [
        "Expérience d'une riposte à Ebola : critère prioritaire (choléra, mpox, Marburg ou rougeole en atout)",
        "Enquêtes, évaluations, suivi par tierce partie ou collecte de données ; ReliefWeb indique 3 à 4 ans",
        "Collecte mobile : KoboToolbox, ODK, SurveyCTO ou similaire",
        "Bon français ; swahili ou lingala fortement souhaités",
        "Résidence dans les provinces ciblées fortement encouragée",
      ],
      documents: ["Formulaire en ligne ; gardez le CV et les références prêts à joindre"],
      applyUrl: "https://forms.gle/u5cwPjhdQHy8S3qe9",
      steps: ["Remplissez le formulaire Google. Il demande de se connecter à un compte Google.", "Déclarez tout lien actuel ou récent avec une organisation active dans la riposte."],
      watch: ["SoCha ne demande jamais de paiement.", "Les références et les listes de sanctions sont vérifiées."],
      verifiedOn: VERIFIED,
      letter: {
        focus:
          "Le suivi par tierce partie demande de l'indépendance, des preuves et des données propres. Formé au package ERM d'OCHA et de REACH, je connais la conduite d'enquêtes et d'entretiens, l'échantillonnage, la collecte mobile avec KoboToolbox et les règles de consentement, de redevabilité (AAP) et de protection (PSEA). J'y ajoute mes compétences d'informaticien : contrôle de la qualité, nettoyage des données et rapports clairs. Je parle français, swahili et lingala, et je vis à Bukavu, dans l'est du pays.",
        achievements: ["erm-ocha", "gevapom-schools", "unicef-peace"],
      },
    },
  }),
]

/** Public recruitment details of the organisations above. */
export const OFFER_COMPANIES: Company[] = [
  {
    id: "co-offer-adra",
    name: ADRA_NAME,
    sector: "ngo",
    city: "Kalemie, Tanganyika",
    country: "RD Congo",
    website: "https://adra.org/",
    email: ADRA_EMAIL,
    applyInstructions: "Un seul PDF, par e-mail uniquement, avec l'objet exact indiqué dans chaque avis.",
  },
  {
    id: "co-offer-givedirectly",
    name: "GiveDirectly RDC",
    sector: "ngo",
    city: "Lukula, Kongo Central",
    country: "RD Congo",
    website: "https://www.givedirectly.org/",
    email: "drc-recruitment@givedirectly.org",
    applyUrl: "https://boards.greenhouse.io/givedirectly",
    applyInstructions: "Candidature en ligne uniquement. L'e-mail ne sert qu'en cas de difficulté technique.",
  },
  {
    id: "co-offer-socha",
    name: "SoCha LLC",
    sector: "ngo",
    applyUrl: "https://forms.gle/u5cwPjhdQHy8S3qe9",
    applyInstructions: "Candidature par le formulaire Google uniquement.",
  },
]
