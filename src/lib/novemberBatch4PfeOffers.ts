import { Offre } from '../types';

export const NOVEMBER_BATCH_4_PFE_OFFRES: Offre[] = [
  // =========================================================================
  // 1. ✈️ 1 · STAGE PFE INGÉNIEUR AÉRODYNAMIQUE (ID 12101)
  // =========================================================================
  {
    id: 12101,
    titre: "Stage PFE Ingénieur Aérodynamique – Simulation CFD & Soufflerie (H/F)",
    entreprise: "Airbus Commercial Aircraft",
    secteur: "Aéronautique",
    ville: "Toulouse (31)",
    type_contrat: "Stage",
    salaire: "1 200 à 1 700 €/mois",
    description: `Au sein du département Aérodynamique & Mécanique des Fluides d'Airbus Commercial Aircraft à Toulouse, vous participez à l'optimisation des performances aérodynamiques des futures voilures et surfaces portantes d'avions commerciaux décarbonés.

Missions confiées :
- Réaliser des simulations numériques d'écoulements fluides compressibles et incompressibles (CFD) sur maquettes de surface portante.
- Comparer et corréler les résultats CFD avec les données expérimentales acquises lors des campagnes d'essais en soufflerie.
- Analyser la traînée induite et la traînée de frottement pour formuler des propositions de modifications géométriques et d'optimisation de forme (winglets, profil d'aile).
- Participer aux revues techniques avec les bureaux d'études structures et performances avion.

Profil recherché :
- Étudiant(e) en dernière année d'école d'ingénieur (Bac+5) avec spécialité Aéronautique, Mécanique des Fluides ou Énergétique.
- Maîtrise des logiciels de calcul CFD (OpenFOAM, Ansys Fluent ou Star-CCM+) et des langages de script (Python ou MATLAB).
- Anglais technique courant requis pour la rédaction des rapports d'essais et les échanges internationaux.`,
    competences: [
      "Mécanique des fluides & Aérodynamique",
      "Simulation CFD (OpenFOAM, Ansys Fluent)",
      "Python / MATLAB",
      "Essais en soufflerie & Corrélation",
      "Optimisation de forme & Traînée",
      "Anglais technique"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-02-28",
    teletravail: true,
    source_name: "JobTeaser / Airbus Careers",
    source_url: "https://www.airbus.com",
    slug: "stage-pfe-ingenieur-aerodynamique-airbus-toulouse-novembre-2026",
    seo_title: "Stage PFE Ingénieur Aérodynamique Toulouse | Airbus",
    seo_meta: "Stage PFE Ingénieur Aérodynamique chez Airbus Commercial Aircraft à Toulouse (31). Simulation CFD, essais en soufflerie, profil porteur. 1200-1700€/mois.",
    faq: [
      {
        question: "Quelle est la durée et la période de ce stage PFE ?",
        answer: "Le stage est prévu pour une durée de 6 mois à temps plein, avec un démarrage possible entre février et avril 2027."
      },
      {
        question: "Le télétravail est-il autorisé pour ce PFE chez Airbus ?",
        answer: "Oui, un rythme hybride avec jusqu'à 2 jours de télétravail par semaine est possible selon les phases de calcul et d'essais."
      }
    ]
  },

  // =========================================================================
  // 2. 🚗 2 · STAGE PFE INGÉNIEUR CHAÎNE DE TRACTION ÉLECTRIQUE (ID 12102)
  // =========================================================================
  {
    id: 12102,
    titre: "Stage PFE Ingénieur Chaîne de Traction Électrique (H/F)",
    entreprise: "Stellantis",
    secteur: "Automobile",
    ville: "Sochaux (25)",
    type_contrat: "Stage",
    salaire: "1 200 à 1 700 €/mois",
    description: `Au sein du centre technique de recherche et développement automobile de Stellantis à Sochaux, vous rejoignez la direction e-Mobility pour concevoir et fiabiliser la prochaine génération de groupes motopropulseurs électriques.

Missions confiées :
- Conduire l'étude approfondie du rendement global du couple moteur électrique / onduleur de puissance en fonction des cycles de conduite WLTP.
- Piloter et instrumenter les campagnes d'essais sur banc d'endurance et banc moteur haute tension.
- Quantifier et cartographier les différentes pertes (pertes fer, pertes Joule, pertes de commutation de l'onduleur).
- Rédiger les rapports de validation et formuler des préconisations d'optimisation de commande moteur.

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur ou Master 2 en Génie Électrique, Électrotechnique ou Mécatronique.
- Bonnes connaissances en électronique de puissance, machines électriques et outils de simulation MATLAB / Simulink.
- Rigueur expérimentale et solide esprit d'analyse pour les essais sur banc.`,
    competences: [
      "Génie électrique & Électrotechnique",
      "Électronique de puissance (Onduleurs)",
      "MATLAB / Simulink",
      "Bancs d'essais moteurs électriques",
      "Analyse des pertes & Rendement",
      "Cycle WLTP"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-15",
    teletravail: false,
    source_name: "JobTeaser / Stellantis Careers",
    source_url: "https://www.stellantis.com",
    slug: "stage-pfe-ingenieur-chaine-traction-electrique-stellantis-sochaux-novembre-2026",
    seo_title: "Stage PFE Ingénieur Chaîne de Traction Électrique | Stellantis Sochaux",
    seo_meta: "Stage PFE Ingénieur Chaîne de Traction Électrique chez Stellantis à Sochaux (25). Bancs moteurs, onduleurs, MATLAB/Simulink. 1200-1700€/mois.",
    faq: [
      {
        question: "Quelles compétences pratiques sont requises pour ce stage ?",
        answer: "La maîtrise de MATLAB/Simulink et une bonne compréhension du fonctionnement des onduleurs et moteurs synchrones à aimants permanents."
      }
    ]
  },

  // =========================================================================
  // 3. 🔋 3 · STAGE PFE INGÉNIEUR BATTERIES ET STOCKAGE D'ÉNERGIE (ID 12103)
  // =========================================================================
  {
    id: 12103,
    titre: "Stage PFE Ingénieur Batteries & Stockage d'Énergie (H/F)",
    entreprise: "ACC (Automotive Cells Company)",
    secteur: "Automobile / Énergie",
    ville: "Douai (59)",
    type_contrat: "Stage",
    salaire: "1 200 à 1 700 €/mois",
    description: `Au sein de la Gigafactory et du centre R&D d'Automotive Cells Company (ACC) dans les Hauts-de-France, vous travaillez au cœur de la transition vers la mobilité propre sur la modélisation et la durabilité des cellules lithium-ion haute densité.

Missions confiées :
- Développer et calibrer des modèles électrochimiques et thermiques de cellules Li-ion nouvelle génération sous Comsol Multiphysics et MATLAB/Python.
- Assurer le suivi instrumenté des protocoles d'essais de vieillissement accéléré en chambres climatiques régulées.
- Analyser les mécanismes de dégradation (perte de capacité, montée d'impédance EIS) et corréler les données mesurées aux prédictions numériques.
- Contribuer à la définition des algorithmes d'estimation de l'état de santé (SOH) et de l'état de charge (SOC) pour le BMS.

Profil recherché :
- Bac+5 en École d'ingénieurs ou Master recherche : Électrochimie, Génie des Matériaux ou Génie Électrique.
- Compétences en modélisation multiphysique (Comsol, MATLAB, Python) et spectroscopie d'impédance électrochimique (EIS).
- Goût prononcé pour la recherche expérimentale et la rigueur scientifique.`,
    competences: [
      "Électrochimie & Cellules Li-ion",
      "Modélisation multiphysique (Comsol / MATLAB)",
      "Python scientifique",
      "Essais de vieillissement & Chambres climatiques",
      "Algorithmes BMS (SOC / SOH)",
      "Spectroscopie d'impédance (EIS)"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-31",
    teletravail: true,
    source_name: "LinkedIn / ACC Careers",
    source_url: "https://www.acc-cells.com",
    slug: "stage-pfe-ingenieur-batteries-stockage-energie-acc-douai-novembre-2026",
    seo_title: "Stage PFE Ingénieur Batteries Lithium-ion Douai | ACC",
    seo_meta: "Stage PFE Ingénieur Batteries et Stockage d'Énergie chez ACC à Douai (59). Modélisation électrochimique, vieillissement Li-ion. 1200-1700€/mois.",
    faq: [
      {
        question: "Ce stage offre-t-il des perspectives d'embauche en CDI ?",
        answer: "Oui, la montée en puissance de la Gigafactory de Douai génère de nombreuses opportunités d'embauche en CDI à l'issue du stage PFE."
      }
    ]
  },

  // =========================================================================
  // 4. ⚡ 4 · STAGE PFE INGÉNIEUR RÉSEAUX ÉLECTRIQUES INTELLIGENTS (SMART GRIDS) (ID 12104)
  // =========================================================================
  {
    id: 12104,
    titre: "Stage PFE Ingénieur Réseaux Électriques Intelligents – Smart Grids (H/F)",
    entreprise: "RTE France",
    secteur: "Énergie",
    ville: "Lyon (69)",
    type_contrat: "Stage",
    salaire: "1 200 à 1 650 €/mois",
    description: `Au sein de la direction R&D et prospective de RTE France à Lyon, vous intégrez le département Réseaux Électriques Intelligents pour accompagner l'accueil massif des énergies renouvelables sur les réseaux haute et moyenne tension.

Missions confiées :
- Modéliser et simuler l'intégration d'unités de production éolienne et photovoltaïque sur des boucles de réseau électrique.
- Réaliser des calculs de flux de puissance (Load Flow) et analyser la stabilité de tension et de fréquence en régime perturbé sous PowerFactory et MATLAB/Python.
- Évaluer des scénarios de flexibilités locales et d'injection de stockage pour limiter les congestions de réseau.
- Rédiger des synthèses méthodologiques pour les gestionnaires d'exploitation et de planification.

Profil recherché :
- Étudiant(e) en dernière année d'école d'ingénieur (Bac+5) avec spécialité Génie Électrique, Réseaux d'Énergie ou Automatique.
- Connaissance solide du fonctionnement des réseaux électriques HTA/HTB et des outils de simulation dédiés (PowerFactory DIgSILENT, EMTP ou Python).
- Curiosité technique, esprit d'initiative et rigueur d'analyse.`,
    competences: [
      "Génie électrique & Smart Grids",
      "Calcul de flux de puissance (Load Flow)",
      "PowerFactory DIgSILENT / EMTP",
      "Énergies renouvelables & Flexibilités",
      "Python / MATLAB",
      "Réseaux électriques HTA / HTB"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-31",
    teletravail: true,
    source_name: "JobTeaser / RTE Careers",
    source_url: "https://www.rte-france.com",
    slug: "stage-pfe-ingenieur-reseaux-electriques-smart-grids-rte-lyon-novembre-2026",
    seo_title: "Stage PFE Ingénieur Réseaux Électriques Smart Grids | RTE Lyon",
    seo_meta: "Stage PFE Ingénieur Smart Grids chez RTE France à Lyon (69). Flux de puissance, PowerFactory, intégration EnR. Gratification 1200-1650€/mois.",
    faq: [
      {
        question: "Quel est l'environnement technique utilisé ?",
        answer: "Le stage s'appuie principalement sur PowerFactory DIgSILENT et des scripts Python d'automatisation des calculs réseau."
      }
    ]
  },

  // =========================================================================
  // 5. ⚛️ 5 · STAGE PFE INGÉNIEUR THERMOHYDRAULIQUE NUCLÉAIRE (ID 12105)
  // =========================================================================
  {
    id: 12105,
    titre: "Stage PFE Ingénieur Thermohydraulique Nucléaire (H/F)",
    entreprise: "Framatome",
    secteur: "Énergie / Nucléaire",
    ville: "Chalon-sur-Saône (71)",
    type_contrat: "Stage",
    salaire: "1 300 à 1 800 €/mois",
    description: `Au sein de la direction technique et de sûreté de Framatome à Chalon-sur-Saône, vous participez aux études thermohydrauliques avancées garantissant la sûreté des réacteurs nucléaires de type EPR et SMR.

Missions confiées :
- Modéliser les transferts thermiques et les écoulements diphasiques dans les boucles primaires lors de régimes transitoires et accidentels.
- Réaliser des études de sensibilité des paramètres physiques clés au moyen des codes de calcul thermohydraulique de référence (CATHARE ou RELAP).
- Analyser les marges de sûreté par rapport aux critères d'échauffement de gaine et de crise d'ébullition.
- Rédiger les notes techniques de justification en vue des revues de sûreté avec l'Autorité de Sûreté Nucléaire (ASN).

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur ou Master 2 Génie Nucléaire, Énergétique ou Mécanique des Fluides.
- Maîtrise des principes de transferts thermiques diphasiques et d'outils de calcul scientifique (CATHARE, RELAP, C++ ou Python).
- Rigueur extrême, culture de la sûreté nucléaire et sens de la communication technique.`,
    competences: [
      "Thermohydraulique & Transferts thermiques",
      "Codes de calcul CATHARE / RELAP",
      "Écoulements diphasiques",
      "Sûreté nucléaire & Réglementation",
      "Python / C++",
      "Modélisation réacteurs EPR / SMR"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-02-28",
    teletravail: true,
    source_name: "JobTeaser / Framatome",
    source_url: "https://www.framatome.com",
    slug: "stage-pfe-ingenieur-thermohydraulique-nucleaire-framatome-chalon-novembre-2026",
    seo_title: "Stage PFE Ingénieur Thermohydraulique Nucléaire | Framatome Chalon",
    seo_meta: "Stage PFE Ingénieur Thermohydraulique Nucléaire chez Framatome à Chalon-sur-Saône (71). Code CATHARE, sûreté EPR, 1300-1800€/mois. Postulez.",
    faq: [
      {
        question: "Une habilitation spécifique est-elle demandée ?",
        answer: "Une enquête administrative de sûreté standard pour l'accès aux sites nucléaires sera effectuée dès validation de votre candidature."
      }
    ]
  },

  // =========================================================================
  // 6. 🏗️ 6 · STAGE PFE INGÉNIEUR STRUCTURES BÉTON ARMÉ (ID 12106)
  // =========================================================================
  {
    id: 12106,
    titre: "Stage PFE Ingénieur Structures Béton Armé – Eurocodes (H/F)",
    entreprise: "Bouygues Bâtiment Grand Ouest",
    secteur: "BTP / Génie civil",
    ville: "Rennes (35)",
    type_contrat: "Stage",
    salaire: "1 100 à 1 500 €/mois",
    description: `Au sein du bureau d'études structures de Bouygues Bâtiment Grand Ouest à Rennes, vous intervenez sur la conception et le dimensionnement d'ouvrages tertiaires et d'équipements publics d'envergure.

Missions confiées :
- Réaliser la descente de charges et le prédimensionnement des éléments porteurs (poteaux, poutres, dalles, fondations profondes).
- Modéliser la structure globale aux éléments finis sous Robot Structural Analysis ou Advance Design.
- Procéder aux vérifications réglementaires selon l'Eurocode 2 (béton armé) et les règles parasismiques (Eurocode 8).
- Participer aux réunions de synthèse BIM avec les architectes et corps d'état secondaires pour fiabiliser les plans d'exécution.

Profil recherché :
- Étudiant(e) en dernière année d'école d'ingénieur Génie Civil, Bâtiment ou Mécanique des Structures.
- Maîtrise des logiciels de calcul de structures (Robot Structural Analysis, Advance Design) et de l'Eurocode 2.
- Esprit d'équipe, rigueur technique et goût pour les projets de construction concrets.`,
    competences: [
      "Génie civil & Béton armé",
      "Calcul de structures Eurocode 2 & 8",
      "Robot Structural Analysis / Advance Design",
      "Descente de charges & Fondations",
      "Synthèse technique BIM Revit",
      "Mécanique des structures"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-31",
    teletravail: false,
    source_name: "JobTeaser / Bouygues Construction",
    source_url: "https://carrieres.bouygues-construction.com",
    slug: "stage-pfe-ingenieur-structures-beton-arme-bouygues-rennes-novembre-2026",
    seo_title: "Stage PFE Ingénieur Structures Béton Armé Rennes | Bouygues",
    seo_meta: "Stage PFE Ingénieur Calcul de Structures Béton Armé chez Bouygues Bâtiment à Rennes (35). Robot, Eurocodes, BIM. Gratification 1100-1500€/mois.",
    faq: [
      {
        question: "Le stage inclut-il des visites de chantier ?",
        answer: "Oui, des déplacements réguliers sur les chantiers en cours dans la région de Rennes sont prévus aux côtés des conducteurs de travaux."
      }
    ]
  },

  // =========================================================================
  // 7. 🏢 7 · STAGE PFE INGÉNIEUR FLUIDES CVC ET PLOMBERIE (ID 12107)
  // =========================================================================
  {
    id: 12107,
    titre: "Stage PFE Ingénieur Fluides, CVC & Plomberie – RE2020 & BIM (H/F)",
    entreprise: "Setec Bâtiment",
    secteur: "BTP / Ingénierie du bâtiment",
    ville: "Paris (75)",
    type_contrat: "Stage",
    salaire: "1 200 à 1 600 €/mois",
    description: `Au sein du pôle Fluides et Énergie de Setec Bâtiment à Paris, vous intégrez une équipe de maîtrise d'œuvre d'exception pour concevoir des installations CVC (Chauffage, Ventilation, Climatisation) décarbonées et performantes sur de grands projets parisiens.

Missions confiées :
- Dimensionner les réseaux aérauliques et hydrauliques (CTA, gaines, canalisations eau glacée et eau chaude sanitaire).
- Établir les bilans thermiques réglementaires et calculs de déperditions/apports dynamiques en conformité avec la RE2020.
- Concevoir la maquette numérique des réseaux sous Revit MEP et coordonner la détection des conflits spatiaux.
- Rédiger les notices techniques et les cahiers des clauses techniques particulières (CCTP).

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur en Génie Climatique, Thermique du Bâtiment ou Énergétique.
- Maîtrise de Revit MEP et des outils de calcul thermique réglementaire (ClimaWin, Pleiades ou Perrenoud).
- Excellent relationnel, autonomie et rigueur d'ingénierie.`,
    competences: [
      "Génie climatique (CVC)",
      "Calcul thermique réglementaire (RE2020)",
      "Modélisation BIM Revit MEP",
      "Dimensionnement hydraulique & aéraulique",
      "Pleiades / ClimaWin",
      "Notices techniques & CCTP"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-31",
    teletravail: true,
    source_name: "JobTeaser / Setec",
    source_url: "https://carrieres.setec.fr",
    slug: "stage-pfe-ingenieur-fluides-cvc-plomberie-setec-paris-novembre-2026",
    seo_title: "Stage PFE Ingénieur Fluides CVC Paris | Setec Bâtiment",
    seo_meta: "Stage PFE Ingénieur Fluides et CVC chez Setec Bâtiment à Paris (75). BIM Revit MEP, RE2020, réseaux tertiaires. 1200-1600€/mois.",
    faq: [
      {
        question: "Quelles sont les typologies de projets abordées ?",
        answer: "Des opérations de réhabilitation lourde d'immeubles de bureaux classés, de tours tertiaires et d'équipements sportifs et culturels franciliens."
      }
    ]
  },

  // =========================================================================
  // 8. 🧯 8 · STAGE PFE INGÉNIEUR SÉCURITÉ INCENDIE ET DÉSENFUMAGE (ID 12108)
  // =========================================================================
  {
    id: 12108,
    titre: "Stage PFE Ingénieur Sécurité Incendie & Désenfumage – Simulation CFD (H/F)",
    entreprise: "Socotec Construction",
    secteur: "BTP / Ingénierie de sécurité",
    ville: "Lille (59)",
    type_contrat: "Stage",
    salaire: "1 100 à 1 550 €/mois",
    description: `Au sein de l'agence Socotec Construction de Lille, vous rejoignez le pôle Ingénierie de la Sécurité Incendie pour garantir la mise en conformité et la sécurité des personnes au sein d'Établissements Recevant du Public (ERP) et d'immeubles de grande hauteur (IGH).

Missions confiées :
- Analyser la vulnérabilité et évaluer les risques d'incendie sur des projets de construction complexe.
- Modéliser la propagation des fumées et de la chaleur à l'aide d'outils de simulation numérique CFD dédiés (FDS - Fire Dynamics Simulator / PyroSim).
- Simuler les flux d'évacuation des personnes et vérifier le respect des temps d'évacuation critique (Pathfinder).
- Élaborer les notices de sécurité incendie et argumenter les solutions compensatoires auprès des commissions de sécurité.

Profil recherché :
- Étudiant(e) en Bac+5 en École d'ingénieurs (Génie de la Sécurité, Mécanique des Fluides, BTP ou Risques Industriels).
- Connaissance de la réglementation incendie ERP/IGH et intérêt pour la simulation d'écoulement sous FDS / PyroSim.
- Bonnes capacités de rédaction technique et esprit d'analyse structuré.`,
    competences: [
      "Sécurité incendie & Réglementation ERP / IGH",
      "Simulation CFD incendie (FDS / PyroSim)",
      "Simulation d'évacuation (Pathfinder)",
      "Désenfumage & Mécanique des fluides",
      "Notices de sécurité",
      "Gestion des risques"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-15",
    teletravail: true,
    source_name: "JobTeaser / Socotec Careers",
    source_url: "https://www.socotec.fr",
    slug: "stage-pfe-ingenieur-securite-incendie-desenfumage-socotec-lille-novembre-2026",
    seo_title: "Stage PFE Ingénieur Sécurité Incendie Lille | Socotec",
    seo_meta: "Stage PFE Ingénieur Sécurité Incendie chez Socotec à Lille (59). FDS, PyroSim, réglementation ERP/IGH, désenfumage. 1100-1550€/mois.",
    faq: [
      {
        question: "Faut-il déjà maîtriser le logiciel FDS ?",
        answer: "Une première expérience sur FDS ou OpenFOAM est un réel plus, mais une formation interne aux méthodologies Socotec sera assurée au début du stage."
      }
    ]
  },

  // =========================================================================
  // 9. 🧱 9 · STAGE PFE INGÉNIEUR MATÉRIAUX DE CONSTRUCTION BAS CARBONE (ID 12109)
  // =========================================================================
  {
    id: 12109,
    titre: "Stage PFE Ingénieur Matériaux de Construction Bas Carbone (H/F)",
    entreprise: "Vicat Recherche & Développement",
    secteur: "Matériaux / BTP",
    ville: "Grenoble (38)",
    type_contrat: "Stage",
    salaire: "1 150 à 1 550 €/mois",
    description: `Au sein du centre international de recherche de Vicat à proximité de Grenoble, vous intégrez le laboratoire Matériaux Innovants pour concevoir les bétons et liants minéraux de rupture réduisant drastiquement l'empreinte carbone du BTP.

Missions confiées :
- Formuler de nouveaux bétons et mortiers à liants géopolymères et activés aux alcalis ou incorporant des isolants biosourcés (chanvre, lin).
- Mener des campagnes d'essais mécaniques en laboratoire (résistance à la compression, module d'élasticité, retrait et fluage).
- Analyser la durabilité des éprouvettes sous conditions agressives (carbonatation accélérée, cycles gel/dégel, attaques sulfatiques).
- Interpréter les résultats microstructuraux (DRX, MEB, porosimétrie au mercure) et documenter la faisabilité industrielle.

Profil recherché :
- Étudiant(e) en Bac+5 en École d'ingénieurs en Science des Matériaux, Chimie des Solides ou Génie Civil.
- Maîtrise des protocoles d'essais sur liants hydrauliques et rigueur méthodologique de mesure en laboratoire.
- Appétence pour l'éco-conception et les innovations de décarbonation du bâtiment.`,
    competences: [
      "Science des matériaux & Liants minéraux",
      "Bétons bas carbone & Géopolymères",
      "Essais mécaniques & Durabilité",
      "Microstructure (DRX, MEB)",
      "Éco-conception & Décarbonation",
      "Matériaux biosourcés"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-31",
    teletravail: false,
    source_name: "JobTeaser / Vicat",
    source_url: "https://www.vicat.fr",
    slug: "stage-pfe-ingenieur-materiaux-construction-bas-carbone-vicat-grenoble-novembre-2026",
    seo_title: "Stage PFE Ingénieur Matériaux Bas Carbone | Vicat Grenoble",
    seo_meta: "Stage PFE Ingénieur Matériaux de Construction Bas Carbone chez Vicat à Grenoble (38). Bétons géopolymères, essais labo. 1150-1550€/mois.",
    faq: [
      {
        question: "Ce stage est-il plutôt théorique ou pratique ?",
        answer: "Le stage comporte une importante composante expérimentale en laboratoire avec formulation, gâchage, confection d'éprouvettes et mesures."
      }
    ]
  },

  // =========================================================================
  // 10. 💻 10 · STAGE PFE INGÉNIEUR DÉVELOPPEMENT LOGICIEL (ID 12110)
  // =========================================================================
  {
    id: 12110,
    titre: "Stage PFE Ingénieur Développement Logiciel – Microservices & Cloud (H/F)",
    entreprise: "Sopra Steria",
    secteur: "Informatique / Numérique",
    ville: "Nantes (44)",
    type_contrat: "Stage",
    salaire: "1 200 à 1 700 €/mois",
    description: `Au sein de l'agence nantaise de Sopra Steria, vous intégrez une équipe agile pour concevoir et développer une nouvelle plateforme de gestion logistique et financière déployée dans le Cloud pour un grand compte institutionnel.

Missions confiées :
- Participer à la conception et à l'implémentation de microservices back-end scalables en Java / Spring Boot ou TypeScript / Node.js.
- Développer et exposer des API RESTful et des flux d'événements asynchrones via Apache Kafka.
- Assurer une couverture de tests automatisés exemplaire (TDD, tests unitaires JUnit, tests d'intégration et end-to-end).
- Intégrer les pipelines CI/CD sous GitLab CI et automatiser le déploiement sur cluster Kubernetes (OpenShift).

Profil recherché :
- Étudiant(e) en dernière année d'école d'ingénieur en Informatique ou Génie Logiciel (Bac+5).
- Maîtrise des langages Java (Spring Boot) ou TypeScript / Node.js, et maîtrise des fondamentaux Git et Clean Architecture.
- Rigueur, esprit d'entraide et volonté d'adopter les standards de qualité logicielle industriels.`,
    competences: [
      "Java / Spring Boot",
      "TypeScript / Node.js",
      "Architecture Microservices & API REST",
      "Apache Kafka",
      "Docker & Kubernetes",
      "Tests automatisés (TDD, JUnit)"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-02-28",
    teletravail: true,
    source_name: "JobTeaser / Sopra Steria",
    source_url: "https://www.soprasteria.fr",
    slug: "stage-pfe-ingenieur-developpement-logiciel-sopra-steria-nantes-novembre-2026",
    seo_title: "Stage PFE Ingénieur Développement Logiciel Nantes | Sopra Steria",
    seo_meta: "Stage PFE Ingénieur Développement Logiciel chez Sopra Steria à Nantes (44). Java Spring Boot, microservices, Kubernetes. 1200-1700€/mois.",
    faq: [
      {
        question: "Des opportunités d'embauche en CDI sont-elles offertes ?",
        answer: "Oui, la politique de Sopra Steria vise un taux de transformation en CDI supérieur à 80% pour les stages PFE de fin d'études."
      }
    ]
  },

  // =========================================================================
  // 11. 🛡️ 11 · STAGE PFE INGÉNIEUR CYBERSÉCURITÉ (ID 12111)
  // =========================================================================
  {
    id: 12111,
    titre: "Stage PFE Ingénieur Cybersécurité – Audit & Tests d'Intrusion (H/F)",
    entreprise: "Thales Cyber Solutions",
    secteur: "Informatique / Cybersécurité",
    ville: "Rennes (35)",
    type_contrat: "Stage",
    salaire: "1 250 à 1 750 €/mois",
    description: `Au sein du pôle d'excellence Cybersécurité de Thales à Rennes (bassin de cyber-défense breton), vous rejoignez l'équipe Red Team / Offensive Security pour éprouver la résistance d'infrastructures critiques et d'applications d'envergure.

Missions confiées :
- Participer à des audits de sécurité techniques et des tests d'intrusion (pentests) internes et externes sur des applications web, mobiles et réseaux industriels.
- Exploiter méthodiquement les vulnérabilités identifiées selon les référentiels OWASP et MITRE ATT&CK.
- Développer des scripts d'automatisation d'attaques et d'outillage offensif personnalisé en Python ou Bash.
- Rédiger des rapports d'audit exhaustifs expliquant clairement les failles décelées et proposant des remédiations pragmatiques pour les équipes de développement (Blue Team).

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur avec spécialisation Cybersécurité ou Réseaux (Bac+5).
- Maîtrise des protocoles réseau, de Linux, de Burp Suite, Metasploit, Nmap, et notions de reverse-engineering.
- Éthique professionnelle irréprochable et grande rigueur méthodologique.`,
    competences: [
      "Cybersécurité offensive & Pentest",
      "Méthodologie OWASP & MITRE ATT&CK",
      "Outils d'audit (Burp Suite, Nmap, Metasploit)",
      "Scripting Python / Bash",
      "Rapports d'audit & Remédiation",
      "Réseaux & Protocoles TCP/IP"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-15",
    teletravail: true,
    source_name: "JobTeaser / Thales Careers",
    source_url: "https://www.thalesgroup.com",
    slug: "stage-pfe-ingenieur-cybersecurite-pentest-thales-rennes-novembre-2026",
    seo_title: "Stage PFE Ingénieur Cybersécurité Pentest Rennes | Thales",
    seo_meta: "Stage PFE Ingénieur Cybersécurité Audit et Pentest chez Thales à Rennes (35). OWASP, Burp Suite, Python. Gratification 1250-1750€/mois.",
    faq: [
      {
        question: "Ce stage requiert-il une habilitation Défense ?",
        answer: "Le poste faisant l'objet d'un accès à des systèmes sensibles, une procédure d'habilitation Secret Défense sera initiée dès votre embauche."
      }
    ]
  },

  // =========================================================================
  // 12. 👁️ 12 · STAGE PFE INGÉNIEUR INTELLIGENCE ARTIFICIELLE ET VISION (ID 12112)
  // =========================================================================
  {
    id: 12112,
    titre: "Stage PFE Ingénieur IA & Vision par Ordinateur – Edge Computing (H/F)",
    entreprise: "CEA List",
    secteur: "IA / Recherche appliquée",
    ville: "Saclay (91)",
    type_contrat: "Stage",
    salaire: "1 300 à 1 800 €/mois",
    description: `Au sein du Laboratoire de Vision et Ingénierie des Contenus du CEA List sur le plateau de Paris-Saclay, vous participez à des recherches de pointe sur la perception visuelle intelligente et l'optimisation de réseaux de neurones pour cibles embarquées (Edge AI).

Missions confiées :
- Entraîner et affiner des modèles d'apprentissage profond (Transformers visuels, YOLO v10/v11) pour la détection et segmentation d'objets sur flux vidéo temps réel.
- Explorer des techniques de quantification et de compression de modèles (pruning, distillation de connaissances, ONNX Runtime, TensorRT).
- Déployer et mesurer l'efficacité énergétique et la latence d'inférence sur cibles matérielles contraintes (NVIDIA Jetson, NPU industriels).
- Contribuer à la rédaction d'un article scientifique ou d'un brevet technique valorisant les résultats obtenus.

Profil recherché :
- Étudiant(e) en Bac+5 en École d'ingénieurs ou Master de Recherche en IA, Machine Learning, Vision par Ordinateur ou Mathématiques Appliquées.
- Solide maîtrise de Python, PyTorch, OpenCV et des fondements théoriques du Deep Learning.
- Grande rigueur scientifique et intérêt pour les défis d'embarcabilité.`,
    competences: [
      "Deep Learning & Vision par Ordinateur",
      "Frameworks PyTorch / TorchVision",
      "Détection et segmentation (YOLO, ViT)",
      "Edge AI & Inférence (TensorRT, ONNX)",
      "Python scientifique & OpenCV",
      "Publication scientifique / R&D"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-02-28",
    teletravail: true,
    source_name: "JobTeaser / CEA Careers",
    source_url: "https://www.cea.fr",
    slug: "stage-pfe-ingenieur-ia-vision-ordinateur-cea-list-saclay-novembre-2026",
    seo_title: "Stage PFE Ingénieur IA & Vision Saclay | CEA List",
    seo_meta: "Stage PFE Ingénieur Intelligence Artificielle et Vision par Ordinateur au CEA List à Paris-Saclay (91). PyTorch, Edge AI, TensorRT. 1300-1800€/mois.",
    faq: [
      {
        question: "Le stage peut-il déboucher sur une thèse CIFRE ?",
        answer: "Absolument, ce projet de stage PFE a été conçu pour ouvrir directement sur une opportunité de thèse de doctorat financée (bourse CIFRE/CEA)."
      }
    ]
  },

  // =========================================================================
  // 13. 📊 13 · STAGE PFE INGÉNIEUR DATA ET STATISTIQUES (ID 12113)
  // =========================================================================
  {
    id: 12113,
    titre: "Stage PFE Ingénieur Data Science & Statistiques Prédictives (H/F)",
    entreprise: "Betclic Group",
    secteur: "Data / Numérique",
    ville: "Bordeaux (33)",
    type_contrat: "Stage",
    salaire: "1 150 à 1 600 €/mois",
    description: `Au sein du hub technologique de Betclic Group à Bordeaux, vous intégrez le pôle Data Science pour concevoir des modèles prédictifs haute fréquence et valoriser des téraoctets de données d'activité en temps réel.

Missions confiées :
- Construire et alimenter des pipelines de données automatisés sous Snowflake, dbt et Apache Spark.
- Développer des modèles statistiques et d'apprentissage automatique supervisé (XGBoost, LightGBM) pour l'anticipation du churn, la modélisation des risques et la prévision de flux.
- Réaliser des analyses d'A/B testing rigoureuses pour mesurer l'impact produit des nouvelles fonctionnalités.
- Déployer des tableaux de bord dynamiques sous Power BI et Streamlit pour la direction opérationnelle.

Profil recherché :
- Bac+5 en École d'ingénieurs ou Master universitaire en Data Science, Biostatistiques, Informatique Décisionnelle ou Mathématiques Appliquées.
- Excellente maîtrise de Python (pandas, scikit-learn), du SQL avancé et des concepts de modélisation statistique.
- Esprit de synthèse, autonomie et goût pour les environnements de travail dynamiques.`,
    competences: [
      "Data Science & Machine Learning",
      "Python (pandas, scikit-learn, XGBoost)",
      "SQL avancé & Snowflake",
      "Statistiques prédictives & A/B testing",
      "Pipelines dbt / Apache Spark",
      "Data Visualisation (Power BI, Streamlit)"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-31",
    teletravail: true,
    source_name: "JobTeaser / Betclic Careers",
    source_url: "https://betclicgroup.com",
    slug: "stage-pfe-ingenieur-data-statistiques-betclic-bordeaux-novembre-2026",
    seo_title: "Stage PFE Ingénieur Data Science Bordeaux | Betclic Group",
    seo_meta: "Stage PFE Ingénieur Data et Statistiques chez Betclic à Bordeaux (33). Python, SQL, modèles prédictifs, Snowflake. Gratification 1150-1600€/mois.",
    faq: [
      {
        question: "Où se situent les locaux ?",
        answer: "Le hub tech de Betclic est situé dans le quartier dynamique des Bassins à Flot à Bordeaux, avec rooftop et cadre de travail moderne."
      }
    ]
  },

  // =========================================================================
  // 14. 📡 14 · STAGE PFE INGÉNIEUR RÉSEAUX ET TÉLÉCOMS 5G / 6G (ID 12114)
  // =========================================================================
  {
    id: 12114,
    titre: "Stage PFE Ingénieur Réseaux Télécoms – 5G Privée Industrielle & Briques 6G (H/F)",
    entreprise: "Nokia Networks France",
    secteur: "Télécommunications",
    ville: "Lannion (22)",
    type_contrat: "Stage",
    salaire: "1 200 à 1 650 €/mois",
    description: `Au sein du centre de R&D international de Nokia à Lannion au cœur de la Telecom Valley bretonne, vous participez à l'évaluation et au déploiement de réseaux cellulaires 5G Standalone privés dédiés aux usines intelligentes de l'Industrie 4.0.

Missions confiées :
- Mettre en place un banc d'essais pour tester et benchmarker les performances radio d'un réseau 5G privé (latence ultra-faible URLLC, gigue, débit montant massif).
- Analyser les traces protocolaires 3GPP à l'aide de Wireshark et d'outils de mesure radio spectrales.
- Développer des scripts Python et C pour automatiser les campagnes de stress-tests radio et le monitoring temps réel des KPI de Qualité de Service (QoS).
- Conduire des études prospectives sur l'introduction des architectures Open-RAN et des premières briques candidates 6G.

Profil recherché :
- Étudiant(e) en dernière année d'école d'ingénieur en Télécoms, Réseaux ou Systèmes Communicants (Bac+5).
- Maîtrise des protocoles radio cellulaires 4G/5G (normes 3GPP), de Linux et de l'analyseur Wireshark.
- Curiosité technique, autonomie et bon niveau d'anglais professionnel.`,
    competences: [
      "Télécoms & Réseaux 5G / 6G",
      "Protocoles radio 3GPP & URLLC",
      "Analyse de trames Wireshark",
      "Scripting Python & C",
      "Architectures Open-RAN",
      "Mesures radiofréquences & QoS"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-31",
    teletravail: true,
    source_name: "JobTeaser / Nokia Careers",
    source_url: "https://www.nokia.com",
    slug: "stage-pfe-ingenieur-reseaux-telecoms-5g-nokia-lannion-novembre-2026",
    seo_title: "Stage PFE Ingénieur Réseaux 5G Lannion | Nokia Networks",
    seo_meta: "Stage PFE Ingénieur Réseaux et Télécoms 5G / 6G chez Nokia à Lannion (22). 3GPP, Wireshark, réseaux privés industriels. 1200-1650€/mois.",
    faq: [
      {
        question: "Quel niveau d'anglais est requis ?",
        answer: "Un niveau d'anglais courant (B2/C1) est indispensable en raison des interactions quotidiennes avec les équipes Nokia en Finlande et aux États-Unis."
      }
    ]
  },

  // =========================================================================
  // 15. 🔌 15 · STAGE PFE INGÉNIEUR ÉLECTRONIQUE EMBARQUÉE ET IOT (ID 12115)
  // =========================================================================
  {
    id: 12115,
    titre: "Stage PFE Ingénieur Électronique Embarquée & Firmware IoT (H/F)",
    entreprise: "Thales AVS France",
    secteur: "Électronique / Systèmes embarqués",
    ville: "Valence (26)",
    type_contrat: "Stage",
    salaire: "1 150 à 1 600 €/mois",
    description: `Au sein de la division Avionics de Thales à Valence, vous rejoignez le laboratoire d'ingénierie matérielle pour concevoir des modules électroniques communicants ultra-basse consommation destinés aux instruments aéronautiques et aux capteurs IoT critiques.

Missions confiées :
- Participer au routage et à la validation de cartes électroniques multicouches sous contraintes de compatibilité électromagnétique (CEM) sévères avec Altium Designer.
- Développer et déboguer le firmware embarqué en C/C++ sur microcontrôleur ARM Cortex-M (FreeRTOS).
- Implémenter et tester les liaisons de communication sans fil basse consommation (BLE, LoRaWAN) et bus filaires (SPI, I2C, UART, CAN).
- Réaliser les bancs de tests fonctionnels et les mesures en laboratoire au moyen d'oscilloscopes, générateurs de signaux et analyseurs de spectre.

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur en Électronique, Systèmes Embarqués ou Mécatronique (Bac+5).
- Maîtrise de la CAO électronique (Altium Designer ou KiCad) et de la programmation C embarqué sur microcontrôleurs ARM.
- Goût pour la manipulation de cartes électroniques au fer à souder et le travail de laboratoire.`,
    competences: [
      "Électronique analogique et numérique",
      "Conception et routage PCB (Altium Designer)",
      "Programmation C/C++ embarqué (ARM Cortex)",
      "OS temps réel (FreeRTOS)",
      "Protocoles sans fil IoT (BLE, LoRa)",
      "Mesures labo (Oscilloscope, CEM)"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-15",
    teletravail: false,
    source_name: "JobTeaser / Thales",
    source_url: "https://www.thalesgroup.com",
    slug: "stage-pfe-ingenieur-electronique-embarquee-iot-thales-valence-novembre-2026",
    seo_title: "Stage PFE Ingénieur Électronique Embarquée Valence | Thales AVS",
    seo_meta: "Stage PFE Ingénieur Électronique Embarquée et IoT chez Thales à Valence (26). C/C++, ARM Cortex, Altium, BLE. Gratification 1150-1600€/mois.",
    faq: [
      {
        question: "Ce stage permet-il d'aborder des contraintes aéronautiques réelles ?",
        answer: "Oui, les modules développés doivent répondre aux normes aéronautiques exigeantes DO-254 pour le matériel et DO-178C pour le logiciel."
      }
    ]
  },

  // =========================================================================
  // 16. ⚙️ 16 · STAGE PFE INGÉNIEUR AMÉLIORATION CONTINUE ET LEAN (ID 12116)
  // =========================================================================
  {
    id: 12116,
    titre: "Stage PFE Ingénieur Amélioration Continue & Lean Manufacturing (H/F)",
    entreprise: "Michelin",
    secteur: "Industrie / Production",
    ville: "Cholet (49)",
    type_contrat: "Stage",
    salaire: "1 100 à 1 500 €/mois",
    description: `Sur le site industriel Michelin de Cholet spécialisé dans la production de pneumatiques de haute technicité, vous rejoignez la direction de la performance industrielle pour piloter des projets de transformation Lean au contact direct des ateliers.

Missions confiées :
- Cartographier les flux de valeur (Value Stream Mapping - VSM) sur un îlot de fabrication automatisé pour identifier les gaspillages et goulots d'étranglement.
- Animer sur le terrain des chantiers 5S, Kaizen et SMED visant à réduire les temps de changement de série et à sécuriser les postes de travail.
- Standardiser les opérations et former les chefs d'équipe aux nouveaux modes opératoires.
- Concevoir et suivre des indicateurs de performance clés (TRS/OEE, taux de rebuts, productivité horaire) avec mise en place de rituels de management visuel.

Profil recherché :
- Bac+5 en École d'ingénieurs (Génie Industriel, Production, Mécanique ou Gestion des Opérations).
- Solide maîtrise des concepts et outils du Lean Manufacturing (VSM, SMED, 5S, DMAIC).
- Excellent relationnel terrain, capacité d'écoute, pédagogie et fort pragmatisme.`,
    competences: [
      "Lean Manufacturing & Amélioration Continue",
      "Cartographie des flux (VSM)",
      "Méthodes SMED, 5S & Kaizen",
      "Indicateurs de performance (TRS / OEE)",
      "Management visuel de la performance",
      "Animation d'ateliers terrain"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-31",
    teletravail: false,
    source_name: "JobTeaser / Michelin Careers",
    source_url: "https://recrutement.michelin.fr",
    slug: "stage-pfe-ingenieur-amelioration-continue-lean-michelin-cholet-novembre-2026",
    seo_title: "Stage PFE Ingénieur Lean Manufacturing Cholet | Michelin",
    seo_meta: "Stage PFE Ingénieur Amélioration Continue et Lean Manufacturing chez Michelin à Cholet (49). VSM, SMED, TRS. Gratification 1100-1500€/mois.",
    faq: [
      {
        question: "Quelle est la part passée dans les ateliers ?",
        answer: "Le stage est résolument opérationnel : vous passerez environ 60% de votre temps en immersion directe dans les ateliers de production."
      }
    ]
  },

  // =========================================================================
  // 17. 🔧 17 · STAGE PFE INGÉNIEUR MAINTENANCE INDUSTRIELLE (ID 12117)
  // =========================================================================
  {
    id: 12117,
    titre: "Stage PFE Ingénieur Maintenance Industrielle & Fiabilité des Équipements (H/F)",
    entreprise: "TotalEnergies Raffinage",
    secteur: "Industrie lourde / Pétrochimie / Portuaire",
    ville: "Le Havre (76)",
    type_contrat: "Stage",
    salaire: "1 150 à 1 550 €/mois",
    description: `Sur la plateforme industrielle et portuaire de TotalEnergies à Gonfreville-l'Orcher près du Havre, vous intégrez le service Fiabilité & Mécanique pour optimiser la disponibilité des équipements tournants stratégiques.

Missions confiées :
- Conduire des analyses de criticité AMDEC sur un parc de machines tournantes majeures (pompes centrifuges haute pression, compresseurs multi-étagés, turbines).
- Mettre en place un plan de surveillance prédictive par analyse vibratoire et analyse d'huiles en service.
- Optimiser les gammes de maintenance préventive et actualiser la base de données dans la GMAO SAP PM.
- Participer aux diagnostics de pannes complexes et à la recherche de causes racines (méthode 5 Pourquoi, Ishikawa).

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur en Maintenance Industrielle, Génie Mécanique ou Génie des Procédés (Bac+5).
- Connaissance des machines tournantes, de la méthodologie AMDEC et des principes de l'analyse vibratoire.
- Rigueur, sens de la sécurité industrielle en milieu Seveso seuil haut et goût pour le terrain technique.`,
    competences: [
      "Maintenance industrielle & Fiabilité",
      "Machines tournantes (pompes, compresseurs)",
      "Méthodologie AMDEC & Recherche de causes",
      "Maintenance prédictive & Analyse vibratoire",
      "GMAO SAP PM",
      "Sécurité industrielle (Sites Seveso)"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-15",
    teletravail: false,
    source_name: "JobTeaser / TotalEnergies",
    source_url: "https://totalenergies.com",
    slug: "stage-pfe-ingenieur-maintenance-fiabilite-totalenergies-le-havre-novembre-2026",
    seo_title: "Stage PFE Ingénieur Maintenance Industrielle Le Havre | TotalEnergies",
    seo_meta: "Stage PFE Ingénieur Maintenance Industrielle et Fiabilité chez TotalEnergies au Havre (76). AMDEC, machines tournantes, SAP PM. 1150-1550€/mois.",
    faq: [
      {
        question: "Une formation sécurité est-elle prévue à l'arrivée ?",
        answer: "Oui, une formation approfondie aux consignes de sécurité Seveso et aux équipements de protection individuelle (EPI) sera dispensée dès le premier jour."
      }
    ]
  },

  // =========================================================================
  // 18. 🥛 18 · STAGE PFE INGÉNIEUR QUALITÉ AGROALIMENTAIRE (ID 12118)
  // =========================================================================
  {
    id: 12118,
    titre: "Stage PFE Ingénieur Qualité Agroalimentaire – Sécurité Sanitaire & IFS/BRC (H/F)",
    entreprise: "Lactalis",
    secteur: "Agroalimentaire",
    ville: "Angers (49)",
    type_contrat: "Stage",
    salaire: "1 100 à 1 450 €/mois",
    description: `Au sein d'un site de transformation laitière moderne du groupe Lactalis près d'Angers, vous intégrez le service Qualité & Sécurité des Aliments pour garantir l'excellence et la conformité des produits distribués à l'échelle internationale.

Missions confiées :
- Piloter la révision intégrale du Plan de Maîtrise Sanitaire (PMS) et réactualiser l'analyse des dangers selon la méthode HACCP.
- Préparer activement le site aux audits de certification internationale IFS Food v8 et BRCGS.
- Gérer les non-conformités internes et les réclamations clients : investigations des causes, mise en place des plans d'actions correctives.
- Animer des sessions de sensibilisation à l'hygiène, au nettoyage-désinfection et aux Bonnes Pratiques d'Hygiène (BPH) auprès des équipes de production.

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur Agroalimentaire, Agronomie ou Master 2 en Qualité et Sécurité des Aliments (Bac+5).
- Excellente maîtrise des normes IFS/BRC, de la méthodologie HACCP et de la microbiologie alimentaire.
- Aisance relationnelle, rigueur documentaire et sens aigu du détail.`,
    competences: [
      "Qualité agroalimentaire & Sécurité sanitaire",
      "Méthode HACCP & Plan de Maîtrise Sanitaire",
      "Référentiels de certification IFS / BRCGS",
      "Gestion des non-conformités & CAPA",
      "Microbiologie alimentaire",
      "Audits qualité internes"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-31",
    teletravail: false,
    source_name: "JobTeaser / Lactalis Careers",
    source_url: "https://www.lactalis.fr",
    slug: "stage-pfe-ingenieur-qualite-agroalimentaire-lactalis-angers-novembre-2026",
    seo_title: "Stage PFE Ingénieur Qualité Agroalimentaire Angers | Lactalis",
    seo_meta: "Stage PFE Ingénieur Qualité Agroalimentaire chez Lactalis près d'Angers (49). HACCP, audit IFS Food, PMS, hygiène. Gratification 1100-1450€/mois.",
    faq: [
      {
        question: "Le stage inclut-il un contact avec les laboratoires d'analyse ?",
        answer: "Oui, vous travaillerez en liaison étroite avec le laboratoire de microbiologie et de physico-chimie interne au site."
      }
    ]
  },

  // =========================================================================
  // 19. 💊 19 · STAGE PFE INGÉNIEUR PROCÉDÉS PHARMACEUTIQUES (ID 12119)
  // =========================================================================
  {
    id: 12119,
    titre: "Stage PFE Ingénieur Procédés Pharmaceutiques – BPF & Lyophilisation (H/F)",
    entreprise: "Sanofi Tours",
    secteur: "Pharmacie / Santé",
    ville: "Tours (37)",
    type_contrat: "Stage",
    salaire: "1 200 à 1 650 €/mois",
    description: `Au sein du site de production pharmaceutique de pointe de Sanofi à Tours, vous rejoignez le pôle Ingénierie des Procédés pour optimiser les étapes de fabrication de formes sèches et injectables stériles.

Missions confiées :
- Participer à l'optimisation des procédés de granulation humide, de compression et de lyophilisation afin d'accroître le rendement et la stabilité des principes actifs.
- Contribuer aux études de validation de nettoyage (Clean-In-Place / CIP) et aux protocoles de qualification d'équipements de production (QI/QO/QP).
- Rédiger les rapports d'essais, les protocoles de validation et les modes opératoires standardisés dans le strict respect des Bonnes Pratiques de Fabrication (BPF / cGMP).
- Collaborer avec les équipes de production, de maintenance et d'assurance qualité lors des phases de scale-up industriel.

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur en Génie des Procédés, Pharmacie Industrielle, Génie Chimique ou Biotechnologies (Bac+5).
- Maîtrise des Bonnes Pratiques de Fabrication (BPF) et des opérations unitaires pharmaceutiques.
- Rigueur scientifique irréprochable, sens de l'organisation et bon niveau d'anglais technique.`,
    competences: [
      "Génie des procédés pharmaceutiques",
      "Bonnes Pratiques de Fabrication (BPF / cGMP)",
      "Opérations unitaires (Lyophilisation, Granulation)",
      "Validation de nettoyage (CIP)",
      "Qualification équipements (QI/QO/QP)",
      "Anglais professionnel"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-31",
    teletravail: false,
    source_name: "JobTeaser / Sanofi Careers",
    source_url: "https://www.sanofi.com",
    slug: "stage-pfe-ingenieur-procedes-pharmaceutiques-sanofi-tours-novembre-2026",
    seo_title: "Stage PFE Ingénieur Procédés Pharmaceutiques Tours | Sanofi",
    seo_meta: "Stage PFE Ingénieur Procédés Pharmaceutiques chez Sanofi à Tours (37). BPF, lyophilisation, validation de nettoyage CIP. 1200-1650€/mois.",
    faq: [
      {
        question: "Quelles sont les conditions de travail en zone à atmosphère contrôlée ?",
        answer: "Certaines interventions en atelier de fabrication stérile nécessitent le respect d'habillage spécifique en salle blanche classée (ISO 5 à ISO 8)."
      }
    ]
  },

  // =========================================================================
  // 20. 🧫 20 · STAGE PFE INGÉNIEUR BIOTECHNOLOGIES (ID 12120)
  // =========================================================================
  {
    id: 12120,
    titre: "Stage PFE Ingénieur Biotechnologies – Culture Cellulaire & Bioréacteurs (H/F)",
    entreprise: "Transgene",
    secteur: "Biotechnologies / Santé",
    ville: "Strasbourg (67)",
    type_contrat: "Stage",
    salaire: "1 200 à 1 650 €/mois",
    description: `Au sein de la société de biotechnologie innovante Transgene à Strasbourg spécialisée dans les immunothérapies contre le cancer, vous rejoignez le laboratoire Upstream Process Development pour optimiser la production de vecteurs viraux thérapeutiques.

Missions confiées :
- Conduire et réguler des cultures de cellules animales en bioréacteurs de laboratoire (batch, fed-batch et perfusion).
- Optimiser les paramètres physico-chimiques de culture (pH, pO2, température, profils d'alimentation en nutriments) pour maximiser le titre viral.
- Assurer le suivi analytique des cinétiques cellulaires par HPLC, bioanalyseurs (Gluc/Lactate) et tests de viabilité.
- Traiter statistiquement les données d'expérimentation et rédiger les bilans de développement procédés.

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur en Biotechnologies, Bio-ingénierie, Génie Biologique ou Biochimie (Bac+5).
- Expérience pratique de la manipulation stérile sous PSM et de la conduite de bioréacteurs de paillasse.
- Grande rigueur expérimentale, curiosité scientifique et esprit d'équipe.`,
    competences: [
      "Biotechnologies & Bio-procédés",
      "Culture cellulaire stérile (Cellules animales)",
      "Conduite de bioréacteurs (Fed-batch, Perfusion)",
      "Suivi analytique (HPLC, Métabolites)",
      "Optimisation de procédés Upstream",
      "Vecteurs viraux & Immunothérapie"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-02-28",
    teletravail: false,
    source_name: "JobTeaser / Transgene Careers",
    source_url: "https://www.transgene.fr",
    slug: "stage-pfe-ingenieur-biotechnologies-bioreacteurs-transgene-strasbourg-novembre-2026",
    seo_title: "Stage PFE Ingénieur Biotechnologies Strasbourg | Transgene",
    seo_meta: "Stage PFE Ingénieur Biotechnologies chez Transgene à Strasbourg (67). Culture cellulaire, bioréacteurs, immunothérapie. 1200-1650€/mois.",
    faq: [
      {
        question: "Quels types de vecteurs sont étudiés ?",
        answer: "Vous travaillerez sur des vecteurs viraux basés sur des poxvirus et des adénovirus modifiés pour cibler des tumeurs solides."
      }
    ]
  },

  // =========================================================================
  // 21. 🧪 21 · STAGE PFE INGÉNIEUR CHIMIE DES MATÉRIAUX ET POLYMÈRES (ID 12121)
  // =========================================================================
  {
    id: 12121,
    titre: "Stage PFE Ingénieur Chimie des Matériaux & Polymères Biosourcés (H/F)",
    entreprise: "Arkema (Centre de Recherche de Lacq)",
    secteur: "Chimie / Matériaux",
    ville: "Lacq (64)",
    type_contrat: "Stage",
    salaire: "1 150 à 1 600 €/mois",
    description: `Au sein du Centre de Recherche de Lacq (CRL) d'Arkema dans le Sud-Ouest, vous rejoignez le département Polymères de Spécialités pour développer de nouvelles résines thermodurcissables à faible empreinte carbone.

Missions confiées :
- Réaliser la synthèse organique et la formulation en laboratoire de résines innovantes partiellement ou totalement biosourcées.
- Caractériser les propriétés physico-chimiques et structurales des polymères obtenus au moyen de techniques analytiques de pointe (DSC, ATG, rhéologie, DMA).
- Évaluer les cinétiques de polymérisation et la réactivité des catalyseurs écologiques.
- Documenter méthodiquement les résultats dans le cahier de laboratoire électronique et participer aux réunions d'avancement R&D.

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur en Chimie des Matériaux, Polymères, Formulation ou Génie Chimique (Bac+5).
- Maîtrise des techniques de caractérisation thermique (DSC, ATG) et rhéologique des polymères.
- Strict respect des règles d'hygiène et de sécurité en laboratoire chimique.`,
    competences: [
      "Chimie des polymères & Synthèse",
      "Caractérisation thermique (DSC, ATG)",
      "Rhéologie & Analyse mécanique dynamique (DMA)",
      "Polymères biosourcés & Éco-conception",
      "Formulation chimique",
      "Sécurité en laboratoire chimique"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-31",
    teletravail: false,
    source_name: "JobTeaser / Arkema Careers",
    source_url: "https://www.arkema.com",
    slug: "stage-pfe-ingenieur-chimie-materiaux-polymeres-arkema-lacq-novembre-2026",
    seo_title: "Stage PFE Ingénieur Chimie des Polymères Lacq | Arkema",
    seo_meta: "Stage PFE Ingénieur Chimie des Matériaux et Polymères chez Arkema à Lacq (64). DSC, ATG, rhéologie, résines biosourcées. 1150-1600€/mois.",
    faq: [
      {
        question: "Le site est-il accessible facilement ?",
        answer: "Le Centre de Recherche de Lacq est accessible depuis Pau et Orthez, avec un système de covoiturage d'entreprise et une aide au logement possible."
      }
    ]
  },

  // =========================================================================
  // 22. ♻️ 22 · STAGE PFE INGÉNIEUR PLASTURGIE ET ÉCONOMIE CIRCULAIRE (ID 12122)
  // =========================================================================
  {
    id: 12122,
    titre: "Stage PFE Ingénieur Plasturgie & Recyclage des Polymères (H/F)",
    entreprise: "OPmobility (ex-Plastic Omnium)",
    secteur: "Plasturgie / Environnement",
    ville: "Oyonnax (01)",
    type_contrat: "Stage",
    salaire: "1 100 à 1 500 €/mois",
    description: `Au cœur de la Plastics Vallée à Oyonnax, vous intégrez le centre d'expertise matériaux d'OPmobility (ex-Plastic Omnium) pour accélérer l'intégration de résines plastiques recyclées post-consommation dans les composants automobiles de structure et d'aspect.

Missions confiées :
- Évaluer l'impact de l'incorporation de matières recyclées (r-PP, r-PA, r-PE) sur la processabilité lors de l'injection thermoplastique.
- Optimiser les paramètres de réglage des presses à injecter instrumentées (pressions d'injection, profils de température, temps de refroidissement).
- Conduire les contrôles qualité et caractérisations mécaniques des pièces injectées (choc Charpy, traction, vieillissement climatique, aspect visuel).
- Élaborer les préconisations techniques destinées aux usines de production série du groupe.

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur en Plasturgie, Génie Mécanique ou Matériaux Composites (Bac+5).
- Connaissances approfondies en injection thermoplastique, rhéologie des polymères et conception outillage moule.
- Rigueur de mesure, esprit pratique et autonomie en atelier d'essais.`,
    competences: [
      "Plasturgie & Injection thermoplastique",
      "Matières plastiques recyclées (r-PP, r-PA)",
      "Réglage de presses à injecter",
      "Essais mécaniques (Choc Charpy, Traction)",
      "Rhéologie des polymères",
      "Économie circulaire & Éco-conception"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-31",
    teletravail: false,
    source_name: "JobTeaser / OPmobility",
    source_url: "https://www.opmobility.com",
    slug: "stage-pfe-ingenieur-plasturgie-recyclage-opmobility-oyonnax-novembre-2026",
    seo_title: "Stage PFE Ingénieur Plasturgie Recyclage Oyonnax | OPmobility",
    seo_meta: "Stage PFE Ingénieur Plasturgie et Recyclage chez OPmobility à Oyonnax (01). Injection thermoplastique, r-PP, essais choc. 1100-1500€/mois.",
    faq: [
      {
        question: "Y a-t-il une presse instrumentée dédiée pour les essais ?",
        answer: "Oui, vous aurez accès aux presses d'injection instrumentées de 300 à 1000 tonnes du centre R&D équipées de capteurs de pression cavité."
      }
    ]
  },

  // =========================================================================
  // 23. 🌱 23 · STAGE PFE INGÉNIEUR ENVIRONNEMENT ET BILAN CARBONE (ID 12123)
  // =========================================================================
  {
    id: 12123,
    titre: "Stage PFE Ingénieur Environnement – Bilan Carbone & Trajectoire Net-Zéro (H/F)",
    entreprise: "Veolia Environnement",
    secteur: "Environnement / RSE",
    ville: "Marseille (13)",
    type_contrat: "Stage",
    salaire: "1 150 à 1 550 €/mois",
    description: `Au sein de la direction régionale de Veolia Méditerranée à Marseille, vous intégrez le département Transition Écologique & Climat pour accompagner la décarbonation d'usines de valorisation énergétique et de stations d'épuration majeures.

Missions confiées :
- Réaliser le calcul exhaustif des émissions de gaz à effet de serre (GES) sur les périmètres Scope 1, Scope 2 et Scope 3 selon la méthode Bilan Carbone® de l'ABC et le GHG Protocol.
- Recueillir et fiabiliser les données d'activités auprès des directeurs de sites industriels.
- Modéliser des scénarios technico-économiques de réduction d'émissions (efficacité énergétique, électrification, récupération de chaleur fatale).
- Rédiger la feuille de route stratégique de trajectoire Net-Zéro alignée sur les objectifs de l'Accord de Paris.

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur en Génie de l'Environnement, Énergie, Transition Écologique ou Génie des Procédés (Bac+5).
- Maîtrise de la méthodologie Bilan Carbone®, du GHG Protocol et excellence sur Microsoft Excel (modélisation de données complexes).
- Aisance rédactionnelle, esprit de synthèse et très bonnes qualités relationnelles.`,
    competences: [
      "Bilan Carbone® (Scopes 1, 2, 3)",
      "GHG Protocol & Norme ISO 14064",
      "Stratégie de décarbonation Net-Zéro",
      "Efficacité énergétique industrielle",
      "Modélisation avancée Excel",
      "Communication RSE & Synthèse"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-31",
    teletravail: true,
    source_name: "JobTeaser / Veolia Careers",
    source_url: "https://www.veolia.fr",
    slug: "stage-pfe-ingenieur-environnement-bilan-carbone-veolia-marseille-novembre-2026",
    seo_title: "Stage PFE Ingénieur Environnement Bilan Carbone Marseille | Veolia",
    seo_meta: "Stage PFE Ingénieur Environnement et Bilan Carbone chez Veolia à Marseille (13). Scopes 1-2-3, GHG Protocol, trajectoire Net-Zéro. 1150-1550€/mois.",
    faq: [
      {
        question: "Faut-il être obligatoirement certifié Bilan Carbone® ?",
        answer: "La formation certifiée Bilan Carbone est un plus apprécié, mais les bases théoriques dispensées dans votre cursus ingénieur sont suffisantes pour postuler."
      }
    ]
  },

  // =========================================================================
  // 24. 💧 24 · STAGE PFE INGÉNIEUR TRAITEMENT DE L'EAU ET ASSAINISSEMENT (ID 12124)
  // =========================================================================
  {
    id: 12124,
    titre: "Stage PFE Ingénieur Traitement de l'Eau & Modélisation Procédés Biologiques (H/F)",
    entreprise: "Suez Eau France",
    secteur: "Eau / Environnement",
    ville: "Montpellier (34)",
    type_contrat: "Stage",
    salaire: "1 100 à 1 500 €/mois",
    description: `Au sein de la direction technique régionale de Suez Eau France à Montpellier, vous intégrez le bureau d'études spécialisé dans l'assainissement et l'eau potable pour optimiser le fonctionnement de stations d'épuration (STEP) urbaines et littorales.

Missions confiées :
- Réaliser le diagnostic hydraulique et biologique approfondi de stations d'épuration à boues activées et bioréacteurs à membranes.
- Modéliser numériquement les cinétiques épuratoires (élimination du carbone, de l'azote et du phosphore) au moyen de logiciels spécialisés (GPS-X ou BioWin).
- Élaborer des préconisations d'optimisation de l'aération pour réduire la facture d'électricité tout en améliorant le traitement des micropolluants.
- Proposer des solutions de valorisation énergétique des boues (méthanisation, séchage solaire).

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur en Génie de l'Eau, Hydraulique Urbaine ou Génie des Procédés (Bac+5).
- Solides connaissances des procédés de traitement de l'eau, de la physico-chimie et de la biologie de l'épuration.
- Autonomie sur le terrain pour les prélèvements et rigueur dans l'analyse des bilans matières.`,
    competences: [
      "Génie de l'eau & Assainissement urbain",
      "Procédés biologiques (Boues activées, STEP)",
      "Modélisation BioWin / GPS-X",
      "Élimination azote / phosphore",
      "Efficacité énergétique de l'aération",
      "Analyses physico-chimiques d'eau"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-31",
    teletravail: true,
    source_name: "JobTeaser / Suez Careers",
    source_url: "https://www.suez.com",
    slug: "stage-pfe-ingenieur-traitement-eau-assainissement-suez-montpellier-novembre-2026",
    seo_title: "Stage PFE Ingénieur Traitement de l'Eau Montpellier | Suez",
    seo_meta: "Stage PFE Ingénieur Traitement de l'Eau et Assainissement chez Suez à Montpellier (34). STEP, modélisation BioWin, aération. 1100-1500€/mois.",
    faq: [
      {
        question: "Des déplacements sur site sont-ils prévus ?",
        answer: "Oui, des déplacements ponctuels sur les usines d'eau potable et STEP du littoral méditerranéen sont prévus pour les campagnes de mesures."
      }
    ]
  },

  // =========================================================================
  // 25. 🚆 25 · STAGE PFE INGÉNIEUR SYSTÈMES FERROVIAIRES (ID 12125)
  // =========================================================================
  {
    id: 12125,
    titre: "Stage PFE Ingénieur Systèmes Ferroviaires & Signalisation ERTMS/CBTC (H/F)",
    entreprise: "Alstom Transport",
    secteur: "Ferroviaire / Transports",
    ville: "Valenciennes (59)",
    type_contrat: "Stage",
    salaire: "1 200 à 1 700 €/mois",
    description: `Sur le site d'excellence ferroviaire d'Alstom à Valenciennes-Petite-Forêt, vous rejoignez le département Ingénierie des Systèmes Embarqués pour concevoir les architectures de contrôle-commande des trains à grande vitesse et métros automatiques de demain.

Missions confiées :
- Spécifier et modéliser les sous-systèmes de signalisation ferroviaire embarquée de nouvelle génération (ERTMS niveau 2/3 et CBTC pour métros).
- Développer des modèles formels sous SCADE Suite ou langage SysML pour sécuriser la cinématique de freinage d'urgence automatique.
- Rédiger les plans de vérification et de validation selon les normes de sécurité ferroviaire CENELEC EN 50126, EN 50128 et EN 50129 (SIL 4).
- Participer aux essais sur simulateur matériel et bancs de test temps réel Hardware-in-the-Loop (HIL).

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur en Automatique, Systèmes Embarqués, Informatique Industrielle ou Génie Électrique (Bac+5).
- Connaissance des systèmes critiques et des formalismes SCADE ou SysML.
- Rigueur méthodique extrême et intérêt marqué pour l'industrie ferroviaire.`,
    competences: [
      "Systèmes ferroviaires & Contrôle-commande",
      "Signalisation ERTMS & CBTC",
      "Modélisation SCADE Suite / SysML",
      "Sûreté de fonctionnement CENELEC (EN 50128, SIL 4)",
      "Bancs d'essais Hardware-in-the-Loop (HIL)",
      "Transports durables"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-02-28",
    teletravail: true,
    source_name: "JobTeaser / Alstom Careers",
    source_url: "https://www.alstom.com",
    slug: "stage-pfe-ingenieur-systemes-ferroviaires-alstom-valenciennes-novembre-2026",
    seo_title: "Stage PFE Ingénieur Systèmes Ferroviaires Valenciennes | Alstom",
    seo_meta: "Stage PFE Ingénieur Systèmes Ferroviaires et Signalisation chez Alstom à Valenciennes (59). ERTMS, SCADE, normes CENELEC SIL 4. 1200-1700€/mois.",
    faq: [
      {
        question: "Alstom recrute-t-il ses stagiaires PFE en CDI ?",
        answer: "Le site de Valenciennes recrute chaque année une forte proportion de ses diplômés stagiaires sur des postes d'ingénieurs systèmes et sûreté."
      }
    ]
  },

  // =========================================================================
  // 26. 🚀 26 · STAGE PFE INGÉNIEUR SYSTÈMES SPATIAUX ET CHARGE UTILE (ID 12126)
  // =========================================================================
  {
    id: 12126,
    titre: "Stage PFE Ingénieur Systèmes Spatiaux & Charge Utile Satellite (H/F)",
    entreprise: "Thales Alenia Space",
    secteur: "Spatial",
    ville: "Cannes (06)",
    type_contrat: "Stage",
    salaire: "1 300 à 1 800 €/mois",
    description: `Au sein du prestigieux établissement de Thales Alenia Space à Cannes face à la Méditerranée, vous rejoignez la direction de l'Ingénierie Spatiale pour concevoir l'architecture de charges utiles optiques et radar de futurs satellites d'observation de la Terre et de télécommunications.

Missions confiées :
- Participer à la définition d'architecture système d'une charge utile satellite de nouvelle génération (instruments optiques haute résolution ou radar à synthèse d'ouverture SAR).
- Consolider les bilans d'ingénierie préliminaires : bilan de masse, bilan de puissance électrique, bilan de liaison radiofréquence et dissipation thermique.
- Développer sous MATLAB ou Python la chaîne de simulation numérique de détection et de traitement du signal de charge utile.
- Contribuer à la préparation des revues de conception préliminaire (PDR) selon les standards spatiaux européens ECSS.

Profil recherché :
- Bac+5 en École d'ingénieurs (Aéronautique/Spatiale, Optique Instrumentale, Physique Appliquée ou Télécommunications).
- Maîtrise des outils de calcul scientifique (MATLAB ou Python) et des contraintes de l'environnement spatial.
- Anglais courant indispensable dans un environnement de projets internationaux (ESA, CNES).`,
    competences: [
      "Ingénierie spatiale & Systèmes satellites",
      "Charges utiles optiques et radar (SAR)",
      "Bilans système (Masse, Puissance, Énergie)",
      "Simulation MATLAB / Python",
      "Normes spatiales européennes ECSS",
      "Anglais courant (Environnement ESA/CNES)"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-02-28",
    teletravail: true,
    source_name: "JobTeaser / Thales Alenia Space",
    source_url: "https://www.thalesgroup.com",
    slug: "stage-pfe-ingenieur-systemes-spatiaux-thales-alenia-cannes-novembre-2026",
    seo_title: "Stage PFE Ingénieur Systèmes Spatiaux Cannes | Thales Alenia Space",
    seo_meta: "Stage PFE Ingénieur Systèmes Spatiaux et Charge Utile chez Thales Alenia Space à Cannes (06). Satellites, normes ECSS, MATLAB. 1300-1800€/mois.",
    faq: [
      {
        question: "Quelles sont les opportunités à l'issue du stage ?",
        answer: "Le spatial étant en pleine expansion, ce PFE constitue la voie privilégiée pour intégrer Thales Alenia Space en CDI ou débuter une thèse spatiale."
      }
    ]
  },

  // =========================================================================
  // 27. ⚓ 27 · STAGE PFE INGÉNIEUR ARCHITECTURE NAVALE (ID 12127)
  // =========================================================================
  {
    id: 12127,
    titre: "Stage PFE Ingénieur Architecture Navale & Hydrodynamique – Propulsion Vélique (H/F)",
    entreprise: "Chantiers de l'Atlantique",
    secteur: "Naval / Maritime",
    ville: "Saint-Nazaire (44)",
    type_contrat: "Stage",
    salaire: "1 200 à 1 650 €/mois",
    description: `Aux Chantiers de l'Atlantique à Saint-Nazaire, berceau des plus grands paquebots et navires innovants du monde, vous rejoignez le bureau d'études Hydrodynamique & Architecture Navale pour accélérer la décarbonation maritime grâce aux systèmes d'assistance vélique (voiles rigides Solid Sail).

Missions confiées :
- Modéliser la tenue à la mer et calculer la résistance à l'avancement d'un grand navire équipé de gréements véliques d'appoint.
- Conduire des simulations numériques hydrodynamiques et aérodynamiques couplées sous codes CFD de référence.
- Vérifier la stabilité à l'état intact et après avarie conformément aux règlements de l'Organisation Maritime Internationale (OMI) et des sociétés de classification (Bureau Veritas, DNV).
- Exploiter les données de capteurs mesurées lors des essais à la mer pour affiner les polaires de vitesse du navire.

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur en Architecture Navale, Génie Maritime, Hydrodynamique ou Mécanique des Fluides (Bac+5).
- Maîtrise des logiciels de calcul hydrodynamique et de stabilité navale, ainsi que des codes CFD.
- Passion pour le secteur maritime et curiosité pour les technologies de propulsion vélique innovantes.`,
    competences: [
      "Architecture navale & Hydrodynamique",
      "Stabilité navale & Règlements OMI / Bureau Veritas",
      "Propulsion vélique (Solid Sail) & Décarbonation",
      "Simulation numérique CFD maritime",
      "Tenue à la mer & Résistance à l'avancement",
      "Essais à la mer & Instrumentation"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-31",
    teletravail: false,
    source_name: "JobTeaser / Chantiers de l'Atlantique",
    source_url: "https://www.chantiers-atlantique.com",
    slug: "stage-pfe-ingenieur-architecture-navale-chantiers-atlantique-saint-nazaire-novembre-2026",
    seo_title: "Stage PFE Ingénieur Architecture Navale | Chantiers de l'Atlantique",
    seo_meta: "Stage PFE Ingénieur Architecture Navale et Hydrodynamique aux Chantiers de l'Atlantique à Saint-Nazaire (44). Solid Sail, CFD. 1200-1650€/mois.",
    faq: [
      {
        question: "Pourrai-je monter à bord des navires en construction ?",
        answer: "Oui, des montées à bord régulières sur les paquebots et navires militaires en cours d'armement dans les bassins de Saint-Nazaire sont prévues."
      }
    ]
  },

  // =========================================================================
  // 28. 📦 28 · STAGE PFE INGÉNIEUR SUPPLY CHAIN ET LOGISTIQUE (ID 12128)
  // =========================================================================
  {
    id: 12128,
    titre: "Stage PFE Ingénieur Supply Chain – Optimisation de Flux & Entrepôt Mécanisé (H/F)",
    entreprise: "ID Logistics",
    secteur: "Logistique / Supply chain",
    ville: "Saint-Quentin-Fallavier (38)",
    type_contrat: "Stage",
    salaire: "1 150 à 1 550 €/mois",
    description: `Au sein du hub logistique majeur de Saint-Quentin-Fallavier (l'une des plus grandes plateformes logistiques d'Europe en région lyonnaise), vous rejoignez l'équipe Ingénierie Méthodes & Supply Chain d'ID Logistics pour optimiser les flux d'un entrepôt automatisé de dernière génération.

Missions confiées :
- Cartographier et analyser les flux physiques et informatiques (réception, préparation de commandes picking, expédition) au sein d'une plateforme mécanisée (convoyeurs, transstockeurs, robots AMR).
- Modéliser et simuler les flux opérationnels à l'aide d'outils de simulation de flux discrets (FlexSim ou AnyLogic) pour éliminer les congestions.
- Réaménager le zonage de stockage (slotting) pour optimiser les temps de trajet des opérateurs et maximiser la capacité d'entreposage.
- Calculer les gains de productivité prévisionnels et estimer le retour sur investissement (ROI) des solutions d'automatisation proposées.

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur en Génie Industriel, Logistique, Supply Chain ou Recherche Opérationnelle (Bac+5).
- Maîtrise des outils d'optimisation de flux (FlexSim, AnyLogic ou équivalent) et maîtrise avancée d'Excel / VBA.
- Esprit d'analyse aiguisé, bon sens pratique du terrain et aisance relationnelle.`,
    competences: [
      "Supply Chain & Logistique d'entrepôt",
      "Simulation de flux (FlexSim, AnyLogic)",
      "Automatisation logistique (AGV, Transstockeurs)",
      "Optimisation de stockage (Slotting)",
      "Calcul de ROI & Business case",
      "Excel avancé / VBA"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-31",
    teletravail: true,
    source_name: "JobTeaser / ID Logistics Careers",
    source_url: "https://www.id-logistics.com",
    slug: "stage-pfe-ingenieur-supply-chain-id-logistics-saint-quentin-fallavier-novembre-2026",
    seo_title: "Stage PFE Ingénieur Supply Chain | ID Logistics Saint-Quentin-Fallavier",
    seo_meta: "Stage PFE Ingénieur Supply Chain et Optimisation Logistique chez ID Logistics à Saint-Quentin-Fallavier (38). FlexSim, automatisation. 1150-1550€/mois.",
    faq: [
      {
        question: "Ce stage comprend-il du travail de terrain ?",
        answer: "Oui, vous alternerez entre le bureau d'études pour la modélisation et le terrain au sein des zones mécanisées pour les mesures chronométrées."
      }
    ]
  },

  // =========================================================================
  // 29. 📈 29 · STAGE PFE INGÉNIEUR FINANCIER / ANALYSTE QUANTITATIF (ID 12129)
  // =========================================================================
  {
    id: 12129,
    titre: "Stage PFE Ingénieur Financier – Analyste Quantitatif / Pricing Dérivés (H/F)",
    entreprise: "BNP Paribas CIB",
    secteur: "Finance de marché / Banque",
    ville: "Paris La Défense (92)",
    type_contrat: "Stage",
    salaire: "1 400 à 2 000 €/mois",
    description: `Au sein de la salle des marchés de BNP Paribas Corporate & Institutional Banking (CIB) à Paris La Défense, vous intégrez l'équipe de Recherche Quantitative (Quantitative Research) pour développer et étalonner les modèles mathématiques de valorisation des produits dérivés actions et taux.

Missions confiées :
- Participer à la conception, l'implémentation et le backtesting de modèles mathématiques stochastiques pour le pricing de produits dérivés complexes et l'évaluation du risque de crédit (XVA).
- Développer des algorithmes d'étalonnage rapide sur données de marché historiques en C++ et Python haute performance.
- Analyser la stabilité numérique des méthodes de Monte Carlo et des schémas de discrétisation aux différences finies.
- Rédiger la documentation méthodologique complète en conformité avec les exigences de validation des modèles prudentiels.

Profil recherché :
- Étudiant(e) en dernière année d'école d'ingénieur de premier rang ou Master recherche en Mathématiques Financières, Probabilités ou Calcul Stochastique (Bac+5).
- Maîtrise avancée du calcul stochastique (formule d'Itô, équations de Black-Scholes), de Python et du langage C++.
- Grande rigueur mathématique et anglais courant indispensable.`,
    competences: [
      "Finance quantitative & Calcul stochastique",
      "Pricing de produits dérivés & Risque XVA",
      "Programmation C++ & Python quantitatif",
      "Méthodes de Monte Carlo & Différences finies",
      "Validation de modèles mathématiques",
      "Anglais bilingue / professionnel"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-02-28",
    teletravail: true,
    source_name: "JobTeaser / BNP Paribas Careers",
    source_url: "https://group.bnpparibas",
    slug: "stage-pfe-ingenieur-financier-quant-bnp-paribas-paris-la-defense-novembre-2026",
    seo_title: "Stage PFE Ingénieur Financier Quant Paris La Défense | BNP Paribas CIB",
    seo_meta: "Stage PFE Ingénieur Financier Quantitatif chez BNP Paribas CIB à Paris La Défense (92). Pricing dérivés, C++, Python, Monte Carlo. 1400-2000€/mois.",
    faq: [
      {
        question: "Ce stage donne-t-il accès aux postes de Trader ou Ingénieur Quantitatif en CDI ?",
        answer: "Oui, le stage de fin d'études en recherche quantitative au sein de BNP Paribas CIB est le tremplin standard pour intégrer la salle des marchés en CDI ou graduate program."
      }
    ]
  },

  // =========================================================================
  // 30. 🌾 30 · STAGE PFE INGÉNIEUR AGRONOME ET NUMÉRIQUE AGRICOLE (ID 12130)
  // =========================================================================
  {
    id: 12130,
    titre: "Stage PFE Ingénieur Agronome – Agriculture de Précision & Télédétection (H/F)",
    entreprise: "Dijon Céréales / Inrae",
    secteur: "Agronomie / Agriculture",
    ville: "Dijon (21)",
    type_contrat: "Stage",
    salaire: "1 100 à 1 500 €/mois",
    description: `En partenariat entre la coopérative agricole Dijon Céréales et le centre de recherche Inrae de Dijon en Bourgogne-Franche-Comté, vous participez au déploiement de technologies d'agriculture de précision pour optimiser la fertilisation azotée et la gestion hydrique des cultures céréalières.

Missions confiées :
- Traiter et analyser des séries temporelles d'images multispectrales acquises par drones agricoles et satellites Sentinel-2.
- Calculer des indices de végétation (NDVI, NDRE, NDWI) pour évaluer la vigueur végétative, la biomasse et le statut nutritionnel foliaire.
- Corréler les cartes satellitaires avec des mesures agronomiques réalisées au champ (pinces N-Tester, prélèvements de biomasse et analyses de sol).
- Intégrer les résultats sous SIG (QGIS) et concevoir des cartes de préconisation de modulation intra-parcellaire de doses d'azote à destination des agriculteurs adhérents.

Profil recherché :
- Étudiant(e) en 5e année d'école d'ingénieur en Agronomie, Agro-écologie ou Géomatique / Télédétection (Bac+5).
- Maîtrise des logiciels SIG (QGIS) et du traitement de données géospatiales sous Python ou R.
- Intérêt prononcé pour l'agronomie de terrain et les technologies de transition agro-écologique.`,
    competences: [
      "Agronomie & Agriculture de précision",
      "Télédétection par drone et satellite (Sentinel-2)",
      "Indices de végétation (NDVI, NDRE)",
      "Systèmes d'Information Géographique (QGIS)",
      "Scripting Python / R géospatial",
      "Mesures agronomiques de terrain"
    ],
    date_publication: "2026-11-01",
    date_limite: "2027-03-31",
    teletravail: true,
    source_name: "JobTeaser / Dijon Céréales",
    source_url: "https://www.dijon-cereales.fr",
    slug: "stage-pfe-ingenieur-agronome-agriculture-precision-dijon-cereales-novembre-2026",
    seo_title: "Stage PFE Ingénieur Agronome Agriculture de Précision | Dijon Céréales",
    seo_meta: "Stage PFE Ingénieur Agronome chez Dijon Céréales / Inrae à Dijon (21). Télédétection drone, NDVI, modulation d'azote. 1100-1500€/mois.",
    faq: [
      {
        question: "Des sorties au champ sont-elles au programme ?",
        answer: "Oui, vous participerez aux campagnes de validation terrain printanières au sein du réseau d'exploitations agricoles partenaires."
      }
    ]
  }
];
