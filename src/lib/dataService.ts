import { Offre } from '../types';
import { NOVEMBER_25_BATCH_2_THIRTY_STAGE_FR_OFFRES } from './november25Batch2ThirtyStageFrOffers';
import { NOVEMBER_25_THIRTY_VERIFIED_OFFRES } from './november25ThirtyVerifiedOffers';
import { NOVEMBER_11_BATCH_4_THIRTY_ALL_LEVELS_OFFRES } from './november11Batch4ThirtyAllLevelsOffers';
import { NOVEMBER_11_BATCH_3_TWENTY_SIX_OFFRES } from './november11Batch3TwentySixOffers';
import { NOVEMBER_11_BATCH_2_THIRTY_PFE_OFFRES } from './november11Batch2ThirtyPfeOffers';
import { NOVEMBER_11_THIRTY_PFE_OFFRES } from './november11ThirtyPfeOffers';
import { NOVEMBER_8_TEN_VERIFIED_PFE_OFFRES } from './november8TenVerifiedPfeOffers';
import { NOVEMBER_8_THIRTY_NEW_PFE_OFFRES_BATCH_2 } from './november8ThirtyNewPfeOffersBatch2';
import { NOVEMBER_8_THIRTY_MULTI_SECTOR_PFE_OFFRES } from './november8ThirtyMultiSectorPfeOffers';
import { NOVEMBER_7_BATCH_7_MULTI_SECTOR_OFFRES } from './november7Batch7MultiSectorOffers';
import { NOVEMBER_7_BATCH_6_MULTI_SECTOR_PFE_OFFRES } from './november7Batch6MultiSectorPfeOffers';
import { NOVEMBER_3_BATCH_9_PFE_OFFRES } from './november3Batch9PfeOffers';
import { NOVEMBER_3_BATCH_8_PFE_OFFRES } from './november3Batch8PfeOffers';
import { NOVEMBER_3_BATCH_7_PFE_OFFRES } from './november3Batch7PfeOffers';
import { NOVEMBER_BATCH_6_PFE_OFFRES } from './novemberBatch6PfeOffers';
import { NOVEMBER_BATCH_5_PFE_OFFRES } from './novemberBatch5PfeOffers';
import { NOVEMBER_BATCH_4_PFE_OFFRES } from './novemberBatch4PfeOffers';
import { OCTOBER_15_MULTI_SECTOR_BATCH_3_OFFRES } from './october15MultiSectorBatch3Offers';
import { OCTOBER_15_MULTI_SECTOR_BATCH_2_OFFRES } from './october15MultiSectorBatch2Offers';
import { OCTOBER_31_BATCH_3_STAGE_ALTERNANCE_OFFRES } from './october31Batch3StageAlternanceOffers';
import { OCTOBER_15_VERIFIED_PFE_ALTERNANCE_OFFRES } from './october15VerifiedPfeAlternanceOffers';
import { OCTOBER_21_BATCH_2_STAGE_OFFRES } from './october21Batch2StageOffers';
import { OCTOBER_20_HELLOWORK_STAGE_OFFRES } from './october20HelloworkStageOffers';
import { OCTOBER_20_MODEL_STAGE_OFFRES } from './october20ModelStageOffers';
import { OCTOBER_20_STAGE_OFFRES } from './october20StageOffers';
import { OCTOBER_19_NATIONAL_OFFRES } from './october19NationalOffers';
import { OCTOBER_15_MULTI_SECTOR_OFFRES } from './october15MultiSectorOffers';
import { OCTOBER_18_PFE_OFFRES } from './october18PfeOffers';
import { OCTOBER_17_BATCH_3_OFFRES } from './october17Batch3Offers';
import { OCTOBER_17_BATCH_2_OFFRES } from './october17Batch2Offers';
import { OCTOBER_17_PFE_OFFRES } from './october17PfeOffers';
import { OCTOBER_15_BATCH_2_OFFRES } from './october15NewBatchOffers';
import { OCTOBER_15_NEW_OFFRES } from './october15Offers';
import { OCTOBER_14_NEW_BATCH_OFFRES } from './october14NewBatchOffers';
import { OCTOBER_14_NEW_OFFRES } from './october14Offers';
import { OCTOBER_13_NEW_OFFRES } from './october13NewOffers';
import { OCTOBER_BMO_20_OFFRES } from './octoberBmo20Offers';
import { OCTOBER_RANKMATH_20_OFFRES } from './octoberRankMath20Offers';
import { NEW_FORTY_CITY_OFFRES } from './newFortyCityOffers';
import { LUXEMBOURG_OFFRES, MONTPELLIER_OFFRES } from './luxembourgOffers';
import { OCTOBER_TOP_SEARCHED_20_OFFRES } from './octoberTopSearched20Offers';
import { OCTOBER_FOOD_MEDIA_OFFRES } from './octoberFoodMediaOffers';
import { OCTOBER_TOP_20_OFFRES } from './octoberTop20Offers';
import { OCTOBER_20_OFFRES } from './october20Offers';
import { OCTOBER_OFFRES_SET_2 } from './octoberOffersSet2';
import { OCTOBER_NEW_OFFRES } from './octoberNewOffers';
import { OCTOBER_OFFRES } from './octoberOffers';
import { SEPTEMBER_26_OFFRES } from './september26Offers';
import { SEPTEMBER_24_OFFRES } from './september24Offers';
import { SEPTEMBER_21_FINANCE_OFFRES } from './september21FinanceOffers';
import { SEPTEMBER_20_OFFRES } from './september20Offers';
import { SEPTEMBER_18_OFFRES } from './september18Offers';
import { MOST_SEARCHED_OFFRES } from './mostSearchedOffers';
import { SEPTEMBER_PFE_OFFRES } from './septemberPfeOffers';
import { GENEVE_OFFRES } from './geneveOffers';
import { TECHNICIEN_TENSION_OFFRES } from './technicienTensionOffers';
import { TECHNICIEN_SEPTEMBER_OFFRES } from './technicienOffers';
import { FLUIDES_OFFRES } from './fluidesOffers';
import { AUGUST_OFFRES } from './augustOffers';
import { NOTARY_OFFRES } from './notaryOffers';
import { ADDITIONAL_OFFRES } from './newOffers';
import { HUNDRED_OFFRES } from './hundredOffers';
import { TWENTY_OFFRES } from './twentyOffers';
import { NEW_TEN_OFFRES } from './newTenOffers';
import { BORDEAUX_OFFRES } from './bordeauxOffers';
import { JUNE_OFFRES } from './juneOffers';
import { JULY_OFFRES } from './julyOffers';
import { SAINT_ETIENNE_OFFRES } from './saintEtienneOffers';

