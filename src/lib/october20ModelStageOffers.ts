import { Offre } from '../types';

export const OCTOBER_20_MODEL_STAGE_OFFRES: Offre[] = [
  // =========================================================================
  // 1. 💻 INFORMATIQUE : STAGE PFE DÉVELOPPEUR FULL STACK (ID 7448)
  // =========================================================================
  {
    id: 7448,
    titre: "Stage PFE Développeur Full Stack (H/F)",
    entreprise: "Scale-up SaaS CloudTech",
    secteur: "Informatique / Développement",
    ville: "Paris",
    type_contrat: "Stage",
    salaire: "1 200 – 1 800 € / mois",
    description: `Scale-up SaaS en forte croissance éditant une plateforme B2B de gestion collaborative, CloudTech recrute un(e) Stagiaire Développeur Full Stack (PFE de 6 mois) à Paris.

Missions et responsabilités :
- Participer activement à la conception et au développement de nouvelles fonctionnalités frontend et backend en React, TypeScript et Node.js.
- Écrire des tests automatisés robustes (unitaires et d'intégration avec Jest et Playwright) et participer aux revues de code hebdomadaires.
- Participer aux sprints Agiles (Scrum) de 2 semaines et au déploiement continu des versions via les pipelines CI/CD (GitHub Actions, Docker).
- Optimiser les performances de l'application et la scalabilité des API REST et GraphQL.

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur ou Master 2 en Informatique.
- Solides compétences en JavaScript / TypeScript, React, Node.js et Git. Notions de conteneurisation Docker.
- Passion pour le code propre (Clean Code), curiosité et anglais technique.

Conditions et avantages :
- Stage conventionné de 6 mois basé à Paris (75) avec 2 jours de télétravail par semaine.
- Gratification attractive : 1 200 à 1 800 € brut mensuel selon profil + tickets restaurant + prise en charge transports à 100 %.`,
    competences: [
      "React & TypeScript",
      "Node.js & API REST",
      "Git & GitHub Actions",
      "Docker & Conteneurs",
      "Tests Jest / Playwright",
      "Méthodologie Agile Scrum"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: true,
    source_name: "Welcome to the Jungle / JobTeaser",
    source_url: "https://www.welcometothejungle.com",
    slug: "offre-stage-pfe-developpeur-full-stack-react-node-paris-15-octobre-2026",
    seo_title: "Stage PFE Développeur Full Stack React Node Paris | CloudTech",
    seo_meta: "Offre de stage PFE Développeur Full Stack React / Node.js à Paris. SaaS B2B, TypeScript, Docker. Gratification 1200-1800€/mois. Télétravail partiel.",
    faq: [
      {
        question: "Le stage débouche-t-il sur un CDI ?",
        answer: "Oui, la politique de l'entreprise est de convertir les stages de fin d'études en embauches directes en CDI."
      },
      {
        question: "L'équipe est-elle internationale ?",
        answer: "L'équipe produit compte des collaborateurs européens avec l'anglais comme langue technique de documentation."
      }
    ]
  },

  // =========================================================================
  // 2. 🔐 CYBERSÉCURITÉ : ALTERNANCE ANALYSTE SOC (ID 7449)
  // =========================================================================
  {
    id: 7449,
    titre: "Alternance Analyste Cybersécurité (SOC) F/H",
    entreprise: "CyberGuard Solutions",
    secteur: "Cybersécurité / Informatique",
    ville: "Nantes",
    type_contrat: "Alternance",
    salaire: "1 100 – 1 700 € / mois (selon barème légal)",
    description: `Centre opérationnel de sécurité (SOC) nantais protégeant plus de 80 entreprises et collectivités, CyberGuard Solutions recrute un(e) Alternant(e) Analyste SOC sur 24 mois.

Missions et responsabilités :
- Surveiller, qualifier et traiter les alertes de sécurité remontées par la plateforme SIEM/EDR (Splunk, Elastic, Sentinel).
- Analyser les journaux d'événements (logs Windows, Linux, firewall) pour détecter les activités suspectes et menaces émergentes.
- Participer à la gestion des incidents de sécurité (confinement de machines compromises, remédiation).
- Contribuer à la veille continue sur les vulnérabilités (Threat Intelligence) et automatiser les playbooks avec des scripts Python.

Profil recherché :
- Étudiant(e) préparant un Master 1/2 ou diplôme d'Ingénieur spécialisé en Cybersécurité ou Réseaux.
- Connaissances solides en protocoles réseaux (TCP/IP, DNS, TLS), systèmes Linux et bases de scripting Python / Bash.
- Rigueur méthodique, esprit d'analyse et sens de la confidentialité.

Conditions et avantages :
- Contrat d'apprentissage de 24 mois basé à Nantes (44).
- Rémunération : 1 100 à 1 700 € brut mensuel selon âge et année d'études + tickets restaurant + mutuelle d'entreprise.`,
    competences: [
      "Analyse SIEM & EDR",
      "Détection d'incidents de sécurité",
      "Scripting Python & Bash",
      "Systèmes Linux & Windows",
      "Réseaux & Protocoles TCP/IP",
      "Threat Intelligence"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: false,
    source_name: "La Bonne Alternance / 1jeune1solution",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-analyste-cybersecurite-soc-nantes-15-octobre-2026",
    seo_title: "Alternance Analyste Cybersécurité SOC Nantes (44) | CyberGuard",
    seo_meta: "Offre d'alternance Analyste SOC Cybersécurité à Nantes sur 2 ans. Surveillance SIEM, Python, détection des menaces. Rémunération selon barème 1100-1700€/mois.",
    faq: [
      {
        question: "Les certifications sont-elles financées par l'employeur ?",
        answer: "Oui, la société finance le passage de certifications reconnues telles que CEH ou CompTIA Security+ au cours de l'alternance."
      },
      {
        question: "Y a-t-il des astreintes de nuit ?",
        answer: "Non, les alternants travaillent exclusivement sur les plages horaires de jour sous l'encadrement des analystes seniors."
      }
    ]
  },

  // =========================================================================
  // 3. 🤖 DATA / IA : STAGE PFE DATA SCIENTIST / IA (ID 7450)
  // =========================================================================
  {
    id: 7450,
    titre: "Stage PFE Data Scientist / IA (H/F)",
    entreprise: "DataNova Industries",
    secteur: "Data / Intelligence Artificielle",
    ville: "Lyon",
    type_contrat: "Stage",
    salaire: "1 300 – 1 900 € / mois",
    description: `Division digitale et data d'un groupe industriel européen à Lyon, DataNova recherche un(e) Stagiaire PFE Data Scientist pour concevoir et déployer des modèles prédictifs d'intelligence artificielle.

Missions et responsabilités :
- Collecter, nettoyer et explorer de volumineuses séries temporelles de capteurs de production (IoT) et données transactionnelles sous SQL et Python.
- Développer et entraîner des algorithmes d'apprentissage automatique (Scikit-Learn, PyTorch, XGBoost) pour la maintenance prédictive et la détection d'anomalies.
- Mettre en production les modèles via des pipelines MLOps (MLflow, Docker, FastAPI).
- Restituer les résultats auprès des directeurs industriels et concevoir des dashboards d'aide à la décision.

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur ou Master 2 Data Science, Mathématiques Appliquées ou Informatique.
- Excellente maîtrise de Python (Pandas, Scikit-Learn, PyTorch) et du requêtage SQL.
- Esprit d'analyse aiguisé, rigueur scientifique et clarté pédagogique.

Conditions et avantages :
- Stage conventionné de 6 mois basé à Lyon (69).
- Rémunération : 1 300 à 1 900 € brut mensuel selon profil + accord télétravail hybride + restaurant d'entreprise.`,
    competences: [
      "Machine Learning & PyTorch",
      "Python Data Science & SQL",
      "MLOps & MLflow",
      "Maintenance prédictive",
      "FastAPI & Docker",
      "Visualisation de données"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: true,
    source_name: "Welcome to the Jungle / LinkedIn",
    source_url: "https://www.welcometothejungle.com",
    slug: "offre-stage-pfe-data-scientist-ia-machine-learning-lyon-15-octobre-2026",
    seo_title: "Stage PFE Data Scientist / IA Lyon (69) | DataNova",
    seo_meta: "Offre de stage PFE Data Scientist Machine Learning à Lyon. Modèles prédictifs, PyTorch, MLOps, maintenance prédictive. Gratification 1300-1900€/mois.",
    faq: [
      {
        question: "L'accès aux clusters de calcul GPU est-il fourni ?",
        answer: "Oui, les stagiaires ont accès à l'infrastructure cloud haute performance de l'entreprise équipée de clusters GPU pour l'entraînement des modèles."
      },
      {
        question: "Quel est le sujet du mémoire de fin d'études ?",
        answer: "Le sujet porte sur la détection précoce des dérives d'équipements industriels par modèles de fondation temporels."
      }
    ]
  },

  // =========================================================================
  // 4. 🏦 FINANCE : ALTERNANCE CHARGÉ D'ANALYSE FINANCIÈRE (ID 7451)
  // =========================================================================
  {
    id: 7451,
    titre: "Alternance Chargé d'Analyse Financière F/H",
    entreprise: "Banque d'Investissement & Conseil",
    secteur: "Finance / Banque",
    ville: "Paris La Défense",
    type_contrat: "Alternance",
    salaire: "1 100 – 1 800 € / mois (selon barème légal)",
    description: `Au sein de la direction des crédits corporate de la Banque d'Investissement & Conseil à Paris La Défense, vous interviendrez sur l'évaluation financière et le risque de crédit d'ETI et grandes entreprises françaises.

Missions et responsabilités :
- Analyser les bilans, comptes de résultats et prévisionnels d'entreprises clientes pour évaluer leur solvabilité.
- Modéliser les flux de trésorerie (DCF) et stress-tests financiers sous Excel.
- Rédiger les notes de synthèse de crédit et participer à la présentation des dossiers lors des comités d'octroi hebdomadaires.
- Assurer le suivi annuel des ratios de solvabilité et des covenants bancaires du portefeuille.

Profil recherché :
- Étudiant(e) préparant un Master 1/2 en Finance d'Entreprise, Banque ou diplôme d'École de Commerce.
- Maîtrise avancée d'Excel et des mécanismes de comptabilité financière.
- Rigueur de synthèse, curiosité pour l'économie réelle et bon niveau d'anglais professionnel.

Conditions et avantages :
- Contrat d'apprentissage de 12 à 24 mois basé à Paris La Défense (92).
- Rémunération légale attractive : 1 100 à 1 800 € brut mensuel + 100 % pass Navigo + restaurant d'entreprise.`,
    competences: [
      "Analyse financière de crédit",
      "Modélisation Excel avancée",
      "Évaluation des risques de solvabilité",
      "Comités de crédit corporate",
      "Suivi des covenants bancaires",
      "Comptabilité générale approfondie"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: false,
    source_name: "eFinancialCareers / JobTeaser",
    source_url: "https://www.efinancialcareers.fr",
    slug: "offre-alternance-charge-analyse-financiere-credit-la-defense-15-octobre-2026",
    seo_title: "Alternance Analyse Financière & Crédit La Défense | Banque",
    seo_meta: "Offre d'alternance Chargé d'Analyse Financière à Paris La Défense (92). Analyse de crédit, modélisation Excel, comités. Rémunération 1100-1800€/mois.",
    faq: [
      {
        question: "Quel est le rythme d'alternance attendu ?",
        answer: "Le rythme privilégié est de 3 jours entreprise / 2 jours école ou 3 semaines entreprise / 1 semaine école."
      },
      {
        question: "Ce poste peut-il mener à un CDI d'analyste junior ?",
        answer: "Oui, la banque recrute prioritairement ses analystes de crédit juniors parmi ses alternants méritants."
      }
    ]
  },

  // =========================================================================
  // 5. 🧾 AUDIT / COMPTABILITÉ : STAGE PFA ASSISTANT AUDITEUR (ID 7452)
  // =========================================================================
  {
    id: 7452,
    titre: "Stage PFA Assistant Auditeur (H/F)",
    entreprise: "Cabinet Audit & Conseil Atlantique",
    secteur: "Audit / Comptabilité",
    ville: "Bordeaux",
    type_contrat: "Stage",
    salaire: "900 – 1 200 € / mois",
    description: `Cabinet régional indépendant d'audit légal et de commissariat aux comptes à Bordeaux, nous recrutons un(e) Stagiaire Assistant(e) Auditeur(trice) pour un stage PFA de 3 à 4 mois lors de la saison d'audit.

Missions et responsabilités :
- Participer aux missions d'audit légal et contractuel auprès d'une clientèle diversifiée de PME et ETI aquitaines.
- Réaliser les tests de procédures de contrôle interne et les contrôles de substance sur les cycles d'achats, ventes et trésorerie.
- Effectuer les circularisations bancaires, fournisseurs et clients et analyser les rapprochements.
- Documenter les feuilles de travail dans le dossier dématérialisé d'audit sous la supervision du chef de mission.

Profil recherché :
- Étudiant(e) en Master 1 CCA, DSCG ou école de commerce spécialité Audit & Expertise.
- Bonnes bases en normes comptables françaises et révision des comptes.
- Rigueur méthodique, maîtrise d'Excel et bon sens du relationnel client.

Conditions et avantages :
- Stage conventionné de 3 à 4 mois basé à Bordeaux (33) avec déplacements en clientèle régionale.
- Gratification : 900 à 1 200 € brut mensuel + frais de déplacement remboursés + tickets restaurant.`,
    competences: [
      "Audit légal & Commissariat aux comptes",
      "Tests de procédures & Contrôle interne",
      "Revue des cycles comptables",
      "Circularisations & Rapprochements",
      "Dossiers d'audit dématérialisés",
      "Maîtrise d'Excel"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: false,
    source_name: "Stage.fr / LinkedIn",
    source_url: "https://www.stage.fr",
    slug: "offre-stage-pfa-assistant-auditeur-cabinet-bordeaux-15-octobre-2026",
    seo_title: "Stage PFA Assistant Auditeur Bordeaux (33) | Audit Atlantique",
    seo_meta: "Offre de stage PFA Assistant Auditeur en cabinet à Bordeaux. Révision des comptes, commissariat aux comptes, PME régionales. Gratification 900-1200€/mois.",
    faq: [
      {
        question: "Les déplacements chez les clients sont-ils fréquents ?",
        answer: "Oui, la moitié du stage se déroule directement dans les locaux des entreprises clientes en région bordelaise."
      },
      {
        question: "Le stage valide-t-il les exigences de stage du DSCG ?",
        answer: "Tout à fait, le stage répond intégralement aux critères réglementaires de validation des diplômes de l'expertise comptable."
      }
    ]
  },

  // =========================================================================
  // 6. 📣 MARKETING DIGITAL : ALTERNANCE CHARGÉ DE MARKETING (ID 7453)
  // =========================================================================
  {
    id: 7453,
    titre: "Alternance Chargé de Marketing Digital F/H",
    entreprise: "Agence Web & E-commerce Pulse",
    secteur: "Marketing / Communication",
    ville: "Lille",
    type_contrat: "Alternance",
    salaire: "1 000 – 1 600 € / mois (selon barème légal)",
    description: `Agence digitale lilloise spécialisée dans la croissance de marques e-commerce et retail omnicanal, Pulse recrute un(e) Alternant(e) Chargé(e) de Marketing Digital sur 12 à 24 mois.

Missions et responsabilités :
- Animer les réseaux sociaux de nos clients (LinkedIn, Instagram, TikTok) et créer des visuels attractifs sous Canva et Figma.
- Rédiger et programmer des newsletters et séquences d'email marketing automatisées (Klaviyo, Brevo).
- Suivre les performances des campagnes publicitaires (Google Ads, Meta Ads) et procéder à des tests A/B.
- Élaborer les reportings hebdomadaires de trafic et conversion sous Google Analytics 4 et Looker Studio.

Profil recherché :
- Étudiant(e) préparant un Bachelor ou Master en Marketing Digital, Communication ou E-commerce.
- Créativité éditoriale, aisance avec les chiffres, bonne orthographe et curiosité pour les nouveaux formats de contenu.
- Première pratique des outils Canva, Google Ads ou réseaux sociaux professionnels.

Conditions et avantages :
- Contrat d'apprentissage de 1 à 2 ans basé à Lille (59), proche gares.
- Rémunération : 1 000 à 1 600 € brut mensuel selon grille légale de l'alternance + accord télétravail (1 j/semaine) + tickets restaurant.`,
    competences: [
      "Community management & Social Ads",
      "Email marketing & Automatisation",
      "Google Analytics 4 & Looker Studio",
      "Création graphique Canva / Figma",
      "SEO & Rédaction web",
      "Tests A/B et conversion"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: true,
    source_name: "Welcome to the Jungle / 1jeune1solution",
    source_url: "https://www.welcometothejungle.com",
    slug: "offre-alternance-charge-marketing-digital-lille-pulse-15-octobre-2026",
    seo_title: "Alternance Marketing Digital & E-commerce Lille | Pulse",
    seo_meta: "Offre d'alternance Chargé(e) de Marketing Digital à Lille (59). Réseaux sociaux, GA4, email marketing, Google Ads. Rémunération 1000-1600€/mois.",
    faq: [
      {
        question: "L'alternance est-elle ouverte aux profils en reconversion ?",
        answer: "Oui, les profils en reconversion préparant un titre certifié RNCP de niveau 6 ou 7 en marketing digital sont les bienvenus."
      },
      {
        question: "Le matériel informatique est-il fourni ?",
        answer: "Un ordinateur portable MacBook ou PC avec toutes les suites logicielles requises est mis à disposition dès l'embauche."
      }
    ]
  },

  // =========================================================================
  // 7. 👥 RESSOURCES HUMAINES : STAGE PFA ASSISTANT RH (ID 7454)
  // =========================================================================
  {
    id: 7454,
    titre: "Stage PFA Assistant Ressources Humaines (H/F)",
    entreprise: "Occitanie Industrie Tech",
    secteur: "Ressources Humaines",
    ville: "Toulouse",
    type_contrat: "Stage",
    salaire: "800 – 1 100 € / mois",
    description: `ETI industrielle de 450 salariés implantée dans l'agglomération toulousaine, Occitanie Industrie Tech recherche un(e) Stagiaire Assistant(e) RH pour un stage PFA de 4 mois.

Missions et responsabilités :
- Appuyer les chargés de recrutement : rédaction et diffusion des annonces d'emploi, tri des CV et présélection téléphonique des candidats.
- Assurer le suivi administratif des embauches (contrats de travail, DPAE, visites médicales, livrets d'accueil).
- Participer à la préparation des variables de paie et au suivi du plan de développement des compétences.
- Contribuer à l'organisation des élections professionnelles du CSE et aux actions de qualité de vie au travail (QVT).

Profil recherché :
- Étudiant(e) en Licence 3 ou Master 1 en Ressources Humaines, Droit Social ou Gestion des Entreprises.
- Discrétion professionnelle absolue, rigueur administrative et qualités relationnelles reconnues.
- Bonne maîtrise du Pack Office (Excel, Word).

Conditions et avantages :
- Stage conventionné de 4 mois basé à Toulouse (31).
- Gratification : 800 à 1 100 € net par mois + restaurant d'entreprise + prise en charge des transports en commun Tisséo à 75 %.`,
    competences: [
      "Assistanat de recrutement",
      "Gestion administrative du personnel",
      "DPAE & Contrats de travail",
      "Préparation de la paie",
      "Plan de formation",
      "Confidentialité & Sens du contact"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: false,
    source_name: "JobTeaser / Welcome to the Jungle",
    source_url: "https://www.jobteaser.com",
    slug: "offre-stage-pfa-assistant-ressources-humaines-toulouse-15-octobre-2026",
    seo_title: "Stage PFA Assistant Ressources Humaines Toulouse | Occitanie Tech",
    seo_meta: "Offre de stage PFA Assistant(e) RH en ETI industrielle à Toulouse. Recrutement, administration du personnel, paie. Gratification 800-1100€/mois.",
    faq: [
      {
        question: "Ce stage peut-il se poursuivre en alternance ?",
        answer: "Oui, les stagiaires montrant une réelle motivation pourront se voir proposer un contrat d'apprentissage pour leur année de Master 2."
      },
      {
        question: "L'entreprise est-elle accessible en métro ?",
        answer: "Le site est accessible directement via la ligne B du métro et plusieurs lignes de bus express."
      }
    ]
  },

  // =========================================================================
  // 8. ✈️ AÉRONAUTIQUE : STAGE PFE STRUCTURES AÉRONAUTIQUES (ID 7455)
  // =========================================================================
  {
    id: 7455,
    titre: "Stage PFE Ingénieur Structures Aéronautiques (H/F)",
    entreprise: "AéroStructure Solutions",
    secteur: "Aéronautique / Spatial",
    ville: "Toulouse",
    type_contrat: "Stage",
    salaire: "1 200 – 1 600 € / mois",
    description: `Bureau d'études aéronautiques partenaire des grands programmes d'avions civils à Toulouse, AéroStructure Solutions recrute un(e) Stagiaire Ingénieur Calcul de Structures (PFE de 6 mois).

Missions et responsabilités :
- Réaliser les calculs de dimensionnement statique et en fatigue de pièces de structure métallique et composite (fuselage, voilure).
- Modéliser les éléments finis sous Nastran / Patran ou Abaqus et interpréter les champs de contraintes.
- Rédiger les notes de calculs de justification pour les autorités de navigabilité (EASA, FAA).
- Corréler les modèles de calcul théoriques avec les résultats des essais statiques réels menés en laboratoire.

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur spécialisation mécanique ou aéronautique (ISAE-Supaéro, ENAC, INSA, Polytech).
- Solide formation en résistance des matériaux (RDM), matériaux composites et mécanique des milieux continus.
- Maîtrise des logiciels de calcul par éléments finis et anglais technique indispensable.

Conditions et avantages :
- Stage PFE de 6 mois basé à Toulouse / Blagnac (31).
- Gratification : 1 200 à 1 600 € brut mensuel + restaurant d'entreprise + opportunités d'embauche directe en CDI d'ingénieur calcul.`,
    competences: [
      "Calcul de structures aéronautiques",
      "Éléments finis Nastran / Patran / Abaqus",
      "Résistance des matériaux & Fatigue",
      "Matériaux composites & Métaux légers",
      "Justification de navigabilité EASA",
      "Anglais aéronautique"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: true,
    source_name: "JobTeaser / LinkedIn",
    source_url: "https://www.jobteaser.com",
    slug: "offre-stage-pfe-ingenieur-calcul-structures-aeronautiques-toulouse-15-octobre-2026",
    seo_title: "Stage PFE Ingénieur Calcul Structures Aéronautiques Toulouse | AéroStructure",
    seo_meta: "Offre de stage PFE Ingénieur Calcul Structures Aéronautiques à Toulouse. Éléments finis, Nastran, composites. Gratification 1200-1600€/mois. Embauche CDI.",
    faq: [
      {
        question: "Les projets concernent-ils des programmes récents ?",
        answer: "Oui, les travaux portent sur les architectures d'avions décarbonés et l'allègement structural des fuselages de nouvelle génération."
      },
      {
        question: "Le télétravail est-il autorisé ?",
        answer: "Un à deux jours de télétravail par semaine sont autorisés après la prise en main des outils et licences de calcul."
      }
    ]
  },

  // =========================================================================
  // 9. 🚗 AUTOMOBILE : STAGE PFE VÉHICULE ÉLECTRIQUE (ID 7456)
  // =========================================================================
  {
    id: 7456,
    titre: "Stage PFE Ingénieur Validation Véhicule Électrique (H/F)",
    entreprise: "Mobilité Électrique Ingénierie",
    secteur: "Automobile / Mobilité",
    ville: "Guyancourt",
    type_contrat: "Stage",
    salaire: "1 200 – 1 700 € / mois",
    description: `Centre de R&D automobile francilien à Guyancourt (78), nous recrutons un(e) Stagiaire Ingénieur Validation Véhicule Électrique pour accompagner les essais sur chaînes de traction et batteries de puissance.

Missions et responsabilités :
- Préparer et instrumenter les campagnes d'essais sur bancs d'organes (moteur électrique, onduleur, pack batterie haute tension 800V).
- Dépouiller et analyser les mesures de puissance, d'échauffement thermique et de vieillissement des cellules sous MATLAB/Simulink.
- Diagnostiquer les anomalies de communication sur bus CAN / Automotive Ethernet.
- Rédiger les rapports techniques de validation et proposer des ajustements de calibration des calculateurs (BMS/VCU).

Profil recherché :
- Étudiant(e) en dernière année d'école d'ingénieur en génie électrique, mécatronique ou systèmes automobiles (ESTACA, Supélec, UTC, ENSEA).
- Connaissances pratiques en chaîne de traction électrique, MATLAB/Simulink et protocoles de bus CAN.
- Rigueur d'expérimentation, respect des consignes de sécurité haute tension et esprit d'équipe.

Conditions et avantages :
- Stage de fin d'études de 6 mois basé à Guyancourt (78 - Yvelines).
- Gratification : 1 200 à 1 700 € brut/mois + habilitation électrique véhicule financée + cantine sur site.`,
    competences: [
      "Validation véhicule électrique",
      "Batteries haute tension & BMS",
      "MATLAB & Simulink",
      "Bus CAN & Automotive Ethernet",
      "Bancs d'essais d'organes",
      "Sécurité électrique haute tension"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: false,
    source_name: "JobTeaser / Welcome to the Jungle",
    source_url: "https://www.welcometothejungle.com",
    slug: "offre-stage-pfe-ingenieur-validation-vehicule-electrique-guyancourt-15-octobre-2026",
    seo_title: "Stage PFE Validation Véhicule Électrique Guyancourt | Mobilité Tech",
    seo_meta: "Offre de stage PFE Ingénieur Validation Véhicule Électrique à Guyancourt (78). Batteries 800V, MATLAB/Simulink, bus CAN. Gratification 1200-1700€/mois.",
    faq: [
      {
        question: "L'habilitation électrique est-elle nécessaire avant le stage ?",
        answer: "Non, la formation et l'habilitation aux risques électriques véhicules (B2VL/BCL) sont intégralement financées à votre arrivée."
      },
      {
        question: "Le site est-il accessible depuis Paris ?",
        answer: "Des navettes privées relient régulièrement la gare de Saint-Quentin-en-Yvelines et le centre de recherche."
      }
    ]
  },

  // =========================================================================
  // 10. ⚡ ÉNERGIES RENOUVELABLES : STAGE PFE INGÉNIEUR ENR (ID 7457)
  // =========================================================================
  {
    id: 7457,
    titre: "Stage PFE Ingénieur Énergies Renouvelables (H/F)",
    entreprise: "Solaire & Éolien Développement",
    secteur: "Environnement / Énergie",
    ville: "Montpellier",
    type_contrat: "Stage",
    salaire: "1 100 – 1 500 € / mois",
    description: `Développeur indépendant de parcs solaires photovoltaïques et éoliens en région méditerranéenne, nous recrutons un(e) Stagiaire Ingénieur Études Énergies Renouvelables en PFE à Montpellier (34).

Missions et responsabilités :
- Réaliser les études de préfaisabilité technique et d'optimisation d'implantation de centrales solaires au sol et agrivoltaïques.
- Simuler la production électrique annuelle et le productible énergétique à l'aide des logiciels PVsyst et archelios.
- Analyser les contraintes de raccordement au réseau électrique Enedis/RTE et concevoir les schémas unifilaires préliminaires.
- Participer au montage des dossiers réglementaires de permis de construire et d'études d'impact paysager sous QGIS.

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur en énergie, génie électrique ou environnement (Polytech, INSA, Mines, Centrale).
- Maîtrise de PVsyst, de bases en SIG (QGIS) et d'Excel.
- Motivation pour la transition écologique, rigueur et aisance dans le travail pluridisciplinaire.

Conditions et avantages :
- Stage conventionné de 6 mois basé à Montpellier (34).
- Gratification : 1 100 à 1 500 € brut mensuel + tickets restaurant + embauche possible en tant qu'Ingénieur Études Junior.`,
    competences: [
      "Simulation solaire sous PVsyst",
      "Dimensionnement parcs photovoltaïques",
      "Système d'Information Géographique QGIS",
      "Raccordement réseau Enedis/RTE",
      "Dossiers de permis de construire EnR",
      "Transition énergétique"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: true,
    source_name: "LinkedIn / JobTeaser",
    source_url: "https://www.linkedin.com/jobs",
    slug: "offre-stage-pfe-ingenieur-energies-renouvelables-solaire-montpellier-15-octobre-2026",
    seo_title: "Stage PFE Ingénieur Solaire PVsyst Montpellier | EnR Développement",
    seo_meta: "Offre de stage PFE Ingénieur Énergies Renouvelables à Montpellier (34). Simulation PVsyst, parcs photovoltaïques, QGIS. Gratification 1100-1500€/mois.",
    faq: [
      {
        question: "Des visites de chantiers sont-elles prévues ?",
        answer: "Oui, des déplacements réguliers sur les centrales en construction dans l'Hérault et le Gard sont au programme."
      },
      {
        question: "Le télétravail est-il envisageable ?",
        answer: "L'accord d'entreprise prévoit deux jours de télétravail par semaine pour les stagiaires de fin d'études."
      }
    ]
  },

  // =========================================================================
  // 11. 🏗️ BTP : ALTERNANCE CONDUCTEUR DE TRAVAUX JUNIOR (ID 7458)
  // =========================================================================
  {
    id: 7458,
    titre: "Alternance Conducteur de Travaux Junior (H/F)",
    entreprise: "BTP Construction Ouest",
    secteur: "BTP / Construction",
    ville: "Rennes",
    type_contrat: "Alternance",
    salaire: "1 100 – 1 700 € / mois (selon barème légal)",
    description: `Entreprise générale de bâtiment de référence en Bretagne, nous recrutons un(e) Alternant(e) Conducteur(trice) de Travaux Junior sur 24 mois pour accompagner nos chantiers de logements collectifs et tertiaires à Rennes.

Missions et responsabilités :
- Assister le Conducteur de Travaux Principal dans le suivi quotidien de l'exécution des travaux et le respect du planning.
- Coordonner les entreprises de sous-traitance, veiller à la qualité d'exécution des ouvrages et effectuer les métrés de chantier.
- Animer les réunions de chantier hebdomadaires et rédiger les comptes-rendus d'avancement.
- Contrôler l'application stricte des mesures de sécurité, de port des EPI et de protection de la santé sur le chantier.

Profil recherché :
- Étudiant(e) préparant un BTS Bâtiment, BUT Génie Civil, Licence Pro ou Diplôme d'Ingénieur Travaux en alternance.
- Sens aigu du terrain, esprit d'équipe, autorité naturelle positive et capacité d'organisation.
- Permis B indispensable pour se déplacer sur les chantiers rennais.

Conditions et avantages :
- Contrat d'apprentissage de 2 ans basé à Rennes (35).
- Rémunération : 1 100 à 1 700 € brut mensuel selon grille légale + panier repas de chantier + véhicule de service partagé.`,
    competences: [
      "Conduite de travaux de bâtiment",
      "Coordination de sous-traitants",
      "Planification de chantier",
      "Métrés & Contrôle qualité",
      "Sécurité QSE sur chantier",
      "Permis B obligatoire"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: false,
    source_name: "Emploi-BTP / La Bonne Alternance",
    source_url: "https://www.emploi-btp.fr",
    slug: "offre-alternance-conducteur-travaux-junior-rennes-btp-15-octobre-2026",
    seo_title: "Alternance Conducteur de Travaux Junior Rennes (35) | BTP Ouest",
    seo_meta: "Offre d'alternance Conducteur de Travaux Junior en entreprise générale à Rennes sur 2 ans. Suivi de chantier, sécurité, métrés. Rémunération 1100-1700€/mois.",
    faq: [
      {
        question: "Les équipements de protection sont-ils fournis ?",
        answer: "Oui, un pack complet d'EPI personnalisés (chaussures de sécurité, casque, gants, parka haute visibilité) est remis dès le premier jour."
      },
      {
        question: "L'embauche en CDI est-elle possible à l'issue de l'apprentissage ?",
        answer: "La grande majorité de nos alternants en conduite de travaux reçoivent une proposition d'embauche en CDI à l'obtention de leur diplôme."
      }
    ]
  },

  // =========================================================================
  // 12. 🌡️ FLUIDES & CVC : STAGE PFE INGÉNIEUR CVC (ID 7459)
  // =========================================================================
  {
    id: 7459,
    titre: "Stage PFE Ingénieur Fluides et CVC Bâtiment (H/F)",
    entreprise: "BET Fluides & Énergie",
    secteur: "BTP / Génie Climatique",
    ville: "Paris",
    type_contrat: "Stage",
    salaire: "1 100 – 1 500 € / mois",
    description: `Bureau d'études techniques fluides et performance environnementale à Paris, nous recherchons un(e) Stagiaire PFE Ingénieur Fluides & CVC pour concevoir les réseaux de bâtiments durables.

Missions et responsabilités :
- Dimensionner les réseaux aérauliques (CTA, gaines de ventilation) et hydrauliques (chauffage urbain, eau glacée, plomberie sanitaire).
- Réaliser les bilans thermiques réglementaires et calculs de déperditions sous Pleiades ou Perrenoud.
- Modéliser les maquettes numériques BIM sous Autodesk Revit MEP et détecter les clashs spatiaux avec le gros œuvre.
- Rédiger les notices descriptives techniques (CCTP) et participer aux réunions de synthèse technique.

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur spécialisation génie climatique, thermique ou énergétique du bâtiment.
- Maîtrise de Revit MEP et des outils de calcul thermique réglementaire.
- Rigueur de modélisation, curiosité technique et esprit de synthèse.

Conditions et avantages :
- Stage conventionné de 6 mois basé à Paris (75).
- Gratification : 1 100 à 1 500 € brut par mois + tickets restaurant + prise en charge transports à 75 %.`,
    competences: [
      "Dimensionnement réseaux CVC & Plomberie",
      "Modélisation Revit MEP & BIM",
      "Bilans thermiques Pleiades / Perrenoud",
      "Rédaction de CCTP techniques",
      "Synthèse technique fluides",
      "Efficacité énergétique du bâtiment"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: true,
    source_name: "Emploi-BTP / LinkedIn",
    source_url: "https://www.emploi-btp.fr",
    slug: "offre-stage-pfe-ingenieur-fluides-cvc-revit-paris-15-octobre-2026",
    seo_title: "Stage PFE Ingénieur Fluides & CVC Revit Paris | BET Énergie",
    seo_meta: "Offre de stage PFE Ingénieur Fluides et CVC à Paris. Conception CVC, maquette Revit MEP, bilans thermiques. Gratification 1100-1500€/mois. Embauche CDI.",
    faq: [
      {
        question: "Le bureau d'études travaille-t-il sur des projets bois ?",
        answer: "Oui, nous concevons les installations techniques de nombreux bâtiments tertiaires innovants en structure bois bas-carbone."
      },
      {
        question: "Une embauche est-elle envisagée ?",
        answer: "Le stage de fin d'études est notre principal vivier de recrutement pour nos postes d'Ingénieurs Fluides Juniors."
      }
    ]
  },

  // =========================================================================
  // 13. 🥫 AGROALIMENTAIRE : STAGE PFE QUALITÉ (ID 7460)
  // =========================================================================
  {
    id: 7460,
    titre: "Stage PFE Qualité Agroalimentaire (H/F)",
    entreprise: "AgroQualité Ouest",
    secteur: "Agroalimentaire / Qualité",
    ville: "Angers",
    type_contrat: "Stage",
    salaire: "1 000 – 1 400 € / mois",
    description: `Site industriel agroalimentaire spécialisé dans la transformation et le conditionnement de produits laitiers et desserts végétaux à Angers, nous recrutons un(e) Stagiaire PFE Qualité & Sécurité Alimentaire.

Missions et responsabilités :
- Réviser et mettre à jour le plan de maîtrise sanitaire (PMS) et l'analyse des dangers selon la méthode HACCP.
- Préparer les audits de renouvellement des certifications internationales IFS Food et BRC v9.
- Analyser les dérives qualité, piloter le traitement des non-conformités et animer les démarches de résolution de problèmes 5M avec les équipes de production.
- Suivre les plans de contrôle microbiologique et participer à la sensibilisation des opérateurs aux bonnes pratiques d'hygiène.

Profil recherché :
- Étudiant(e) en dernière année d'école d'Ingénieur Agroalimentaire ou Master 2 Management de la Qualité (Agrocampus, Oniris, UniLaSalle).
- Connaissance approfondie des référentiels IFS, BRC et de la méthode HACCP.
- Rigueur d'analyse, sens de la pédagogie et bon relationnel d'atelier.

Conditions et avantages :
- Stage de 6 mois basé à Angers (49 - Maine-et-Loire).
- Gratification : 1 000 à 1 400 € brut mensuel + cantine d'entreprise + accès aux produits de l'usine.`,
    competences: [
      "Méthode HACCP & Plan de maîtrise sanitaire",
      "Référentiels IFS Food & BRC",
      "Audits qualité internes",
      "Gestion des non-conformités",
      "Microbiologie alimentaire",
      "Amélioration continue en usine"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: false,
    source_name: "JobTeaser / Welcome to the Jungle",
    source_url: "https://www.jobteaser.com",
    slug: "offre-stage-pfe-qualite-agroalimentaire-haccp-ifs-angers-15-octobre-2026",
    seo_title: "Stage PFE Qualité Agroalimentaire IFS HACCP Angers | AgroQualité",
    seo_meta: "Offre de stage PFE Qualité Agroalimentaire à Angers (49). Révision HACCP, préparation audits IFS/BRC, non-conformités. Gratification 1000-1400€/mois.",
    faq: [
      {
        question: "Les horaires sont-ils réguliers ?",
        answer: "Le stage s'effectue en horaires de journée réguliers avec quelques observations ponctuelles lors des changements d'équipes de production."
      },
      {
        question: "Le site est-il certifié bio ?",
        answer: "Oui, une partie de nos lignes de fabrication est certifiée agriculture biologique et filière équitable."
      }
    ]
  },

  // =========================================================================
  // 14. 💊 PHARMA : STAGE PFE PROCÉDÉS PHARMACEUTIQUES (ID 7461)
  // =========================================================================
  {
    id: 7461,
    titre: "Stage PFE Ingénieur Procédés Pharmaceutiques (H/F)",
    entreprise: "PharmaBio Solutions",
    secteur: "Chimie / Pharmacie",
    ville: "Lyon",
    type_contrat: "Stage",
    salaire: "1 200 – 1 600 € / mois",
    description: `Site de bioproduction pharmaceutique stérile certifié BPF à Lyon (69), PharmaBio Solutions recrute un(e) Stagiaire Ingénieur Génie des Procédés Pharmaceutiques (6 mois).

Missions et responsabilités :
- Optimiser les étapes de formulation, de filtration stérilisante et de répartition aseptique de médicaments injectables.
- Rédiger les protocoles et rapports de qualification/validation de procédés (PPV - Process Performance Validation) selon les Bonnes Pratiques de Fabrication (BPF).
- Analyser les paramètres critiques de procédé (CPP) et attributs critiques de qualité (CQA) par plans d'expériences statistiques (DoE).
- Participer aux investigations techniques en cas de déviations de production et proposer des actions CAPA adaptées.

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur en Génie des Procédés, Biotechnologies ou étudiant(e) en Pharmacie industrielle.
- Connaissance solide de l'environnement réglementaire pharmaceutique (BPF/GMP, Annexe 1, FDA).
- Rigueur scientifique extrême, esprit d'analyse et bon niveau d'anglais technique.

Conditions et avantages :
- Stage de 6 mois basé à Lyon (69).
- Rémunération : 1 200 à 1 600 € brut mensuel selon profil + mutuelle d'entreprise + restaurant d'entreprise.`,
    competences: [
      "Génie des procédés pharmaceutiques",
      "Validation de procédés (PPV/BPF)",
      "Plans d'expériences (DoE)",
      "Répartition aseptique & Stérilité",
      "Traitement des déviations & CAPA",
      "Anglais pharmaceutique"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: false,
    source_name: "JobTeaser / LinkedIn",
    source_url: "https://www.jobteaser.com",
    slug: "offre-stage-pfe-ingenieur-procedes-pharmaceutiques-lyon-15-octobre-2026",
    seo_title: "Stage PFE Ingénieur Procédés Pharmaceutiques BPF Lyon | PharmaBio",
    seo_meta: "Offre de stage PFE Génie des Procédés Pharmaceutiques à Lyon. Validation PPV, BPF, bioproduction stérile. Gratification 1200-1600€/mois. Embauche possible.",
    faq: [
      {
        question: "Une tenue de salle blanche est-elle exigée ?",
        answer: "Oui, le travail en zone à atmosphère contrôlée (ZAC) requiert le port d'une combinaison stérile intégrale et le respect des protocoles d'habillage."
      },
      {
        question: "Les étudiants en pharmacie filière industrie sont-ils éligibles ?",
        answer: "Absolument, le stage est parfaitement adapté pour valider le stage de 6 mois de pratique professionnelle en vue de la thèse d'exercice."
      }
    ]
  },

  // =========================================================================
  // 15. 🏥 SANTÉ : STAGE PFA GESTION HOSPITALIÈRE (ID 7462)
  // =========================================================================
  {
    id: 7462,
    titre: "Stage PFA Gestion et Performance Hospitalière (H/F)",
    entreprise: "Santé & Performance Hospitalière",
    secteur: "Santé / Management Hospitalier",
    ville: "Strasbourg",
    type_contrat: "Stage",
    salaire: "700 – 1 000 € / mois",
    description: `Au sein de la direction de la stratégie et de la performance d'un groupe hospitalier à Strasbourg, vous réaliserez un stage PFA de 4 mois dédié à l'optimisation des parcours de soins et à la gestion des flux de patients.

Missions et responsabilités :
- Cartographier et analyser les parcours de prise en charge des patients aux urgences et en hospitalisation de jour.
- Construire des tableaux de bord dynamiques d'activité et d'indicateurs de performance (durée moyenne de séjour, taux d'occupation des lits).
- Participer à des ateliers de travail pluridisciplinaires avec les cadres de santé et médecins chefs de service.
- Rédiger des recommandations opérationnelles pour réduire les temps d'attente et fluidifier les sorties d'hospitalisation.

Profil recherché :
- Étudiant(e) en Master 1 ou 2 en Management des Établissements de Santé, Ingénierie de la Santé ou École de Commerce.
- Maîtrise avancée d'Excel et de l'analyse de données chiffrées.
- Qualités d'écoute, diplomatie et intérêt marqué pour le service public hospitalier.

Conditions et avantages :
- Stage de 4 mois conventionné basé à Strasbourg (67).
- Gratification : 700 à 1 000 € net mensuel + self d'entreprise + prise en charge des transports à 75 %.`,
    competences: [
      "Management de la performance hospitalière",
      "Analyse des parcours de soins",
      "Indicateurs d'activité (DMS, lits)",
      "Tableaux de bord Excel / Power BI",
      "Dialogue soignant & Administratif",
      "Sens du service public de santé"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: false,
    source_name: "Stage.fr / France Travail",
    source_url: "https://www.stage.fr",
    slug: "offre-stage-pfa-gestion-performance-hospitaliere-strasbourg-15-octobre-2026",
    seo_title: "Stage PFA Gestion & Performance Hospitalière Strasbourg | Santé",
    seo_meta: "Offre de stage PFA en Gestion et Performance Hospitalière à Strasbourg (67). Analyse flux patients, DMS, tableaux de bord. Gratification 700-1000€/mois.",
    faq: [
      {
        question: "Le stage prépare-t-il aux concours de direction hospitalière ?",
        answer: "Oui, cette immersion pratique apporte une excellente maîtrise des enjeux de terrain pour préparer les concours de l'EHESP (DH/D3S)."
      },
      {
        question: "Les étudiants ingénieurs peuvent-ils postuler ?",
        answer: "Tout à fait, les profils en génie industriel appliqués à la santé sont très recherchés pour la gestion des flux."
      }
    ]
  },

  // =========================================================================
  // 16. 📦 LOGISTIQUE : ALTERNANCE GESTIONNAIRE SUPPLY CHAIN (ID 7463)
  // =========================================================================
  {
    id: 7463,
    titre: "Alternance Gestionnaire Supply Chain F/H",
    entreprise: "Logistique & Supply Chain Sud",
    secteur: "Logistique / Supply Chain",
    ville: "Marseille",
    type_contrat: "Alternance",
    salaire: "1 000 – 1 600 € / mois (selon barème légal)",
    description: `Plateforme logistique multimodale de distribution à Marseille, nous recrutons un(e) Alternant(e) Gestionnaire Supply Chain sur 12 à 24 mois.

Missions et responsabilités :
- Assurer le suivi quotidien des réapprovisionnements auprès des fournisseurs européens et locaux.
- Planifier les flux d'entrées et de sorties de marchandises dans l'ERP SAP et le logiciel de gestion d'entrepôt (WMS).
- Coordonner les créneaux de chargement et déchargement avec les transporteurs routiers et maritimes.
- Calculer et analyser les indicateurs de performance logistique : taux de service (OTIF), rotation des stocks et coûts de fret.

Profil recherché :
- Étudiant(e) préparant une Licence Pro ou un Master en Logistique, Supply Chain ou Gestion des Opérations.
- Maîtrise d'Excel (rechercheV, TCD), bases de SAP ou WMS appréciées.
- Réactivité opérationnelle, rigueur d'organisation et bon relationnel.

Conditions et avantages :
- Contrat d'apprentissage de 12 à 24 mois basé à Marseille (13).
- Rémunération : 1 000 à 1 600 € brut mensuel selon grille conventionnelle + tickets restaurant + mutuelle d'entreprise.`,
    competences: [
      "Gestion des approvisionnements",
      "Planification des flux logistiques",
      "Suivi des indicateurs de service (OTIF)",
      "Logiciels ERP SAP & WMS",
      "Maîtrise d'Excel opérationnel",
      "Coordination des transporteurs"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: false,
    source_name: "La Bonne Alternance / Welcome to the Jungle",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-gestionnaire-supply-chain-marseille-15-octobre-2026",
    seo_title: "Alternance Gestionnaire Supply Chain Marseille (13) | Logistique",
    seo_meta: "Offre d'alternance Gestionnaire Supply Chain à Marseille sur 1 à 2 ans. Approvisionnements, ERP SAP, suivi transporteurs. Rémunération 1000-1600€/mois.",
    faq: [
      {
        question: "L'entrepôt est-il automatisé ?",
        answer: "Une partie de la préparation de commandes s'appuie sur des convoyeurs motorisés et du guidage vocal."
      },
      {
        question: "L'anglais est-il utilisé ?",
        answer: "L'anglais est requis par email pour les échanges avec les fournisseurs internationaux réguliers."
      }
    ]
  },

  // =========================================================================
  // 17. 🚚 TRANSPORT : STAGE PFA OPTIMISATION DE TOURNÉES (ID 7464)
  // =========================================================================
  {
    id: 7464,
    titre: "Stage PFA Optimisation de Tournées de Transport (H/F)",
    entreprise: "Fret & Logistique Rhône-Alpes",
    secteur: "Transport / Logistique",
    ville: "Saint-Quentin-Fallavier",
    type_contrat: "Stage",
    salaire: "800 – 1 100 € / mois",
    description: `Opérateur régional de transport et de messagerie express basé sur la plateforme logistique de Saint-Quentin-Fallavier (38), nous recrutons un(e) Stagiaire PFA Chargé(e) d'Optimisation de Tournées (3 à 4 mois).

Missions et responsabilités :
- Auditer l'organisation actuelle des 35 tournées de distribution quotidiennes de colis et palettes en région Auvergne-Rhône-Alpes.
- Tester et paramétrer des logiciels spécialisés de transport (TMS / Route Optimization) pour réduire les kilomètres parcourus et les émissions de CO2.
- Analyser les contraintes de livraison clients (créneaux horaires stricts, accès poids lourds, zones à faibles émissions ZFE).
- Formuler des propositions concrètes d'optimisation d'itinéraires et mesurer les gains économiques et écologiques associés.

Profil recherché :
- Étudiant(e) en Bac+4 ou Bac+5 en Transport, Logistique ou Génie Industriel.
- Bonne maîtrise d'Excel, sensibilité à l'analyse de données géographiques (SIG).
- Esprit pragmatique, curiosité pour le terrain et force de proposition.

Conditions et avantages :
- Stage conventionné de 3 à 4 mois basé à Saint-Quentin-Fallavier (38).
- Gratification : 800 à 1 100 € brut mensuel + indemnités de repas + tutorat par le directeur d'exploitation.`,
    competences: [
      "Optimisation de tournées de livraison",
      "Logiciels TMS & Algorithmes de routage",
      "Gestion des contraintes ZFE urbaines",
      "Analyse de rentabilité kilométrique",
      "Bilan d'émissions de CO2 transport",
      "Maîtrise d'Excel avancé"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: false,
    source_name: "Stage.fr / JobTeaser",
    source_url: "https://www.stage.fr",
    slug: "offre-stage-pfa-optimisation-tournees-transport-saint-quentin-fallavier-15-octobre-2026",
    seo_title: "Stage PFA Optimisation Tournées Transport St-Quentin-Fallavier | Fret",
    seo_meta: "Offre de stage PFA Optimisation de Tournées de Transport à Saint-Quentin-Fallavier (38). TMS, réduction CO2, ZFE. Gratification 800-1100€/mois.",
    faq: [
      {
        question: "Un véhicule personnel est-il nécessaire ?",
        answer: "Le site est accessible en transports en commun depuis Lyon via le train régional TER et les lignes de bus de la zone logistique."
      },
      {
        question: "Ce stage permet-il une poursuite d'études en alternance ?",
        answer: "Oui, un contrat d'apprentissage pour l'année de Master 2 pourra être proposé aux stagiaires investis."
      }
    ]
  },

  // =========================================================================
  // 18. 🛒 COMMERCE : ALTERNANCE MANAGER DE RAYON JUNIOR (ID 7465)
  // =========================================================================
  {
    id: 7465,
    titre: "Alternance Manager de Rayon Junior (H/F)",
    entreprise: "HyperDistribution Grand Est",
    secteur: "Commerce / Distribution",
    ville: "Nancy",
    type_contrat: "Alternance",
    salaire: "1 000 – 1 600 € / mois (selon barème légal)",
    description: `Grande surface commerciale moderne à Nancy, nous recrutons un(e) Alternant(e) Manager de Rayon Junior pour se former à la gestion complète d'un univers commercial (12 à 24 mois).

Missions et responsabilités :
- Piloter l'activité commerciale d'un rayon : commandes, approvisionnement, mise en rayon matinale et merchandising.
- Suivre les indicateurs clés : chiffre d'affaires, marge brute, casse et gestion des ruptures de stock.
- Animer et accompagner une équipe de 4 à 6 employés commerciaux au quotidien.
- Accueillir, conseiller et fidéliser les clients au sein du magasin.

Profil recherché :
- Étudiant(e) préparant un BTS MCO, BUT TC, Licence Pro ou Master en Commerce / Distribution.
- Goût pour le commerce de terrain, sens aigu du service client, dynamisme et rigueur.
- Disponibilité pour les prises de poste matinales.

Conditions et avantages :
- Contrat d'apprentissage de 1 à 2 ans basé à Nancy (54).
- Salaire : 1 000 à 1 600 € brut par mois selon grille légale + remise collaborateur sur les achats + primes de magasin.`,
    competences: [
      "Gestion commerciale de rayon",
      "Merchandising & Théâtralisation",
      "Gestion des stocks & Commandes",
      "Suivi des marges & Chiffre d'affaires",
      "Animation d'équipe de vente",
      "Service & Relation client"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: false,
    source_name: "1jeune1solution / France Travail",
    source_url: "https://www.1jeune1solution.gouv.fr",
    slug: "offre-alternance-manager-rayon-junior-nancy-grande-distribution-15-octobre-2026",
    seo_title: "Alternance Manager de Rayon Junior Nancy (54) | Distribution",
    seo_meta: "Offre d'alternance Manager de Rayon Junior en grande surface à Nancy. Gestion de rayon, merchandising, stocks. Rémunération selon barème 1000-1600€/mois.",
    faq: [
      {
        question: "Le travail le samedi est-il compris ?",
        answer: "Oui, le samedi étant un jour clé de fréquentation, la présence en magasin fait partie de la formation avec un jour de repos en semaine."
      },
      {
        question: "Quelles sont les opportunités à la sortie ?",
        answer: "Le cursus prépare à une embauche directe en CDI en tant que Chef de Rayon ou Manager de Secteur."
      }
    ]
  },

  // =========================================================================
  // 19. 🍽️ RESTAURATION : ALTERNANCE ASSISTANT MANAGER RESTAURATION (ID 7466)
  // =========================================================================
  {
    id: 7466,
    titre: "Alternance Assistant Manager en Restauration (H/F)",
    entreprise: "Hôtellerie & Restauration Riviera",
    secteur: "Hôtellerie / Restauration",
    ville: "Nice",
    type_contrat: "Alternance",
    salaire: "1 000 – 1 500 € / mois (selon barème légal)",
    description: `Établissement hôtelier 4 étoiles et restaurant bistronomique sur la promenade des Anglais à Nice, nous recrutons un(e) Alternant(e) Assistant(e) Manager en Restauration sur 12 à 24 mois.

Missions et responsabilités :
- Participer à l'organisation et au bon déroulement du service en salle lors des petits-déjeuners, déjeuners et dîners.
- Élaborer les plannings du personnel de salle, gérer les réservations et accueillir la clientèle internationale.
- Suivre les ratios de coûts matières (food & beverage cost) et gérer les stocks de boissons et vins fins.
- Veiller au strict respect des normes d'hygiène et de sécurité alimentaire HACCP.

Profil recherché :
- Étudiant(e) préparant un BTS Management en Hôtellerie-Restauration (MHR option A ou B) ou Licence Pro.
- Excellente présentation, sens du service haut de gamme, réactivité et esprit d'équipe.
- Bon niveau d'anglais conversationnel indispensable.

Conditions et avantages :
- Contrat d'apprentissage de 1 ou 2 ans basé à Nice (06).
- Rémunération légale de 1 000 à 1 500 € brut mensuel + pourboires + repas fournis + blanchisserie de la tenue.`,
    competences: [
      "Management de salle de restaurant",
      "Accueil clientèle internationale",
      "Gestion des réservations & Plannings",
      "Suivi des coûts matières F&B",
      "Normes d'hygiène HACCP",
      "Anglais hôtelier courant"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: false,
    source_name: "La Bonne Alternance / Hellowork",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-assistant-manager-restauration-nice-riviera-15-octobre-2026",
    seo_title: "Alternance Assistant Manager Restauration Nice (06) | Riviera",
    seo_meta: "Offre d'alternance Assistant Manager en Restauration à Nice. Établissement 4 étoiles, service en salle, HACCP, anglais. Rémunération 1000-1500€/mois.",
    faq: [
      {
        question: "Les plannings prévoient-ils des coupures ?",
        answer: "Le service est organisé en services continus ou avec coupure selon le roulement de l'équipe de salle."
      },
      {
        question: "Une aide au logement est-elle possible en saison ?",
        answer: "L'établissement dispose de solutions d'hébergement temporaire partenaires pour faciliter l'installation."
      }
    ]
  },

  // =========================================================================
  // 20. 🏠 IMMOBILIER : ALTERNANCE NÉGOCIATEUR IMMOBILIER (ID 7467)
  // =========================================================================
  {
    id: 7467,
    titre: "Alternance Négociateur Immobilier (H/F)",
    entreprise: "Réseau Immobilier Méditerranée",
    secteur: "Immobilier",
    ville: "Montpellier",
    type_contrat: "Alternance",
    salaire: "1 000 – 1 600 € / mois + primes sur ventes",
    description: `Agence immobilière montpelliéraine en plein essor, nous recrutons un(e) Alternant(e) Négociateur(trice) Immobilier sur 12 à 24 mois pour accompagner nos transactions résidentielles.

Missions et responsabilités :
- Participer à la prospection de nouveaux biens et mandats de vente (pige téléphonique, prospection terrain, réseaux sociaux).
- Estimer la valeur marchande des appartements et maisons selon les données de marché locales.
- Organiser et conduire les visites avec les acquéreurs potentiels et recueillir les offres d'achat.
- Rédiger les annonces immobilières attractives avec reportage photo et visite virtuelle.
- Suivre les dossiers de vente jusqu'à la signature de l'acte authentique chez le notaire.

Profil recherché :
- Étudiant(e) préparant un BTS Professions Immobilières, une Licence Pro ou une École de Commerce.
- Tempérament commercial prononcé, excellent sens du contact humain, dynamisme et persévérance.
- Permis B indispensable pour les déplacements en clientèle.

Conditions et avantages :
- Contrat d'apprentissage de 1 à 2 ans basé à Montpellier (34).
- Rémunération fixe légale (1 000 à 1 600 € brut/mois) + commissions motivantes sur chaque vente conclue.`,
    competences: [
      "Négociation immobilière",
      "Prospection de mandats de vente",
      "Estimation de biens immobiliers",
      "Conduite de visites d'achat",
      "Rédaction d'annonces & Photos",
      "Permis B obligatoire"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: false,
    source_name: "Hellowork / 1jeune1solution",
    source_url: "https://www.hellowork.com",
    slug: "offre-alternance-negociateur-immobilier-montpellier-15-octobre-2026",
    seo_title: "Alternance Négociateur Immobilier Montpellier | Réseau Méditerranée",
    seo_meta: "Offre d'alternance Négociateur Immobilier à Montpellier (34) sur 1-2 ans. Prospection, estimations, visites, commissions sur ventes. Rémunération 1000-1600€/mois.",
    faq: [
      {
        question: "Les commissions sont-elles cumulables avec le salaire d'alternance ?",
        answer: "Oui, les alternants perçoivent un pourcentage de commission sur leurs mandats vendus en plus de leur salaire légal garanti."
      },
      {
        question: "Une voiture de fonction est-elle attribuée ?",
        answer: "Des véhicules d'agence sont mis à disposition pour les rendez-vous d'estimations et de visites de biens."
      }
    ]
  },

  // =========================================================================
  // 21. 📰 MÉDIAS : ALTERNANCE JOURNALISTE / RÉDACTION WEB (ID 7468)
  // =========================================================================
  {
    id: 7468,
    titre: "Alternance Journaliste / Assistant Rédaction Web (H/F)",
    entreprise: "Bretagne Média Web",
    secteur: "Média / Journalisme",
    ville: "Rennes",
    type_contrat: "Alternance",
    salaire: "1 000 – 1 500 € / mois (selon barème légal)",
    description: `Média d'actualités régionales bretonnes en ligne et plateforme vidéo, Bretagne Média Web recrute un(e) Alternant(e) Journaliste / Rédacteur Web sur 12 à 24 mois à Rennes.

Missions et responsabilités :
- Rédiger des articles d'actualité locale, reportages de terrain, interviews et portraits économiques.
- Réaliser le fact-checking et la vérification des sources d'information.
- Monter des formats vidéo courts et stories percutantes pour TikTok et Instagram.
- Optimiser le référencement naturel (SEO) des articles pour Google News et Google Discover.

Profil recherché :
- Étudiant(e) en école de journalisme reconnue ou Master d'Information et Communication.
- Excellente plume, orthographe irréprochable, curiosité aiguisée et rigueur déontologique.
- Maîtrise des CMS (WordPress) et outils de montage vidéo mobile (CapCut, Premiere).

Conditions et avantages :
- Contrat d'apprentissage de 1 à 2 ans basé à Rennes (35).
- Rémunération légale : 1 000 à 1 500 € brut mensuel + carte de presse stagiaire après délai légal + mutuelle.`,
    competences: [
      "Journalisme web & Enquêtes de terrain",
      "Écriture journalistique & Orthographe",
      "SEO éditorial & Google News",
      "Montage vidéo réseaux sociaux",
      "Vérification des sources d'information",
      "CMS WordPress"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: true,
    source_name: "La Bonne Alternance / LinkedIn",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-journaliste-redaction-web-rennes-bretagne-media-15-octobre-2026",
    seo_title: "Alternance Journaliste Rédaction Web Rennes | Bretagne Média",
    seo_meta: "Offre d'alternance Journaliste Web à Rennes sur 1-2 ans. Rédaction d'articles, reportages, formats vidéo réseaux sociaux. Rémunération 1000-1500€/mois.",
    faq: [
      {
        question: "Des déplacements sur le terrain sont-ils prévus ?",
        answer: "Oui, des reportages réguliers sur l'ensemble du département d'Ille-et-Vilaine sont confiés à l'alternant."
      },
      {
        question: "L'alternance permet-elle d'obtenir la carte de presse ?",
        answer: "Oui, la convention d'apprentissage en entreprise de presse permet d'effectuer les démarches auprès de la CCIJP."
      }
    ]
  },

  // =========================================================================
  // 22. ⚖️ DROIT : STAGE PFA JURISTE DROIT DES AFFAIRES (ID 7469)
  // =========================================================================
  {
    id: 7469,
    titre: "Stage PFA Juriste Droit des Affaires (H/F)",
    entreprise: "Juristes & Affaires Conseil",
    secteur: "Juridique / Droit",
    ville: "Paris",
    type_contrat: "Stage",
    salaire: "900 – 1 400 € / mois",
    description: `Direction juridique d'un groupe de services aux entreprises à Paris, nous recherchons un(e) Stagiaire PFA Juriste Droit des Affaires pour un stage conventionné de 4 mois.

Missions et responsabilités :
- Analyser et relire des contrats commerciaux français et internationaux (prestations de services, NDA, CGV/CGA, partenariats).
- Réaliser des recherches documentaires et rédiger des notes de synthèse sur des problématiques juridiques complexes (RGPD, concurrence, droit des sociétés).
- Participer au secrétariat juridique des sociétés du groupe (PV de conseils, assemblées générales).
- Assurer la veille législative et réglementaire continue.

Profil recherché :
- Étudiant(e) en Master 1 ou Master 2 en Droit des Affaires, Droit des Contrats ou DJCE.
- Rigueur d'analyse, excellentes qualités rédactionnelles et esprit de synthèse.
- Bon niveau d'anglais juridique apprécié pour la relecture de contrats en anglais.

Conditions et avantages :
- Stage conventionné de 4 mois basé à Paris (75).
- Gratification : 900 à 1 400 € brut par mois selon niveau d'études + tickets restaurant + prise en charge du pass Navigo à 75 %.`,
    competences: [
      "Droit des contrats commerciaux",
      "Recherches juridiques approfondies",
      "Secrétariat juridique des sociétés",
      "Conformité réglementaire & RGPD",
      "Rédaction de notes de synthèse",
      "Anglais juridique des affaires"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: true,
    source_name: "JobTeaser / LinkedIn",
    source_url: "https://www.jobteaser.com",
    slug: "offre-stage-pfa-juriste-droit-affaires-paris-15-octobre-2026",
    seo_title: "Stage PFA Juriste Droit des Affaires Paris | Juristes & Affaires",
    seo_meta: "Offre de stage PFA Juriste Droit des Affaires à Paris (75). Contrats commerciaux, droit des sociétés, RGPD. Gratification 900-1400€/mois. Télétravail partiel.",
    faq: [
      {
        question: "Ce stage est-il adapté avant l'école d'avocats (CRFPA) ?",
        answer: "Tout à fait, ce stage apporte une vision concrète de la pratique contractuelle d'entreprise très valorisée pour les juristes et futurs avocats."
      },
      {
        question: "Du télétravail est-il possible ?",
        answer: "Oui, un jour de télétravail par semaine est accordé après la période d'intégration initiale."
      }
    ]
  },

  // =========================================================================
  // 23. 🎓 FORMATION : ALTERNANCE CHARGÉ DE FORMATION (ID 7470)
  // =========================================================================
  {
    id: 7470,
    titre: "Alternance Chargé de Formation Professionnelle F/H",
    entreprise: "ProFormation Hauts-de-France",
    secteur: "Éducation / Formation",
    ville: "Lille",
    type_contrat: "Alternance",
    salaire: "1 000 – 1 500 € / mois (selon barème légal)",
    description: `Organisme de formation professionnelle certifié Qualiopi à Lille, nous recrutons un(e) Alternant(e) Chargé(e) de Formation sur 12 mois pour accompagner l'ingénierie et le déploiement de nos parcours pédagogiques.

Missions et responsabilités :
- Contribuer à la conception des parcours pédagogiques pour adultes (e-learning, présentiel, blended learning).
- Gérer le suivi administratif et logistique des sessions de formation : convocations, émargements, attestations de fin de formation.
- Monter les dossiers de financement auprès des OPCO et de France Travail.
- Participer à l'animation de modules d'initiation et évaluer la satisfaction des stagiaires.

Profil recherché :
- Étudiant(e) préparant une Licence ou un Master en Sciences de l'Éducation, Ingénierie Pédagogique ou Ressources Humaines.
- Aisance relationnelle, pédagogie, méthode, rigueur administrative et respect des critères Qualiopi.

Conditions et avantages :
- Contrat d'apprentissage de 12 mois basé à Lille (59).
- Rémunération : 1 000 à 1 500 € brut mensuel selon grille légale + tickets restaurant + mutuelle d'entreprise.`,
    competences: [
      "Ingénierie de formation pour adultes",
      "Certification Qualiopi",
      "Gestion administrative des sessions",
      "Montage de dossiers OPCO & CPF",
      "Pédagogie & Outils e-learning",
      "Relation apprenants & Entreprises"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: true,
    source_name: "France Travail / 1jeune1solution",
    source_url: "https://candidat.francetravail.fr",
    slug: "offre-alternance-charge-formation-professionnelle-lille-15-octobre-2026",
    seo_title: "Alternance Chargé de Formation Qualiopi Lille | ProFormation",
    seo_meta: "Offre d'alternance Chargé(e) de Formation Professionnelle à Lille (59) sur 1 an. Ingénierie pédagogique, Qualiopi, OPCO. Rémunération 1000-1500€/mois.",
    faq: [
      {
        question: "L'organisme prépare-t-il aux outils digitaux ?",
        answer: "Oui, vous serez formé(e) aux plateformes LMS modernes (Moodle, 360Learning) et aux outils de création de modules interactifs."
      },
      {
        question: "Une embauche en CDI est-elle possible ?",
        answer: "Oui, la croissance de nos activités conduit régulièrement à pérenniser nos alternants en tant que coordinateurs pédagogiques."
      }
    ]
  },

  // =========================================================================
  // 24. 🌍 RSE : STAGE PFE CHARGÉ DE MISSION RSE & BILAN CARBONE (ID 7471)
  // =========================================================================
  {
    id: 7471,
    titre: "Stage PFE Chargé de Mission RSE et Bilan Carbone (H/F)",
    entreprise: "ÉcoBilan & Stratégie RSE",
    secteur: "Environnement / RSE",
    ville: "Grenoble",
    type_contrat: "Stage",
    salaire: "1 000 – 1 500 € / mois",
    description: `Cabinet de conseil en transition écologique et durabilité d'entreprise à Grenoble, nous recrutons un(e) Stagiaire PFE Chargé(e) de Mission RSE et Bilan Carbone (6 mois).

Missions et responsabilités :
- Réaliser les bilans d'émissions de gaz à effet de serre (BEGES) selon la méthodologie Bilan Carbone® de l'ABC (Scopes 1, 2 et 3).
- Collecter et fiabiliser les données d'activités (énergie, fret, achats de biens et services, déplacements professionnels) auprès des directions métiers.
- Co-construire des trajectoires de décarbonation alignées sur les standards internationaux (SBTi) et la directive CSRD.
- Animer des ateliers de sensibilisation pour les collaborateurs (Fresque du Climat).

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur ou Master 2 en Environnement, Développement Durable ou Énergie.
- Maîtrise des méthodologies de comptabilité carbone (Bilan Carbone®, GHG Protocol) et d'Excel.
- Pédagogie, dynamisme, conviction écologique et aisance de restitution orale.

Conditions et avantages :
- Stage de fin d'études conventionné de 6 mois basé à Grenoble (38).
- Gratification : 1 000 à 1 500 € brut mensuel + tickets restaurant + opportunités d'embauche directe en tant que Consultant RSE Junior.`,
    competences: [
      "Méthodologie Bilan Carbone® (Scopes 1, 2, 3)",
      "Comptabilité carbone & GHG Protocol",
      "Directive européenne CSRD",
      "Trajectoires de décarbonation SBTi",
      "Animation d'ateliers Fresque du Climat",
      "Analyse de données environnementales"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: true,
    source_name: "Welcome to the Jungle / JobTeaser",
    source_url: "https://www.welcometothejungle.com",
    slug: "offre-stage-pfe-rse-bilan-carbone-csrd-grenoble-15-octobre-2026",
    seo_title: "Stage PFE Chargé de Mission RSE & Bilan Carbone Grenoble | ÉcoBilan",
    seo_meta: "Offre de stage PFE Bilan Carbone® et RSE à Grenoble (38). Scopes 1-2-3, CSRD, stratégie bas-carbone. Gratification 1000-1500€/mois. Embauche CDI.",
    faq: [
      {
        question: "La formation Bilan Carbone® est-elle assurée ?",
        answer: "Oui, le cabinet finance la formation certifiante officielle de l'Association Bilan Carbone (ABC) au stagiaire."
      },
      {
        question: "Le télétravail est-il proposé ?",
        answer: "Le télétravail est autorisé à raison de deux jours par semaine avec mise à disposition de matériel informatique complet."
      }
    ]
  },

  // =========================================================================
  // 25. 🍇 VITICULTURE : ALTERNANCE TECHNICIEN VITICOLE (ID 7472)
  // =========================================================================
  {
    id: 7472,
    titre: "Alternance Technicien Viticole (H/F)",
    entreprise: "Vignobles & Domaines de Bourgogne",
    secteur: "Agriculture / Viticulture",
    ville: "Beaune",
    type_contrat: "Alternance",
    salaire: "1 000 – 1 500 € / mois (selon barème légal)",
    description: `Propriété viticole renommée de la Côte d'Or produisant des grands vins de Bourgogne à Beaune, nous recrutons un(e) Alternant(e) Technicien(ne) Viticole sur 12 à 24 mois.

Missions et responsabilités :
- Participer à tous les travaux manuels et mécanisés de la vigne : taille d'hiver, tirage des bois, palissage, ébourgeonnage et rognage.
- Assurer le suivi agronomique et sanitaire des parcelles en viticulture biologique et biodynamique.
- Participer activement à la période des vendanges manuelles et apporter son soutien aux opérations de vinification en cuverie.
- Entretenir le matériel viticole et les tracteurs enjambeurs.

Profil recherché :
- Étudiant(e) préparant un BTSA Viticulture-Œnologie, une Licence Pro ou un BPREA.
- Passion pour la vigne, goût du travail en extérieur par tous les temps et sens de l'observation.
- Permis B obligatoire ; le certiphyto est apprécié.

Conditions et avantages :
- Contrat d'apprentissage de 1 ou 2 ans basé à Beaune (21).
- Rémunération : 1 000 à 1 500 € brut mensuel selon grille légale + panier repas + logement possible pendant les vendanges.`,
    competences: [
      "Travaux manuels de la vigne & Taille",
      "Viticulture biologique & Biodynamie",
      "Suivi sanitaire des parcelles",
      "Vinification & Opérations de cuverie",
      "Conduite tracteur enjambeur",
      "Permis B obligatoire"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: false,
    source_name: "La Bonne Alternance / France Travail",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-technicien-viticole-domaine-beaune-15-octobre-2026",
    seo_title: "Alternance Technicien Viticole Beaune (21) | Domaines de Bourgogne",
    seo_meta: "Offre d'alternance Technicien Viticole à Beaune (21) sur 1-2 ans. Vigne bio, taille, vendanges, cuverie. Rémunération selon barème légal 1000-1500€/mois.",
    faq: [
      {
        question: "L'alternance aborde-t-elle la partie cave et vinification ?",
        answer: "Oui, la formation offre une polyvalence complète entre les travaux viticoles à la parcelle et les vinifications en cuverie."
      },
      {
        question: "Quelles sont les opportunités de carrière ?",
        answer: "L'apprentissage permet d'évoluer vers des postes de Chef de Culture ou Second d'Exploitation dans les grands domaines."
      }
    ]
  },

  // =========================================================================
  // 26. 🔧 MAINTENANCE : ALTERNANCE TECHNICIEN DE MAINTENANCE (ID 7473)
  // =========================================================================
  {
    id: 7473,
    titre: "Alternance Technicien de Maintenance Industrielle (H/F)",
    entreprise: "Maintenance & Industrie Auvergne",
    secteur: "Industrie / Maintenance",
    ville: "Clermont-Ferrand",
    type_contrat: "Alternance",
    salaire: "1 000 – 1 600 € / mois (selon barème légal)",
    description: `Site de fabrication industrielle à Clermont-Ferrand, nous recrutons un(e) Alternant(e) Technicien(ne) de Maintenance Industrielle sur 24 mois pour intervenir sur des lignes hautement automatisées.

Missions et responsabilités :
- Effectuer les opérations de maintenance préventive et curative sur les robots, convoyeurs, moteurs et automates industriels.
- Diagnostiquer les pannes mécaniques, électriques, pneumatiques et hydrauliques avec réactivité.
- Renseigner scrupuleusement les interventions et les pièces de rechange dans la GMAO (Gestion de Maintenance Assistée par Ordinateur).
- Participer à l'amélioration de la sécurité machine et à l'optimisation des temps d'arrêt de production.

Profil recherché :
- Étudiant(e) préparant un BTS Maintenance des Systèmes (MS) ou Bac Pro MSPC en alternance.
- Connaissances pratiques en électricité industrielle, mécanique et bases d'automatisme (Siemens, Schneider).
- Sens de la sécurité, esprit méthodique et esprit d'équipe.

Conditions et avantages :
- Contrat d'apprentissage de 2 ans basé à Clermont-Ferrand (63).
- Rémunération : 1 000 à 1 600 € brut par mois selon âge et année de contrat + primes d'équipe + cantine d'entreprise.`,
    competences: [
      "Maintenance industrielle préventive/curative",
      "Électromécanique & Automatisme",
      "Pneumatique & Hydraulique",
      "Gestion de maintenance sous GMAO",
      "Diagnostic de panne sous tension",
      "Sécurité industrielle & Habilitations"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: false,
    source_name: "La Bonne Alternance / 1jeune1solution",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-technicien-maintenance-industrielle-clermont-ferrand-15-octobre-2026",
    seo_title: "Alternance Technicien Maintenance Industrielle Clermont-Ferrand | Industrie",
    seo_meta: "Offre d'alternance Technicien de Maintenance Industrielle à Clermont-Ferrand sur 2 ans. Lignes automatisées, GMAO, électromécanique. Rémunération 1000-1600€/mois.",
    faq: [
      {
        question: "Les habilitations électriques sont-elles passées dans l'entreprise ?",
        answer: "Oui, les formations et habilitations BR / B2V / BC sont financées dès le début de l'apprentissage."
      },
      {
        question: "Y a-t-il des horaires postés pour les alternants ?",
        answer: "Les alternants travaillent principalement en horaires de journée avec des périodes d'observation encadrées en équipes 2x8."
      }
    ]
  },

  // =========================================================================
  // 27. 👜 LUXE / MODE : STAGE PFA ASSISTANT MERCHANDISING LUXE (ID 7474)
  // =========================================================================
  {
    id: 7474,
    titre: "Stage PFA Assistant Merchandising Luxe (H/F)",
    entreprise: "Haute Couture & Luxe Création",
    secteur: "Commerce / Mode",
    ville: "Paris",
    type_contrat: "Stage",
    salaire: "1 000 – 1 400 € / mois",
    description: `Maison de luxe parisienne de maroquinerie et prêt-à-porter haut de gamme, nous recrutons un(e) Stagiaire Assistant(e) Merchandising pour un stage PFA de 4 à 6 mois au siège à Paris.

Missions et responsabilités :
- Analyser les performances de vente (sell-through, best-sellers, stocks) par boutique et zone géographique (Europe, Asie, Amériques).
- Participer à l'élaboration des plans d'assortiment et des books de recommandations merchandising pour les boutiques phares.
- Assurer le suivi logistique des réassorts des collections saisonnières et des éditions limitées en lien avec la supply chain.
- Réaliser des veilles concurrentielles sur les tendances retail, vitrines et innovations de l'univers du luxe.

Profil recherché :
- Étudiant(e) en Master 1 ou 2 en École de Commerce, IFM ou spécialité Management du Luxe.
- Maîtrise avancée d'Excel et de PowerPoint. Sensibilité esthétique aiguisée et souci du détail.
- Anglais courant indispensable (environnement international).

Conditions et avantages :
- Stage conventionné de 4 à 6 mois basé à Paris (75).
- Gratification : 1 000 à 1 400 € brut mensuel + tickets restaurant + réduction sur les collections de la maison.`,
    competences: [
      "Merchandising retail de luxe",
      "Analyse des ventes & Sell-through",
      "Plans d'assortiment boutique",
      "Veille concurrentielle & Vitrines",
      "Excel & Présentations PowerPoint",
      "Anglais courant indispensable"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: true,
    source_name: "JobTeaser / Welcome to the Jungle",
    source_url: "https://www.jobteaser.com",
    slug: "offre-stage-pfa-assistant-merchandising-luxe-paris-15-octobre-2026",
    seo_title: "Stage PFA Assistant Merchandising Luxe Paris | Haute Couture",
    seo_meta: "Offre de stage PFA Assistant(e) Merchandising Luxe à Paris. Analyse sell-through, plans d'assortiment, retail haut de gamme. Gratification 1000-1400€/mois.",
    faq: [
      {
        question: "Des visites en boutique sont-elles prévues ?",
        answer: "Oui, des visites régulières dans nos flagships parisiens de l'avenue Montaigne et du faubourg Saint-Honoré sont organisées."
      },
      {
        question: "Ce stage offre-t-il des opportunités d'embauche ?",
        answer: "Nos stagiaires constituent le premier vivier de recrutement pour nos postes d'Analystes Merchandising Juniors."
      }
    ]
  },

  // =========================================================================
  // 28. 📡 TÉLÉCOMS : STAGE PFE INGÉNIEUR RÉSEAUX & 5G (ID 7475)
  // =========================================================================
  {
    id: 7475,
    titre: "Stage PFE Ingénieur Réseaux et Télécoms (H/F)",
    entreprise: "Télécoms & Réseaux Bretagne",
    secteur: "Télécommunications / Réseaux",
    ville: "Rennes",
    type_contrat: "Stage",
    salaire: "1 200 – 1 700 € / mois",
    description: `Intégrateur télécoms et réseaux d'infrastructures pour les opérateurs à Rennes, nous recherchons un(e) Stagiaire Ingénieur Réseaux et Télécoms pour un PFE de 6 mois centré sur le déploiement de la 5G privée industrielle et de la fibre optique.

Missions et responsabilités :
- Réaliser les simulations de couverture radiofréquence pour des réseaux 5G privés déployés sur des campus industriels.
- Automatiser les tests de performance réseau (latence, gigue, bande passante) à l'aide de scripts Python et de sondes IP.
- Participer à la configuration d'équipements de routage et de commutation (Cisco, Juniper) et à la sécurisation des architectures.
- Rédiger les cahiers de recette technique et documenter les procédures de mise en service.

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur en Télécoms, Réseaux ou Informatique (IMT Atlantique, INSA, Enssat, Polytech).
- Connaissances approfondies des protocoles IP (BGP, OSPF, MPLS), des architectures radio 4G/5G et de Python.
- Esprit d'analyse, curiosité technologique et autonomie.

Conditions et avantages :
- Stage conventionné de 6 mois basé à Rennes (35).
- Gratification : 1 200 à 1 700 € brut par mois selon profil + télétravail hybride + embauche en CDI en sortie d'études.`,
    competences: [
      "Architectures radio 5G & 4G",
      "Réseaux IP (BGP, OSPF, MPLS)",
      "Scripting Python d'automatisation",
      "Équipements Cisco / Juniper",
      "Simulations de couverture radio",
      "Cahiers de recette technique"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: true,
    source_name: "JobTeaser / LinkedIn",
    source_url: "https://www.jobteaser.com",
    slug: "offre-stage-pfe-ingenieur-reseaux-telecoms-5g-rennes-15-octobre-2026",
    seo_title: "Stage PFE Ingénieur Réseaux Télécoms 5G Rennes | Télécoms Bretagne",
    seo_meta: "Offre de stage PFE Ingénieur Réseaux & Télécoms 5G à Rennes (35). 5G industrielle, routage IP, Python. Gratification 1200-1700€/mois. Embauche CDI.",
    faq: [
      {
        question: "Les certifications constructeurs sont-elles préparées ?",
        answer: "Le stage permet de préparer et financer le passage de certifications type Cisco CCNA ou CCNP."
      },
      {
        question: "Le site est-il situé sur le pôle technologique rennais ?",
        answer: "Oui, nos locaux se trouvent au cœur du technopôle Rennes Atalante Beaulieu."
      }
    ]
  },

  // =========================================================================
  // 29. 🤝 SOCIAL : ALTERNANCE ÉDUCATEUR SPÉCIALISÉ (ID 7476)
  // =========================================================================
  {
    id: 7476,
    titre: "Alternance Éducateur Spécialisé (H/F)",
    entreprise: "Médico-Social Action & Partage",
    secteur: "Santé / Social",
    ville: "Amiens",
    type_contrat: "Alternance",
    salaire: "1 000 – 1 600 € / mois (selon barème légal)",
    description: `Association médico-sociale reconnue à Amiens accompagnant des jeunes et adultes en situation de handicap psychique ou d'exclusion sociale, nous recrutons un(e) Alternant(e) Éducateur(trice) Spécialisé(e) sur 24 à 36 mois.

Missions et responsabilités :
- Accompagner les bénéficiaires dans leur vie quotidienne, favoriser leur autonomie et valoriser leurs compétences sociales.
- Élaborer et mettre en œuvre les projets personnalisés d'accompagnement (PPA) en lien avec l'équipe pluridisciplinaire (psychologue, chef de service, assistants sociaux).
- Concevoir et animer des ateliers socio-éducatifs, culturels et sportifs favorisant l'inclusion citoyenne.
- Assurer le lien et la médiation avec les familles, tuteurs et partenaires extérieurs (MDPH, structures d'hébergement).

Profil recherché :
- Étudiant(e) préparant le Diplôme d'État d'Éducateur Spécialisé (DEES) en alternance.
- Grande capacité d'écoute, empathie, équilibre émotionnel et esprit d'équipe bienveillant.
- Permis B apprécié pour l'accompagnement des sorties extérieures.

Conditions et avantages :
- Contrat d'apprentissage de 2 à 3 ans basé à Amiens (80 - Somme).
- Rémunération : 1 000 à 1 600 € brut mensuel selon convention collective CCN 66 + congés d'établissement + mutuelle santé.`,
    competences: [
      "Diplôme DEES en alternance",
      "Projet personnalisé d'accompagnement (PPA)",
      "Accompagnement du handicap psychique",
      "Animation d'ateliers socio-éducatifs",
      "Écoute active & Médiation familiale",
      "Travail en équipe pluridisciplinaire"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: false,
    source_name: "France Travail / 1jeune1solution",
    source_url: "https://candidat.francetravail.fr",
    slug: "offre-alternance-educateur-specialise-dees-amiens-15-octobre-2026",
    seo_title: "Alternance Éducateur Spécialisé DEES Amiens (80) | Action Sociale",
    seo_meta: "Offre d'alternance Éducateur Spécialisé DEES à Amiens sur 2 à 3 ans. Accompagnement médico-social, projets personnalisés. Rémunération 1000-1600€/mois (CCN 66).",
    faq: [
      {
        question: "L'alternant bénéficie-t-il d'un tuteur diplômé ?",
        answer: "Oui, un éducateur spécialisé chevronné assure le tutorat régulier tout au long des années de formation."
      },
      {
        question: "Quel est le public accueilli ?",
        answer: "La structure accompagne principalement des adolescents et jeunes adultes en situation de vulnérabilité sociale ou de handicap."
      }
    ]
  },

  // =========================================================================
  // 30. 🏛️ ADMINISTRATION : CHARGÉ DE MISSION NUMÉRIQUE (ID 7477)
  // =========================================================================
  {
    id: 7477,
    titre: "Stage PFA Chargé de Mission Numérique Territorial (H/F)",
    entreprise: "Métropole & Territoire Numérique",
    secteur: "Administration / Collectivités",
    ville: "Nantes",
    type_contrat: "Stage",
    salaire: "800 – 1 100 € / mois",
    description: `Au sein de la direction générale adjointe à la transformation numérique d'une métropole régionale à Nantes, vous mènerez un stage PFA de 4 mois dédié à la simplification des démarches en ligne et à l'inclusion numérique des usagers.

Missions et responsabilités :
- Cartographier l'ensemble des télé-services et démarches administratives en ligne proposées aux citoyens et aux entreprises.
- Réaliser des enquêtes de satisfaction usagers et animer des tests utilisateurs pour évaluer l'accessibilité numérique (RGAA).
- Formuler des propositions concrètes de simplification des parcours usagers et de réduction de la fracture numérique.
- Préparer les notes de synthèse et supports de présentation pour les directions générales et les élus communautaires.

Profil recherché :
- Étudiant(e) en Master 1 ou 2 en Affaires Publiques, Sciences Politiques, Gestion des Collectivités ou Transformation Numérique.
- Esprit de synthèse, rigueur d'analyse, qualité rédactionnelle et sensibilité pour l'intérêt général et le service public.
- Bonne maîtrise des outils bureautiques et collaboratifs.

Conditions et avantages :
- Stage conventionné de 4 mois basé à Nantes (44).
- Gratification : 800 à 1 100 € brut mensuel selon barème de la collectivité + remboursement transports en commun à 75 % + accès au restaurant du personnel.`,
    competences: [
      "Transformation numérique des collectivités",
      "Accessibilité numérique (normes RGAA)",
      "Simplification des démarches en ligne",
      "Enquêtes de satisfaction usagers",
      "Rédaction de notes pour les élus",
      "Sens aigu du service public"
    ],
    date_publication: "2026-10-15",
    date_limite: "2026-12-31",
    teletravail: true,
    source_name: "Stage.fr / France Travail",
    source_url: "https://www.stage.fr",
    slug: "offre-stage-pfa-charge-mission-numerique-territorial-nantes-15-octobre-2026",
    seo_title: "Stage PFA Numérique Territorial Nantes (44) | Métropole",
    seo_meta: "Offre de stage PFA Chargé(e) de Mission Numérique Territorial en collectivité à Nantes. Démarches en ligne, accessibilité RGAA. Gratification 800-1100€/mois.",
    faq: [
      {
        question: "Le stage prépare-t-il aux concours de la fonction publique territoriale ?",
        answer: "Oui, cette expérience au cœur de l'action publique locale est particulièrement valorisée pour les concours d'Attaché territorial ou d'Ingénieur."
      },
      {
        question: "Du télétravail est-il prévu ?",
        answer: "La collectivité accorde jusqu'à un jour de télétravail hebdomadaire selon les nécessités de service."
      }
    ]
  }
];
