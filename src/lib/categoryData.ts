export interface CategoryFaqItem {
  question: string;
  answer: string;
}

export interface CategoryGuideSection {
  title: string;
  content: string;
}

export interface CategorySeoData {
  slug: string;
  contractName: "CDI" | "CDD" | "Stage" | "Alternance" | "Freelance";
  focusKeyword: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  guideTitle: string;
  guideSections: CategoryGuideSection[];
  faq: CategoryFaqItem[];
}

export const CATEGORIES_SEO_DATA: Record<string, CategorySeoData> = {
  cdi: {
    slug: "cdi",
    contractName: "CDI",
    focusKeyword: "Offres d'emploi en CDI",
    metaTitle: "Offres d'Emploi en CDI en France | ZoneTalent",
    metaDescription: "Découvrez nos offres d'emploi en CDI en France. Postulez directement auprès des entreprises : CDI cadres, techniciens, télétravail et hybride en 2026.",
    h1: "Offres d'Emploi en CDI en France : Postes et Opportunités 2026",
    intro: "Le contrat à durée indéterminée (CDI) représente le socle historique du droit du travail en France. Il offre au travailleur une stabilité d'embauche durable et une protection sociale complète. ZoneTalent recense des milliers d'offres d'emploi en CDI vérifiées auprès d'entreprises qui recrutent dans toute la France.",
    guideTitle: "Le Guide Complet du CDI en France : Droits, Période d'Essai et Rémunération",
    guideSections: [
      {
        title: "1. Définition légale et garanties du Contrat à Durée Indéterminée",
        content: "En droit français, le contrat à durée indéterminée (CDI) est la forme normale et générale de la relation de travail entre un employeur et un salarié (Code du travail, art. L1221-2). Contrairement aux contrats précaires, le CDI ne prévoit aucune date d'échéance contractuelle. L'employeur ne peut y mettre un terme que pour un motif légalement valable (licenciement pour motif personnel, licenciement économique) ou d'un commun accord via la rupture conventionnelle homologuée par l'administration du travail (DREETS)."
      },
      {
        title: "2. La période d'essai en CDI : Durées légales et renouvellement",
        content: "La période d'essai permet à l'entreprise d'évaluer les compétences du salarié dans son travail et au salarié d'apprécier si les fonctions occupées lui conviennent. Selon la loi française (art. L1221-19), la durée maximale initiale est de 2 mois pour les ouvriers et employés, 3 mois pour les agents de maîtrise et techniciens, et 4 mois pour les cadres. Un renouvellement unique est possible si la convention collective applicable et la lettre d'engagement le prévoient expressément."
      },
      {
        title: "3. Rémunération, avantages sociaux et congés payés en CDI",
        content: "Tout salarié embauché en CDI bénéficie d'un salaire au moins égal au SMIC (ou aux minima fixés par la convention collective de branche). Il acquiert 2,5 jours ouvrables de congés payés par mois de travail effectif (soit 5 semaines par an), a droit au remboursement obligatoire d'au moins 50 % de son abonnement aux transports en commun, ainsi qu'à une couverture complémentaire de santé (mutuelle d'entreprise) cofinancée à 50 % minimum par l'employeur."
      },
      {
        title: "4. Négocier son salaire et réussir son recrutement en CDI sur ZoneTalent",
        content: "Pour postuler efficacement aux offres d'emploi en CDI sur ZoneTalent, valorisez vos réalisations quantifiables sur votre CV. Préparez vos prétentions salariales en comparant le brut annuel moyen de votre secteur géographique. Nos consultants recommandent de mentionner une fourchette réaliste (ex: 38k€ - 44k€ brut annuel) et d'aborder les composantes périphériques (primes sur objectifs, intéressement, participation, jours de RTT et politique de télétravail hybride)."
      }
    ],
    faq: [
      {
        question: "Quelle est la durée légale de la période d'essai pour un cadre en CDI ?",
        answer: "Pour un cadre en CDI, la durée légale maximale de la période d'essai fixée par l'article L1221-19 du Code du travail est de 4 mois. Elle peut être renouvelée une fois si un accord de branche étendu et le contrat de travail le prévoient, sans pouvoir excéder 8 mois au total."
      },
      {
        question: "Comment rompre un CDI d'un commun accord ?",
        answer: "La rupture conventionnelle individuelle est la seule procédure permettant à l'employeur et au salarié de rompre un CDI d'un commun accord. Elle donne droit à une indemnité spécifique de rupture (au moins égale à l'indemnité légale de licenciement) et ouvre les droits aux allocations chômage versées par France Travail."
      },
      {
        question: "Quels sont les avantages d'un CDI par rapport à un CDD ?",
        answer: "Le CDI garantit une pérennité financière indispensable pour obtenir un prêt immobilier ou louer un logement. Il offre également une protection accrue contre la perte injustifiée d'emploi et donne accès aux droits à la formation continue (CPF, plan de développement des compétences)."
      }
    ]
  },
  cdd: {
    slug: "cdd",
    contractName: "CDD",
    focusKeyword: "Offres d'emploi en CDD",
    metaTitle: "Offres d'Emploi en CDD en France | ZoneTalent",
    metaDescription: "Consultez nos offres d'emploi en CDD en France. Missions courtes et longues durées avec prime de précarité de 10%. Postulez facilement sur ZoneTalent.",
    h1: "Offres d'Emploi en CDD en France : Contrats à Durée Déterminée 2026",
    intro: "Le contrat à durée déterminée (CDD) répond à des besoins ponctuels d'accroissement d'activité ou de remplacement temporaire. Rigoureusement encadré par le Code du travail, il garantit au travailleur une prime de précarité de 10 % en fin de mission. Parcourez nos offres d'emploi en CDD dans toute la France.",
    guideTitle: "Tout Savoir sur le CDD en France : Cas de Recours, Prime de 10% et Droits",
    guideSections: [
      {
        title: "1. Motifs légaux stricts de recours au Contrat à Durée Déterminée",
        content: "En France, un CDD ne peut avoir pour objet ni pour effet de pourvoir durablement un emploi lié à l'activité normale et permanente de l'entreprise (art. L1242-1). Les motifs de recours autorisés par la loi sont limitatifs : remplacement d'un salarié absent ou en congé maternité/maladie, accroissement temporaire d'activité de l'entreprise, emplois à caractère saisonnier, ou contrats de mission d'ingénierie et de projet."
      },
      {
        title: "2. Durée maximale et règles de renouvellement d'un CDD",
        content: "La durée totale d'un CDD, renouvellements compris, ne peut en règle générale dépasser 18 mois (sauf cas spécifiques prévus par convention collective ou missions à l'étranger). Le contrat peut être renouvelé deux fois au maximum. Si la relation de travail se poursuit après l'échéance du terme sans accord écrit de prolongation, le contrat devient automatiquement un CDI de plein droit."
      },
      {
        title: "3. La prime de précarité (indemnité de fin de contrat de 10 %)",
        content: "Lorsque le CDD arrive à son terme, le salarié a droit à une indemnité de fin de contrat, couramment appelée prime de précarité. Elle s'élève à 10 % de la rémunération totale brute versée durant l'ensemble de la mission (pouvant être ramenée à 6 % par accord de branche si des contreparties en formation sont offertes). Cette prime compense la nature temporaire de l'emploi."
      },
      {
        title: "4. Requalification du CDD en CDI devant les Prud'hommes",
        content: "En cas de non-respect des règles formelles (absence d'écrit transmis sous 48 heures ouvrées, absence de motif précis, dépassement de la durée maximale légale ou absence de délai de carence entre deux CDD), le salarié peut demander devant le Conseil de prud'hommes la requalification de son CDD en CDI avec indemnité forfaitaire minimale d'un mois de salaire."
      }
    ],
    faq: [
      {
        question: "Dans quels cas la prime de précarité de 10 % n'est-elle pas due en CDD ?",
        answer: "La prime de fin de contrat n'est pas versée dans les cas suivants : embauche immédiate du salarié en CDI à l'issue du CDD, rupture anticipée à l'initiative du salarié, faute grave ou lourde, CDD d'usage ou saisonnier (sauf disposition conventionnelle contraire), et contrats d'insertion ou conclus avec des jeunes pendant leurs vacances scolaires."
      },
      {
        question: "Dans quel délai l'employeur doit-il transmettre le contrat CDD ?",
        answer: "Selon l'article L1242-13 du Code du travail, le contrat de travail à durée déterminée doit être transmis au salarié au plus tard dans les deux jours ouvrables suivant son embauche. Le défaut de signature dans ce délai peut justifier une demande d'indemnisation ou de requalification."
      },
      {
        question: "Un salarié peut-il démissionner d'un CDD avant son terme ?",
        answer: "La rupture anticipée d'un CDD à l'initiative du salarié n'est autorisée que dans des cas stricts : accord amiable écrit avec l'employeur, justification d'une embauche en CDI ailleurs (avec préavis de 2 semaines maximum), faute grave de l'employeur, ou force majeure."
      }
    ]
  },
  stage: {
    slug: "stage",
    contractName: "Stage",
    focusKeyword: "Offres de stage en France",
    metaTitle: "Offres de Stage en France 2026 | ZoneTalent",
    metaDescription: "Trouvez votre offre de stage en France : stages de fin d'études, césure et découverte. Gratification minimale légale garantie. Postulez sur ZoneTalent.",
    h1: "Offres de Stage en France : Stages Pratiques et Fin d'Études 2026",
    intro: "Le stage pratique en entreprise permet aux étudiants d'acquérir une première expérience professionnelle enrichissante tout en validant leur diplôme scolaire ou universitaire. En France, tout stage de plus de 2 mois fait l'objet d'une gratification légale obligatoire. Découvrez nos opportunités de stage partout en France.",
    guideTitle: "Le Guide Juridique du Stagiaire en France : Gratification 2026 et Convention",
    guideSections: [
      {
        title: "1. La convention de stage tripartite obligatoire",
        content: "En France, aucun stage ne peut être effectué sans une convention de stage écrite et tripartite, signée conjointement par l'établissement d'enseignement supérieur, l'organisme d'accueil (l'entreprise) et le stagiaire (loi n° 2014-788). Cette convention stipule précisément les missions pédagogiques confiées, le nom du tuteur en entreprise, les dates de début et de fin, ainsi que le montant horaire de la gratification."
      },
      {
        title: "2. Montant de la gratification minimale de stage en 2026",
        content: "Dès lors que la durée du stage en entreprise excède 2 mois consécutifs (soit plus de 44 jours de présence ou 308 heures de travail effectif), l'employeur est tenu de verser une gratification financière mensuelle. Le taux horaire minimal est calculé à hauteur de 15 % du plafond horaire de la Sécurité sociale, soit environ 4,35 € par heure en 2026, équivalant à environ 650 € à 700 € nets par mois pour 35 heures hebdomadaires."
      },
      {
        title: "3. Prise en charge des frais de transport et titres-restaurant",
        content: "Le stagiaire bénéficie des mêmes droits que les salariés ordinaires de l'entreprise pour la prise en charge de ses frais de déplacement domicile-travail : l'employeur doit rembourser obligatoirement 50 % de l'abonnement aux transports publics (Pass Navigo en Île-de-France ou réseau urbain régional). Le stagiaire a également accès aux titres-restaurant ou au restaurant d'entreprise dans les mêmes conditions que le personnel permanent."
      },
      {
        title: "4. Limites de durée et protection contre les tâches d'exécution abusives",
        content: "La durée maximale d'un stage au sein d'un même organisme d'accueil ne peut en aucun cas excéder 6 mois par année d'enseignement (soit 924 heures). La loi interdit formellement d'avoir recours à un stagiaire pour remplacer un salarié absent, pour exécuter une tâche régulière correspondant à un poste de travail permanent, ou pour faire face à un accroissement temporaire d'activité."
      }
    ],
    faq: [
      {
        question: "À partir de quelle durée un stage doit-il obligatoirement être rémunéré ?",
        answer: "La gratification devient légalement obligatoire dès lors que le stage dure plus de 2 mois (consécutifs ou non) au cours d'une même année scolaire ou universitaire, soit plus de 44 jours de présence ou 308 heures réelles de travail en entreprise."
      },
      {
        question: "La gratification de stage est-elle soumise à l'impôt sur le revenu ?",
        answer: "Non, la gratification perçue par un stagiaire est totalement exonérée d'impôt sur le revenu dans la limite du montant annuel du SMIC brut. Elle est également exonérée de cotisations sociales patronales et salariales dans la limite du seuil légal minimal."
      },
      {
        question: "Un stagiaire a-t-il droit à des congés pendant son stage ?",
        answer: "Pour les stages d'une durée supérieure à 2 mois, la convention de stage doit obligatoirement prévoir la possibilité de congés et d'autorisations d'absence au bénéfice du stagiaire (notamment pour passer des examens ou rattrapages scolaires)."
      }
    ]
  },
  alternance: {
    slug: "alternance",
    contractName: "Alternance",
    focusKeyword: "Offres d'alternance en France",
    metaTitle: "Offres d'Alternance en France 2026 | ZoneTalent",
    metaDescription: "Consultez les offres d'alternance en France : contrats d'apprentissage et de professionnalisation. Rémunération garantie et formation payée en 2026.",
    h1: "Offres d'Alternance en France : Contrats d'Apprentissage et Pro 2026",
    intro: "L'alternance associe enseignement théorique dispensé en centre de formation (CFA ou université) et acquisition pratique de savoir-faire en entreprise. Avec des frais de scolarité intégralement pris en charge et un salaire mensuel indexé sur l'âge, l'alternance constitue le tremplin d'excellence vers l'emploi durable. Explorez nos offres d'alternance partout en France.",
    guideTitle: "Le Guide Pratique de l'Alternant : Grille de Rémunération et Dispositifs 2026",
    guideSections: [
      {
        title: "1. Contrat d'apprentissage vs Contrat de professionnalisation",
        content: "L'alternance se décline en deux contrats distincts : le contrat d'apprentissage, relevant de la formation initiale (ouvert aux jeunes de 16 à 29 ans révolus), et le contrat de professionnalisation, relevant de la formation continue. Dans les deux cas, le coût pédagogique de la formation est pris en charge par l'OPCO (Opérateur de compétences) de la branche professionnelle de l'employeur, sans aucun reste à charge financier pour l'alternant."
      },
      {
        title: "2. Grille de rémunération minimale légale de l'apprenti en 2026",
        content: "Le salaire d'un apprenti est calculé en pourcentage du SMIC (ou du salaire conventionnel minimum) selon son âge et son année d'exécution du contrat. Pour les moins de 18 ans, il varie de 27 % à 53 % du SMIC ; pour les 18-20 ans, de 43 % à 67 % du SMIC ; pour les 21-25 ans, de 53 % à 78 % du SMIC ; et pour les alternants âgés de 26 ans et plus, le salaire atteint 100 % du SMIC ou du salaire conventionnel de branche."
      },
      {
        title: "3. Statut juridique, congés payés et exonérations fiscales",
        content: "L'alternant est un salarié à part entière de l'entreprise. Il bénéficie des 5 semaines de congés payés par an, des jours fériés légaux, de la mutuelle collective et de 5 jours de congés supplémentaires rémunérés pour réviser ses examens officiels. De plus, le salaire de l'apprenti est exonéré de cotisations sociales salariales (jusqu'à 79 % du SMIC) et totalement défiscalisé de l'impôt sur le revenu dans la limite du montant annuel du SMIC."
      },
      {
        title: "4. Aides financières et primes à l'embauche pour les entreprises",
        content: "L'État français soutient massivement le recrutement en alternance via des aides financières uniques versées aux employeurs pour la première année du contrat d'apprentissage ou de professionnalisation. Ce dispositif allège considérablement le coût pour les PME et favorise l'embauche pérenne de jeunes talents à l'issue de leur cursus académique."
      }
    ],
    faq: [
      {
        question: "Quel est le salaire net d'un alternant de plus de 21 ans en France ?",
        answer: "Un alternant âgé de 21 à 25 ans perçoit au minimum 53 % du SMIC en 1ère année (environ 940 € bruts/nets), 61 % en 2ème année (environ 1 080 €), et 78 % en 3ème année (environ 1 380 €). Grâce aux exonérations de charges sociales salariales, le salaire brut est quasiment égal au salaire net perçu."
      },
      {
        question: "Qui paie les frais de scolarité de l'école ou de l'université en alternance ?",
        answer: "L'alternant ne paie aucuns frais d'inscription ou de scolarité. La formation est intégralement financée par l'Opérateur de compétences (OPCO) auquel cotise l'entreprise d'accueil, complétée si nécessaire par l'employeur."
      },
      {
        question: "Combien de jours de congés pour révision a droit un apprenti ?",
        answer: "Selon l'article L6222-35 du Code du travail, l'apprenti a droit à un congé supplémentaire rémunéré de 5 jours ouvrables pour préparer ses examens finaux, à prendre dans le mois qui précède les épreuves."
      }
    ]
  },
  freelance: {
    slug: "freelance",
    contractName: "Freelance",
    focusKeyword: "Missions freelance en France",
    metaTitle: "Missions Freelance en France | ZoneTalent",
    metaDescription: "Trouvez des missions freelance et prestations indépendantes en France : tech, conseil, marketing et gestion. Développez votre activité avec ZoneTalent.",
    h1: "Missions Freelance et Opportunités Indépendantes en France 2026",
    intro: "Le statut freelance séduit un nombre croissant d'experts et de consultants en quête d'autonomie et de flexibilité. En direct avec les entreprises donneuses d'ordre, découvrez les missions freelance à forte valeur ajoutée sélectionnées par ZoneTalent.",
    guideTitle: "Le Guide du Consultant Indépendant : Statuts, TJM et Facturation",
    guideSections: [
      {
        title: "1. Choisir le bon statut juridique : Micro-entreprise vs SASU / EURL",
        content: "Le régime de la micro-entreprise offre une simplicité comptable exemplaire pour démarrer une activité indépendante jusqu'aux plafonds de chiffre d'affaires légaux. Pour les activités à fort chiffre d'affaires ou nécessitant des investissements importants, la société unipersonnelle (SASU ou EURL) permet d'optimiser la déduction des charges réelles et les dividendes."
      },
      {
        title: "2. Définir et négocier son Taux Journalier Moyen (TJM)",
        content: "Pour calculer votre TJM cible, additionnez votre rémunération nette souhaitée, les cotisations sociales (environ 22% à 45% selon statut), les frais de fonctionnement et les jours non facturés (congés, prospection). Un TJM de 450 € à 700 € est classique pour des experts IT, chefs de projets ou consultants seniors."
      }
    ],
    faq: [
      {
        question: "Qu'est-ce que le portage salarial pour un freelance ?",
        answer: "Le portage salarial permet à un indépendant de conserver son autonomie dans la réalisation de ses missions tout en bénéficiant de la protection sociale complète d'un salarié (bulletin de paie, cotisations chômage et retraite)."
      },
      {
        question: "Comment facturer une mission en freelance ?",
        answer: "Une facture doit comporter des mentions obligatoires : numéro SIRET, date, désignation détaillée de la prestation, taux de TVA applicable ou mention d'exonération (franchise en base art. 293 B du CGI) et coordonnées bancaires."
      }
    ]
  }
};