// Embedded initial 30 job offers to guarantee immediate, offline-ready boot.
const DEFAULT_OFFRES: Offre[] = [
  {
    "id": 1,
    "titre": "Développeur Front-End React (H/F)",
    "entreprise": "TechPulse",
    "secteur": "Informatique / Tech",
    "ville": "Paris",
    "type_contrat": "CDI",
    "salaire": "45 000 € - 52 000 € par an",
    "description": "Nous recherchons un(e) Développeur(euse) Front-End React passionné(e) pour rejoindre notre équipe produit en pleine croissance. Vous participerez activement à la refonte complète de notre plateforme SaaS et à la création de nouvelles fonctionnalités centrées sur l'expérience de nos utilisateurs.",
    "competences": ["React", "TypeScript", "Tailwind CSS", "Vite", "Git", "REST APIs"],
    "date_publication": "2026-05-22",
    "date_limite": "2026-08-31",
    "teletravail": true
  },
  {
    "id": 2,
    "titre": "Traffic Manager SEO/SEA (H/F)",
    "entreprise": "PulseMedia Agency",
    "secteur": "Marketing / Communication",
    "ville": "Lyon",
    "type_contrat": "CDI",
    "salaire": "38 000 € - 43 000 € par an",
    "description": "En tant que Traffic Manager, vous prendrez en charge la gestion, le pilotage et l'optimisation des campagnes d'acquisition de nos principaux clients (Google Ads, Meta Ads, Pinterest). Vous participerez également au suivi SEO technique et sémantique pour booster notre trafic organique.",
    "competences": ["Google Ads", "Google Analytics", "SEO", "Facebook Ads", "Copywriting", "Excel"],
    "date_publication": "2026-05-20",
    "date_limite": "2026-07-30",
    "teletravail": false
  },
  {
    "id": 3,
    "titre": "Infirmier Diplomé d'État - Service de Soins (H/F)",
    "entreprise": "Clinique Saint-Victor",
    "secteur": "Santé / Social",
    "ville": "Marseille",
    "type_contrat": "CDD",
    "salaire": "2 800 € - 3 200 € par mois",
    "description": "Nous recrutons un(e) infirmier(e) en CDD (6 mois renouvelable) pour intégrer notre unité de médecine générale. Sous la responsabilité du cadre de santé, vous assurez les soins préventifs, curatifs ou palliatifs auprès des patients dans le respect des règles de sécurité et d'hygiène.",
    "competences": ["Diplôme d'État Infirmier", "Soin infirmier", "Gestion du stress", "Empathie", "Suivi médical"],
    "date_publication": "2026-05-23",
    "date_limite": "2026-06-30",
    "teletravail": false
  },
  {
    "id": 4,
    "titre": "Contrôleur de Gestion Senior (H/F)",
    "entreprise": "GigaFinance SAS",
    "secteur": "Finance / Comptabilité",
    "ville": "Toulouse",
    "type_contrat": "CDI",
    "salaire": "50 000 € - 58 000 € par an",
    "description": "Directement rattaché(e) au Directeur Financier, vous prenez la responsabilité du contrôle de gestion opérationnel de nos filiales européennes. Vous élaborez les budgets, pilotez les analyses d'écarts régulières, et proposez des plans d'action d'optimisation de rentabilité.",
    "competences": ["Excel avancé", "SAP", "Modélisation financière", "Anglais courant", "Rapports d'activité"],
    "date_publication": "2026-05-18",
    "date_limite": "2026-07-15",
    "teletravail": true
  },
  {
    "id": 5,
    "titre": "Conseiller de Vente - Horlogerie & Luxe (H/F)",
    "entreprise": "Prestige Vendôme",
    "secteur": "Commerce / Vente",
    "ville": "Bordeaux",
    "type_contrat": "Alternance",
    "salaire": "Selon barème légal",
    "description": "Pour notre boutique haut de gamme bordelaise, nous recherchons un(e) conseiller(ère) de vente en alternance. Véritable ambassadeur(drice) de nos collections horlogères rattaché(e) au Directeur de boutique, vous offrez une expérience client sur-mesure d'exception.",
    "competences": ["Savoir-être impeccable", "Relationnel client", "Techniques de vente", "Anglais de vente", "Passion horlogerie"],
    "date_publication": "2026-05-21",
    "date_limite": "2026-09-10",
    "teletravail": false
  },
  {
    "id": 6,
    "titre": "Stage Data Analyst - Big Data & Insights (H/F)",
    "entreprise": "AlphaDatatech",
    "secteur": "Informatique / Tech",
    "ville": "Lille",
    "type_contrat": "Stage",
    "salaire": "850 € par mois (Gratification stage)",
    "description": "Rejoignez le pôle Business Intelligence en tant que stagiaire Data Analyst (6 mois). Votre objectif est d'aider les équipes marketing à mieux comprendre le parcours utilisateur en créant des dashboards impactants et en analysant de grands volumes de données comportementales d'achat.",
    "competences": ["SQL", "Python", "Tableau / PowerBI", "Statistiques", "Rigueur analytique"],
    "date_publication": "2026-05-24",
    "date_limite": "2026-06-15",
    "teletravail": true
  },
  {
    "id": 7,
    "titre": "Stage Chargé de Recrutement Diversité & Inclusion (H/F)",
    "entreprise": "TalentGrowth",
    "secteur": "Ressources Humaines",
    "ville": "Nantes",
    "type_contrat": "Stage",
    "salaire": "750 € par mois",
    "description": "Nous offrons un stage formateur de 6 mois pour accompagner notre pôle Recrutement. Vous participerez au sourcing de candidats talentueux sur les réseaux professionnels, à la rédaction des descriptions de postes, aux pré-entretiens téléphoniques et aux actions d'inclusion sociale.",
    "competences": ["Sourcing", "LinkedIn Recruiter", "Aisance orale", "Réglementation RH", "Sens de l'écoute"],
    "date_publication": "2026-05-23",
    "date_limite": "2026-07-01",
    "teletravail": true
  },
  {
    "id": 8,
    "titre": "Ingénieur DevOps Cloud (H/F)",
    "entreprise": "CloudCore Solutions",
    "secteur": "Informatique / Tech",
    "ville": "Paris",
    "type_contrat": "CDI",
    "salaire": "55 000 € - 65 000 € par an",
    "description": "Nous recherchons un(e) expert(e) DevOps pour concevoir, déployer et maintenir notre infrastructure hybride multicloud (AWS/GCP). Rattaché au pôle SRE, vous pilotez l'automatisation de nos pipelines CI/CD et veillez à la haute disponibilité de tous nos services.",
    "competences": ["Kubernetes", "Docker", "Terraform", "AWS", "CI/CD GitLab", "Shell scripting"],
    "date_publication": "2026-05-19",
    "date_limite": "2026-08-01",
    "teletravail": true
  },
  {
    "id": 9,
    "titre": "Ingénieur Commercial B2B / Account Executive (H/F)",
    "entreprise": "ScaleUp SaaS",
    "secteur": "Commerce / Vente",
    "ville": "Lyon",
    "type_contrat": "CDI",
    "salaire": "42 000 € + 20 000 € commissions",
    "description": "Au sein de notre équipe commerciale lyonnaise, votre mission sera de convertir un portefeuille de prospects B2B qualifiés et de piloter les négociations contractuelles. Vous travaillerez main dans la main avec nos ingénieurs avants-ventes pour construire des offres personnalisées.",
    "competences": ["Négociation B2B", "Cold calling", "CRM Salesforce", "Travail en équipe", "Orientation résultats"],
    "date_publication": "2026-05-22",
    "date_limite": "2026-07-31",
    "teletravail": false
  },
  {
    "id": 10,
    "titre": "Assistant Communication & Social Media (H/F)",
    "entreprise": "Eclat Cosmétiques",
    "secteur": "Marketing / Communication",
    "ville": "Nice",
    "type_contrat": "Alternance",
    "salaire": "Selon barème légal alternance",
    "description": "Dans le cadre de l'excellence de marque d'Eclat Cosmétiques, vous secondez le Social Media Manager pour animer notre communauté digitale internationale de plus de 500k abonnés. Vous créez des contenus visuels hebdomadaires (Reels, TikTok) et analysez l'engagement.",
    "competences": ["Canva", "CapCut / Montage vidéo", "Gestion de réseaux sociaux", "Créativité visuelle", "Français irréprochable"],
    "date_publication": "2026-05-24",
    "date_limite": "2026-08-31",
    "teletravail": true
  },
  {
    "id": 11,
    "titre": "Développeur Full Stack (H/F)",
    "entreprise": "Capgemini",
    "secteur": "Informatique / Tech",
    "ville": "Paris",
    "type_contrat": "CDI",
    "salaire": "42 000 – 52 000 €/an",
    "description": "Rejoignez une équipe agile pour développer et maintenir des applications web pour de grands comptes du secteur bancaire. Vous travaillerez avec React, Node.js et PostgreSQL dans un environnement microservices.\n\nComment postuler :\nEnvoyez CV + lettre de motivation sur le portail Capgemini : careers.capgemini.com ou par email à recrutement-paris@capgemini.fr",
    "competences": ["React", "TypeScript", "Node.js", "PostgreSQL", "Microservices", "Docker", "Kubernetes", "Agile"],
    "date_publication": "2026-05-20",
    "date_limite": "2026-08-20",
    "teletravail": true
  },
  {
    "id": 12,
    "titre": "Responsable Marketing Digital (H/F)",
    "entreprise": "L'Oréal",
    "secteur": "Marketing / Communication",
    "ville": "Clichy",
    "type_contrat": "CDI",
    "salaire": "48 000 – 60 000 €/an",
    "description": "Pilotez la stratégie digitale d'une ou plusieurs marques du groupe L'Oréal. Vous gérerez les campagnes SEA/SEO, réseaux sociaux, email marketing et analytics. Collaboration étroite avec les équipes créatives et data.\n\nComment postuler :\nCandidature en ligne sur loreal.com/careers — référence offre MKT-CLI-2026",
    "competences": ["Google Analytics", "Meta Ads", "Salesforce Marketing Cloud", "SEO", "SEA", "Email marketing", "Analytics"],
    "date_publication": "2026-05-18",
    "date_limite": "2026-08-18",
    "teletravail": false
  },
  {
    "id": 13,
    "titre": "Ingénieur Data Scientist (H/F)",
    "entreprise": "BNP Paribas",
    "secteur": "Informatique / Tech",
    "ville": "Paris",
    "type_contrat": "CDI",
    "salaire": "50 000 – 65 000 €/an",
    "description": "Au sein de la direction Data & IA, vous concevez et déployez des modèles prédictifs pour la détection de fraude et le scoring crédit. Python, Spark, MLflow au cœur de vos outils quotidiens.\n\nComment postuler :\nPostulez sur bnpparibas.com/fr/carrieres ou via LinkedIn — mots-clés : Data Scientist BNP Paris",
    "competences": ["Python", "SQL", "Scikit-Learn", "TensorFlow", "Spark", "MLflow", "Data Science", "Machine Learning"],
    "date_publication": "2026-05-16",
    "date_limite": "2026-08-16",
    "teletravail": true
  },
  {
    "id": 14,
    "titre": "Infirmier(ère) de Nuit (H/F)",
    "entreprise": "CHU de Lyon",
    "secteur": "Santé / Social",
    "ville": "Lyon",
    "type_contrat": "CDI",
    "salaire": "2 400 – 2 900 €/mois",
    "description": "Rejoignez le service de médecine interne du CHU de Lyon. Vous assurerez la surveillance, les soins et la coordination avec l'équipe médicale de nuit. Planning 3 nuits/semaine, 12h.\n\nComment postuler :\nCandidature via Myjobglasses ou directement au service RH du CHU de Lyon : rh@chu-lyon.fr",
    "competences": ["Diplôme d'État d'Infirmier(ère)", "Soin de nuit", "Médecine interne", "Surveillance médicale", "Travail en équipe", "Rigueur", "Autonomie"],
    "date_publication": "2026-05-15",
    "date_limite": "2026-08-15",
    "teletravail": false
  },
  {
    "id": 15,
    "titre": "Chef de Projet BTP (H/F)",
    "entreprise": "Bouygues Construction",
    "secteur": "BTP / Construction",
    "ville": "Bordeaux",
    "type_contrat": "CDI",
    "salaire": "45 000 – 58 000 €/an",
    "description": "Gérez des chantiers de construction résidentielle et tertiaire de A à Z — planification, suivi budgétaire, coordination des sous-traitants, relation client. Déplacements réguliers en région Nouvelle-Aquitaine.\n\nComment postuler :\nVia le portail Bouygues Construction : emploi.bouygues-construction.com ou email : recrutement-bx@bouygues-construction.fr",
    "competences": ["Génie Civil", "BTP", "Conduite de travaux", "MS Project", "AutoCAD", "Planification", "Suivi budgétaire"],
    "date_publication": "2026-05-14",
    "date_limite": "2026-08-14",
    "teletravail": false
  },
  {
    "id": 16,
    "titre": "Assistant(e) Administratif RH (H/F) — 8 mois",
    "entreprise": "Airbus",
    "secteur": "Ressources Humaines",
    "ville": "Toulouse",
    "type_contrat": "CDD",
    "salaire": "2 100 – 2 400 €/mois",
    "description": "En remplacement de congé maternité, vous gérez les dossiers du personnel, le suivi des contrats, la paie et les relations avec les organismes sociaux. Poste à pouvoir début juillet 2026.\n\nComment postuler :\nCandidature sur airbus.com/careers — réf. CDD-RH-TLS-2026 ou via France Travail, code offre 7821045",
    "competences": ["SAP HR", "Pack Office", "Ressources Humaines", "Dossiers du personnel", "Gestion de la paie", "Rigueur", "Discrétion", "Organisation"],
    "date_publication": "2026-05-19",
    "date_limite": "2026-07-19",
    "teletravail": false
  },
  {
    "id": 17,
    "titre": "Commercial(e) Terrain B2B (H/F) — 6 mois",
    "entreprise": "Sodexo",
    "secteur": "Commerce / Vente",
    "ville": "Marseille",
    "type_contrat": "CDD",
    "salaire": "2 500 €/mois + primes",
    "description": "Développez et fidélisez un portefeuille de clients PME/ETI en région PACA. Prospection terrain, rendez-vous clients, présentation des offres de services (restauration collective, facility management).\n\nComment postuler :\nEnvoyez votre CV sur sodexo.fr/fr/offres-emploi ou via Indeed — titre : Commercial B2B Marseille Sodexo",
    "competences": ["Vente B2B", "Prospection terrain", "Négociation", "Permis B", "Fidélisation client", "CRM", "Restauration collective"],
    "date_publication": "2026-05-17",
    "date_limite": "2026-07-17",
    "teletravail": false
  },
  {
    "id": 18,
    "titre": "Contrôleur(euse) de Gestion (H/F) — 12 mois",
    "entreprise": "Michelin",
    "secteur": "Finance / Comptabilité",
    "ville": "Clermont-Ferrand",
    "type_contrat": "CDD",
    "salaire": "38 000 – 44 000 €/an",
    "description": "Participation à l'élaboration des budgets, reporting mensuel, analyse des écarts et suivi des KPIs de performance industrielle. Mission d'un an avec possibilité de CDI.\n\nComment postuler :\nVia michelin.com/fr/carrieres ou LinkedIn — mots-clés : Contrôleur de Gestion Michelin Clermont",
    "competences": ["Excel avancé", "Power BI", "Anglais professionnel", "Élaboration budgétaire", "Reporting mensuel", "Analyse des écarts", "Finance"],
    "date_publication": "2026-05-13",
    "date_limite": "2026-08-13",
    "teletravail": false
  },
  {
    "id": 19,
    "titre": "Stage Communication & Réseaux Sociaux (H/F) — 6 mois",
    "entreprise": "Decathlon",
    "secteur": "Marketing / Communication",
    "ville": "Villeneuve-d'Ascq",
    "type_contrat": "Stage",
    "salaire": "800 €/mois",
    "description": "Intégrez l'équipe Communication de Decathlon pour créer des contenus pour Instagram, TikTok et LinkedIn, analyser les performances et participer à la stratégie éditoriale. Début : septembre 2026.\n\nComment postuler :\nCandidature sur decathlon.fr/recrutement — filtrer par 'Stage' et 'Villeneuve-d'Ascq'",
    "competences": ["Instagram", "TikTok", "LinkedIn", "Canva", "Adobe Suite", "Création de contenu", "Communication digitale"],
    "date_publication": "2026-05-12",
    "date_limite": "2026-07-12",
    "teletravail": false
  },
  {
    "id": 20,
    "titre": "Stage Développeur Web Front-End (H/F) — 4 mois",
    "entreprise": "Startup Fintech (Lydia)",
    "secteur": "Informatique / Tech",
    "ville": "Paris",
    "type_contrat": "Stage",
    "salaire": "1 000 – 1 200 €/mois",
    "description": "Participez au développement de nouvelles fonctionnalités de l'application Lydia/Sumeria. Vous travaillerez en React Native sur des features utilisées par plus de 8 millions d'utilisateurs. Début : juin 2026.\n\nComment postuler :\nVia Welcome to the Jungle : welcometothejungle.com — rechercher 'Lydia Stage Front-End 2026'",
    "competences": ["JavaScript", "TypeScript", "React Native", "Git", "API Integration", "Mobile Development"],
    "date_publication": "2026-05-21",
    "date_limite": "2026-08-21",
    "teletravail": true
  },
  {
    "id": 21,
    "titre": "Stage Chargé(e) de Recrutement (H/F) — 6 mois",
    "entreprise": "Manpower France",
    "secteur": "Ressources Humaines",
    "ville": "Lyon",
    "type_contrat": "Stage",
    "salaire": "800 €/mois",
    "description": "Sourcing de candidats, rédaction d'offres d'emploi, présélection téléphonique, gestion des entretiens et suivi des placements. Découvrez le métier du recrutement dans un groupe leader du travail temporaire.\n\nComment postuler :\nEnvoyez CV + LM à agence.lyon-presqu-ile@manpower.fr ou via manpower.fr > Espace Candidat > Offres de stage",
    "competences": ["Sourcing", "LinkedIn Recruiter", "Aisance orale", "Recrutement", "Travail temporaire", "Ressources Humaines"],
    "date_publication": "2026-05-10",
    "date_limite": "2026-07-10",
    "teletravail": false
  },
  {
    "id": 22,
    "titre": "Stage Analyste Financier (H/F) — 6 mois",
    "entreprise": "Société Générale",
    "secteur": "Finance / Comptabilité",
    "ville": "La Défense",
    "type_contrat": "Stage",
    "salaire": "1 100 – 1 300 €/mois",
    "description": "Au sein de la direction Corporate Finance, vous participez à des analyses de valorisation d'entreprises, due diligence et modélisation financière pour des opérations M&A. Début : juillet 2026.\n\nComment postuler :\nVia Société Générale Careers : careers.societegenerale.com — section 'Stages & Alternances'",
    "competences": ["Excel", "VBA", "Modélisation financière", "Valorisation", "M&A", "Due Diligence", "Anglais courant", "Finance"],
    "date_publication": "2026-05-08",
    "date_limite": "2026-07-08",
    "teletravail": false
  },
  {
    "id": 23,
    "titre": "Alternant(e) Développeur IA & Machine Learning (H/F) — 12 mois",
    "entreprise": "Thales Group",
    "secteur": "Informatique / Tech",
    "ville": "Massy",
    "type_contrat": "Alternance",
    "salaire": "~1 200 €/mois",
    "description": "Au sein de la direction innovation, développez des modèles d'IA pour des applications de défense et sécurité. Python, TensorFlow, PyTorch sont vos outils. Rythme 3j entreprise / 2j école. Début : septembre 2026.\n\nComment postuler :\nthalesgroup.com/fr/global/candidature — section 'Alternance & Apprentissage'. Réf : ALT-IA-MASSY-2026",
    "competences": ["Python", "TensorFlow", "PyTorch", "Data Science", "Machine Learning", "Intelligence Artificielle"],
    "date_publication": "2026-05-22",
    "date_limite": "2026-08-22",
    "teletravail": false
  },
  {
    "id": 24,
    "titre": "Alternant(e) Marketing & E-commerce (H/F) — 12 mois",
    "entreprise": "FNAC Darty",
    "secteur": "Marketing / Communication",
    "ville": "Ivry-sur-Seine",
    "type_contrat": "Alternance",
    "salaire": "~900 – 1 100 €/mois",
    "description": "Participez à la gestion des campagnes promotionnelles en ligne, l'optimisation des pages produits, l'analyse des ventes et la coordination avec les équipes merchandising. Début : septembre 2026.\n\nComment postuler :\nfnacdarty.com/carrieres > Alternance > E-commerce ou via LinkedIn : 'Alternance Marketing FNAC Darty'",
    "competences": ["Google Analytics", "Google Ads", "E-commerce", "Marketing digital", "Analyse des ventes", "Merchandising"],
    "date_publication": "2026-05-20",
    "date_limite": "2026-08-20",
    "teletravail": false
  },
  {
    "id": 25,
    "titre": "Alternant(e) Ressources Humaines (H/F) — 24 mois",
    "entreprise": "SNCF",
    "secteur": "Ressources Humaines",
    "ville": "Saint-Denis",
    "type_contrat": "Alternance",
    "salaire": "~1 000 – 1 200 €/mois",
    "description": "Accompagnez les équipes RH dans le recrutement, la gestion administrative, la formation et le développement des compétences. Exposition à tous les pans de la fonction RH dans un grand groupe public.\n\nComment postuler :\nsncf.com/fr/offres-emploi > section 'Apprentissage' ou via Parcoursup pour les contrats d'apprentissage",
    "competences": ["Recrutement", "Gestion administrative", "Formation", "Ressources Humaines", "Droit Social", "SNCF"],
    "date_publication": "2026-05-15",
    "date_limite": "2026-08-15",
    "teletravail": false
  },
  {
    "id": 26,
    "titre": "Alternant(e) Cybersécurité — Analyste SOC (H/F) — 12 mois",
    "entreprise": "Orange Cyberdefense",
    "secteur": "Informatique / Tech",
    "ville": "Nantes",
    "type_contrat": "Alternance",
    "salaire": "~1 100 – 1 300 €/mois",
    "description": "Analysez les alertes de sécurité, participez aux investigations d'incidents et rédigez des rapports techniques. Immersion dans un Security Operations Center de classe mondiale. Début : octobre 2026.\n\nComment postuler :\norangecyberdefense.com/fr > Carrières > Alternance. Email : recrutement-nantes@orangecyberdefense.com",
    "competences": ["Splunk", "SIEM", "Linux", "Réseau securisé", "Cybersecurity", "SOC Analyst"],
    "date_publication": "2026-05-18",
    "date_limite": "2026-08-18",
    "teletravail": false
  },
  {
    "id": 27,
    "titre": "PFE — Optimisation d'Algorithmes de Vision par Ordinateur (H/F)",
    "entreprise": "Renault Group / Software République",
    "secteur": "Informatique / Tech",
    "ville": "Guyancourt",
    "type_contrat": "Stage",
    "salaire": "1 000 – 1 400 €/mois",
    "description": "Dans le cadre du développement des véhicules autonomes, votre PFE portera sur l'optimisation de modèles de détection d'objets (YOLO, ViT) pour embarquement temps-réel. Durée : 5-6 mois. Début : juillet 2026.\n\nComment postuler :\nrenaultgroup.com > Carrières > Stage/PFE ou recrutement@software-republique.eu — objet : PFE Vision 2026",
    "competences": ["Python", "PyTorch", "OpenCV", "YOLO", "Vision par ordinateur", "Deep Learning", "Véhicules autonomes"],
    "date_publication": "2026-05-11",
    "date_limite": "2026-07-11",
    "teletravail": false
  },
  {
    "id": 28,
    "titre": "PFE — Simulation Numérique Structures Aéronautiques (H/F)",
    "entreprise": "Safran Aircraft Engines",
    "secteur": "Ingénierie / Industrie",
    "ville": "Villaroche",
    "type_contrat": "Stage",
    "salaire": "1 200 – 1 500 €/mois",
    "description": "Votre PFE consistera à développer et valider des modèles éléments finis pour la tenue des aubes de turbine. Utilisation d'ABAQUS et développement de scripts Python/Fortran. Durée : 6 mois. Début : juin 2026.\n\nComment postuler :\nsafran-group.com/fr/carrieres > 'Stage de fin d'études'. Réf : PFE-SAE-MEF-2026 ou recrutement.sae@safran.com",
    "competences": ["ABAQUS", "ANSYS", "Python", "Fortran", "Mécanique globale", "Modèles éléments finis", "Aéronautique"],
    "date_publication": "2026-05-09",
    "date_limite": "2026-07-09",
    "teletravail": false
  },
  {
    "id": 29,
    "titre": "PFA — Audit Financier & Contrôle Interne (H/F)",
    "entreprise": "EY (Ernst & Young)",
    "secteur": "Finance / Comptabilité",
    "ville": "Paris",
    "type_contrat": "Stage",
    "salaire": "1 000 – 1 200 €/mois",
    "description": "Participez à des missions d'audit légal chez des clients PME et ETI. Analyse des états financiers, tests de contrôles internes, rédaction de rapports. Idéal pour préparer l'intégration future dans le cabinet. Durée : 4 mois.\n\nComment postuler :\ney.com/fr_fr/careers > Étudiants > Stage/PFA ou via votre bureau des stages au sein de votre école",
    "competences": ["Audit", "Contrôle Interne", "États Financiers", "Finance d'entreprise", "Rapports réglementaires", "Rigueur analytique"],
    "date_publication": "2026-05-07",
    "date_limite": "2026-07-07",
    "teletravail": false
  },
  {
    "id": 30,
    "titre": "PFA — Développement d'Application Mobile Flutter (H/F)",
    "entreprise": "Doctolib",
    "secteur": "Informatique / Tech",
    "ville": "Paris",
    "type_contrat": "Stage",
    "salaire": "1 000 – 1 300 €/mois",
    "description": "Contribuez au développement de l'application Doctolib utilisée par 60 millions de patients. Vous travaillerez sur des features Flutter (iOS/Android) en équipe agile. Durée : 4-6 mois. Début : dès que possible.\n\nComment postuler :\ndoctolib.fr/jobs > filtrer 'Stage' > 'Flutter'. Email : internships@doctolib.eu avec CV + lien GitHub",
    "competences": ["Flutter", "Dart", "iOS", "Android", "Mobile development", "Git", "Agile", "UI/UX mobile"],
    "date_publication": "2026-05-23",
    "date_limite": "2026-08-23",
    "teletravail": true
  }
];

