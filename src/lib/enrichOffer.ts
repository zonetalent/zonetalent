import { Offre } from '../types';

export function cleanOriginalDescription(desc: string): string {
  if (!desc) return "";
  return desc.split(/Comment postuler\s*:/i)[0]
             .split(/Postuler à cette offre/i)[0]
             .split(/Candidature en ligne sur/i)[0]
             .split(/Pour postuler/i)[0]
             .trim();
}

export function getNiveauExperience(o: Offre): string {
  const t = (o.titre || "").toLowerCase();
  const c = (o.type_contrat || "").toLowerCase();
  
  if (c.includes("stage") || c.includes("alternance") || t.includes("stagiaire") || t.includes("alternant") || t.includes("étudiant")) {
    return "Débutant / Étudiant / Stagiaire";
  }
  if (t.includes("senior") || t.includes("lead") || t.includes("directeur") || t.includes("head of") || t.includes("expert") || t.includes("architecte") || t.includes("principal")) {
    return "Senior (5 ans et +)";
  }
  if (t.includes("junior") || t.includes("débutant") || t.includes("assistant")) {
    return "Junior / Débutant (0 à 2 ans)";
  }
  if (t.includes("responsable") || t.includes("manager") || t.includes("chef de") || t.includes("pilot")) {
    return "Confirmé / Expérimenté (3 à 6 ans)";
  }
  return "Confirmé (2 à 5 ans d'expérience)";
}

export function getCompanyPresentation(companyName: string, secteur: string, city: string): string {
  if (!companyName) return `Entreprise spécialisée dans le secteur ${secteur} basée à ${city}.`;
  
  if (secteur.includes("Notarial") || secteur.includes("Juridique")) {
    return `${companyName} est une étude spécialisée en droit notarial et conseil juridique établie à ${city}. L'établissement accompagne sa clientèle avec rigueur et écoute.`;
  }
  if (secteur.includes("Tech") || secteur.includes("Informatique")) {
    return `${companyName} est une entreprise technologique innovante basée à ${city}. Elle développe des solutions numériques performantes et évolutives.`;
  }
  if (secteur.includes("Santé")) {
    return `${companyName} est une organisation de santé engagée à ${city}. Ses équipes veillent à la qualité et la sécurité des soins.`;
  }
  if (secteur.includes("Finance") || secteur.includes("Comptabilité") || secteur.includes("Banque")) {
    return `${companyName} intervient dans le conseil financier et la gestion à ${city}. Elle garantit rigueur et accompagnement stratégique.`;
  }
  if (secteur.includes("BTP") || secteur.includes("CVC") || secteur.includes("Construction") || secteur.includes("Fluides") || secteur.includes("Thermique") || secteur.includes("Plomberie") || secteur.includes("Incendie") || secteur.includes("Climatique")) {
    return `${companyName} est un acteur de référence dans le génie technique, les fluides du bâtiment et la performance énergétique à ${city}. L'entreprise conçoit et réalise des ouvrages pérennes et innovants.`;
  }

  return `${companyName} développe ses activités dans le domaine ${secteur} à ${city}. L'équipe privilégie l'efficacité et la qualité du travail.`;
}

export function getOfferExecutiveSummary(title: string, company: string, city: string, contractType: string, salary: string, sector: string): string {
  const isSalaryKnown = salary && salary.trim() && !salary.toLowerCase().includes("non précisé");
  const salaryText = isSalaryKnown ? `avec une rémunération de ${salary}` : "avec rémunération selon profil";
  return `${company} recrute un(e) ${title} en ${contractType} à ${city}. Ce poste en ${sector} propose des missions stimulantes ${salaryText}.`;
}

