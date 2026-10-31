import { Offre } from '../types';

export const OCTOBER_31_BATCH_3_STAGE_ALTERNANCE_OFFRES: Offre[] = [
  // =========================================================================
  // 1. 🧬 BIOINFORMATIQUE : STAGE PFE BIOINFORMATICIEN (ID 7568)
  // =========================================================================
  {
    id: 7568,
    titre: "Stage PFE Bioinformaticien – Génomique & Pipelines Nextflow (F/H)",
    entreprise: "Genopole / CNRGH",
    secteur: "Bioinformatique / Santé",
    ville: "Évry-Courcouronnes",
    type_contrat: "Stage",
    salaire: "1 100 à 1 600 € / mois (selon niveau de diplôme)",
    description: `Au sein du Centre National de Recherche en Génomique Humaine (CNRGH) implanté au cœur du biocluster Genopole à Évry-Courcouronnes (91), vous intégrez le laboratoire d'analyses bioinformatiques pour un stage de fin d'études de 6 mois.

Missions principales :
- Développer, optimiser et automatiser des pipelines d'analyse de données de séquençage haut débit (NGS, WGS, RNA-seq) sous Nextflow et Snakemake.
- Implémenter des conteneurs reproductibles Docker / Singularity pour l'exécution sur cluster de calcul intensif (HPC - Slurm).
- Développer des scripts Python et R pour l'annotation de variants génétiques rares et le contrôle qualité des lectures.
- Concevoir des tableaux de bord interactifs (R Shiny / Streamlit) pour la restitution visuelle des données aux équipes médicales et chercheurs.
- Documenter le code sur GitHub/GitLab conformément aux principes FAIR de la recherche scientifique.

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur ou Master 2 en Bioinformatique, Biostatistiques ou Informatique médicale.
- Maîtrise de l'environnement Linux, de Python/R et des gestionnaires de flux Nextflow ou Snakemake.
- Rigueur scientifique, curiosité et connaissances de base en biologie moléculaire.`,
    competences: [
      "Bioinformatique & Séquençage NGS",
      "Pipelines Nextflow & Snakemake",
      "Python, R & Biostatistiques",
      "Environnement Linux & Calcul HPC (Slurm)",
      "Conteneurisation Docker / Singularity",
      "Visualisation de données R Shiny"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-02-28",
    teletravail: true,
    source_name: "JobTeaser / Genopole",
    source_url: "https://www.genopole.fr",
    slug: "offre-stage-pfe-bioinformaticien-genopole-evry-31-octobre-2026",
    seo_title: "Stage PFE Bioinformaticien Évry | Genopole CNRGH",
    seo_meta: "Stage PFE Bioinformaticien chez Genopole / CNRGH à Évry-Courcouronnes. Nextflow, Python, NGS, calcul HPC. Gratification 1100-1600€/mois. Postulez.",
    faq: [
      {
        question: "Le site Genopole est-il accessible depuis Paris ?",
        answer: "Oui, le campus d'Évry est directement desservi par le RER D et le réseau Tzen 4."
      }
    ]
  },

  // =========================================================================
  // 2. 🤖 ROBOTIQUE : ALTERNANCE TECHNICIEN ROBOTIQUE INDUSTRIELLE (ID 7569)
  // =========================================================================
  {
    id: 7569,
    titre: "Alternance Technicien Robotique Industrielle & Cellules Automatisées (F/H)",
    entreprise: "Clemessy (Eiffage Énergie Systèmes)",
    secteur: "Robotique / Automatismes",
    ville: "Mulhouse",
    type_contrat: "Alternance",
    salaire: "1 000 à 1 700 € / mois (selon barème apprentissage)",
    description: `Clemessy, pôle d'ingénierie et d'intégration industrielle d'Eiffage Énergie Systèmes basé à Mulhouse (68), recrute un(e) Alternant(e) Technicien Robotique Industrielle pour une durée de 24 mois.

Missions :
- Participer à la programmation, à la mise en service et au réglage de bras robotisés polyarticulés (Fanuc, KUKA, ABB) en atelier et sur sites clients.
- Configurer les systèmes de vision industrielle 2D/3D (Cognex, Keyence) pour le guidage de préhension et le contrôle qualité.
- Réaliser les tests de sécurité des cellules robotisées conformément aux normes machines en vigueur.
- Assurer le diagnostic de pannes d'automatismes, le dépannage et l'optimisation des temps de cycle.
- Rédiger les dossiers techniques de mise en service et les fiches de maintenance préventive.

Profil recherché :
- Préparation d'un BTS CRSA (Conception et Réalisation de Systèmes Automatiques), BTS Électrotechnique ou Licence Pro Robotique.
- Rigueur méthodique, respect strict des consignes de sécurité industrielle et goût pour la technique de pointe.`,
    competences: [
      "Programmation robots (Fanuc, KUKA, ABB)",
      "Automates programmables (Siemens TIA Portal)",
      "Vision industrielle (Cognex, Keyence)",
      "Sécurité des machines industrielles",
      "Dépannage & Optimisation temps de cycle",
      "Schémas électriques industriels"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-01-31",
    teletravail: false,
    source_name: "La Bonne Alternance / Clemessy",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-technicien-robotique-clemessy-mulhouse-31-octobre-2026",
    seo_title: "Alternance Technicien Robotique Mulhouse | Clemessy",
    seo_meta: "Offre d'alternance Technicien Robotique Industrielle chez Clemessy à Mulhouse. Programmation Fanuc, KUKA, automates Siemens. Rémunération légale.",
    faq: [
      {
        question: "Des déplacements chez les clients sont-ils prévus ?",
        answer: "Oui, des interventions d'intégration en binôme avec un technicien expérimenté sont prévues sur le Grand Est."
      }
    ]
  },

  // =========================================================================
  // 3. 🖨️ IMPRESSION 3D : STAGE PFE INGÉNIEUR FABRICATION ADDITIVE (ID 7570)
  // =========================================================================
  {
    id: 7570,
    titre: "Stage PFE Ingénieur Fabrication Additive Métallique & Fusion Laser (F/H)",
    entreprise: "Framatome",
    secteur: "Fabrication Additive / Matériaux",
    ville: "Le Creusot",
    type_contrat: "Stage",
    salaire: "1 100 à 1 500 € / mois",
    description: `Au sein du Centre d'Innovation Métallurgique de Framatome au Creusot (71), vous intégrez le laboratoire de fabrication additive pour étudier la qualification de composants critiques pour le secteur nucléaire et l'énergie.

Missions de fin d'études :
- Optimiser les paramètres procédé de fusion laser sur lit de poudre (L-PBF) pour des poudres en acier inoxydable et alliages de nickel.
- Réaliser des analyses métallurgiques poussées : étude de la densité, de la porosité résiduelle et de la microstructure par microscopie optique et MEB.
- Évaluer le comportement mécanique post-traitements thermiques (tractions, résiliences, fatigue cyclique).
- Comparer les tolérances géométriques obtenues par rapport aux plans CAO (scan 3D et tomographie).
- Rédiger les rapports de synthèse métallurgique pour les dossiers de qualification sûreté.

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur ou Master 2 Matériaux, Métallurgie ou Génie Mécanique.
- Solides connaissances en caractérisation des métaux et procédés de fabrication additive.`,
    competences: [
      "Fabrication additive métallique (L-PBF)",
      "Métallurgie physique & Traitements thermiques",
      "Microscopie électronique & Porosité",
      "Essais mécaniques (Traction, Fatigue)",
      "CAO 3D & Tomographie industrielle",
      "Rapports de qualification qualité"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-02-28",
    teletravail: false,
    source_name: "JobTeaser / Framatome",
    source_url: "https://www.framatome.com",
    slug: "offre-stage-pfe-fabrication-additive-framatome-le-creusot-31-octobre-2026",
    seo_title: "Stage PFE Fabrication Additive Métallique Le Creusot | Framatome",
    seo_meta: "Stage PFE Ingénieur Fabrication Additive chez Framatome au Creusot. Fusion laser L-PBF, métallurgie, contrôle qualité. Gratification 1100-1500€/mois.",
    faq: [
      {
        question: "Une aide au logement est-elle proposée pour les stagiaires ?",
        answer: "Framatome propose une aide personnalisée au logement pour les stagiaires venant hors de Bourgogne-Franche-Comté."
      }
    ]
  },

  // =========================================================================
  // 4. 🔋 HYDROGÈNE : STAGE PFE INGÉNIEUR HYDROGÈNE & DÉCARBONATION (ID 7571)
  // =========================================================================
  {
    id: 7571,
    titre: "Stage PFE Ingénieur Hydrogène & Décarbonation Énergétique (F/H)",
    entreprise: "Teréga",
    secteur: "Énergie / Environnement",
    ville: "Pau",
    type_contrat: "Stage",
    salaire: "1 200 à 1 600 € / mois",
    description: `Teréga, opérateur d'infrastructures de gaz et pionnier de la transition énergétique en Nouvelle-Aquitaine basé à Pau (64), recrute un(e) Stagiaire Ingénieur(e) PFE pour travailler sur le dimensionnement d'installations de production et stockage d'hydrogène vert.

Missions :
- Modéliser et dimensionner une station de production d'hydrogène par électrolyse de l'eau (PEM / alcalin) couplée à des sources renouvelables.
- Établir les bilans massiques et énergétiques des étapes de compression (350 et 700 bars) et de stockage géologique ou en réservoirs haute pression.
- Analyser les risques industriels associés (normes ATEX, fuite H2, embrasement) et proposer les barrières de sécurité requises.
- Réaliser une veille réglementaire et technologique sur le cadre européen RED III et les mécanismes de certification d'hydrogène bas carbone.
- Contribuer à l'étude technico-économique (LCOH - Levelized Cost of Hydrogen) des scénarios d'approvisionnement industriel.

Profil :
- Dernière année d'école d'ingénieur en Énergie, Génie des Procédés ou Thermodynamique.
- Rigueur scientifique, curiosité pour les nouveaux vecteurs énergétiques et esprit d'analyse.`,
    competences: [
      "Technologies de l'hydrogène & Électrolyse",
      "Bilans massiques et thermodynamiques",
      "Sécurité industrielle & Risques ATEX",
      "Stockage et compression haute pression",
      "Modélisation technico-économique (LCOH)",
      "Transition énergétique & Décarbonation"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-02-28",
    teletravail: true,
    source_name: "ZoneTalent / Teréga",
    source_url: "https://www.terega.fr",
    slug: "offre-stage-pfe-ingenieur-hydrogene-terega-pau-31-octobre-2026",
    seo_title: "Stage PFE Ingénieur Hydrogène Pau | Teréga",
    seo_meta: "Offre stage PFE Ingénieur Hydrogène et Procédés chez Teréga à Pau. Électrolyse, stockage, sécurité ATEX. Gratification 1200-1600€/mois. Postulez.",
    faq: [
      {
        question: "Le site de Pau dispose-t-il d'un restaurant d'entreprise ?",
        answer: "Oui, les stagiaires ont accès au restaurant d'entreprise et aux navettes d'agglomération."
      }
    ]
  },

  // =========================================================================
  // 5. 🗺️ GÉOMATIQUE : ALTERNANCE GÉOMATICIEN & SIG (ID 7572)
  // =========================================================================
  {
    id: 7572,
    titre: "Alternance Géomaticien & Topographe SIG (F/H)",
    entreprise: "Cabinet Géomètres-Experts & SIG",
    secteur: "Géomatique / Topographie",
    ville: "Angers",
    type_contrat: "Alternance",
    salaire: "1 000 à 1 600 € / mois (selon barème apprentissage)",
    description: `Au sein d'un cabinet régional de géomètres-experts et d'ingénierie territoriale à Angers (49), vous intégrez le pôle SIG pour une alternance de 12 à 24 mois alliant terrain et modélisation cartographique.

Missions :
- Traiter et géoréférencer les relevés topographiques GNSS et nuages de points issus de scans laser 3D et de drones.
- Produire des plans cadastraux, plans d'aménagement urbain et cartes thématiques sous AutoCAD Covadis et QGIS.
- Structurer et mettre à jour les bases de données géographiques (PostGIS) pour les collectivités locales et aménageurs.
- Participer ponctuellement aux opérations de levé de corps de rue et d'implantation sur le terrain aux côtés d'un géomètre certifié.
- Automatiser des traitements spatiaux récurrents via des scripts Python pour QGIS.

Profil :
- Préparation d'un BTS Géomètre-Topographe, d'une Licence Pro ou d'un Master SIG / Géomatique.
- Précision, rigueur métrologique, goût du terrain et maîtrise des logiciels QGIS et AutoCAD.`,
    competences: [
      "Systèmes d'Information Géographique (QGIS / ArcGIS)",
      "Relevés GNSS, stations totales & Photogrammétrie",
      "AutoCAD & Applicatifs Covadis",
      "Bases de données spatiales PostGIS",
      "Scripting Python appliqué au SIG",
      "Droit foncier & Cadastre"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-01-31",
    teletravail: true,
    source_name: "La Bonne Alternance / Ordre des Géomètres",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-geomaticien-topographe-sig-angers-31-octobre-2026",
    seo_title: "Alternance Géomaticien & Topographe Angers | Cabinet SIG",
    seo_meta: "Alternance Géomaticien et Topographe SIG à Angers. QGIS, AutoCAD Covadis, relevés GNSS, PostGIS. Rémunération légale de l'apprentissage.",
    faq: [
      {
        question: "Le permis B est-il nécessaire ?",
        answer: "Le permis B est vivement recommandé pour accompagner les équipes sur les chantiers de relevé en Maine-et-Loire."
      }
    ]
  },

  // =========================================================================
  // 6. 📶 IOT : STAGE PFE INGÉNIEUR OBJETS CONNECTÉS (ID 7573)
  // =========================================================================
  {
    id: 7573,
    titre: "Stage PFE Ingénieur Objets Connectés (IoT & Firmware C/C++) (F/H)",
    entreprise: "STMicroelectronics",
    secteur: "Informatique / Tech",
    ville: "Sophia Antipolis",
    type_contrat: "Stage",
    salaire: "1 200 à 1 700 € / mois",
    description: `Sur le site de R&D de STMicroelectronics à Sophia Antipolis (06), vous rejoignez l'équipe Systèmes Embarqués & Microcontrôleurs Basse Consommation pour concevoir un prototype communicant innovant.

Missions de fin d'études :
- Développer le firmware embarqué en C/C++ sur microcontrôleurs ARM Cortex-M (famille STM32) sous FreeRTOS.
- Implémenter et tester des protocoles de communication radio sans fil (BLE, LoRaWAN ou Matter/Thread).
- Optimiser les modes veille et la gestion énergétique pour garantir une autonomie sur pile de plus de 5 ans.
- Mettre en place l'interfaçage sécurisé des capteurs environnementaux (I2C, SPI, UART).
- Connecter le dispositif à une passerelle IoT cloud pour la remontée de télémétrie en temps réel (MQTT).

Profil :
- Étudiant(e) en 5e année d'école d'ingénieur Électronique, Systèmes Embarqués ou Informatique Industrielle.
- Solides compétences en C/C++, architecture microcontrôleurs et protocoles IoT. Anglais technique requis.`,
    competences: [
      "Microcontrôleurs ARM Cortex-M & STM32",
      "Programmation C/C++ embarqué & FreeRTOS",
      "Protocoles radio (BLE, LoRaWAN, Matter)",
      "Optimisation ultra-low power",
      "Bus de communication (I2C, SPI, UART)",
      "Protocoles IoT Cloud (MQTT, TLS)"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-02-28",
    teletravail: true,
    source_name: "Welcome to the Jungle / STMicroelectronics",
    source_url: "https://www.welcometothejungle.com",
    slug: "offre-stage-pfe-ingenieur-iot-firmware-stmicro-sophia-31-octobre-2026",
    seo_title: "Stage PFE Ingénieur IoT Firmware Sophia Antipolis | STMicroelectronics",
    seo_meta: "Offre stage PFE Ingénieur IoT et Firmware STM32 chez STMicroelectronics à Sophia Antipolis. C/C++, BLE, LoRaWAN. Gratification 1200-1700€/mois.",
    faq: [
      {
        question: "Le site est-il accessible en transports en commun ?",
        answer: "Oui, des lignes de bus express relient Nice, Antibes et Grasse au technopôle de Sophia Antipolis."
      }
    ]
  },

  // =========================================================================
  // 7. ☁️ CLOUD / DEVOPS : ALTERNANCE INGÉNIEUR CLOUD (ID 7574)
  // =========================================================================
  {
    id: 7574,
    titre: "Alternance Ingénieur Cloud & DevOps (Terraform & CI/CD) (F/H)",
    entreprise: "Sopra Steria Cloud Services",
    secteur: "Informatique / Tech",
    ville: "Toulouse",
    type_contrat: "Alternance",
    salaire: "1 200 à 1 900 € / mois (selon niveau de diplôme)",
    description: `Au sein du centre d'excellence Cloud & DevOps de Sopra Steria à Toulouse (31), vous intégrez les équipes en charge de l'automatisation et de l'orchestration des infrastructures cloud critiques pour les clients aéronautiques et spatiaux.

Missions :
- Déployer des infrastructures résilientes et hautement disponibles sous forme de code (Infrastructure as Code - Terraform).
- Construire, maintenir et sécuriser des pipelines CI/CD d'intégration et déploiement continus (GitLab CI / GitHub Actions).
- Administrer des clusters conteneurisés Docker et Kubernetes (AKS / EKS).
- Mettre en place des outils de supervision, métrologie et alertes proactives (Prometheus, Grafana, Datadog).
- Participer aux revues d'architecture sécurité (DevSecOps) et à l'automatisation de scans de vulnérabilités.

Profil :
- Étudiant(e) préparant un diplôme d'Ingénieur ou Master Informatique en alternance (24 mois).
- Bonnes bases sous Linux, Git, conteneurs Docker et curiosité marquée pour AWS ou Azure.`,
    competences: [
      "Infrastructure as Code (Terraform)",
      "Pipelines CI/CD (GitLab CI, GitHub Actions)",
      "Conteneurs Docker & Kubernetes",
      "Cloud public AWS / Microsoft Azure",
      "Supervision Grafana & Prometheus",
      "Culture DevSecOps & Linux"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-01-31",
    teletravail: true,
    source_name: "La Bonne Alternance / Sopra Steria",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-ingenieur-cloud-devops-sopra-toulouse-31-octobre-2026",
    seo_title: "Alternance Ingénieur Cloud & DevOps Toulouse | Sopra Steria",
    seo_meta: "Offre d'alternance Ingénieur Cloud et DevOps à Toulouse chez Sopra Steria. Terraform, Kubernetes, AWS/Azure, CI/CD. Salaire attractif convention Syntec.",
    faq: [
      {
        question: "Des certifications cloud sont-elles financées durant l'alternance ?",
        answer: "Oui, les alternants sont formés et accompagnés pour passer les certifications officielles AWS Solutions Architect ou Azure Administrator."
      }
    ]
  },

  // =========================================================================
  // 8. 📦 PAPIER / EMBALLAGE : STAGE PFE INGÉNIEUR PACKAGING (ID 7575)
  // =========================================================================
  {
    id: 7575,
    titre: "Stage PFE Ingénieur Packaging Biosourcé & Éco-conception Papier (F/H)",
    entreprise: "Centre Technique du Papier (CTP)",
    secteur: "Industrie / Emballage",
    ville: "Grenoble",
    type_contrat: "Stage",
    salaire: "1 000 à 1 400 € / mois",
    description: `Le Centre Technique du Papier (CTP) à Grenoble (38), pôle d'innovation reconnu au niveau mondial pour les matériaux cellulosiques, recherche un(e) Stagiaire Ingénieur(e) PFE pour concevoir des emballages barrières 100% biosourcés et recyclables.

Missions de fin d'études :
- Développer de nouveaux complexes d'emballages à base de fibres végétales recyclées et de microfibrilles de cellulose (MFC).
- Tester des formulations d'enduction aqueuse pour conférer des propriétés barrières aux graisses, à l'eau et aux gaz en remplacement des plastiques d'origine fossile.
- Réaliser les essais normalisés de caractérisation physique et mécanique (résistance à l'éclatement, traction, perméabilité WVTR).
- Évaluer l'aptitude au recyclage et à la désencollabilité des solutions développées en pilote papetier.
- Réaliser le bilan comparatif d'Analyse de Cycle de Vie (ACV) avec les emballages monocouches traditionnels.

Profil :
- Étudiant(e) en 5e année d'école d'ingénieur Génie des Procédés Papetiers (Pagora), Matériaux ou Chimie.
- Rigueur expérimentale, autonomie en laboratoire et motivation pour l'éco-conception durable.`,
    competences: [
      "Éco-conception d'emballages & Matériaux cellulosiques",
      "Propriétés barrières (eau, graisses, gaz)",
      "Caractérisation mécanique des papiers/cartons",
      "Recyclabilité & Procédés papetiers",
      "Microfibrilles de cellulose (MFC)",
      "Analyse de Cycle de Vie (ACV)"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-02-28",
    teletravail: false,
    source_name: "JobTeaser / CTP Grenoble",
    source_url: "https://www.webctp.com",
    slug: "offre-stage-pfe-ingenieur-packaging-papier-ctp-grenoble-31-octobre-2026",
    seo_title: "Stage PFE Ingénieur Packaging Biosourcé Grenoble | CTP",
    seo_meta: "Stage PFE Ingénieur Packaging et Fibres au Centre Technique du Papier à Grenoble. Matériaux cellulosiques, barrière, recyclabilité. Gratification 1000-1400€.",
    faq: [
      {
        question: "Le stage permet-il d'utiliser les installations pilotes du CTP ?",
        answer: "Oui, vous aurez accès aux bancs d'enduction et lignes de fabrication papetière semi-industrielles du site grenoblois."
      }
    ]
  },

  // =========================================================================
  // 9. 🏺 CÉRAMIQUE : ALTERNANCE TECHNICIEN PORCELAINE & VERRE (ID 7576)
  // =========================================================================
  {
    id: 7576,
    titre: "Alternance Technicien Porcelaine, Verre & Céramique Industrielle (F/H)",
    entreprise: "Bernardaud",
    secteur: "Artisanat / Céramique",
    ville: "Limoges",
    type_contrat: "Alternance",
    salaire: "1 000 à 1 500 € / mois (selon barème apprentissage)",
    description: `La prestigieuse manufacture Bernardaud à Limoges (87), référence d'excellence de la porcelaine française, recrute un(e) Alternant(e) Technicien Céramique pour une durée de 24 mois au sein de ses ateliers de fabrication et de cuisson haute température.

Missions :
- Participer au pilotage et à la surveillance des fours de grand feu (cuisson jusqu'à 1 400°C en atmosphère réductrice).
- Préparer, échantillonner et contrôler la viscosité et la densité des barbotines et des émaux céramiques.
- Régler les postes de coulage, de calibrage et d'émaillage automatique tout en préservant la minutie artisanale.
- Contrôler visuellement et dimensionnellement les pièces en sortie de cuisson pour identifier les microfissures et déformations.
- Participer aux essais de nouveaux procédés visant à réduire les consommations énergétiques des cycles de chauffe.

Profil recherché :
- Préparation d'un Bac Pro ou BTS Métiers de la Céramique, BTS Traitement des Matériaux ou Diplôme des Métiers d'Art.
- Minutie, patience, passion pour les arts du feu et le patrimoine d'exception.`,
    competences: [
      "Fabrication de porcelaine & Céramique fine",
      "Conduite de fours industriels haute température",
      "Formulation d'émaux et contrôle de barbotine",
      "Contrôle qualité d'aspect et dimensionnel",
      "Efficacité énergétique des cycles de cuisson",
      "Savoir-faire d'excellence & Tradition"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-01-31",
    teletravail: false,
    source_name: "La Bonne Alternance / Bernardaud",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-technicien-porcelaine-ceramique-bernardaud-limoges-31-octobre-2026",
    seo_title: "Alternance Technicien Céramique Limoges | Bernardaud",
    seo_meta: "Offre d'alternance Technicien Céramique et Porcelaine chez Bernardaud à Limoges. Cuisson grand feu, émaux, contrôle qualité. Rémunération légale.",
    faq: [
      {
        question: "Les ateliers sont-ils situés à Limoges même ?",
        answer: "Oui, la manufacture historique se situe au cœur de Limoges avec un accès direct aux réseaux de bus urbains."
      }
    ]
  },

  // =========================================================================
  // 10. 🔩 MÉTALLURGIE : STAGE PFE INGÉNIEUR FONDERIE (ID 7577)
  // =========================================================================
  {
    id: 7577,
    titre: "Stage PFE Ingénieur Métallurgie & Procédés de Fonderie (F/H)",
    entreprise: "Stellantis Fonderie",
    secteur: "Industrie / Métallurgie",
    ville: "Charleville-Mézières",
    type_contrat: "Stage",
    salaire: "1 000 à 1 400 € / mois",
    description: `Sur le site industriel majeur de la fonderie Stellantis à Charleville-Mézières (08), spécialisé dans le coulage de carters et pièces en fonte et aluminium pour véhicules nouvelle génération, vous intégrez le bureau technique métallurgique.

Missions de fin d'études :
- Analyser les causes racines des défauts de fonderie (retassures, inclusions gazeuses, criques thermiques) sur une ligne de coulée automatisée.
- Exploiter des outils de simulation numérique de remplissage et de solidification des moules (ProCAST / MAGMASoft).
- Ajuster les paramètres de traitement thermique et d'inoculation de la fonte liquide pour optimiser la morphologie du graphite.
- Conduire des plans d'expériences (Taguchi) sur ligne pilote pour réduire le taux de rebuts de 15%.
- Présenter les plans d'actions d'amélioration continue auprès des équipes d'exploitation et de maintenance.

Profil :
- Étudiant(e) en dernière année d'école d'ingénieur Matériaux, Métallurgie ou Fonderie (Arts et Métiers, Polytech, Mines...).
- Aisance sur le terrain industriel, rigueur scientifique et intérêt pour les procédés thermiques lourds.`,
    competences: [
      "Procédés de fonderie & Coulée sous pression",
      "Simulation numérique thermique (MAGMA / ProCAST)",
      "Métallurgie des fontes et alliages légers",
      "Résolution de problèmes (8D, Ishikawa)",
      "Plans d'expériences statistiques (Taguchi)",
      "Sécurité en environnement fonderie"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-02-28",
    teletravail: false,
    source_name: "JobTeaser / Stellantis",
    source_url: "https://www.stellantis.com",
    slug: "offre-stage-pfe-ingenieur-fonderie-stellantis-charleville-31-octobre-2026",
    seo_title: "Stage PFE Ingénieur Fonderie Charleville | Stellantis",
    seo_meta: "Offre stage PFE Ingénieur Fonderie et Métallurgie chez Stellantis à Charleville-Mézières. Simulation numérique, réduction de rebuts. Gratification 1000-1400€.",
    faq: [
      {
        question: "Les équipements de protection individuelle sont-ils fournis ?",
        answer: "L'ensemble des EPI haute sécurité adaptés aux atmosphères thermiques de fonderie est fourni et ajusté à chaque stagiaire."
      }
    ]
  },

  // =========================================================================
  // 11. ⌚ MICROMÉCANIQUE : ALTERNANCE TECHNICIEN HORLOGERIE (ID 7578)
  // =========================================================================
  {
    id: 7578,
    titre: "Alternance Technicien Micromécanique & Horlogerie de Précision (F/H)",
    entreprise: "Breitling / Précision Bisontine",
    secteur: "Artisanat / Horlogerie",
    ville: "Besançon",
    type_contrat: "Alternance",
    salaire: "1 000 à 1 600 € / mois (selon barème apprentissage)",
    description: `Au cœur de la capitale horlogère française à Besançon (25), vous rejoignez un atelier d'usinage et de finition de micromécanique de haute précision partenaire des grandes maisons de haute horlogerie.

Missions :
- Régler et piloter des centres d'usinage CNC 5 axes et tours de décolletage pour la fabrication de composants horlogers micrométriques.
- Effectuer le contrôle dimensionnel et géométrique sous binoculaire, projecteur de profil et machine à mesurer tridimensionnelle optique.
- Participer aux opérations délicates d'ébavurage, de polissage et de décoration traditionnelle (perlage, côtes de Genève).
- Participer à la maintenance de premier niveau des outillages de coupe et des micro-porte-outils.
- Veiller au respect des tolérances sub-microniques exigées par les calibres chronométriques certifiés COSC.

Profil recherché :
- Préparation d'un Bac Pro Microtechniques, d'un BTS Microtechniques ou d'un BMA Horlogerie en alternance (24 mois).
- Dextérité manuelle remarquable, patience, excellente acuité visuelle et rigueur métrologique.`,
    competences: [
      "Micromécanique & Décolletage de précision",
      "Usinage CNC & FAO petites séries",
      "Contrôle dimensionnel sous binoculaire",
      "Finitions horlogères & Décoration de calibres",
      "Tolérances micrométriques & Normes COSC",
      "Lecture de plans mécaniques complexes"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-01-31",
    teletravail: false,
    source_name: "La Bonne Alternance / France Travail",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-technicien-micromecanique-horlogerie-besancon-31-octobre-2026",
    seo_title: "Alternance Technicien Micromécanique Besançon | Horlogerie",
    seo_meta: "Alternance Technicien Micromécanique et Horlogerie de Précision à Besançon. Usinage CNC, contrôle micrométrique, finitions. Rémunération légale.",
    faq: [
      {
        question: "L'atelier dispose-t-il de postes de travail ergonomiques adaptés ?",
        answer: "Oui, les postes de travail sont équipés de microscopes stéréoscopiques anti-fatigue et d'un environnement régulé sous air filtré."
      }
    ]
  },

  // =========================================================================
  // 12. 🧴 PLASTURGIE : STAGE PFE INGÉNIEUR PLASTURGIE (ID 7579)
  // =========================================================================
  {
    id: 7579,
    titre: "Stage PFE Ingénieur Plasturgie & Injection Matières Recyclées (F/H)",
    entreprise: "IPC Centre Technique Plasturgie",
    secteur: "Industrie / Plasturgie",
    ville: "Oyonnax",
    type_contrat: "Stage",
    salaire: "1 000 à 1 400 € / mois",
    description: `Implanté dans la Plastics Vallée à Oyonnax (01), le Centre Technique Industriel de la Plasturgie et des Composites (IPC) recrute un(e) Stagiaire Ingénieur(e) PFE pour optimiser l'injection de polymères post-consommation recyclés (PCR).

Missions de fin d'études :
- Caractériser les propriétés rhéologiques et thermiques de résines recyclées (PP, PEHD, PET) par rhéométrie capillaire et DSC.
- Simuler l'injection plastique sous Moldflow pour anticiper les retraits, lignes de soudure et déformations des pièces.
- Régler les presses d'injection instrumentées de l'atelier pilote et optimiser les temps de cycle machine.
- Évaluer l'influence de l'hétérogénéité des lots recyclés sur la stabilité dimensionnelle et la résistance à l'impact des pièces produites.
- Rédiger le guide de préconisations techniques destiné aux PME plasturgistes régionales.

Profil :
- Étudiant(e) en 5e année d'école d'ingénieur Plasturgie, Matériaux ou Mécanique (INSA, ITECH, Polytech...).
- Maîtrise des logiciels de rhéologie et passion pour l'économie circulaire des polymères.`,
    competences: [
      "Plasturgie & Injection thermoplastique",
      "Simulation de remplissage Moldflow",
      "Polymères recyclés (PCR) & Éco-conception",
      "Caractérisation rhéologique & DSC",
      "Réglage de presses instrumentées",
      "Analyse des défauts de moulage"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-02-28",
    teletravail: false,
    source_name: "JobTeaser / IPC Oyonnax",
    source_url: "https://ct-ipc.com",
    slug: "offre-stage-pfe-ingenieur-plasturgie-ipc-oyonnax-31-octobre-2026",
    seo_title: "Stage PFE Ingénieur Plasturgie Oyonnax | IPC Plastics Vallée",
    seo_meta: "Offre stage PFE Ingénieur Plasturgie à Oyonnax chez IPC. Polymères recyclés, simulation Moldflow, presse d'injection. Gratification 1000-1400€/mois.",
    faq: [
      {
        question: "Le stage débouche-t-il sur des collaborations avec des industriels ?",
        answer: "Oui, le projet s'effectue en lien direct avec un consortium d'industriels de la région Auvergne-Rhône-Alpes."
      }
    ]
  },

  // =========================================================================
  // 13. 💎 GESTION DE PATRIMOINE : ALTERNANCE PATRIMOINE (ID 7580)
  // =========================================================================
  {
    id: 7580,
    titre: "Alternance Assistant Gestionnaire de Patrimoine & Fiscalité Privée (F/H)",
    entreprise: "BNP Paribas Banque Privée",
    secteur: "Banque / Assurance",
    ville: "Paris",
    type_contrat: "Alternance",
    salaire: "1 100 à 1 800 € / mois (selon barème conventionnel bancaire)",
    description: `Au sein d'un centre de Banque Privée BNP Paribas à Paris, vous accompagnez une équipe de banquiers privés seniors dans le conseil et la gestion de fortune d'une clientèle d'entrepreneurs et de cadres dirigeants.

Missions :
- Réaliser des bilans patrimoniaux complets : analyse d'actifs immobiliers, financiers, professionnels et passifs fiscaux.
- Élaborer des simulations d'optimisation fiscale et successorale (assurance-vie, donation-partage, pacte Dutreil, PER).
- Préparer les propositions d'allocation d'actifs financiers en conformité avec la réglementation MiFID II et les critères ESG.
- Rédiger les comptes rendus d'entretiens clients et monter les dossiers de financement d'investissements patrimoniaux.
- Assurer le suivi administratif rigoureux et la mise en conformité réglementaire des opérations (KYC, lutte anti-blanchiment).

Profil :
- Étudiant(e) préparant un Master 1 ou Master 2 Gestion de Patrimoine, Droit Notarial ou Droit Fiscal en alternance (12 à 24 mois).
- Solide culture économique, discrétion absolue, sens du service haut de gamme et certification AMF souhaitée.`,
    competences: [
      "Bilan patrimonial global & Fiscalité privée",
      "Pacte Dutreil & Transmission d'entreprise",
      "Assurance-vie, SCPI & Placements financiers",
      "Conformité réglementaire (MiFID II, KYC)",
      "Logiciels patrimoniaux (Harvest / Big Expert)",
      "Relation clientèle haut de gamme"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-01-31",
    teletravail: true,
    source_name: "La Bonne Alternance / BNP Paribas",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-assistant-gestion-patrimoine-bnp-paris-31-octobre-2026",
    seo_title: "Alternance Gestion de Patrimoine Paris | BNP Paribas Banque Privée",
    seo_meta: "Alternance Gestionnaire de Patrimoine chez BNP Paribas Banque Privée à Paris. Bilan patrimonial, fiscalité, allocation d'actifs. Rémunération convention bancaire.",
    faq: [
      {
        question: "L'alternance permet-elle de préparer la certification AMF ?",
        answer: "Oui, la formation interne et le passage de la certification AMF sont entièrement pris en charge par l'entreprise."
      }
    ]
  },

  // =========================================================================
  // 14. 📈 PRIVATE EQUITY : STAGE PFE ANALYSTE CAPITAL-INVESTISSEMENT (ID 7581)
  // =========================================================================
  {
    id: 7581,
    titre: "Stage PFE Analyste Capital-Investissement (Private Equity LBO) (F/H)",
    entreprise: "Bpifrance Investissement",
    secteur: "Finance / Audit",
    ville: "Paris",
    type_contrat: "Stage",
    salaire: "1 500 à 2 500 € / mois (selon école et niveau)",
    description: `Au siège de Bpifrance à Paris, vous intégrez l'équipe d'investissement dédiée aux opérations de capital-développement et de transmission (LBO) auprès de PME et ETI françaises en forte croissance.

Missions de fin d'études :
- Participer au screening d'opportunités d'investissement, à l'analyse sectorielle et à l'examen des mémorandums d'information.
- Construire des modèles financiers complexes sous Excel (modèles LBO avec calendrier d'endettement, analyses de sensibilité).
- Participer aux travaux de due diligence financière, juridique, stratégique et ESG aux côtés des auditeurs externes.
- Rédiger les notes d'investissement argumentées soumises aux comités d'engagement.
- Assurer le suivi des participations en portefeuille (reportings trimestriels, calculs de valeur liquidative).

Profil :
- Étudiant(e) en dernière année de Grande École de Commerce (HEC, ESSEC, ESCP, EM Lyon...) ou d'Ingénieur, ou Master 2 Finance d'Entreprise (Dauphine).
- Maîtrise exceptionnelle de la modélisation financière sous Excel, esprit de synthèse acéré et anglais courant.`,
    competences: [
      "Modélisation financière LBO sous Excel",
      "Analyse financière de bilans et comptes de résultat",
      "Due diligence & Valorisation d'entreprises",
      "Rédaction de comités d'investissement",
      "Évaluation des risques & Critères ESG",
      "Anglais financier bilingue"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-02-28",
    teletravail: true,
    source_name: "JobTeaser / Bpifrance",
    source_url: "https://www.bpifrance.fr",
    slug: "offre-stage-pfe-analyste-private-equity-bpifrance-paris-31-octobre-2026",
    seo_title: "Stage PFE Analyste Private Equity Paris | Bpifrance",
    seo_meta: "Offre stage PFE Analyste Capital-Investissement / Private Equity chez Bpifrance à Paris. Modélisation LBO, due diligence. Rémunération 1500-2500€/mois.",
    faq: [
      {
        question: "Ce stage constitue-t-il un tremplin pour un poste d'analyste junior ?",
        answer: "Oui, les meilleurs stagiaires de fin d'études sont systématiquement considérés pour les ouvertures de postes d'Analyste en CDI."
      }
    ]
  },

  // =========================================================================
  // 15. 🧭 CONSEIL EN STRATÉGIE : STAGE PFE CONSULTANT (ID 7582)
  // =========================================================================
  {
    id: 7582,
    titre: "Stage PFE Consultant en Stratégie & Organisation Industrielle (F/H)",
    entreprise: "Roland Berger",
    secteur: "Conseil / Audit",
    ville: "Lyon",
    type_contrat: "Stage",
    salaire: "1 400 à 2 200 € / mois",
    description: `Pour son bureau lyonnais accompagnant les grands industriels et champions régionaux de la santé et de la chimie, Roland Berger recherche un(e) Stagiaire Consultant(e) en Stratégie pour une durée de 6 mois.

Missions :
- Participer à des missions de diagnostic stratégique, de réorganisation de chaînes d'approvisionnement et de décarbonation industrielle.
- Réaliser des études de marché approfondies, analyses de la concurrence et benchmarks internationaux.
- Mener des entretiens avec des experts métiers et des dirigeants opérationnels.
- Modéliser les impacts financiers et opérationnels des plans de transformation.
- Préparer et co-animer des ateliers de travail et concevoir des présentations percutantes pour les comités exécutifs.

Profil :
- Étudiant(e) en dernière année de Grande École de Commerce ou d'Ingénieur, ou IEP Paris.
- Forte capacité d'analyse quantitative et qualitative, rigueur intellectuelle, autonomie et maîtrise de l'anglais.`,
    competences: [
      "Conseil en stratégie de direction générale",
      "Analyses quantitatives & Modélisation",
      "Benchmark concurrentiel & Études de marché",
      "Storytelling & Présentations PowerPoint percutantes",
      "Transformation industrielle & ESG",
      "Anglais courant indispensable"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-02-28",
    teletravail: true,
    source_name: "Welcome to the Jungle / Roland Berger",
    source_url: "https://www.welcometothejungle.com",
    slug: "offre-stage-pfe-consultant-strategie-roland-berger-lyon-31-octobre-2026",
    seo_title: "Stage PFE Consultant en Stratégie Lyon | Roland Berger",
    seo_meta: "Stage PFE Consultant en Stratégie chez Roland Berger à Lyon. Missions de direction générale, benchmarks, industrie. Gratification 1400-2200€/mois.",
    faq: [
      {
        question: "Des déplacements chez les clients sont-ils prévus ?",
        answer: "Oui, des déplacements ponctuels en Auvergne-Rhône-Alpes et en Europe sont organisés selon le calendrier des missions."
      }
    ]
  },

  // =========================================================================
  // 16. 🛒 ACHATS : ALTERNANCE ACHETEUR JUNIOR INDUSTRIEL (ID 7583)
  // =========================================================================
  {
    id: 7583,
    titre: "Alternance Acheteur Junior Industriel & Négociation Fournisseurs (F/H)",
    entreprise: "Renault Group",
    secteur: "Achats / Commerce",
    ville: "Le Mans",
    type_contrat: "Alternance",
    salaire: "1 000 à 1 700 € / mois (selon barème apprentissage métallurgie)",
    description: `À l'usine Renault Group du Mans (72), site historique de fabrication des liaisons au sol et châssis, vous rejoignez la direction des achats industriels pour une alternance de 12 à 24 mois.

Missions :
- Gérer un portefeuille d'achats de matières premières, outillages mécaniques et prestations de maintenance industrielle.
- Rédiger les cahiers des charges fonctionnels en collaboration avec les ingénieurs méthodes et production.
- Lancer les appels d'offres, analyser comparativement les devis et négocier les conditions tarifaires, de livraison et de garantie.
- Suivre les performances des fournisseurs (taux de service OTD, qualité PPM, conformité RSE) et auditer les prestataires.
- Suivre les commandes et les imputations budgétaires dans l'ERP SAP.

Profil :
- Préparation d'un Master 1 ou 2 en Management des Achats (DESMA, MAI...), École de Commerce ou Ingénieur.
- Aisance relationnelle, capacités de négociation fermes et respectueuses, maîtrise d'Excel et anglais professionnel.`,
    competences: [
      "Achats industriels & Consultation fournisseurs",
      "Négociation commerciale & Contractualisation",
      "Gestion de portefeuille & ERP SAP",
      "Évaluation des fournisseurs & Démarche RSE",
      "Analyse des coûts complets (TCO)",
      "Anglais de négociation"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-01-31",
    teletravail: true,
    source_name: "La Bonne Alternance / Renault Careers",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-acheteur-industriel-renault-le-mans-31-octobre-2026",
    seo_title: "Alternance Acheteur Industriel Le Mans | Renault Group",
    seo_meta: "Offre d'alternance Acheteur Junior Industriel à l'usine Renault du Mans. Négociation, SAP, évaluation fournisseurs. Rémunération convention métallurgie.",
    faq: [
      {
        question: "L'alternance ouvre-t-elle droit aux tarifs préférentiels collaborateurs sur les véhicules ?",
        answer: "Oui, les alternants ont accès aux remises sur les véhicules neufs et d'occasion du Groupe Renault."
      }
    ]
  },

  // =========================================================================
  // 17. 🦺 HSE : ALTERNANCE ANIMATEUR SÉCURITÉ ENVIRONNEMENT (ID 7584)
  // =========================================================================
  {
    id: 7584,
    titre: "Alternance Animateur Hygiène, Sécurité & Environnement (HSE) (F/H)",
    entreprise: "Haropa Port du Havre",
    secteur: "Qualité / Sécurité / Environnement",
    ville: "Le Havre",
    type_contrat: "Alternance",
    salaire: "1 000 à 1 700 € / mois (selon barème apprentissage)",
    description: `Sur la zone industrialo-portuaire du Havre (76), premier complexe logistique et maritime français, la direction HSE de Haropa Port recrute un(e) Alternant(e) Animateur(trice) Prévention pour une mission de 12 à 24 mois.

Missions :
- Réaliser les visites de sécurité quotidiennes sur les quais, chantiers d'aménagement et terminaux à conteneurs.
- Participer à l'analyse méthodique des accidents et incidents avec la méthode de l'arbre des causes.
- Mettre à jour les unités de travail du Document Unique d'Évaluation des Risques Professionnels (DUERP).
- Préparer et animer des causeries et quarts d'heure sécurité auprès des personnels portuaires et des sous-traitants.
- Suivre les indicateurs de tri sélectif, de gestion des eaux pluviales et de respect de la réglementation ICPE.

Profil :
- Préparation d'un Bachelor ou Master QHSE / Gestion des Risques Industriels.
- Sens du contact, pédagogie, posture ferme et bienveillante face aux risques et intérêt pour le milieu maritime.`,
    competences: [
      "Animation de la sécurité & Causeries terrain",
      "Évaluation des risques professionnels (DUERP)",
      "Analyse des accidents (Arbre des causes)",
      "Réglementation portuaire & Sites ICPE",
      "Protection de l'environnement & Déchets",
      "Permis B & Disponibilité terrain"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-01-31",
    teletravail: true,
    source_name: "La Bonne Alternance / Haropa Port",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-animateur-hse-haropa-port-le-havre-31-octobre-2026",
    seo_title: "Alternance Animateur HSE Port du Havre | Haropa Port",
    seo_meta: "Offre d'alternance Animateur HSE sur la zone portuaire du Havre chez Haropa Port. DUERP, visites sécurité, ICPE. Rémunération légale de l'apprentissage.",
    faq: [
      {
        question: "Un véhicule de service est-il prévu pour les déplacements sur le port ?",
        answer: "Oui, un véhicule de service du parc portuaire est mis à disposition pour les tournées de prévention."
      }
    ]
  },

  // =========================================================================
  // 18. 📏 MÉTROLOGIE : STAGE PFE INGÉNIEUR MÉTROLOGIE (ID 7585)
  // =========================================================================
  {
    id: 7585,
    titre: "Stage PFE Ingénieur Métrologie & Contrôle Qualité Dimensionnelle (F/H)",
    entreprise: "Trescal",
    secteur: "Qualité / Sécurité / Environnement",
    ville: "Metz",
    type_contrat: "Stage",
    salaire: "1 000 à 1 500 € / mois",
    description: `Au sein du laboratoire d'étalonnage accrédité Trescal à Metz (57), leader mondial des services de métrologie pour l'aéronautique, l'automobile et le médical, vous réalisez votre stage de fin d'études d'ingénieur.

Missions :
- Mettre à jour et optimiser les plans d'étalonnage et de raccordement des étalons de référence dimensionnels et électriques.
- Calculer les incertitudes de mesure selon le guide GUM (Guide to the Expression of Uncertainty in Measurement).
- Développer des programmes d'automatisation des bancs d'étalonnage sous LabVIEW et Python.
- Préparer le laboratoire pour le renouvellement de l'accréditation ISO/CEI 17025 délivrée par le COFRAC.
- Rédiger les procédures techniques d'étalonnage et former les techniciens aux nouvelles méthodes de mesure sans contact.

Profil :
- Étudiant(e) en 5e année d'école d'ingénieur Mesures Physiques, Métrologie, Matériaux ou Qualité.
- Esprit d'analyse méthodique, rigueur mathématique et connaissance de la norme ISO 17025.`,
    competences: [
      "Métrologie dimensionnelle & Électrique",
      "Calcul des incertitudes de mesure (Guide GUM)",
      "Norme d'accréditation ISO/CEI 17025 & COFRAC",
      "Automatisation de bancs LabVIEW / Python",
      "Contrôle qualité d'instruments de mesure",
      "Rédaction de procédures techniques"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-02-28",
    teletravail: true,
    source_name: "JobTeaser / Trescal",
    source_url: "https://www.trescal.com",
    slug: "offre-stage-pfe-ingenieur-metrologie-trescal-metz-31-octobre-2026",
    seo_title: "Stage PFE Ingénieur Métrologie Metz | Trescal",
    seo_meta: "Stage PFE Ingénieur Métrologie chez Trescal à Metz. Incertitudes de mesure, ISO 17025, automatisation LabVIEW. Gratification 1000-1500€/mois. Postulez.",
    faq: [
      {
        question: "L'accréditation COFRAC est-elle au centre du stage ?",
        answer: "Oui, vous participerez activement à la revue documentaire et aux audits blancs préalables à l'inspection COFRAC."
      }
    ]
  },

  // =========================================================================
  // 19. 👓 OPTIQUE : ALTERNANCE OPTICIEN-LUNETIER (ID 7586)
  // =========================================================================
  {
    id: 7586,
    titre: "Alternance Opticien-Lunetier & Réfraction (F/H)",
    entreprise: "GrandOptical",
    secteur: "Santé / Médical",
    ville: "Perpignan",
    type_contrat: "Alternance",
    salaire: "1 000 à 1 500 € / mois (selon barème apprentissage)",
    description: `En magasin GrandOptical à Perpignan (66), vous rejoignez une équipe d'opticiens diplômés pour une alternance de 24 mois axée sur le conseil visuel et le taillage de verres de haute technologie.

Missions :
- Accueillir, écouter et conseiller les clients dans le choix de leurs montures optiques et solaires adaptées à leur morphologie.
- Effectuer les prises de mesures précises (écart pupillaire, hauteur de montage) avec des colonnes de centrage digitales.
- Réaliser le meulage, le centrage et le montage des verres ophtalmiques en atelier sur meuleuses numériques.
- Assister l'opticien référent lors des examens de vue et du renouvellement d'ordonnances de réfraction.
- Gérer le tiers payant auprès des mutuelles et le suivi des dossiers de prise en charge 100% Santé.

Profil recherché :
- Étudiant(e) préparant un BTS Opticien-Lunetier ou une Licence Pro Optique en alternance.
- Excellent relationnel, minutie manuelle en atelier et intérêt pour la santé visuelle.`,
    competences: [
      "Prise de mesures optiques & Centrage digital",
      "Taillage et montage de verres en atelier",
      "Conseil morphologique & Vente de montures",
      "Gestion du tiers payant mutuelles & 100% Santé",
      "Notions de réfraction et d'adaptation lentilles",
      "Sens du contact client et de l'écoute"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-01-31",
    teletravail: false,
    source_name: "La Bonne Alternance / GrandVision",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-opticien-lunetier-grandoptical-perpignan-31-octobre-2026",
    seo_title: "Alternance Opticien-Lunetier Perpignan | GrandOptical",
    seo_meta: "Offre d'alternance Opticien-Lunetier chez GrandOptical à Perpignan. Atelier de montage, réfraction, conseil clients. Rémunération légale de l'apprentissage.",
    faq: [
      {
        question: "L'enseigne propose-t-elle des équipements offerts à l'alternant ?",
        answer: "Oui, un équipement optique complet de correction est offert annuellement à l'alternant dès son embauche."
      }
    ]
  },

  // =========================================================================
  // 20. 💊 PHARMACIE OFFICINE : ALTERNANCE PRÉPARATEUR (ID 7587)
  // =========================================================================
  {
    id: 7587,
    titre: "Alternance Préparateur en Pharmacie d'Officine (F/H)",
    entreprise: "Pharmacie de l'Hôtel de Ville",
    secteur: "Santé / Médical",
    ville: "Caen",
    type_contrat: "Alternance",
    salaire: "1 000 à 1 500 € / mois (selon barème légal)",
    description: `Grande officine de centre-ville à Caen (14), dotée d'une forte activité de conseil et d'orthopédie, nous recrutons un(e) Alternant(e) Préparateur(trice) en Pharmacie pour une formation de 24 mois en contrat d'apprentissage.

Missions :
- Délivrer les médicaments sur ordonnance sous le contrôle permanent du pharmacien titulaire.
- Conseiller les patients sur les produits d'automédication, de parapharmacie, de phytothérapie et de matériel médical.
- Réaliser les préparations magistrales et officinales simples en conformité avec les Bonnes Pratiques de Préparation.
- Réceptionner les commandes quotidiennes des grossistes répartiteurs, contrôler la chaîne du froid et ranger les stocks.
- Participer à la préparation des piluliers hebdomadaires pour les résidences seniors partenaires.

Profil :
- Entrée en Brevet Professionnel (BP) ou DEUST Préparateur / Technicien en Pharmacie.
- Sens de la déontologie, rigueur absolue, discrétion médicale et grande empathie auprès des patients.`,
    competences: [
      "Délivrance sous ordonnance & Règle des 5B",
      "Préparations magistrales & Bonnes Pratiques",
      "Conseil en automédication & Parapharmacie",
      "Gestion des stocks & Logiciel officinal (WinPharma/LGPI)",
      "Chaîne du froid & Produits thermosensibles",
      "Écoute bienveillante & Déontologie de santé"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-01-31",
    teletravail: false,
    source_name: "La Bonne Alternance / Ordre des Pharmaciens",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-preparateur-pharmacie-officine-caen-31-octobre-2026",
    seo_title: "Alternance Préparateur en Pharmacie Caen | Pharmacie Officine",
    seo_meta: "Alternance Préparateur en Pharmacie d'Officine à Caen. Délivrance, conseil, préparations magistrales. Rémunération légale de l'apprentissage.",
    faq: [
      {
        question: "L'officine est-elle ouverte les dimanches ?",
        answer: "Non, les horaires de travail de l'alternant s'effectuent en semaine et le samedi selon le planning établi avec le CFA."
      }
    ]
  },

  // =========================================================================
  // 21. 🥗 DIÉTÉTIQUE : ALTERNANCE DIÉTÉTICIEN HOSPITALIER (ID 7588)
  // =========================================================================
  {
    id: 7588,
    titre: "Alternance Diététicien(ne) Nutritionniste Hospitalier (F/H)",
    entreprise: "CHU de Reims",
    secteur: "Santé / Médical",
    ville: "Reims",
    type_contrat: "Alternance",
    salaire: "1 000 à 1 500 € / mois (selon barème fonction publique)",
    description: `Au sein du pôle Nutrition Clinique du CHU de Reims (51), vous rejoignez l'équipe des diététiciens hospitaliers pour une alternance de 24 mois au chevet des patients et en liaison avec la restauration collective.

Missions :
- Réaliser les bilans nutritionnels et le dépistage précoce de la dénutrition chez les patients hospitalisés.
- Adapter les régimes alimentaires thérapeutiques (diabète, insuffisance rénale, dysphagie, oncologie).
- Participer à l'animation d'ateliers d'Éducation Thérapeutique du Patient (ETP) en cardiologie et métabolisme.
- Contrôler le respect des plans alimentaires et des fiches techniques auprès de l'Unité Centrale de Production Alimentaire (UCPA).
- Rédiger les transmissions diététiques ciblées dans le dossier patient informatisé (DPI).

Profil :
- Étudiant(e) préparant un BTS Diététique ou un BUT Génie Biologique option Diététique et Nutrition en alternance.
- Pédagogie, sens de l'écoute, rigueur clinique et goût pour le travail interprofessionnel avec les équipes soignantes.`,
    competences: [
      "Diététique clinique & Dépistage dénutrition",
      "Régimes alimentaires thérapeutiques",
      "Éducation Thérapeutique du Patient (ETP)",
      "Liaison avec la restauration hospitalière (GEMRCN)",
      "Dossier Patient Informatisé (DPI)",
      "Empathie & Communication soignant-soigné"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-01-31",
    teletravail: false,
    source_name: "La Bonne Alternance / CHU de Reims",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-dieteticien-nutritionniste-chu-reims-31-octobre-2026",
    seo_title: "Alternance Diététicien Hospitalier Reims | CHU de Reims",
    seo_meta: "Offre d'alternance Diététicien(ne) Nutritionniste au CHU de Reims. Dénutrition, éducation thérapeutique, nutrition clinique. Rémunération légale.",
    faq: [
      {
        question: "Une convention de stage ou contrat d'apprentissage est-il signé avec le CHU ?",
        answer: "Le poste est conclu sous contrat d'apprentissage de la fonction publique hospitalière avec accès aux avantages du personnel."
      }
    ]
  },

  // =========================================================================
  // 22. 🩻 PHYSIQUE MÉDICALE : STAGE PFE PHYSIQUE MÉDICALE (ID 7589)
  // =========================================================================
  {
    id: 7589,
    titre: "Stage PFE Ingénieur Physique Médicale & Dosimétrie Radiothérapie (F/H)",
    entreprise: "Institut de Cancérologie de Lorraine (ICL)",
    secteur: "Santé / Médical",
    ville: "Nancy",
    type_contrat: "Stage",
    salaire: "1 000 à 1 350 € / mois",
    description: `À l'Institut de Cancérologie de Lorraine (ICL) à Nancy (54), Centre de Lutte Contre le Cancer (CLCC), vous intégrez le service de Physique Médicale pour un stage de fin d'études dédié à l'optimisation des plans de traitement en radiothérapie stéréotaxique.

Missions de fin d'études :
- Participer aux contrôles qualité dosimétriques périodiques sur les accélérateurs linéaires de particules (TrueBeam, Halcyon).
- Modéliser et comparer les distributions de dose délivrées sur des fantômes anthropomorphes à l'aide de chambres d'ionisation et films radiochromiques.
- Évaluer l'apport des algorithmes d'intelligence artificielle pour le recalage d'images et la segmentation automatique des organes à risque (TPS RayStation).
- Développer des scripts Python pour l'analyse automatisée des données de contrôle qualité patient (portal dosimetry).
- Participer à la rédaction des protocoles d'assurance qualité conformes aux directives ASN.

Profil :
- Master 2 Physique Médicale (préparatoire au DQPRM) ou École d'Ingénieur Biomédical / Physique des rayonnements.
- Rigueur mathématique extrême, bases en radioprotection et compétences en programmation Python.`,
    competences: [
      "Physique médicale & Dosimétrie clinique",
      "Contrôle qualité des accélérateurs linéaires",
      "Systèmes de planification de traitement (TPS RayStation)",
      "Radiothérapie stéréotaxique (SBRT/SRS)",
      "Scripting Python & Analyse de données DICOM",
      "Réglementation sûreté nucléaire & ASN"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-02-28",
    teletravail: false,
    source_name: "JobTeaser / ICL Nancy",
    source_url: "https://www.icl-lorraine.fr",
    slug: "offre-stage-pfe-physique-medicale-icl-nancy-31-octobre-2026",
    seo_title: "Stage PFE Physique Médicale & Radiothérapie Nancy | ICL",
    seo_meta: "Offre stage PFE Ingénieur Physique Médicale et Dosimétrie à l'Institut de Cancérologie de Lorraine à Nancy. TPS, accélérateurs. Gratification 1000-1350€.",
    faq: [
      {
        question: "Ce stage prépare-t-il au concours du DQPRM ?",
        answer: "Oui, le stage est conçu pour les étudiants préparant le concours d'entrée au diplôme de qualification en physique radiologique et médicale (DQPRM)."
      }
    ]
  },

  // =========================================================================
  // 23. 🏨 HÔTELLERIE : ALTERNANCE RÉCEPTIONNISTE HÔTEL DE LUXE (ID 7590)
  // =========================================================================
  {
    id: 7590,
    titre: "Alternance Réceptionniste & Assistant Hôtellerie 4* / 5* (F/H)",
    entreprise: "Hôtel du Palais Biarritz (Hyatt)",
    secteur: "Hôtellerie / Restauration",
    ville: "Biarritz",
    type_contrat: "Alternance",
    salaire: "1 000 à 1 500 € / mois (selon barème légal)",
    description: `L'Hôtel du Palais à Biarritz (64), palace mythique de la côte basque affilié à The Unbound Collection by Hyatt, recrute un(e) Alternant(e) Réceptionniste / Front Desk Agent pour une formation de 12 à 24 mois d'excellence hôtelière.

Missions :
- Accueillir chaleureusement les hôtes internationaux, procéder aux formalités de check-in et check-out avec élégance et prévenance.
- Répondre aux demandes de conciergerie, réservations gastronomiques, transferts et activités sur le Pays basque.
- Assurer la facturation des séjours, le suivi des encaissements et la clôture journalière sur le PMS Opera Cloud.
- Veiller à la satisfaction sur mesure des clients fidèles (programme World of Hyatt) et traiter proactivement toute remarque.
- Collaborer étroitement avec les équipes d'étage (gouvernantes) et de restauration pour une expérience fluide.

Profil :
- Étudiant(e) en BTS MHR option Hébergement, Licence Pro Hôtellerie Internationale ou Bachelor Hospitality.
- Excellente présentation, courtoisie naturelle, anglais bilingue indispensable (une seconde langue étrangère est un atout).`,
    competences: [
      "Accueil et conciergerie hôtellerie haut de gamme",
      "Logiciel hôtelier PMS Opera Cloud",
      "Check-in, check-out & Facturation de séjours",
      "Fidélisation clients de luxe & Standards de marque",
      "Anglais bilingue obligatoire",
      "Sens de l'étiquette et discrétion"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-01-31",
    teletravail: false,
    source_name: "La Bonne Alternance / Hyatt Careers",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-receptionniste-hotel-du-palais-biarritz-31-octobre-2026",
    seo_title: "Alternance Réceptionniste Hôtel de Luxe Biarritz | Hôtel du Palais",
    seo_meta: "Offre d'alternance Réceptionniste à l'Hôtel du Palais à Biarritz (Hyatt). Accueil d'exception, Opera PMS, standards 5 étoiles. Rémunération légale.",
    faq: [
      {
        question: "L'uniforme est-il fourni par l'hôtel ?",
        answer: "Oui, la garde-robe complète de service est sur mesure, fournie et entretenue gratuitement par la blanchisserie de l'hôtel."
      }
    ]
  },

  // =========================================================================
  // 24. 🥖 BOULANGERIE : ALTERNANCE BOULANGER-PÂTISSIER (ID 7591)
  // =========================================================================
  {
    id: 7591,
    titre: "Alternance Artisan Boulanger-Pâtissier & Viennoiserie (F/H)",
    entreprise: "Maison Bannier Artisanale",
    secteur: "Artisanat / Métiers de bouche",
    ville: "Orléans",
    type_contrat: "Alternance",
    salaire: "1 000 à 1 500 € / mois (selon barème apprentissage)",
    description: `Maison Bannier, boulangerie artisanale renommée d'Orléans (45) travaillant exclusivement avec des farines locales label rouge et levains naturels, recrute un(e) Apprenti(e) Boulanger-Pâtissier pour une durée de 24 mois.

Missions :
- Participer au pétrissage, au pointage, au façonnage manuel et à la cuisson des pains spéciaux et baguettes de tradition.
- Confectionner les viennoiseries pur beurre tourées maison (croissants, pains au chocolat, brioches feuilletées).
- Réaliser les bases de pâtisserie boulangère : tartes de saison, éclairs, flans traditionnels et gâteaux de voyage.
- Respecter scrupuleusement les règles d'hygiène HACCP, la traçabilité des ingrédients et l'entretien du fournil.
- Organiser le réapprovisionnement de la boutique pour les fournées matinales et de fin d'après-midi.

Profil :
- Entrée en CAP Boulanger, CAP Pâtissier, Mention Complémentaire ou Bac Pro Boulangerie-Pâtisserie.
- Motivation sincère pour le travail artisanal, bonne endurance physique et ponctualité pour les horaires du matin.`,
    competences: [
      "Fabrication de pain sur levain naturel",
      "Tourage et viennoiserie maison pur beurre",
      "Pâtisserie boulangère traditionnelle",
      "Cuisson au four à sole & Gestion des buées",
      "Normes d'hygiène et traçabilité HACCP",
      "Sens du travail artisanal bien fait"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-01-31",
    teletravail: false,
    source_name: "La Bonne Alternance / Chambre de Métiers",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-boulanger-patissier-maison-bannier-orleans-31-octobre-2026",
    seo_title: "Alternance Boulanger-Pâtissier Orléans | Maison Bannier",
    seo_meta: "Offre d'alternance Boulanger-Pâtissier artisanal à Orléans chez Maison Bannier. Pain au levain, viennoiserie maison. Rémunération légale de l'apprentissage.",
    faq: [
      {
        question: "Quels sont les horaires de travail au fournil ?",
        answer: "Le travail au fournil débute tôt le matin (ex: 5h00) avec repos hebdomadaire fixe et respect des durées légales pour les apprentis."
      }
    ]
  },

  // =========================================================================
  // 25. 💇 COIFFURE : ALTERNANCE COIFFEUR-STYLISTE (ID 7592)
  // =========================================================================
  {
    id: 7592,
    titre: "Alternance Coiffeur-Styliste Visagiste & Coloriste (F/H)",
    entreprise: "Salon Jean Louis David",
    secteur: "Services aux Particuliers / Coiffure",
    ville: "Valence",
    type_contrat: "Alternance",
    salaire: "1 000 à 1 400 € / mois (selon barème apprentissage)",
    description: `Le salon Jean Louis David de Valence (26) recrute un(e) Apprenti(e) Coiffeur(se) Styliste Visagiste pour un contrat d'apprentissage de 24 mois.

Missions :
- Accueillir la clientèle avec convivialité, réaliser les diagnostics capillaires et prodiguer des conseils personnalisés.
- Réaliser les shampooings massants, soins profonds et rituels capillaires en bac.
- Apprendre et exécuter les techniques de coupes géométriques exclusives, dégradés, coiffages et brushings tendance.
- Préparer et appliquer les techniques de coloration, balayages, mèches et gloss sous la supervision du maître d'apprentissage.
- Participer à la vente de produits professionnels de soin et veiller à la propreté irréprochable du salon.

Profil :
- Entrée en CAP Métiers de la Coiffure ou préparation d'un Brevet Professionnel (BP) Coiffure.
- Sens artistique, écoute, présentation soignée, dynamisme et goût prononcé pour la mode et les tendances.`,
    competences: [
      "Diagnostic capillaire & Conseil visagisme",
      "Techniques de coupe femme et homme",
      "Coloration, balayages & Éclaircissement",
      "Shampooings massants & Soins en bac",
      "Conseil et vente de produits capillaires",
      "Relation client & Esprit d'équipe"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-01-31",
    teletravail: false,
    source_name: "La Bonne Alternance / Jean Louis David",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-coiffeur-styliste-jean-louis-david-valence-31-octobre-2026",
    seo_title: "Alternance Coiffeur-Styliste Valence | Jean Louis David",
    seo_meta: "Offre d'alternance Coiffeur Styliste et Coloriste à Valence chez Jean Louis David. Coupes, coloration, accueil client. Rémunération légale de l'apprentissage.",
    faq: [
      {
        question: "L'enseigne propose-t-elle des formations techniques ?",
        answer: "Oui, des stages réguliers à l'académie de formation Jean Louis David sont prévus tout au long de l'apprentissage."
      }
    ]
  },

  // =========================================================================
  // 26. 🔧 AUTOMOBILE : ALTERNANCE TECHNICIEN APRÈS-VENTE (ID 7593)
  // =========================================================================
  {
    id: 7593,
    titre: "Alternance Technicien Après-Vente & Diagnostic Automobile (F/H)",
    entreprise: "Groupe Hess Automobile (Peugeot)",
    secteur: "Automobile / Mécanique",
    ville: "Belfort",
    type_contrat: "Alternance",
    salaire: "1 000 à 1 600 € / mois (selon barème apprentissage)",
    description: `La concession Peugeot du Groupe Hess Automobile à Belfort (90) recrute un(e) Alternant(e) Technicien(ne) de Maintenance et Diagnostic Automobile pour une durée de 24 mois.

Missions :
- Réaliser les opérations de maintenance périodique (vidanges, freins, pneumatiques, distributions) sur véhicules particuliers et utilitaires.
- Utiliser les valises de diagnostic électronique (DiagBox) pour la recherche de pannes multiplexées, capteurs et calculateurs.
- Intervenir sur les motorisations hybrides et 100% électriques en respectant les consignes de sécurité haute tension.
- Établir les devis de réparation et expliquer avec clarté les travaux réalisés aux clients lors de la restitution du véhicule.
- Compléter les fiches d'ordre de réparation dématérialisées sur la tablette d'atelier.

Profil recherché :
- Préparation d'un Bac Pro Maintenance des Véhicules, d'un BTS MV ou d'un CQP Technicien Expert Automobile.
- Rigueur méthodique, esprit d'analyse logique et attrait pour les nouvelles technologies automobiles électrifiées.`,
    competences: [
      "Maintenance mécanique automobile multimarque",
      "Diagnostic électronique embarqué (Valise DiagBox)",
      "Habilitation électrique véhicules hybrides/électriques (B2VL)",
      "Recherche de pannes électriques et multiplexage",
      "Accueil et relation client en atelier",
      "Respect des consignes de sécurité constructeur"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-01-31",
    teletravail: false,
    source_name: "La Bonne Alternance / Groupe Hess",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-technicien-apres-vente-automobile-peugeot-belfort-31-octobre-2026",
    seo_title: "Alternance Technicien Automobile Belfort | Peugeot Hess",
    seo_meta: "Alternance Technicien Après-Vente Automobile chez Peugeot à Belfort. Diagnostic électronique, maintenance hybride/électrique. Rémunération légale.",
    faq: [
      {
        question: "L'habilitation électrique B2VL est-elle passée en formation ?",
        answer: "Oui, la formation et la certification pour l'habilitation haute tension électrique sont assurées durant l'alternance."
      }
    ]
  },

  // =========================================================================
  // 27. 🛫 AÉROPORTUAIRE : ALTERNANCE EXPLOITATION AÉROPORT (ID 7594)
  // =========================================================================
  {
    id: 7594,
    titre: "Alternance Agent d'Exploitation & Coordination Aéroportuaire (F/H)",
    entreprise: "Groupe ADP (Aéroports de Paris CDG)",
    secteur: "Logistique / Transport",
    ville: "Roissy-en-France",
    type_contrat: "Alternance",
    salaire: "1 000 à 1 600 € / mois (selon barème apprentissage)",
    description: `Au sein de l'aéroport Paris-Charles de Gaulle à Roissy (95), hub international majeur géré par le Groupe ADP, vous intégrez le Centre de Contrôle Opérationnel d'un terminal pour une alternance de 12 à 24 mois.

Missions :
- Coordonner en temps réel les opérations au sol entre les compagnies aériennes, les assistants en escale et les services de l'État.
- Réguler et fluidifier les flux de passagers dans les zones d'enregistrement, de contrôle sûreté (PIF) et aux portes d'embarquement.
- Suivre les systèmes automatisés de tri et de traitement des bagages (TBS) et gérer les aléas d'acheminement.
- Veiller à l'application stricte des consignes de sécurité et de sûreté aéroportuaire en zone côté piste (airside) et côté ville.
- Rédiger les comptes rendus d'événements et de ponctualité des vols au sein de la main courante d'exploitation.

Profil :
- Préparation d'un BTS Gestion des Transports, Licence Pro Métiers de l'Aérien ou Bachelor Management Aéroportuaire.
- Sang-froid, réactivité, excellent relationnel, anglais bilingue et aptitude au travail en horaires décalés.`,
    competences: [
      "Coordination des opérations aéroportuaires sol",
      "Régulation des flux passagers & Gestion des files",
      "Systèmes bagages TBS & Suivi ponctualité",
      "Sûreté aéroportuaire & Réglementation OACI",
      "Anglais aéroportuaire bilingue obligatoire",
      "Gestion du stress & Travail en équipe"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-01-31",
    teletravail: false,
    source_name: "La Bonne Alternance / Groupe ADP",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-agent-exploitation-aeroportuaire-adp-roissy-31-octobre-2026",
    seo_title: "Alternance Exploitation Aéroportuaire Roissy | Groupe ADP",
    seo_meta: "Offre d'alternance Agent d'Exploitation Aéroportuaire au Terminal Paris-CDG (Groupe ADP). Coordination des vols, sûreté, flux passagers. Rémunération légale.",
    faq: [
      {
        question: "Une habilitation d'accès en zone réservée est-elle requise ?",
        answer: "Oui, l'obtention du titre de circulation aéroportuaire (badge rouge) avec enquête de sécurité préfectorale est indispensable."
      }
    ]
  },

  // =========================================================================
  // 28. ⚓ PORTUAIRE : STAGE PFE INGÉNIEUR LOGISTIQUE PORTUAIRE (ID 7595)
  // =========================================================================
  {
    id: 7595,
    titre: "Stage PFE Ingénieur Logistique & Exploitation Portuaire (F/H)",
    entreprise: "Grand Port Maritime de Dunkerque",
    secteur: "Logistique / Transport",
    ville: "Dunkerque",
    type_contrat: "Stage",
    salaire: "1 000 à 1 500 € / mois",
    description: `Au sein de la Direction des Opérations du Grand Port Maritime de Dunkerque (59), premier pôle de transport de marchandises en vrac et conteneurs des Hauts-de-France, vous travaillez sur la simulation et l'optimisation des escales maritimes.

Missions de fin d'études :
- Modéliser les flux de navires, barges fluviales et trains de fret pour optimiser l'occupation des linéaires de quais.
- Développer des indicateurs de performance (KPI) sur les cadences de déchargement des portiques et le temps d'attente sur rade.
- Construire un outil d'aide à la décision sous Python/SQL pour la planification dynamique des postes d'amarrage.
- Évaluer l'impact environnemental des escales et la réduction des émissions par le raccordement électrique des navires à quai (OPS).
- Collaborer avec les manutentionnaires portuaires, le pilotage et le remorquage maritime pour fluidifier les accès.

Profil :
- Étudiant(e) en 5e année d'école d'ingénieur Transport, Logistique Maritime ou Génie Industriel.
- Rigueur d'analyse, maîtrise de Python/SQL et d'Excel avancé, bon niveau d'anglais technique.`,
    competences: [
      "Logistique portuaire & Intermodalité rail-fleuve",
      "Planification des quais & Gestion des escales",
      "Modélisation des flux maritimes (Python / SQL)",
      "Branchement électrique des navires à quai (OPS)",
      "Indicateurs de productivité des terminaux",
      "Anglais maritime & Transport international"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-02-28",
    teletravail: true,
    source_name: "JobTeaser / Port de Dunkerque",
    source_url: "https://www.dunkerque-port.fr",
    slug: "offre-stage-pfe-logistique-portuaire-port-dunkerque-31-octobre-2026",
    seo_title: "Stage PFE Ingénieur Logistique Portuaire Dunkerque | Port de Dunkerque",
    seo_meta: "Offre stage PFE Ingénieur Logistique et Exploitation Portuaire au Grand Port Maritime de Dunkerque. Optimisation de quais, flux conteneurs. Gratification 1000-1500€.",
    faq: [
      {
        question: "Le stage prévoit-il des visites sur les terminaux en exploitation ?",
        answer: "Oui, des temps d'observation directe auprès des capitaineries et sur les postes d'amarrage sont intégrés au stage."
      }
    ]
  },

  // =========================================================================
  // 29. 🔌 MOBILITÉ ÉLECTRIQUE : STAGE PFE BORNES DE RECHARGE (ID 7596)
  // =========================================================================
  {
    id: 7596,
    titre: "Stage PFE Ingénieur Bornes de Recharge Véhicules Électriques (IRVE) (F/H)",
    entreprise: "VINCI Energies (Citeos)",
    secteur: "Énergie / Environnement",
    ville: "Nanterre",
    type_contrat: "Stage",
    salaire: "1 100 à 1 600 € / mois",
    description: `Chez Citeos (VINCI Energies) à Nanterre (92), marque dédiée aux réseaux d'énergie urbains et à l'éclairage public, vous rejoignez le pôle d'ingénierie mobilité électrique pour concevoir des hubs de recharge haute puissance.

Missions de fin d'études :
- Réaliser les études de dimensionnement électrique pour l'implantation de stations de recharge ultra-rapide (150 à 350 kW DC).
- Évaluer les bilans de puissance, chutes de tension et dimensionner les transformateurs HTA/BT et protections modulaires.
- Modéliser les algorithmes de smart charging (pilotage dynamique de la charge) pour optimiser les abonnements électriques Enedis.
- Élaborer les plans d'implantation sous AutoCAD et superviser les tests d'interopérabilité (protocoles OCPP 2.0.1 et ISO 15118).
- Participer aux réponses aux appels d'offres de concessions de recharge pour le compte de métropoles et bailleurs sociaux.

Profil :
- Étudiant(e) en 5e année d'école d'ingénieur Génie Électrique, Électrotechnique ou Énergie (ENSEEIHT, HEI, ESME...).
- Connaissance des réseaux électriques basse/moyenne tension et des normes d'installation IRVE.`,
    competences: [
      "Infrastructures de recharge (IRVE) AC & DC",
      "Électrotechnique HTA/BT & Raccordement Enedis",
      "Smart charging & Pilotage dynamique de puissance",
      "Protocoles de communication OCPP & ISO 15118",
      "Schémas électriques AutoCAD & Calculs Caneco BT",
      "Transition écologique & Mobilité décarbonée"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-02-28",
    teletravail: true,
    source_name: "JobTeaser / VINCI Energies",
    source_url: "https://www.vinci-energies.com",
    slug: "offre-stage-pfe-bornes-recharge-irve-citeos-nanterre-31-octobre-2026",
    seo_title: "Stage PFE Ingénieur Bornes de Recharge Nanterre | VINCI Energies",
    seo_meta: "Stage PFE Ingénieur Bornes de Recharge (IRVE) chez Citeos (VINCI Energies) à Nanterre. Réseaux HTA/BT, smart charging. Gratification 1100-1600€/mois.",
    faq: [
      {
        question: "Le stage mène-t-il à un recrutement chez VINCI Energies ?",
        answer: "Le secteur des bornes IRVE est en très forte croissance et constitue une priorité majeure d'embauches de jeunes ingénieurs chez VINCI."
      }
    ]
  },

  // =========================================================================
  // 30. 🌱 PAYSAGE : ALTERNANCE TECHNICIEN PAYSAGISTE (ID 7597)
  // =========================================================================
  {
    id: 7597,
    titre: "Alternance Technicien Paysagiste & Espaces Verts Durables (F/H)",
    entreprise: "Ville de Nîmes",
    secteur: "Environnement / Espaces Verts",
    ville: "Nîmes",
    type_contrat: "Alternance",
    salaire: "1 000 à 1 500 € / mois (selon barème apprentissage fonction publique)",
    description: `La Direction des Espaces Verts et de la Biodiversité de la Ville de Nîmes (30) recrute un(e) Alternant(e) Technicien(ne) Paysagiste pour participer à l'aménagement et à la végétalisation résiliente du patrimoine méditerranéen de la ville.

Missions :
- Participer aux chantiers de création et de réaménagement des parcs, squares et cours d'écoles végétalisées (îlots de fraîcheur).
- Réaliser les plantations d'arbres, arbustes et vivaces adaptés au climat méditerranéen et sobres en eau.
- Installer, régler et maintenir les systèmes d'arrosage automatique connecté goutte-à-goutte alimentés par eau recyclée.
- Entretenir les massifs, réaliser les tailles raisonnées et appliquer les principes du zéro phytosanitaire et de la gestion différenciée.
- Sensibiliser le public et les écoliers à la préservation de la biodiversité urbaine lors des événements municipaux.

Profil recherché :
- Préparation d'un Bac Pro Aménagements Paysagers, d'un BTSA Aménagements Paysagers ou d'une Licence Pro Éco-paysage.
- Goût pour le travail en extérieur, sensibilité environnementale, sens du service public et esprit d'équipe. Permis B apprécié.`,
    competences: [
      "Création et aménagement d'espaces paysagers",
      "Palette végétale méditerranéenne & Résilience sécheresse",
      "Arrosage automatique connecté & Économie d'eau",
      "Gestion différenciée & Zéro phytosanitaire",
      "Entretien, taille raisonnée & Tontes mulching",
      "Sens du travail en extérieur et en collectivité"
    ],
    date_publication: "2026-10-31",
    date_limite: "2027-01-31",
    teletravail: false,
    source_name: "La Bonne Alternance / Ville de Nîmes",
    source_url: "https://labonnealternance.apprentissage.beta.gouv.fr",
    slug: "offre-alternance-technicien-paysagiste-ville-nimes-31-octobre-2026",
    seo_title: "Alternance Technicien Paysagiste Nîmes | Ville de Nîmes",
    seo_meta: "Offre d'alternance Technicien Paysagiste à la Ville de Nîmes. Aménagements durables, végétalisation méditerranéenne, arrosage. Rémunération légale.",
    faq: [
      {
        question: "Les équipements de sécurité et de travail extérieur sont-ils fournis ?",
        answer: "Oui, la tenue complète d'espace vert, les chaussures de sécurité et les EPI sont intégralement fournis par les services municipaux."
      }
    ]
  }
];