const NOUVELLE_OFFRE_YALINK: Offre = {
  id: 300,
  titre: "🔧 Responsable Bureau d'Études CFO/CFA – Projet Écluse (H/F) 🏗️",
  entreprise: "Yalink",
  secteur: "BTP / Construction",
  ville: "Lille",
  type_contrat: "Freelance",
  salaire: "500 – 650 €/jour (TJM)",
  description: "Envie de piloter un projet technique ambitieux et d’encadrer une équipe sur un chantier innovant ? Cette mission est pour vous !\n\n🔍 Contexte :\nDans le cadre d’un projet d’écluse en phase EXÉCUTION, nous recherchons un responsable capable de gérer les études techniques CFO/CFA et d’encadrer une équipe de 2 projeteurs. Vous évoluerez au cœur d’un environnement complexe avec plusieurs sous-traitants spécialisés en pompage, dégrilleur et pont roulant.\n\n🛠️ Missions principales :\n- Manager et accompagner l’équipe de projeteurs au quotidien\n- Réaliser et superviser les études techniques CFO/CFA\n- Planifier et répartir les tâches d’études\n- Vérifier les livrables : plans, synoptiques, notes de calcul et nomenclatures\n- Participer au dimensionnement des installations et au choix des matériels\n- Assurer l’interface avec les responsables d’affaires, travaux, clients et sous-traitants\n- Participer aux réunions techniques du projet\n\n💡 Profil recherché :\n- Maîtrise technique solide CFO/CFA sur projets complexes\n- Expérience confirmée en management d’équipe d’études\n- Bonne connaissance des outils MS Project, idéalement Mezzoteam (GED)\n- Capacité à coordonner plusieurs intervenants et à communiquer efficacement\n- Disponible pour du full time en présentiel à Lille\n\n📅 Démarrage : dès le 8 juin\n📌 Lieu : Lille (59) – mission sur site\n🕐 Durée : 3 à 6 mois en assistance technique à temps plein\n\nComment postuler :\nPostulez dès maintenant en envoyant un message ou votre CV par email à vlad@yalink.fr !",
  competences: ["CFO/CFA", "Management d'études", "MS Project", "Mezzoteam", "BTP", "Électricité", "Études techniques", "Chantier"],
  date_publication: "2026-05-28",
  date_limite: "2026-06-08",
  teletravail: false
};

