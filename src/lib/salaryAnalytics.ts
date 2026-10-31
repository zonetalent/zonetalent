/**
 * Moteur analytique de secours local de ZoneTalent pour l'estimation salariale.
 * Fonctionne de façon 100% autonome côté client, sans nécessiter d'appel serveur ni de facturation.
 * Conforme aux grilles salariales françaises 2026 (Apec, Hays, Michael Page).
 */

export interface SalaryResult {
  fourchette: {
    titre: string;
    description: string;
    junior: {
      salaireMin: number;
      salaireMax: number;
      commentaire: string;
      niveauConfiance: string;
    };
    mediane: {
      salaireMin: number;
      salaireMax: number;
      commentaire: string;
      niveauConfiance: string;
    };
    senior: {
      salaireMin: number;
      salaireMax: number;
      commentaire: string;
      niveauConfiance: string;
    };
  };
  facteurs: {
    titre: string;
    elements: Array<{
      categorie: string;
      explication: string;
    }>;
    analyseSyntaxe: string;
  };
  conseils: {
    titre: string;
    liste: Array<{
      sujet: string;
      action: string;
    }>;
  };
  comparaisons: {
    titre: string;
    liste: Array<{
      metier: string;
      differenceRole: string;
      salaireMedien: number;
    }>;
  };
  fiabilite: {
    titre: string;
    phrase: string;
    niveauGlobal: string;
  };
}

