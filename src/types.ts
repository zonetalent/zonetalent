export interface Offre {
  id: number;
  titre: string;
  entreprise: string;
  secteur: string;
  ville: string;
  type_contrat: string; // CDI, CDD, Stage, Alternance, Freelance
  salaire: string;
  description: string;
  competences: string[];
  date_publication: string;
  date_limite: string;
  teletravail: boolean;
  logo_url?: string; // Optinal logo
  source_url?: string;
  source_name?: string;
  slug?: string;
  seo_title?: string;
  seo_meta?: string;
  faq?: { question: string; answer: string }[];
}

export interface PostulerForm {
  nomComplet: string;
  email: string;
  telephone: string;
  cvFichier: string; // Base64 or filename
  lettreMotivation: string;
}

export interface FiltreCriteria {
  recherche: string;
  ville: string;
  typeContrat: string[]; // ['CDI', 'CDD', 'Stage', 'Alternance', 'Freelance'] or empty
  secteur: string;
  teletravailOnly: boolean;
}