// Combine all job offer arrays including the latest October 17 PFE batches, October 15 offers, October 14 new batch, October 14 offers, October 13 offers, BMO France Travail 2026 offers, RankMath city offers, 40 city offers, Luxembourg, Montpellier, Geneva, October and September offers
export const ALL_DEFAULT_OFFRES: Offre[] = [
  ...NOVEMBER_25_BATCH_2_THIRTY_STAGE_FR_OFFRES,
  ...NOVEMBER_25_THIRTY_VERIFIED_OFFRES,
  ...NOVEMBER_11_BATCH_4_THIRTY_ALL_LEVELS_OFFRES,
  ...NOVEMBER_11_BATCH_3_TWENTY_SIX_OFFRES,
  ...NOVEMBER_11_BATCH_2_THIRTY_PFE_OFFRES,
  ...NOVEMBER_11_THIRTY_PFE_OFFRES,
  ...NOVEMBER_8_TEN_VERIFIED_PFE_OFFRES,
  ...NOVEMBER_8_THIRTY_NEW_PFE_OFFRES_BATCH_2,
  ...NOVEMBER_8_THIRTY_MULTI_SECTOR_PFE_OFFRES,
  ...NOVEMBER_7_BATCH_7_MULTI_SECTOR_OFFRES,
  ...NOVEMBER_7_BATCH_6_MULTI_SECTOR_PFE_OFFRES,
  ...NOVEMBER_3_BATCH_9_PFE_OFFRES,
  ...NOVEMBER_3_BATCH_8_PFE_OFFRES,
  ...NOVEMBER_3_BATCH_7_PFE_OFFRES,
  ...NOVEMBER_BATCH_6_PFE_OFFRES,
  ...NOVEMBER_BATCH_5_PFE_OFFRES,
  ...NOVEMBER_BATCH_4_PFE_OFFRES,
  ...OCTOBER_15_MULTI_SECTOR_BATCH_3_OFFRES,
  ...OCTOBER_15_MULTI_SECTOR_BATCH_2_OFFRES,
  ...OCTOBER_31_BATCH_3_STAGE_ALTERNANCE_OFFRES,
  ...OCTOBER_15_VERIFIED_PFE_ALTERNANCE_OFFRES,
  ...OCTOBER_21_BATCH_2_STAGE_OFFRES,
  ...OCTOBER_20_HELLOWORK_STAGE_OFFRES,
  ...OCTOBER_20_MODEL_STAGE_OFFRES,
  ...OCTOBER_20_STAGE_OFFRES,
  ...OCTOBER_19_NATIONAL_OFFRES,
  ...OCTOBER_15_MULTI_SECTOR_OFFRES,
  ...OCTOBER_18_PFE_OFFRES,
  ...OCTOBER_17_BATCH_3_OFFRES,
  ...OCTOBER_17_BATCH_2_OFFRES,
  ...OCTOBER_17_PFE_OFFRES,
  ...OCTOBER_15_BATCH_2_OFFRES,
  ...OCTOBER_15_NEW_OFFRES,
  ...OCTOBER_14_NEW_BATCH_OFFRES,
  ...OCTOBER_14_NEW_OFFRES,
  ...OCTOBER_13_NEW_OFFRES,
  ...OCTOBER_BMO_20_OFFRES,
  ...OCTOBER_RANKMATH_20_OFFRES,
  ...NEW_FORTY_CITY_OFFRES,
  ...LUXEMBOURG_OFFRES,
  ...MONTPELLIER_OFFRES,
  ...OCTOBER_TOP_SEARCHED_20_OFFRES,
  ...OCTOBER_FOOD_MEDIA_OFFRES,
  ...OCTOBER_TOP_20_OFFRES,
  ...OCTOBER_20_OFFRES,
  ...OCTOBER_OFFRES_SET_2,
  ...OCTOBER_NEW_OFFRES,
  ...OCTOBER_OFFRES,
  ...SEPTEMBER_26_OFFRES,
  ...SEPTEMBER_24_OFFRES,
  ...SEPTEMBER_21_FINANCE_OFFRES,
  ...SEPTEMBER_20_OFFRES,
  ...SEPTEMBER_18_OFFRES,
  ...MOST_SEARCHED_OFFRES,
  ...SEPTEMBER_PFE_OFFRES,
  ...GENEVE_OFFRES,
  ...TECHNICIEN_TENSION_OFFRES,
  ...TECHNICIEN_SEPTEMBER_OFFRES,
  ...FLUIDES_OFFRES,
  ...AUGUST_OFFRES,
  ...NOTARY_OFFRES,
  NOUVELLE_OFFRE_YALINK,
  ...SAINT_ETIENNE_OFFRES,
  ...JULY_OFFRES,
  ...JUNE_OFFRES,
  ...BORDEAUX_OFFRES,
  ...NEW_TEN_OFFRES,
  ...DEFAULT_OFFRES,
  ...ADDITIONAL_OFFRES,
  ...HUNDRED_OFFRES,
  ...TWENTY_OFFRES,
];

