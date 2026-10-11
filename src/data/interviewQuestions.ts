import { InterviewQuestion } from "../types/interview";

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  // --- CATEGORY: CLASSIQUE (20 questions) ---
  {
    id: 1,
    category: "classique",
    question: "Parlez-moi de vous.",
    type: "générale",
    conseils: "Préparez un pitch de 2 minutes maximum. Structurez votre réponse en 3 temps : votre situation actuelle et formation, vos réalisations clés récentes, et pourquoi ce poste est l'étape logique suivante de votre carrière. Soyez synthétique et captivant.",
    exemple: "Je m'appelle Jean, je suis diplômé en marketing digital et j'ai passé ces quatre dernières années à concevoir des campagnes d'acquisition pour des plateformes e-commerce. Chez mon précédent employeur, j'ai notamment piloté une stratégie d'inbound marketing qui a permis d'accroître le trafic qualifié de 45 % en un an. Aujourd'hui, je souhaite mettre cette expertise au service de ZoneTalent pour vous aider à franchir un nouveau cap d'acquisition de talents. Ce poste réunit exactement ce que je sais faire le mieux et ce qui me passionne.",
    keywords: ["présentation", "pitch", "parcours", "parler de soi"]
  },
  {
    id: 2,
    category: "classique",
    question: "Quelles sont vos principales qualités et vos défauts ?",
    type: "générale",
    conseils: "Pour les qualités, choisissez des compétences comportementales directement utiles au poste (ex. autonomie, sens de l'écoute). Pour les défauts, soyez honnête mais présentez-les sous l'angle de la prise de recul : expliquez comment vous travaillez activement pour les corriger ou les compenser.",
    exemple: "Ma principale qualité est mon sens de l'organisation. J'aime planifier méticuleusement mes tâches avec des outils comme Trello ou Notion, ce qui me permet de respecter systématiquement mes délais. Quant à mon point faible, je suis de nature perfectionniste, ce qui m'a parfois amené à passer trop de temps sur des détails secondaires. Pour corriger cela, j'applique désormais la règle des 80/20 : je m'assure d'abord de livrer un résultat solide et fonctionnel avant d'en peaufiner les éléments annexes, ce qui a nettement amélioré ma productivité.",
    keywords: ["qualités", "défauts", "faiblesses", "personnalité", "perfectionnisme"]
  },
  {
    id: 3,
    category: "classique",
    question: "Pourquoi voulez-vous travailler chez nous ?",
    type: "générale",
    conseils: "Montrez que vous avez fait des recherches approfondies. Parlez de l'actualité de l'entreprise, de sa culture, de ses valeurs ou de ses récents succès, et faites le lien avec ce que vous recherchez professionnellement.",
    exemple: "Je suis de près l'évolution de ZoneTalent depuis deux ans, notamment votre expansion dans le secteur des outils carrières innovants. J'admire la simplicité et l'impact de vos services. Travailler chez vous me permettrait d'évoluer dans un environnement technologique stimulant tout en partageant ma vision d'un recrutement plus humain et transparent. Je me reconnais pleinement dans votre valeur d'innovation collaborative.",
    keywords: ["motivation", "intérêt", "valeurs", "culture d'entreprise"]
  },
  {
    id: 4,
    category: "classique",
    question: "Quels sont vos projets d'évolution ou de carrière ?",
    type: "générale",
    conseils: "Restez pragmatique et réaliste. Montrez que vous êtes ambitieux mais concentré sur la réussite immédiate du poste pour lequel vous postulez, tout en évoquant une trajectoire d'expertise ou de management.",
    exemple: "À court terme, mon objectif est de maîtriser parfaitement les contours de ce poste et de devenir un élément moteur pour l'équipe. À moyen terme, disons d'ici 3 à 5 ans, j'aimerais évoluer vers des fonctions de coordination ou de gestion de projets d'envergure, tout en continuant à approfondir mes compétences techniques. C'est l'une des raisons pour lesquelles votre entreprise m'intéresse : vous proposez un cadre propice à la formation continue.",
    keywords: ["futur", "évolution", "ambition", "carrière", "objectifs"]
  },
  {
    id: 5,
    category: "classique",
    question: "Pourquoi avez-vous quitté votre précédent poste ?",
    type: "générale",
    conseils: "Ne critiquez JAMAIS votre ancien employeur ou vos collègues. Présentez votre départ sous un angle positif d'évolution professionnelle, de recherche de nouveaux défis ou de montée en compétences.",
    exemple: "J'ai passé trois années formidables au sein de mon ancienne entreprise, où j'ai pu consolider mes bases de développeur. Cependant, j'estime aujourd'hui en avoir fait le tour sur le plan des technologies employées. J'ai un besoin profond de me confronter à des architectures plus ambitieuses et d'intégrer une équipe qui pousse l'innovation technologique un cran plus loin. C'est exactement l'opportunité que représente votre poste.",
    keywords: ["départ", "ancien poste", "changement", "rupture"]
  },
  {
    id: 6,
    category: "classique",
    question: "Que savez-vous de notre entreprise ?",
    type: "générale",
    conseils: "Résumez l'activité de l'entreprise en 3 à 4 points clés : son marché cible, son produit ou service phare, son positionnement face à la concurrence et sa vision globale. Cela prouve votre sérieux et votre préparation.",
    exemple: "ZoneTalent est une plateforme majeure de recrutement et de conseils carrières, particulièrement reconnue pour sa capacité à mettre en relation les meilleurs profils techniques avec des entreprises d'avenir. Vous proposez également des outils novateurs en libre accès, comme des simulateurs ou des générateurs d'aide aux candidats, ce qui vous positionne comme un véritable partenaire de confiance pour la recherche d'emploi. Votre activité a connu une croissance soutenue ces derniers mois.",
    keywords: ["recherche", "connaissance", "entreprise", "secteur"]
  },
  {
    id: 7,
    category: "classique",
    question: "Où vous voyez-vous dans 5 ans ?",
    type: "générale",
    conseils: "L'employeur cherche à tester votre stabilité et votre ambition. Rassurez-le sur votre volonté de vous engager à long terme, tout en montrant que vous visez une montée en compétences et des responsabilités accrues.",
    exemple: "Dans cinq ans, je me vois comme un expert référent sur nos technologies clés au sein de votre structure. J'aspire à prendre une part active dans les choix stratégiques d'architecture logicielle et, idéalement, à accompagner de plus jeunes développeurs dans leur montée en compétences. Mon but est de grandir en même temps que l'entreprise.",
    keywords: ["projection", "long terme", "stabilité", "avenir"]
  },
  {
    id: 8,
    category: "classique",
    question: "Quel est votre plus grand accomplissement professionnel ?",
    type: "générale",
    conseils: "Choisissez un projet marquant où votre contribution a été décisive. Appuyez-vous sur des données chiffrées si possible (revenus, productivité gagnée, délais réduits) pour prouver l'impact concret de vos actions.",
    exemple: "Mon plus grand accomplissement a été de coordonner la refonte complète de l'espace client d'une application de gestion. En analysant les retours utilisateurs, j'ai simplifié l'ergonomie générale du parcours de facturation. Suite au déploiement, nous avons enregistré une baisse de 35 % des appels au support client pour des problèmes d'abonnement et une augmentation de 12 % du taux de réabonnement automatique.",
    keywords: ["réussite", "fierté", "impact", "succès", "accomplissement"]
  },
  {
    id: 9,
    category: "classique",
    question: "Comment gérez-vous le stress et la pression ?",
    type: "générale",
    conseils: "Ne dites pas que vous ne stressez jamais, ce ne serait pas crédible. Expliquez plutôt comment vous canalisez ce stress en planifiant rigoureusement vos priorités et en gardant la tête froide lors des imprévus.",
    exemple: "Pour moi, le stress est un signal qui m'incite à m'organiser encore plus rigoureusement. Face à une surcharge de travail, je commence par lister l'intégralité des tâches, puis je les classe par niveau d'urgence et d'importance. Je communique immédiatement avec mon équipe pour réajuster les attentes si nécessaire. Cette méthode me permet de garder les idées claires et de préserver la qualité de mes livrables, même sous forte pression.",
    keywords: ["stress", "pression", "charge", "calme", "organisation"]
  },
  {
    id: 10,
    category: "classique",
    question: "Avez-vous des questions à nous poser ?",
    type: "générale",
    conseils: "C'est une question piège ! Ne répondez jamais 'Non, c'est bon'. Posez des questions sur le quotidien de l'équipe, les objectifs à court terme du poste, la culture interne ou les prochaines étapes du recrutement.",
    exemple: "Oui, tout à fait. J'aimerais savoir quels seront les défis les plus urgents à relever pour la personne qui occupera ce poste durant les 100 premiers jours ? Et d'autre part, pourriez-vous m'en dire plus sur la manière dont collaborent habituellement l'équipe produit et l'équipe technique chez vous ?",
    keywords: ["questions", "curiosité", "intérêt", "fin d'entretien"]
  },
  {
    id: 11,
    category: "classique",
    question: "Pourquoi devrions-nous vous recruter plutôt qu'un autre ?",
    type: "générale",
    conseils: "Faites la synthèse de votre valeur unique. Reliez directement vos compétences les plus solides aux besoins clés exprimés dans l'annonce et soulignez votre excellente capacité d'intégration.",
    exemple: "Vous devriez me recruter car je possède non seulement la maîtrise technique de vos outils d'analyse de données, mais j'ai aussi une forte culture business acquise en agence. Je comprends la réalité financière derrière chaque recommandation technique. De plus, mon esprit d'équipe me permettra d'être opérationnel très rapidement sans perturber la dynamique actuelle de votre collectif.",
    keywords: ["valeur", "pourquoi moi", "sélection", "compétences"]
  },
  {
    id: 12,
    category: "classique",
    question: "Quelle est votre prétention salariale ?",
    type: "générale",
    conseils: "Ne donnez pas un chiffre rigide au hasard. Faites des recherches sur les grilles de salaires de votre secteur et proposez une fourchette réaliste, tout en précisant que vous êtes ouvert à la négociation globale (avantages, primes).",
    exemple: "Au vu de mon niveau d'expérience de 4 ans et des responsabilités de ce poste, je me situe sur une fourchette annuelle brute comprise entre 42 000 et 46 000 euros. Je suis bien entendu ouvert à la discussion pour évaluer cette proposition dans le cadre global de votre politique de rémunération et des avantages associés.",
    keywords: ["salaire", "prétentions", "argent", "négociation"]
  },
  {
    id: 13,
    category: "classique",
    question: "Aimez-vous le travail en équipe ou préférez-vous travailler seul ?",
    type: "générale",
    conseils: "Montrez que vous êtes capable de briller dans les deux configurations. Soulignez que l'autonomie individuelle est cruciale pour mener à bien vos tâches, mais que l'intelligence collective est indispensable pour enrichir les projets.",
    exemple: "Je trouve un parfait équilibre entre les deux. J'apprécie grandement le travail en équipe, car l'échange de points de vue et l'intelligence collective permettent d'éviter les angles morts et de concevoir de meilleures solutions. En parallèle, je suis tout à fait autonome et j'aime disposer de moments de concentration isolés pour exécuter mes tâches individuelles avec précision.",
    keywords: ["équipe", "seul", "collaboration", "autonomie"]
  },
  {
    id: 14,
    category: "classique",
    question: "Comment gérez-vous la critique et les retours négatifs ?",
    type: "générale",
    conseils: "La critique constructive est essentielle à l'amélioration. Montrez que vous ne le prenez pas personnellement, mais que vous l'analysez froidement comme une occasion précieuse d'apprendre.",
    exemple: "Je considère les retours constructifs comme un levier d'apprentissage accéléré. Lorsqu'un collègue ou mon responsable me fait un retour critique, je l'écoute sans me justifier à chaud, je m'assure d'avoir bien compris ses arguments en posant des questions précises, puis je définis un plan d'action pour ajuster mon tir. C'est grâce à cette ouverture que j'ai pu progresser rapidement.",
    keywords: ["critique", "feedback", "amélioration", "remise en question"]
  },
  {
    id: 15,
    category: "classique",
    question: "Qu'est-ce qui vous motive le plus dans votre travail ?",
    type: "générale",
    conseils: "Votre réponse doit refléter l'enthousiasme et un lien avec le poste. Parlez de l'impact concret de vos projets, de l'apprentissage continu ou de la résolution de problèmes ardus.",
    exemple: "Ce qui me passionne le plus, c'est la résolution de problèmes concrets et l'impact direct de mon travail sur les utilisateurs finaux. Savoir que le code que j'écris ou que la campagne que je déploie facilite la vie de milliers de personnes ou débloque une situation complexe pour un client est ma plus grande source de satisfaction et d'énergie au quotidien.",
    keywords: ["motivation", "passion", "moteur", "satisfaction"]
  },
  {
    id: 16,
    category: "classique",
    question: "Quel type de management appréciez-vous le plus ?",
    type: "générale",
    conseils: "Décrivez un équilibre entre confiance et accompagnement. Évitez de paraître dépendant d'un contrôle strict, mais montrez que vous valorisez une communication transparente et constructive.",
    exemple: "J'apprécie particulièrement un management fondé sur la confiance et l'autonomie partagée. J'aime que mes objectifs soient clairement définis et mes livrables évalués sur des résultats concrets, tout en sachant que la porte de mon manager reste ouverte en cas de blocage complexe ou pour des points d'orientation réguliers.",
    keywords: ["management", "manager", "hiérarchie", "confiance"]
  },
  {
    id: 17,
    category: "classique",
    question: "Comment organisez-vous votre travail au quotidien ?",
    type: "générale",
    conseils: "Montrez votre méthode pratique d'organisation (outils, habitudes). Cela démontre votre rigueur et garantit à l'employeur que vous n'êtes pas débordé au premier imprévu.",
    exemple: "Chaque fin de journée, je passe 10 minutes à préparer ma liste de tâches pour le lendemain en y appliquant la matrice d'Eisenhower. Le matin, je traite d'abord les sujets de fond les plus exigeants pendant que mon attention est maximale, avant de passer aux emails et réunions l'après-midi. J'utilise quotidiennement Todoist pour ne rien laisser passer.",
    keywords: ["organisation", "méthode", "planning", "priorités", "Eisenhower"]
  },
  {
    id: 18,
    category: "classique",
    question: "Décrivez votre environnement de travail idéal.",
    type: "générale",
    conseils: "Restez en accord avec l'environnement réel de l'entreprise où vous postulez (open space, hybride, télétravail). Mettez l'accent sur l'ambiance humaine et la collaboration saine.",
    exemple: "Mon environnement idéal combine une équipe bienveillante et ambitieuse où la communication est fluide et constructive. J'aime quand les rôles sont clairs et que chacun partage une dynamique d'entraide. Sur le plan logistique, j'apprécie un équilibre hybride moderne qui offre à la fois des sessions de brainstorming en présentiel et du temps de concentration à distance.",
    keywords: ["bureau", "ambiance", "télétravail", "environnement"]
  },
  {
    id: 19,
    category: "classique",
    question: "Qu'est-ce qui vous a déplu dans votre dernier emploi ?",
    type: "générale",
    conseils: "Soyez extrêmement diplomate. Ne parlez pas des personnes mais plutôt des limites organisationnelles que vous avez cherché à dépasser en postulant ailleurs.",
    exemple: "Mon dernier emploi m'a énormément appris, mais la structure s'est recentrée sur la maintenance d'outils existants au détriment du lancement de nouveaux projets innovants. C'est ce manque de perspective de création qui m'a motivé à chercher un nouveau défi où la recherche d'idées neuves fait partie de l'ADN de l'équipe, comme chez vous.",
    keywords: ["déception", "ancien travail", "limites", "critique constructive"]
  },
  {
    id: 20,
    category: "classique",
    question: "Quelle est votre disponibilité pour commencer ?",
    type: "générale",
    conseils: "Indiquez clairement votre période de préavis si vous êtes en poste, ou votre disponibilité immédiate. Montrez-vous enthousiaste à l'idée d'organiser au mieux votre transition.",
    exemple: "Je suis actuellement en poste avec un préavis légal de trois mois. Cependant, j'ai une excellente relation avec mon employeur actuel et il est fort probable que nous puissions négocier un départ anticipé d'un mois s'il y a un besoin urgent de votre côté. Dans tous les cas, je m'assurerai d'un passage de relais irréprochable avant de vous rejoindre.",
    keywords: ["disponibilité", "préavis", "début", "contrat"]
  },

  // --- CATEGORY: TECHNIQUE (15 questions) ---
  {
    id: 21,
    category: "technique",
    question: "Comment expliquez-vous le concept d'API à une personne non technique ?",
    type: "technique",
    conseils: "Utilisez une métaphore du monde réel. Évitez les termes complexes comme 'protocoles HTTP' ou 'endpoints'. Soyez simple et accessible.",
    exemple: "Pour expliquer une API, j'aime utiliser la métaphore du restaurant. Le client, c'est l'application de votre smartphone. La cuisine, c'est le serveur qui détient la base de données. L'API, c'est le serveur de table : il prend votre commande, la transmet fidèlement à la cuisine, puis revient vous apporter le plat préparé. C'est l'intermédiaire qui permet à deux systèmes de communiquer sans connaître les secrets internes de l'un ou de l'autre.",
    keywords: ["API", "vulgarisation", "communication technique", "métaphore"]
  },
  {
    id: 22,
    category: "technique",
    question: "Qu'est-ce que la dette technique et comment la gérez-vous ?",
    type: "technique",
    conseils: "Expliquez que c'est un compromis inévitable pour livrer rapidement, mais qu'elle doit être remboursée sous peine de ralentir les développements futurs. Parlez de planification de sprints de refactoring réguliers.",
    exemple: "La dette technique, c'est le choix délibéré de coder une solution rapide mais imparfaite pour sortir une fonctionnalité plus vite, sachant qu'elle demandera une réécriture plus tard. Pour la gérer, je préconise de la documenter rigoureusement dans le backlog de tickets. Avec le Product Owner, nous allouons systématiquement 15 à 20 % de la bande passante de chaque sprint pour rembourser cette dette et stabiliser le code.",
    keywords: ["dette technique", "refactoring", "qualité de code", "architecture"]
  },
  {
    id: 23,
    category: "technique",
    question: "Quels outils d’analytics utilisez-vous pour mesurer la performance d'une campagne ?",
    type: "technique",
    conseils: "Listez les outils standards de l'industrie (Google Analytics 4, Tag Manager, Hotjar, etc.) et expliquez précisément quels indicateurs de performance (KPI) vous analysez (taux de conversion, coût d'acquisition, etc.).",
    exemple: "J'utilise principalement Google Analytics 4 couplé à Google Tag Manager pour suivre précisément les événements de conversion. Pour l'analyse comportementale, j'apprécie Hotjar afin de visualiser les cartes de chaleur des pages d'atterrissage. Mon attention se porte sur des indicateurs précis : le taux de rebond qualifié, le coût d'acquisition client (CAC) et le retour sur investissement publicitaire (ROAS).",
    keywords: ["analytics", "marketing", "campagnes", "GA4", "KPI", "données"]
  },
  {
    id: 24,
    category: "technique",
    question: "Comment définissez-vous une stratégie de contenu efficace ?",
    type: "technique",
    conseils: "Présentez une méthode en étapes claires : recherche d'audience, définition de la ligne éditoriale, planification SEO, choix des canaux de diffusion, et mesure de la conversion.",
    exemple: "Une stratégie de contenu commence par une étude minutieuse des personas : quels sont leurs points de douleur ? Ensuite, nous définissons une ligne éditoriale claire et planifions la production de contenus optimisés pour le SEO, répondant à l'intention de recherche. Enfin, nous programmons les publications via un calendrier éditorial rigoureux et mesurons l'engagement pour réajuster le tir en continu.",
    keywords: ["stratégie de contenu", "personas", "editorial", "marketing de contenu"]
  },
  {
    id: 25,
    category: "technique",
    question: "Quelle est la différence fondamentale entre le SEO et le SEA ?",
    type: "technique",
    conseils: "Définissez brièvement chaque acronyme. Expliquez la différence en termes de coût, de vitesse de résultats et de pérennité du trafic pour l'entreprise.",
    exemple: "Le SEO (Search Engine Optimization) correspond au référencement naturel : c'est un travail de fond gratuit sur l'optimisation technique et éditoriale du site, dont les résultats durables apparaissent au bout de quelques mois. À l'inverse, le SEA (Search Engine Advertising) est le référencement payant (comme Google Ads) : il apporte un trafic ciblé de manière immédiate dès le lancement de la campagne, mais s'arrête instantanément dès que l'on coupe le budget.",
    keywords: ["SEO", "SEA", "référencement naturel", "Adwords", "acquisition"]
  },
  {
    id: 26,
    category: "technique",
    question: "Comment traitez-vous l'objection d'un client qui trouve votre produit trop cher ?",
    type: "technique",
    conseils: "Ne justifiez pas le prix d'emblée. Déplacez le débat du coût financier vers la valeur générée et le retour sur investissement (ROI). Posez des questions ouvertes pour creuser le besoin sous-jacent.",
    exemple: "Quand un client me dit que c'est trop cher, je ne cherche pas à baisser mon prix. Je cherche à comprendre en posant une question : 'Par rapport à quoi jugez-vous ce montant ?'. Ensuite, jeRecentrer la discussion sur le ROI : je démontre comment notre outil va lui faire économiser du temps ou accroître son chiffre d'affaires, prouvant que l'investissement initial sera amorti très rapidement.",
    keywords: ["vente", "objection", "prix", "négociation commerciale", "ROI"]
  },
  {
    id: 27,
    category: "technique",
    question: "Quel est votre processus pour prospecter et qualifier un nouveau client ?",
    type: "technique",
    conseils: "Détaillez vos étapes : identification de la cible (ICP), recherche de contacts clés, premier contact personnalisé, et entretien de qualification (en utilisant une méthode connue comme BANT).",
    exemple: "Ma méthode de prospection repose sur trois piliers : d'abord, l'identification de ma cible idéale et des décisionnaires via LinkedIn Sales Navigator. Ensuite, j'envoie un message d'approche hyper-personnalisé centré sur un problème précis qu'ils rencontrent. Enfin, lors du premier appel d'échange, j'utilise la grille de qualification BANT (Budget, Authority, Need, Timeline) pour m'assurer que le projet est viable avant de formuler une offre.",
    keywords: ["prospection", "qualification", "BANT", "Sales", "ventes"]
  },
  {
    id: 28,
    category: "technique",
    question: "Qu'est-ce qu'un flux de trésorerie (Cash Flow) et pourquoi est-il crucial pour une entreprise ?",
    type: "technique",
    conseils: "Définissez le concept de manière claire en insistant sur la différence essentielle entre rentabilité théorique (chiffre d'affaires) et argent disponible en caisse à l'instant T.",
    exemple: "Le flux de trésorerie, ou Cash Flow, mesure la différence entre les encaissements réels d'argent et les décaissements sur une période donnée. Il est absolument vital car une entreprise peut être extrêmement rentable sur le papier (comptablement parlant) mais faire faillite du jour au lendemain si elle subit des retards de paiement de ses clients et ne dispose plus d'assez d'argent disponible pour payer ses propres factures ou salaires à la fin du mois.",
    keywords: ["comptabilité", "cash flow", "trésorerie", "finance", "analyse financière"]
  },
  {
    id: 29,
    category: "technique",
    question: "Quelle est la différence entre un bilan comptable et un compte de résultat ?",
    type: "technique",
    conseils: "Utilisez une image temporelle pour distinguer les deux notions clés de la comptabilité financière. Le bilan est une photographie, le compte de résultat est un film.",
    exemple: "La différence est temporelle. Le bilan comptable est une photographie instantanée à une date précise du patrimoine de l'entreprise : ce qu'elle possède (l'Actif) et ce qu'elle doit (le Passif). Le compte de résultat, quant à lui, ressemble à un film retraçant toute l'activité de l'exercice comptable : il regroupe l'ensemble des charges et des produits pour dégager le bénéfice net ou la perte réalisée au cours de l'année écoulée.",
    keywords: ["bilan", "compte de résultat", "finance", "comptabilité"]
  },
  {
    id: 30,
    category: "technique",
    question: "Comment gérez-vous la confidentialité des données des salariés en tant que RH ?",
    type: "technique",
    conseils: "Évoquez le cadre légal du RGPD, l'accès restreint aux outils d'archivage des dossiers du personnel et les procédures de sécurité internes lors de la transmission d'informations confidentielles.",
    exemple: "La gestion des données RH repose sur une conformité stricte au RGPD. Pour la garantir, j'applique le principe du moindre privilège : seuls les dossiers du personnel numérisés font l'objet d'un chiffrement et d'accès strictement limités aux membres habilités du service RH. De plus, aucun document sensible contenant des données d'identité ou de paie n'est transmis par email classique sans mot de passe dédié.",
    keywords: ["RH", "RGPD", "données personnelles", "confidentialité", "sécurité"]
  },
  {
    id: 31,
    category: "technique",
    question: "Quels indicateurs clés de performance (KPI) suivez-vous pour évaluer l'efficacité du recrutement ?",
    type: "technique",
    conseils: "Donnez des exemples d'indicateurs classiques mesurant à la fois le coût, le temps et la qualité du processus d'embauche (ex. délai d'embauche, coût par recrutement, taux de rétention).",
    exemple: "Je suis attentivement trois indicateurs majeurs : le délai d'embauche (Time-to-Hire) pour assurer notre réactivité, le coût d'acquisition du candidat (Cost-per-Hire) pour optimiser nos budgets de sourcing, et surtout le taux de rétention à un an, qui est le meilleur indicateur de la qualité de nos recrutements et du parcours d'intégration.",
    keywords: ["RH", "recrutement", "KPI", "sourcing", "rétention"]
  },
  {
    id: 32,
    category: "technique",
    question: "Quelle méthodologie de projet préférez-vous (Agile, Waterfall) et pourquoi ?",
    type: "technique",
    conseils: "Évitez le dogmatisme. Expliquez que votre choix dépend de la nature du projet : l'Agile est idéal pour des produits en évolution rapide, tandis que le Waterfall (en cascade) convient aux environnements hautement spécifiés.",
    exemple: "Je n'ai pas de préférence absolue car les deux répondent à des contextes différents. Pour le développement d'un nouveau produit numérique, je privilégie l'Agile (Scrum) car il permet d'ajuster rapidement le produit aux retours utilisateurs grâce à des cycles courts. En revanche, pour un projet d'infrastructure lourde aux exigences et délais fixes, le modèle Waterfall garantit une planification initiale structurée et sans surprise.",
    keywords: ["projet", "agile", "scrum", "waterfall", "gestion de projet"]
  },
  {
    id: 33,
    category: "technique",
    question: "Comment gérez-vous un glissement de calendrier ou de budget sur un projet ?",
    type: "technique",
    conseils: "Présentez des étapes de résolution concrètes : diagnostic de la cause, réallocation des ressources (ou négociation du périmètre du projet), et mise en place d'une communication proactive avec les parties prenantes.",
    exemple: "Dès que je repère un écart sur le budget ou le calendrier, je réalise immédiatement une analyse des causes. Si le retard est technique, je collabore avec l'équipe pour réallouer des ressources ou nous mettons en œuvre une réduction du périmètre des livrables non indispensables. Enfin, je communique en toute transparence avec le client ou la direction avec un plan de remédiation chiffré.",
    keywords: ["planning", "budget", "retard", "gestion de crise", "communication"]
  },
  {
    id: 34,
    category: "technique",
    question: "Comment menez-vous une recherche utilisateur avant de concevoir un produit (Design UX) ?",
    type: "technique",
    conseils: "Expliquez votre méthodologie de recherche qualitative et quantitative : entretiens individuels, observation sur le terrain, création de cartes d'empathie et tests d'utilisabilité de maquettes.",
    exemple: "Ma démarche débute par une phase d'écoute qualitative à travers des entretiens approfondis avec un échantillon d'utilisateurs cibles. Je consolide ces données sous forme de Personas et d'User Journey Maps pour identifier les points de friction majeurs. Ensuite, nous concevons des prototypes rapides que nous soumettons à de nouveaux tests utilisateurs pour valider l'ergonomie globale avant tout développement.",
    keywords: ["UX", "design", "recherche utilisateur", "personas", "prototypes"]
  },
  {
    id: 35,
    category: "technique",
    question: "Comment gérez-vous un client extrêmement mécontent au téléphone (Support Client) ?",
    type: "technique",
    conseils: "Mettez en avant vos compétences en écoute active et empathie. Expliquez qu'il faut d'abord laisser le client exprimer sa frustration sans l'interrompre, puis s'aligner et lui proposer une solution concrète avec engagement de suivi.",
    exemple: "Ma priorité est de faire redescendre la tension. Pour cela, j'écoute le client sans jamais l'interrompre ni contredire ses arguments, en lui montrant de l'empathie : 'Je comprends tout à fait votre mécontentement'. Une fois qu'il a exprimé sa frustration, je résume la situation pour valider ma compréhension et je formule immédiatement une solution concrète avec un engagement de suivi personnalisé sous 24 heures.",
    keywords: ["support", "client", "mécontent", "empathie", "écoute active"]
  },

  // --- CATEGORY: COMPORTEMENTAL / STAR (15 questions) ---
  {
    id: 36,
    category: "comportemental",
    question: "Décrivez une situation où vous avez dû gérer un conflit au sein d'une équipe.",
    type: "star",
    conseils: "Suivez scrupuleusement la méthode STAR. Situation : le contexte du conflit. Tâche : votre rôle dans la résolution. Action : comment vous avez désamorcé les tensions individuellement et collectivement. Résultat : l'ambiance retrouvée et le succès du projet.",
    exemple: "SITUATION : Lors d'un projet de refonte technique, deux de nos ingénieurs clés étaient en profond désaccord sur le choix de l'architecture de la base de données, ce qui bloquait l'avancement du sprint.\nTÂCHE : En tant que chef de projet, je devais intervenir pour apaiser les tensions et prendre une décision collégiale rapide sans froisser les ego.\nACTION : J'ai organisé un entretien individuel avec chacun d'eux pour comprendre leurs arguments rationnels. Ensuite, je les ai réunis autour d'un tableau blanc et je leur ai demandé d'évaluer objectivement chaque solution selon une grille de critères stricts (coût de maintenance, performance, temps de dev). Nous avons combiné le meilleur des deux approches.\nRÉSULTAT : Le conflit a été résolu de manière rationnelle. L'équipe a repris le travail dans d'excellentes conditions et la base de données actuelle fonctionne toujours à merveille.",
    keywords: ["conflit", "équipe", "médiation", "méthode STAR", "relations"]
  },
  {
    id: 37,
    category: "comportemental",
    question: "Parlez-moi d’un projet que vous avez mené à bien avec des délais très serrés.",
    type: "star",
    conseils: "La méthode STAR doit illustrer vos compétences d'adaptation, d'organisation rapide, de hiérarchisation des priorités et de résistance au stress.",
    exemple: "SITUATION : Notre principal client nous a demandé d'avancer le lancement de sa nouvelle plateforme de deux semaines pour coïncider avec un salon professionnel majeur.\nTÂCHE : Je devais réorganiser le calendrier du projet pour livrer un produit stable sans demander à l'équipe technique de faire des heures supplémentaires déraisonnables.\nACTION : J'ai réuni l'équipe pour identifier les fonctionnalités non essentielles que nous pouvions reporter en phase 2. Nous avons adopté une méthodologie Kanban quotidienne pour lever immédiatement tous les obstacles techniques au fur et à mesure de leur apparition.\nRÉSULTAT : Nous avons livré la version minimale viable (MVP) dans les temps impartis. Le salon a été un franc succès commercial pour le client, et l'équipe s'est sentie soudée et valorisée d'avoir relevé ce défi sans épuisement.",
    keywords: ["délais", "urgence", "stress", "MVP", "Kanban", "méthode STAR"]
  },
  {
    id: 38,
    category: "comportemental",
    question: "Racontez une situation où vous avez pris une initiative qui a eu un impact positif.",
    type: "star",
    conseils: "Soulignez votre proactivité. Montrez que vous n'avez pas attendu d'ordre pour agir car vous aviez détecté une opportunité d'amélioration claire.",
    exemple: "SITUATION : J'ai constaté que notre équipe commerciale passait près de 4 heures par semaine à copier manuellement les données de facturation d'un système à un autre.\nTÂCHE : Je voulais éliminer cette tâche répétitive pour leur permettre de se concentrer sur la prospection.\nACTION : Sans que l'on me le demande, j'ai cherché et configuré une passerelle d'automatisation (Zapier) entre notre outil CRM et notre logiciel de comptabilité en réalisant des tests rigoureux de sécurité des données.\nRÉSULTAT : Cette initiative a automatisé 100 % de la saisie des factures. L'équipe a économisé 16 heures par mois, ce qui leur a permis de signer deux contrats supplémentaires dès le premier mois d'utilisation.",
    keywords: ["initiative", "automatisation", "proactivité", "Zapier", "méthode STAR"]
  },
  {
    id: 39,
    category: "comportemental",
    question: "Décrivez un échec professionnel et ce que vous en avez appris.",
    type: "star",
    conseils: "Soyez authentique. L'employeur apprécie l'humilité et la capacité de rebond. Présentez un vrai échec (pas une qualité déguisée), et montrez surtout comment cela a transformé votre manière de travailler.",
    exemple: "SITUATION : Lors d'une campagne de vente majeure, j'ai lancé une série de publicités sans avoir mis en place de suivi analytique rigoureux sur les boutons d'achat.\nTÂCHE : Je devais évaluer l'efficacité de nos dépenses de 5 000 euros.\nACTION : Ne pouvant pas analyser les résultats, j'ai assumé mon erreur auprès de ma direction. J'ai immédiatement stoppé les annonces peu performantes et rédigé un protocole strict de vérification technique avant tout futur lancement.\nRÉSULTAT : Bien que nous ayons perdu des données précieuses, cet échec a conduit à l'instauration d'une checklist obligatoire de pré-lancement. Je n'ai plus jamais lancé de campagne sans plan de taggage complet, augmentant ainsi l'efficacité de nos campagnes suivantes de 25 %.",
    keywords: ["échec", "erreur", "leçon", "humilité", "apprentissage", "méthode STAR"]
  },
  {
    id: 40,
    category: "comportemental",
    question: "Parlez-moi d’une fois où vous avez dû convaincre un collègue ou un client.",
    type: "star",
    conseils: "Mettez en avant vos techniques d'influence : l'utilisation d'arguments factuels, l'écoute des objections de l'autre et la démonstration d'un bénéfice partagé.",
    exemple: "SITUATION : Un client de longue date refusait de migrer vers notre nouvelle version d'application, préférant conserver un système obsolète et coûteux à maintenir.\nTÂCHE : Je devais le convaincre d'accepter cette mise à niveau essentielle pour des raisons de sécurité informatique.\nACTION : Au lieu de lui imposer la migration par contrat, je l'ai invité à un atelier interactif où j'ai simulé une faille de sécurité sur son système actuel. Je lui ai ensuite montré le gain de vitesse de 50 % que la nouvelle version procurerait à ses employés.\nRÉSULTAT : Rassuré et conscient du risque qu'il encourait, le client a accepté la migration immédiate. Il nous a même remercié pour l'approche pédagogique et a renouvelé son contrat d'assistance pour deux ans.",
    keywords: ["persuasion", "client", "négociation", "influence", "pédagogie", "méthode STAR"]
  },
  {
    id: 41,
    category: "comportemental",
    question: "Racontez une situation où vous avez dû vous adapter à un changement imprévu.",
    type: "star",
    conseils: "L'adaptabilité est primordiale en entreprise. Montrez comment vous avez su rebondir positivement et modifier vos plans avec enthousiasme plutôt que de subir la situation.",
    exemple: "SITUATION : Deux jours avant un lancement d'application, notre principal fournisseur d'API d'authentification a subi une panne mondiale critique de longue durée.\nTÂCHE : Nous devions impérativement trouver une alternative robuste pour ne pas reporter la sortie officielle.\nACTION : J'ai réuni les développeurs pour mettre en place en urgence une solution d'authentification interne simplifiée de secours. J'ai rédigé les guides utilisateurs mis à jour et coordonné la communication de crise.\nRÉSULTAT : L'application a pu être lancée à la date prévue. Les utilisateurs n'ont subi aucun blocage et nous avons réalisé qu'une authentification propre et simplifiée réduisait nos coûts de licence de 3 000 € par an.",
    keywords: ["adaptation", "changement", "crise", "imprévu", "flexibilité", "méthode STAR"]
  },
  {
    id: 42,
    category: "comportemental",
    question: "Décrivez un projet où vous avez dû collaborer avec un département très différent du vôtre.",
    type: "star",
    conseils: "La collaboration inter-services demande de l'empathie et une reformulation pédagogique. Montrez que vous savez parler le langage de vos interlocuteurs.",
    exemple: "SITUATION : Pour installer notre nouveau logiciel RH, je devais faire valider notre protocole d'échange de données par le département de la sécurité informatique (RSSI).\nTÂCHE : Faire accepter notre calendrier de déploiement à une équipe axée exclusivement sur les contraintes techniques de sécurité.\nACTION : J'ai abandonné les termes de ressources humaines pour parler leur langage : protocoles de cryptage, hébergement souverain, etc. J'ai organisé des revues hebdomadaires pour lever chaque doute sécuritaire l'un après l'autre.\nRÉSULTAT : Grâce à cette approche respectueuse de leurs règles de sécurité, le projet a obtenu le feu vert en un temps record de deux semaines, créant ainsi une excellente relation de confiance avec le département technique.",
    keywords: ["collaboration", "inter-services", "RSSI", "communication", "empathie", "méthode STAR"]
  },
  {
    id: 43,
    category: "comportemental",
    question: "Parlez-moi d'une occasion où vous avez dépassé vos objectifs professionnels.",
    type: "star",
    conseils: "Montrez votre esprit d'initiative et de dépassement. Expliquez ce qui vous a motivé à aller au-delà du simple cadre de vos fonctions initiales.",
    exemple: "SITUATION : Mon objectif trimestriel était de signer 10 nouveaux contrats d'abonnement auprès d'entreprises locales.\nTÂCHE : Je voulais maximiser notre présence sur le marché et prouver mon efficacité commerciale.\nACTION : Au lieu de me limiter à des appels à froid, j'ai organisé un webinaire gratuit de formation sur la digitalisation des entreprises, attirant plus de 150 participants qualifiés.\nRÉSULTAT : J'ai signé 18 contrats au cours du trimestre, soit un dépassement de 80 % de mes objectifs. Cela a également validé le format webinaire comme le canal d'acquisition numéro un pour notre équipe.",
    keywords: ["objectifs", "performance", "vente", "webinaire", "succès", "méthode STAR"]
  },
  {
    id: 44,
    category: "comportemental",
    question: "Racontez une situation où vous avez dû prendre une décision difficile sans l'avis de votre responsable.",
    type: "star",
    conseils: "L'employeur cherche ici à évaluer votre jugement professionnel et votre autonomie. Montrez que vous savez évaluer les risques financiers ou juridiques avant d'agir en situation d'absence hiérarchique.",
    exemple: "SITUATION : Un samedi après-midi, un client majeur a menacé de résilier son contrat annuel de 15 000 € suite à une panne technique. Mon manager était injoignable.\nTÂCHE : Prendre une décision immédiate pour préserver cette relation stratégique sans outrepasser mes droits financiers.\nACTION : J'ai pris la responsabilité de lui accorder par écrit un avoir exceptionnel équivalent à un mois d'abonnement gratuit, tout en mobilisant en urgence un développeur d'astreinte pour corriger le problème sous 2 heures.\nRÉSULTAT : La panne a été résolue rapidement et le client a été profondément marqué par notre réactivité. Mon responsable a validé ma décision dès son retour le lundi, saluant ma maturité professionnelle et mon esprit d'initiative.",
    keywords: ["autonomie", "décision", "responsabilité", "urgence", "gestion de client", "méthode STAR"]
  },
  {
    id: 45,
    category: "comportemental",
    question: "Décrivez une situation où vous avez dû gérer plusieurs priorités contradictoires en même temps.",
    type: "star",
    conseils: "La gestion du temps et des attentes est au cœur de cette question. Expliquez comment vous arbitrez de manière rationnelle et comment vous gérez les attentes des différents demandeurs.",
    exemple: "SITUATION : En une seule matinée, j'ai reçu trois demandes urgentes : corriger un bug critique de production, préparer les diapositives pour la réunion du conseil d'administration du lendemain, et former un nouveau stagiaire qui arrivait.\nTÂCHE : Organiser mes priorités sans générer de retard ou de frustration.\nACTION : J'ai priorisé le bug de production car il impactait directement nos revenus. J'ai ensuite confié une tâche d'auto-formation structurée au stagiaire pour les deux premières heures, avant de me concentrer sur les visuels de la présentation.\nRÉSULTAT : Le bug a été corrigé à midi, le stagiaire s'est senti pris en charge avec méthode, et la présentation a été finalisée à temps pour la réunion du conseil d'administration sans aucune tension.",
    keywords: ["priorités", "temps", "multi-tâches", " Eisenhower", "organisation", "méthode STAR"]
  },
  {
    id: 46,
    category: "comportemental",
    question: "Parlez-moi d'une fois où vous avez repéré une erreur commise par vous-même ou un collègue, et comment vous l'avez résolue.",
    type: "star",
    conseils: "Mettez en valeur votre sens des responsabilités, votre bienveillance envers vos pairs, et votre orientation vers la résolution de problème plutôt que sur la recherche de coupables.",
    exemple: "SITUATION : J'ai découvert qu'une erreur de formule dans notre feuille de calcul financière partagée faussait les estimations de coûts du projet de 10 000 € depuis plusieurs semaines.\nTÂCHE : Corriger l'erreur sans jeter le discrédit sur mon collègue qui l'avait rédigée.\nACTION : Je suis allé voir mon collègue en privé pour lui présenter l'anomalie de manière constructive : 'Regarde, j'ai un doute sur cette formule'. Nous avons corrigé la ligne ensemble et recalculé les données en toute discrétion.\nRÉSULTAT : Les chiffres présentés au client étaient 100 % exacts. Mon collègue m'a chaleureusement remercié pour mon approche discrète et constructive, ce qui a scellé une relation de travail indestructible entre nous.",
    keywords: ["erreur", "correction", "collègue", "bienveillance", "équipe", "méthode STAR"]
  },
  {
    id: 47,
    category: "comportemental",
    question: "Décrivez une situation où vous avez dû travailler avec une personne difficile ou peu coopérative.",
    type: "star",
    conseils: "L'empathie professionnelle est essentielle ici. Évitez d'attaquer la personnalité de votre collègue. Expliquez plutôt comment vous avez cherché à comprendre ses motivations pour trouver un terrain de travail collaboratif s’appuyant sur ses forces.",
    exemple: "SITUATION : Dans un groupe de travail, un expert technique senior refusait systématiquement de participer aux réunions de suivi, considérant qu'elles lui faisaient perdre son temps.\nTÂCHE : Obtenir ses retours techniques indispensables à l'avancement de notre projet.\nACTION : J'ai compris que son problème était le format des longues réunions. J'ai donc convenu d'un format d'échange asynchrone : je lui envoyais 3 questions ultra-précises par écrit chaque mardi, auxquelles il pouvait répondre en 5 minutes à son rythme.\nRÉSULTAT : Ce format a parfaitement fonctionné. Nous avons obtenu toutes les réponses techniques requises à temps et le développeur s'est senti respecté dans son temps de concentration, facilitant nos collaborations suivantes.",
    keywords: ["collaboration", "relation difficile", "coopération", "empathie", "méthode STAR"]
  },
  {
    id: 48,
    category: "comportemental",
    question: "Racontez une situation où vous avez dû présenter un sujet complexe à un public non initié.",
    type: "star",
    conseils: "Vos compétences de communication et de vulgarisation sont testées. Expliquez comment vous structurez votre présentation de manière visuelle et interactive.",
    exemple: "SITUATION : Je devais présenter les choix d'architecture de notre nouveau serveur d'hébergement cloud devant le comité de direction de l'entreprise, composé de profils non techniques.\nTÂCHE : Leur faire comprendre l'intérêt d'un investissement de 20 000 € sans perdre leur attention dans des détails techniques d'ingénierie.\nACTION : J'ai banni tout jargon technique (Kubernetes, load-balancing). À la place, j'ai préparé une présentation ultra-visuelle comparant notre infrastructure actuelle à une route nationale saturée de trafic, et le cloud à une autoroute moderne capable d'ouvrir de nouvelles voies de circulation automatiquement lors des grands départs de vacances.\nRÉSULTAT : Le comité de direction a immédiatement saisi la pertinence économique de l'investissement. Le budget a été validé à l'unanimité à la fin de la séance.",
    keywords: ["présentation", "comité", "vulgarisation", "direction", "communication", "méthode STAR"]
  },
  {
    id: 49,
    category: "comportemental",
    question: "Parlez-moi d'une fois où vous avez dû acquérir une compétence clé en un temps record pour un projet.",
    type: "star",
    conseils: "La soif d'apprendre et l'agilité intellectuelle sont très recherchées. Expliquez votre plan de formation accélérée et comment vous avez mis en pratique vos acquis de manière pragmatique.",
    exemple: "SITUATION : Un projet d'analyse prédictive client est tombé sur mon bureau suite au départ soudain d'un analyste senior. Le projet nécessitait l'utilisation d'un langage (Python) que je n'avais jamais pratiqué.\nTÂCHE : Monter en compétences sur Python en deux semaines pour livrer les premiers graphiques prédictifs.\nACTION : J'ai conçu un plan d'apprentissage intensif : 2 heures de cours en ligne chaque matin, suivi de la mise en pratique immédiate l'après-midi sur des données réelles de test, épaulé par les forums spécialisés en cas de blocage.\nRÉSULTAT : J'ai pu livrer le premier tableau de bord prédictif à la date prévue. Les prédictions de vente se sont révélées exactes à 92 % et ce langage fait désormais partie intégrante de ma boîte à outils professionnels quotidienne.",
    keywords: ["apprentissage", "formation", "Python", "agilité", "compétences", "méthode STAR"]
  },
  {
    id: 50,
    category: "comportemental",
    question: "Décrivez une situation où vous avez dû gérer une baisse soudaine de motivation ou d'énergie dans votre équipe.",
    type: "star",
    conseils: "Le leadership et la bienveillance sont indispensables ici. Expliquez comment vous redonnez du sens aux actions de l'équipe et comment vous réinstaurez de la cohésion.",
    exemple: "SITUATION : Après le rejet d'un projet sur lequel l'équipe s'était investie pendant trois mois, j'ai ressenti un profond découragement et une baisse notable de productivité.\nTÂCHE : Redynamiser l'équipe et restaurer la cohésion de groupe pour aborder sereinement les futurs projets.\nACTION : J'ai organisé un déjeuner d'équipe informel hors du bureau pour leur permettre d'exprimer librement leur frustration. Ensuite, lors d'une session collective, nous avons listé toutes les compétences techniques que nous avions acquises sur ce projet rejeté, prouvant qu'il ne s'agissait pas d'une perte de temps. Nous avons défini ensemble les priorités du nouveau projet.\nRÉSULTAT : L'atmosphère s'est allégée. Les membres de l'équipe ont retrouvé leur motivation et ont développé le projet suivant avec 10 jours d'avance sur le calendrier prévu, fiers de leur résilience collective.",
    keywords: ["motivation", "leadership", "équipe", "découragement", "cohésion", "méthode STAR"]
  }
];