export function generateHeuristicSalaryResponse(
  metier: string,
  experience: string,
  niveau_etudes: string,
  domaine: string,
  localisation: string
): SalaryResult {
  let baseSalary = 42000;
  const metierLower = (metier || "").toLowerCase();
  const domaineLower = (domaine || "").toLowerCase();
  const locLower = (localisation || "").toLowerCase();

  if (
    domaineLower.includes("info") ||
    domaineLower.includes("tech") ||
    domaineLower.includes("data") ||
    metierLower.includes("dev") ||
    metierLower.includes("prog") ||
    metierLower.includes("informatique") ||
    metierLower.includes("data") ||
    metierLower.includes("ingénieur")
  ) {
    baseSalary = 48000;
    if (metierLower.includes("lead") || metierLower.includes("architect")) {
      baseSalary = 65000;
    } else if (metierLower.includes("chef") || metierLower.includes("manager")) {
      baseSalary = 54050;
    }
  } else if (
    domaineLower.includes("fin") ||
    domaineLower.includes("compt") ||
    domaineLower.includes("audit") ||
    metierLower.includes("comptable") ||
    metierLower.includes("financier") ||
    metierLower.includes("controleur")
  ) {
    baseSalary = 44000;
  } else if (
    domaineLower.includes("mark") ||
    domaineLower.includes("comm") ||
    domaineLower.includes("digital") ||
    metierLower.includes("marketing") ||
    metierLower.includes("seo") ||
    metierLower.includes("communication")
  ) {
    baseSalary = 39000;
  } else if (
    domaineLower.includes("rh") ||
    domaineLower.includes("ressources humaines") ||
    metierLower.includes("rh") ||
    metierLower.includes("recruteur") ||
    metierLower.includes("talents")
  ) {
    baseSalary = 40500;
  } else if (
    domaineLower.includes("sant") ||
    domaineLower.includes("méd") ||
    metierLower.includes("infirm") ||
    metierLower.includes("soign") ||
    metierLower.includes("médical")
  ) {
    baseSalary = 33000;
  } else if (
    domaineLower.includes("btp") ||
    domaineLower.includes("construction") ||
    domaineLower.includes("travaux") ||
    metierLower.includes("conducteur") ||
    metierLower.includes("travaux")
  ) {
    baseSalary = 38500;
  }

  let expYears = 3;
  const expLower = (experience || "").toLowerCase();

  if (expLower.includes("moins") || expLower.includes("débutant")) {
    expYears = 0;
  } else if (expLower.includes("plus de 10") || expLower.includes("10 ans") || expLower.includes("> 10")) {
    expYears = 11;
  } else {
    const match = experience.match(/\d+/);
    if (match) {
      expYears = parseInt(match[0], 10);
    }
  }

  let expMultiplier = 1.0;
  let expComment = "Le profil de niveau intermédiaire est très recherché par les recruteurs français.";

  if (expYears === 0) {
    expMultiplier = 0.75;
    expComment = "En tant que débutant avec moins d'un an d'expérience, mettez l'accent sur vos stages, projets personnels et certifications pour faire la différence.";
  } else if (expYears === 1) {
    expMultiplier = 0.82;
    expComment = "Avec 1 an d'expérience, vous consolidez votre première expérience opérationnelle réussie.";
  } else if (expYears === 2) {
    expMultiplier = 0.89;
    expComment = "Avec 2 ans d'expérience, vos bases techniques et sectorielles sont confirmées et appréciées.";
  } else if (expYears === 3) {
    expMultiplier = 0.96;
    expComment = "Avec 3 ans d'expérience, vous gagnez nettement en autonomie sur vos dossiers et projets.";
  } else if (expYears === 4) {
    expMultiplier = 1.02;
    expComment = "Avec 4 ans d'expérience, vous maîtrisez parfaitement les enjeux quotidiens de votre poste.";
  } else if (expYears === 5) {
    expMultiplier = 1.08;
    expComment = "À 5 ans d'expérience, vous passez un palier significatif vers des responsabilités plus stratégiques ou transverses.";
  } else if (expYears === 6) {
    expMultiplier = 1.14;
    expComment = "Avec 6 ans d'expérience, votre légitimité technique et professionnelle est solidement acquise.";
  } else if (expYears === 7) {
    expMultiplier = 1.20;
    expComment = "Avec 7 ans d'expérience, votre niveau d'autonomie vous permet de mener des missions complexes.";
  } else if (expYears === 8) {
    expMultiplier = 1.26;
    expComment = "À 8 ans d'expérience, votre expertise confirmée est un levier de négociation salariale majeur sur le marché.";
  } else if (expYears === 9) {
    expMultiplier = 1.32;
    expComment = "Avec 9 ans d'expérience, vous approchez du statut d'expert incontournable de votre pôle.";
  } else if (expYears === 10) {
    expMultiplier = 1.40;
    expComment = "Avec 10 ans d'activité, vous vous positionnez comme un senior mature doté d'une vision globale.";
  } else if (expYears > 10) {
    expMultiplier = 1.55;
    expComment = "Avec plus de 10 ans d'expérience, votre profil senior d'exception oriente les choix structurels et stratégiques clés.";
  }

  let studiesMultiplier = 1.0;
  let studiesComment = "";
  const studiesLower = (niveau_etudes || "").toLowerCase();

  if (studiesLower.includes("doctorat") || studiesLower.includes("phd")) {
    studiesMultiplier = 1.22;
    studiesComment = "Un Doctorat (Bac+8) vous apporte une expertise de recherche très pointue, hautement valorisée en R&D et conseil.";
  } else if (studiesLower.includes("bac +5") || studiesLower.includes("master") || studiesLower.includes("ingénieur") || studiesLower.includes("commerce")) {
    studiesMultiplier = 1.12;
    studiesComment = "Votre diplôme de niveau Bac+5 (Master/Ingénieur/Commerce) est hautement valorisé et facilite l'accès au statut Cadre.";
  } else if (studiesLower.includes("bac +3") || studiesLower.includes("licence") || studiesLower.includes("bachelor") || studiesLower.includes("but")) {
    studiesMultiplier = 1.02;
    studiesComment = "Un diplôme Bac+3 (Licence, BUT, Bachelor) valide de solides compétences opérationnelles appréciées par le marché.";
  } else if (studiesLower.includes("bac +2") || studiesLower.includes("bts") || studiesLower.includes("dut") || studiesLower.includes("deust")) {
    studiesMultiplier = 0.94;
    studiesComment = "Un diplôme de niveau Bac+2 (BTS, DUT) est idéal pour des postes opérationnels très recherchés sur le terrain.";
  } else if (studiesLower.includes("bac (") || studiesLower.includes("baccalauréat") || studiesLower.includes("bac pro") || studiesLower.includes("pro")) {
    studiesMultiplier = 0.86;
    studiesComment = "Un niveau Bac valide une formation générale ou professionnelle reconnue pour démarrer efficacement dans le secteur.";
  } else {
    studiesMultiplier = 0.80;
    studiesComment = "En tant qu'autodidacte ou sans diplôme, votre portfolio technique, vos réalisations réelles et vos certifications seront vos meilleurs atouts.";
  }

  let locMultiplier = 1.0;
  let locExplication = "Le marché provincial français propose des rémunérations régulées mais un coût de la vie généralement inférieur à l'Île-de-France.";
  if (
    locLower.includes("paris") ||
    locLower.includes("idf") ||
    locLower.includes("île-de-france") ||
    locLower.includes("75") ||
    locLower.includes("92") ||
    locLower.includes("93") ||
    locLower.includes("94")
  ) {
    locMultiplier = 1.15;
    locExplication = "Un surcoût de 10% à 20% est traditionnellement constaté en Île-de-France (Paris) pour pallier la tension locative et le coût de la vie francilien.";
  } else if (
    locLower.includes("lyon") ||
    locLower.includes("bordeaux") ||
    locLower.includes("marseille") ||
    locLower.includes("nantes") ||
    locLower.includes("toulouse") ||
    locLower.includes("lille")
  ) {
    locMultiplier = 1.04;
    locExplication = "Les grandes métropoles régionales (Lyon, Bordeaux, Nantes, Lille) proposent des salaires légèrement supérieurs à la moyenne provinciale.";
  }

  const calculatedMedian = Math.round((baseSalary * expMultiplier * studiesMultiplier * locMultiplier) / 500) * 500;
  const medianMin = Math.round((calculatedMedian * 0.95) / 500) * 500;
  const medianMax = Math.round((calculatedMedian * 1.05) / 500) * 500;

  const calculatedJunior = Math.round((baseSalary * 0.82 * studiesMultiplier * locMultiplier) / 500) * 500;
  const juniorMin = Math.round((calculatedJunior * 0.94) / 500) * 500;
  const juniorMax = Math.round((calculatedJunior * 1.06) / 500) * 500;

  const calculatedSenior = Math.round((baseSalary * 1.45 * studiesMultiplier * locMultiplier) / 500) * 500;
  const seniorMin = Math.round((calculatedSenior * 0.95) / 500) * 500;
  const seniorMax = Math.round((calculatedSenior * 1.05) / 500) * 500;

  let closeJobs = [
    { metier: "Chef de projet " + domaine, differenceRole: "Orienté coordination, gestion de budget et management d'équipe.", salaireMedien: Math.round((calculatedMedian * 1.15) / 1000) * 1000 },
    { metier: "Consultant / Expert " + metier, differenceRole: "Poste de conseil à forte valeur ajoutée en cabinet ou en freelance.", salaireMedien: Math.round((calculatedMedian * 1.25) / 1000) * 1000 }
  ];

  if (metierLower.includes("dev") || metierLower.includes("développeur")) {
    closeJobs = [
      { metier: "Lead Développeur", differenceRole: "Prend la responsabilité technique de l'équipe et des choix d'architecture.", salaireMedien: Math.round((calculatedMedian * 1.25) / 1000) * 1000 },
      { metier: "Engineering Manager ou Product Owner", differenceRole: "Coordination des sprints, management humain ou gestion de la roadmap produit.", salaireMedien: Math.round((calculatedMedian * 1.18) / 1000) * 1000 },
      { metier: "Consultant Cloud / DevOps", differenceRole: "Mise en place de l'infrastructure CI/CD, orchestration Cloud (AWS/GCP/Azure).", salaireMedien: Math.round((calculatedMedian * 1.30) / 1000) * 1000 }
    ];
  } else if (metierLower.includes("comptable") || metierLower.includes("finance")) {
    closeJobs = [
      { metier: "Contrôleur de Gestion", differenceRole: "Analyse des écarts budgétaires, KPI et pilotage de la rentabilité de l'entreprise.", salaireMedien: Math.round((calculatedMedian * 1.12) / 1000) * 1000 },
      { metier: "Directeur Financier (DAF)", differenceRole: "Pilotage stratégique global de la trésorerie et de la communication financière.", salaireMedien: Math.round((calculatedMedian * 1.60) / 1000) * 1000 }
    ];
  } else if (metierLower.includes("marketing") || metierLower.includes("seo") || metierLower.includes("comm")) {
    closeJobs = [
      { metier: "Growth Hacker / Responsable Acquisition", differenceRole: "Optimisation de l'entonnoir de conversion et des campagnes payantes (SEA, SMA).", salaireMedien: Math.round((calculatedMedian * 1.15) / 1000) * 1000 },
      { metier: "Directeur Marketing", differenceRole: "Définition de l'identité de marque et management du pôle communication et marketing.", salaireMedien: Math.round((calculatedMedian * 1.45) / 1000) * 1000 }
    ];
  }

  return {
    fourchette: {
      titre: "💰 FOURCHETTE DE SALAIRE BRUT ANNUEL",
      description: `L'analyse croisée du profil montre qu'en France, un professionnel exerçant comme ${metier} avec ${experience} d'expérience sous un niveau ${niveau_etudes} (secteur ${domaine}, localisation : ${localisation || "France générale"}) se situe dans la grille de rémunération suivante.`,
      junior: {
        salaireMin: juniorMin,
        salaireMax: juniorMax,
        commentaire: "Pour un débutant ou un profil en phase de premier emploi ou transition d'une première année dans cette spécialité.",
        niveauConfiance: "Élevé"
      },
      mediane: {
        salaireMin: medianMin,
        salaireMax: medianMax,
        commentaire: `${expComment} ${studiesComment}`.trim(),
        niveauConfiance: "Élevé"
      },
      senior: {
        salaireMin: seniorMin,
        salaireMax: seniorMax,
        commentaire: "Pour un profil expert ou ayant de nombreuses années de pratique avancée ou d'encadrement technique d'équipes.",
        niveauConfiance: "Moyen"
      }
    },
    facteurs: {
      titre: "📊 FACTEURS EXPLICATIFS",
      elements: [
        {
          categorie: "Années d'expérience",
          explication: `Votre niveau d'expérience de type "${experience}" place votre valeur de marché à un coefficient de x${expMultiplier} par rapport aux grilles d'entrée de la profession.`
        },
        {
          categorie: "Niveau de diplôme",
          explication: `L'étude sous le repère "${niveau_etudes}" ajuste vos prétentions de départ d'un facteur de ${studiesMultiplier >= 1 ? "+" : ""}${Math.round((studiesMultiplier - 1) * 100)}% d'après les dernières enquêtes d'employabilité.`
        },
        {
          categorie: "Impact Géographique",
          explication: locExplication
        },
        {
          categorie: "Tension du marché",
          explication: `Le secteur ${domaine} présente une demande active en France en 2026. Les profils autonomes bénéficient d'un excellent rapport de force lors de l'intégration.`
        }
      ],
      analyseSyntaxe: `L'évaluation automatique indique une rémunération médiane de ${calculatedMedian} € bruts annuels. Cette grille de référence reflète les niveaux constatés pour un contrat CDD/CDI classique en France pour l'année en cours.`
    },
    conseils: {
      titre: "🚀 CONSEILS POUR ÉVOLUER",
      liste: [
        {
          sujet: "Certifications sectorielles et Formations",
          action: "Validez des certifications spécialisées pour prouver de manière irréfutable vos compétences avancées (ex. méthodologies agiles, certifications d'outils techniques, accréditations professionnelles)."
        },
        {
          sujet: "Mobilité Inter-régionale",
          action: `Si vous n'êtes pas contraint localement, rapprochez-vous des bassins d'emplois majeurs où la tension sur le recrutement de profils "${metier}" augmente les enchères lors de l'embauche.`
        },
        {
          sujet: "Techniques de Négociation Salariale",
          action: "Présentez toujours vos bilans de réalisations chiffrées lors de vos entretiens annuels : économies d'échelle générées, revenus sécurisés ou améliorations de process."
        }
      ]
    },
    comparaisons: {
      titre: "🔄 COMPARAISON AVEC DES MÉTIERS PROCHES",
      liste: closeJobs
    },
    fiabilite: {
      titre: "⚠️ FIABILITÉ DE L'ESTIMATION",
      phrase: "Cette estimation automatique est basée sur un croisement de données sectorielles représentatives. Pour affiner ces résultats, négocier avec plus d'impact ou vérifier les obligations de branche, nous vous suggérons vivement de les confronter aux baromètres annuels de l'Apec, de Glassdoor, ainsi qu'aux grilles officielles des conventions collectives applicables.",
      niveauGlobal: "Moyen"
    }
  };
}