const LOCAL_STORAGE_KEY = 'zonetalent_jobs_v50';

export function obtenirOffres(): Offre[] {
  let list: Offre[] = [];
  try {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (data) {
      list = JSON.parse(data);
      let modified = false;
      ALL_DEFAULT_OFFRES.forEach(defaultOffre => {
        const index = list.findIndex(o => o.id === defaultOffre.id);
        if (index === -1) {
          list.push(defaultOffre);
          modified = true;
        } else {
          // Keep default system offers up-to-date with our file data changes
          if (JSON.stringify(list[index]) !== JSON.stringify(defaultOffre)) {
            list[index] = defaultOffre;
            modified = true;
          }
        }
      });
      if (modified) {
        sauvegarderOffres(list);
      }
    } else {
      list = ALL_DEFAULT_OFFRES;
      sauvegarderOffres(list);
    }
  } catch (e) {
    console.warn("Impossible de lire localStorage:", e);
    list = ALL_DEFAULT_OFFRES;
  }
  
  // Always keep offers sorted by date_publication descending, and ID descending as tie-breaker
  return [...list].sort((a, b) => {
    const dateComp = b.date_publication.localeCompare(a.date_publication);
    if (dateComp !== 0) return dateComp;
    return b.id - a.id;
  });
}

export function sauvegarderOffres(offres: Offre[]): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(offres));
  } catch (e) {
    console.warn("Impossible d'écrire localStorage:", e);
  }
}