export function enrichJobDescription(o: Offre): {
  intro: string;
  presentationEntreprise: string;
  resumeOffre: string;
  missions: string[];
  profil: string[];
  niveauExperience: string;
  salaireAffiche: { valeur: string; statut: string; estDisponible: boolean };
  typeContrat: string;
  localisation: { ville: string; teletravailText: string; remote: boolean };
  avantages: string[];
  conseilsCandidature: { titre: string; desc: string }[];
  processus: string[];
  datePublication: string;
  dateLimite: { date: string; disponible: boolean };
  fullText: string;
} {
  const cleanIntro = cleanOriginalDescription(o.description);
  const title = o.titre || "Spécialiste";
  const company = o.entreprise || "Entreprise recruteuse";
  const city = o.ville || "France";
  const skills = o.competences || [];

  const presentationEntreprise = getCompanyPresentation(company, o.secteur, city);
  const resumeOffre = getOfferExecutiveSummary(title, company, city, o.type_contrat, o.salaire, o.secteur);
  const niveauExperience = getNiveauExperience(o);

  const estSalaireDisponible = Boolean(o.salaire && o.salaire.trim() && !o.salaire.toLowerCase().includes("non précisé"));
  const salaireAffiche = {
    valeur: o.salaire || "Selon profil et expérience",
    statut: estSalaireDisponible ? "Rémunération communiquée" : "Selon profil / À négocier",
    estDisponible: estSalaireDisponible
  };

  const estDateLimiteDisponible = Boolean(o.date_limite && o.date_limite.trim() && o.date_limite !== "N/A");
  const dateLimite = {
    date: estDateLimiteDisponible ? o.date_limite : "Candidatures ouvertes (au plus tôt)",
    disponible: estDateLimiteDisponible
  };

  const teletravailText = o.teletravail 
    ? "Télétravail autorisé (hybride ou partiel)" 
    : "Poste basé sur site";

  const localisation = {
    ville: city,
    teletravailText,
    remote: o.teletravail
  };

  // Intro unique sans paragraphe template identique
  const fullIntroHeader = cleanIntro || `${company} recherche un(e) ${title} pour renforcer ses équipes à ${city}. Le poste offre un cadre professionnel motivant en ${o.secteur}.`;

  // Missions spécifiques dérivées des compétences et de la description
  const missionsList: string[] = [];
  if (skills.length > 0) {
    missionsList.push(`Piloter les travaux et dossiers en lien avec : ${skills.slice(0, 3).join(", ")}.`);
    if (skills.length > 3) {
      missionsList.push(`Mettre en œuvre les compétences clés : ${skills.slice(3, 6).join(", ")}.`);
    }
  } else {
    missionsList.push(`Réaliser les tâches opérationnelles quotidiennes liées au poste de ${title}.`);
  }
  missionsList.push(`Assurer le suivi rigoureux des objectifs et communiquer avec l'équipe de ${company}.`);
  missionsList.push(`Garantir la qualité et la conformité des livrables transmis.`);

  // Profil spécifique
  const profileList: string[] = [
    `Formation ou expérience avérée correspondant aux exigences du poste de ${title}.`,
    `Maîtrise opérationnelle des outils métiers nécessaires.`,
    `Rigueur, autonomie et esprit d'équipe au quotidien.`
  ];
  if (skills.length > 0) {
    profileList.unshift(`Compétences requises ou souhaitées : ${skills.join(", ")}.`);
  }

  // Avantages personnalisés et concis
  const advantagesList = [
    `Rémunération proposée : ${o.salaire || "Définie selon profil"}.`,
    `Contrat en ${o.type_contrat} offrant stabilité et évolution.`,
    o.teletravail ? `Télétravail envisageable selon l'organisation.` : `Environnement de travail dynamique à ${city}.`,
    `Mutuelle d'entreprise et avantages sociaux habituels.`
  ];

  // Processus de recrutement rapide
  const processesList = [
    `Analyse et sélection du dossier par l'équipe recruteur.`,
    `Premier échange téléphonique ou visio de présentation.`,
    `Entretien technique et rencontre des équipes à ${city}.`,
    `Proposition de contrat et prise de fonction.`
  ];

  // Conseils pratiques
  const conseilsCandidature = [
    {
      titre: "1. Personnalisez votre CV",
      desc: `Mettez en valeur vos acquis en ${o.secteur} et vos compétences : ${skills.slice(0, 3).join(", ") || "métier"}.`
    },
    {
      titre: "2. Préparez l'entretien",
      desc: `Renseignez-vous sur les projets récents de ${company} et préparez vos exemples de réussite.`
    },
    {
      titre: "3. Clarifiez vos attentes",
      desc: `L'offre mentionne : ${o.salaire || "Salaire à négocier"}. Alignez vos prétentions avec le marché local.`
    },
    {
      titre: "4. Relancez si besoin",
      desc: `N'hésitez pas à faire un suivi courtois 7 jours après votre candidature.`
    }
  ];

  const fullText = `
${presentationEntreprise}

${resumeOffre}

Missions :
${missionsList.map(m => `• ${m}`).join('\n')}

Profil :
${profileList.map(p => `• ${p}`).join('\n')}
`.trim();

  return {
    intro: fullIntroHeader,
    presentationEntreprise,
    resumeOffre,
    missions: missionsList,
    profil: profileList,
    niveauExperience,
    salaireAffiche,
    typeContrat: o.type_contrat,
    localisation,
    avantages: advantagesList,
    conseilsCandidature,
    processus: processesList,
    datePublication: o.date_publication,
    dateLimite,
    fullText
  };
}