export function ajouterOffre(nouvelleOffre: Omit<Offre, 'id' | 'date_publication'>): Offre {
  const offres = obtenirOffres();
  
  // Find highest ID
  const newId = offres.reduce((max, item) => (item.id > max ? item.id : max), 0) + 1;
  
  const completeOffre: Offre = {
    ...nouvelleOffre,
    id: newId,
    date_publication: new Date().toISOString().split('T')[0] // Format AAAA-MM-JJ
  };
  
  offres.unshift(completeOffre); // Add to beginning (latest first)
  sauvegarderOffres(offres);
  return completeOffre;
}

export const LISTE_SECTEURS = [
  "Informatique / Tech",
  "Marketing / Communication",
  "Santé / Social",
  "Finance / Comptabilité",
  "Commerce / Vente",
  "Ressources Humaines",
  "BTP / Construction",
  "Ingénierie / Industrie",
  "Enseignement / Formation",
  "Hôtellerie / Restauration",
  "Juridique / Conseil",
  "Juridique / Droit Notarial",
  "Mode / Design",
  "Défense / Tech / IA",
  "Énergie / Cybersécurité",
  "Fintech / Qualité Logicielle",
  "Énergie / Transition Énergétique",
  "Banque / Finance / Comptabilité",
  "Banque Privée / Gestion de Patrimoine",
  "Industrie / Gestion de Projet",
  "Cosmétique / Supply Chain / Logistique",
  "Agroalimentaire / Commerce International",
  "Healthtech / Product Manager",
  "Healthtech / Produit Digital",
  "Génie Climatique / CVC",
  "Maintenance / CVC",
  "Plomberie / Génie Sanitaire",
  "Désenfumage / Sécurité Incendie",
  "Protection Incendie / Sprinkler",
  "Bureau d'Études / CVC",
  "Plomberie / Chauffage",
  "Bureau d'Études Thermiques",
  "Protection Incendie / Contrôle",
  "CVC / Conduite de Travaux",
  "BIM / Plomberie",
  "Protection Incendie",
  "CVC / R&D Énergétique",
  "CVC / Froid Climatisation",
  "Bureau d'Études / BIM",
  "CVC / Audit Énergétique / Conseil",
  "Plomberie / Sanitaire",
  "Désenfumage / SSI / Sécurité Incendie",
  "Journalisme / Médias",
  "Transport / Logistique",
  "Maintenance CVC / Énergie",
  "Maintenance / Électrotechnique",
  "Sécurité Électronique / Alarme",
  "Aéronautique & Défense",
  "Énergie & Transition Écologique",
  "Numérique / IA",
  "Industrie Manufacturière",
  "Chimie / Procédés",
  "Automobile / Mobilité",
  "Finance / Fintech",
  "Santé / Pharma",
  "Environnement / Eau",
  "Télécommunications",
  "Ferroviaire",
  "Spatial",
  "Biotechnologies",
  "Banque / Assurance",
  "Défense / Cybersécurité",
  "Matériaux / Chimie",
  "Agroalimentaire",
  "Immobilier / Bâtiment",
  "Naval",
  "Mécanique / Aéronautique",
  "Informatique / Cloud",
  "Énergie / Pétrole",
  "Agriculture / AgriTech",
  "Jeu Vidéo / Design",
  "Logistique / E-commerce",
  "Transport / Urbanisme",
  "EdTech / Formation",
  "Recherche & Innovation",
  "Aéronautique",
  "Automobile",
  "Énergie Nucléaire",
  "Énergies Renouvelables",
  "Intelligence Artificielle",
  "Cybersécurité",
  "Développement Logiciel",
  "BTP / Génie Civil",
  "Pharmaceutique / Santé",
  "Chimie",
  "Défense & Armement",
  "Finance / FinTech",
  "Logistique / Supply Chain",
  "Environnement & Traitement de l'eau",
  "Ingénierie Biomédicale",
  "Robotique Industrielle",
  "Matériaux Avancés",
  "Systèmes Embarqués",
  "Réalité Virtuelle / Augmentée",
  "Internet des Objets (IoT)",
  "Big Data & Data Science",
  "Cosmétique / Luxe",
  "Navale / Maritime",
  "Métallurgie / Sidérurgie",
  "Optique / Photonique",
  "Smart City / Urbanisme",
  "Aéronautique & Spatial",
  "BTP / Infrastructures",
  "Microélectronique",
  "Génie Maritime / Offshore",
  "Conseil en Ingénierie"
];

export const LISTE_VILLES = [
  "Ajoux",
  "Amiens",
  "Angers",
  "Annecy",
  "Argenteuil",
  "Aubervilliers",
  "Aubusson",
  "Aulnay-sous-Bois",
  "Avignon",
  "Bailleul",
  "Bar-sur-Seine",
  "Beauchamp",
  "Belfort",
  "Besançon",
  "Beyssac",
  "Bezons",
  "Biarritz",
  "Bobigny",
  "Bonneville",
  "Bordes",
  "Bordeaux",
  "Boulogne-Billancourt",
  "Bourges",
  "Bourgoin-Jallieu",
  "Brest",
  "Bry-sur-Marne",
  "Caen",
  "Cannes",
  "Carrières-sous-Poissy",
  "Carros",
  "Carquefou",
  "Cavaillon",
  "Cergy",
  "Chartres",
  "Chalon-sur-Saône",
  "Chambéry",
  "Chappes",
  "Charleville-Mézières",
  "Châteauroux",
  "Chaumont",
  "Chavanod",
  "Chelles",
  "Cherbourg-en-Cotentin",
  "Châtellerault",
  "Cholet",
  "Clichy",
  "Clermont-Ferrand",
  "Cognac",
  "Colomiers",
  "Colombes",
  "Compiègne",
  "Courbevoie",
  "Coufouleux",
  "Créteil",
  "Crolles",
  "Croix",
  "Dijon",
  "Douai",
  "Dugny",
  "Dunkerque",
  "Élancourt",
  "Échirolles",
  "Épinal",
  "Éragny-sur-Oise",
  "Évry",
  "Évry-Courcouronnes",
  "Flins-sur-Seine",
  "Fos-sur-Mer",
  "Fougères",
  "Ferrières-en-Bray",
  "Fréjus",
  "Gellainville",
  "Genève",
  "Grenoble",
  "Guyancourt",
  "Ivry-sur-Seine",
  "Issy-les-Moulineaux",
  "Itteville",
  "Janzé",
  "Jeumont",
  "Joué-lès-Tours",
  "La Défense",
  "La Roche-sur-Yon",
  "Lacq",
  "Lannion",
  "Laval",
  "Lauwin-Planque",
  "Le Creusot",
  "Le Haillan",
  "Le Havre",
  "Le Mans",
  "Le Perreux-sur-Marne",
  "Lille",
  "Limoges",
  "Lorient",
  "Lunel",
  "Luxembourg",
  "Lyon",
  "Malakoff",
  "Marignier",
  "Marcy-l'Étoile",
  "Marolles-en-Hurepoix",
  "Mayenne",
  "Menton",
  "Mérignac",
  "Marseille",
  "Massy",
  "Metz",
  "Montpellier",
  "Montreuil",
  "Montrouge",
  "Mulhouse",
  "Nancy",
  "Nanterre",
  "Nantes",
  "Neuilly-sur-Seine",
  "Nice",
  "Nîmes",
  "Niort",
  "Nozay",
  "Obernai",
  "Ollioules",
  "Olivet",
  "Orléans",
  "Oyonnax",
  "Palaiseau",
  "Paris",
  "Paris La Défense",
  "Pau",
  "Pessac",
  "Phalsbourg",
  "Périgueux",
  "Pertuis",
  "Perpignan",
  "Pierre-Bénite",
  "Plaisir",
  "Poitiers",
  "Pont-à-Mousson",
  "Port-sur-Saône",
  "Pouzauges",
  "Pouzilhac",
  "Puteaux",
  "Rantigny",
  "Réau",
  "Reims",
  "Rennes",
  "Roanne",
  "Roissy-en-France",
  "Roubaix",
  "Rouen",
  "Rueil-Malmaison",
  "Ruelle-sur-Touvre",
  "Saclay",
  "Saint-Aubin",
  "Saint-Brieuc",
  "Saint-Cloud",
  "Saint-Denis",
  "Saint-Étienne",
  "Saint-Marcel",
  "Saint-Malo",
  "Saint-Médard-en-Jalles",
  "Saint-Nazaire",
  "Saint-Ouen",
  "Saint-Ouen-sur-Seine",
  "Saint-Paul-lez-Durance",
  "Saint-Pey-de-Castets",
  "Saint-Pryvé-Saint-Mesmin",
  "Saint-Quentin-Fallavier",
  "Sainte-Geneviève-des-Bois",
  "Saran",
  "Schiltigheim",
  "Sedan",
  "Serquigny",
  "Sélestat",
  "Sochaux",
  "Sophia Antipolis",
  "Strasbourg",
  "Suisse",
  "Télétravail",
  "Toulon",
  "Toulouse",
  "Tours",
  "Valence",
  "Valenciennes",
  "Venelles",
  "Vélizy-Villacoublay",
  "Vert-le-Grand",
  "Villers-lès-Nancy",
  "Villeurbanne",
  "Villaroche",
  "Villeneuve-d'Ascq",
  "Villiers-le-Bâcle"
];

export const LISTE_TYPES_CONTRAT = [
  "CDI",
  "CDD",
  "Stage",
  "Alternance",
  "Freelance",
  "Intérim"
];

export function getOfferSlug(offre: { titre: string; entreprise: string; slug?: string }): string {
  if (offre.slug) {
    return offre.slug;
  }
  const cleanTitle = offre.titre
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

  const cleanCompany = offre.entreprise
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

  return `${cleanTitle}-${cleanCompany}`;
}
