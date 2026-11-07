import React, { useState, useRef, useEffect } from "react";
import { 
  Sparkles, 
  Copy, 
  Download, 
  RefreshCw, 
  CheckCircle, 
  FileText, 
  AlertCircle,
  GraduationCap,
  Briefcase,
  ChevronDown,
  User,
  MapPin,
  Phone,
  Mail
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { jsPDF } from "jspdf";
import AdSlot from "./AdSlot";
import { COVER_LETTER_EDITORIAL_HTML } from "../lib/careerToolsContent";

// Definition of types for the templates and state
type ExperienceLevel = "main_doeuvre" | "technicien" | "licence_bachelor" | "master" | "ingenieur" | "doctorant";
type ToneType = "professionnel" | "dynamique" | "sincere";

interface LetterTemplate {
  introduction: string;
  corps: string;
  conclusion: string;
}

// 18 combinations dictionary for Professionals (Jobseekers / Salariés)
const PROFESSIONAL_TEMPLATES: Record<ExperienceLevel, Record<ToneType, LetterTemplate>> = {
  main_doeuvre: {
    professionnel: {
      introduction: "Je me permets de vous proposer ma candidature pour le poste de {poste} au sein de {entreprise}. Motivé(e) et rigoureux(se), je souhaite mettre ma force de travail et mon sérieux au service de votre équipe.",
      corps: "Disposant d'une bonne endurance et d'un fort esprit d'équipe, j'ai développé des savoir-faire pratiques en {competences}. Ponctuel(le) et respectueux(se) des consignes de sécurité et des standards de qualité, je sais m'adapté(e) rapidement aux exigences du terrain pour assurer la fluidité des tâches qui me seront confiées.",
      conclusion: "Je serais ravi(e) de vous rencontrer pour vous témoigner de vive voix ma motivation et ma disponibilité. Je reste à votre disposition pour un entretien. Veuillez agréer, Madame, Monsieur, mes salutations distinguées."
    },
    dynamique: {
      introduction: "Prêt(e) à m'investir pleinement sur le terrain, je vous adresse ma candidature pour le poste de {poste} chez {entreprise}. Ma réactivité et mon dynamisme sont mes meilleurs atouts pour réussir dans cette fonction.",
      corps: "J'aime l'action et le travail bien fait. Volontaire et rigoureux(se), je possède une bonne maîtrise de {competences} et une grande capacité d'apprentissage rapide. Je souhaite apporter mon énergie à {entreprise} et contribuer activement à la réussite de vos opérations quotidiennes.",
      conclusion: "Rencontrons-nous sans attendre ! Je suis disponible immédiatement pour un entretien et prêt(e) à commencer à travailler à vos côtés. Cordialement."
    },
    sincere: {
      introduction: "C'est avec beaucoup de sérieux et l'envie de bien faire que je postule en tant que {poste} chez {entreprise}. Votre entreprise jouit d'une excellente réputation dans laquelle je souhaite m'engager pleinement.",
      corps: "Mon parcours est guidé par le goût de l'effort et la volonté de progresser. Fiable, rigoureux(se) et toujours à l'écoute des consignes, je sais mobiliser mes compétences en {competences} pour mener à bien mes missions. Je cherche avant tout un cadre de travail de confiance chez {entreprise} où mon implication sera utile.",
      conclusion: "Je vous remercie pour l'intérêt que vous porterez à ma candidature. J'espère avoir l'occasion de vous rencontrer pour vous prouver mon sérieux de vive voix. Respectueusement."
    }
  },
  technicien: {
    professionnel: {
      introduction: "Titulaire d'un diplôme technique, je souhaite vous soumettre ma candidature pour le poste de {poste} chez {entreprise}. Mon profil correspond parfaitement aux exigences de rigueur, de maintenance et de suivi opérationnel de vos installations.",
      corps: "Mon parcours m'a permis d'acquérir une expertise solide en diagnostic, résolution de pannes et gestion technique de systèmes, s'appuyant sur {competences}. Autonome et méthodique, je sais appliquer les procédures réglementaires et rédiger des rapports clairs pour fiabiliser l'ensemble des opérations.",
      conclusion: "Je me tiens à votre disposition pour un entretien afin de discuter des enjeux techniques de {entreprise} et de vous présenter mes références de vive voix. Veuillez agréer, Madame, Monsieur, l'expression de mes salutations distinguées."
    },
    dynamique: {
      introduction: "Technicien passionné et réactif, je candidate avec enthousiasme pour le poste de {poste} au sein de {entreprise}. Je suis prêt à intervenir rapidement pour garantir la performance maximale de vos systèmes.",
      corps: "J'aime résoudre les problèmes techniques complexes avec rapidité et précision. Spécialisé(e) en {competences}, je me distingue par mon esprit d'analyse et ma capacité à proposer des solutions innovantes face aux urgences techniques. Rejoindre {entreprise} représente un défi stimulant à la hauteur de mon énergie.",
      conclusion: "Discutons de vos besoins techniques ! Je suis prêt(e) pour un premier échange téléphonique ou physique quand vous le souhaitez. Très cordialement."
    },
    sincere: {
      introduction: "C'est avec une grande motivation professionnelle que je vous propose ma candidature en tant que {poste} chez {entreprise}. Je souhaite mettre ma rigueur technique au service d'une équipe soudée et de projets durables.",
      corps: "Pour moi, le métier de technicien exige une grande honnêteté intellectuelle et une recherche constante de qualité. Grâce à mes compétences techniques en {competences}, je m'engage à fournir un travail soigné, respectueux des normes, et à entretenir d'excellentes relations de collaboration au sein de {entreprise}.",
      conclusion: "Je vous remercie pour le temps accordé à l'étude de ma candidature et j'espère vous rencontrer bientôt pour faire plus ample connaissance. Avec toute ma considération."
    }
  },
  licence_bachelor: {
    professionnel: {
      introduction: "Titulaire d'un diplôme de niveau Bac+3, je vous adresse ma candidature pour le poste de {poste} au sein de {entreprise}. Mon profil polyvalent et structuré répond précisément aux attentes opérationnelles de votre structure.",
      corps: "Grâce à mes expériences précédentes, j'ai développé des compétences clés en {competences} et une solide méthodologie de travail. Autonome dans la gestion de mes dossiers, je sais coordonner des projets intermédiaires, analyser les indicateurs de performance et collaborer efficacement avec différents services internes.",
      conclusion: "Je reste à votre entière disposition pour un entretien afin de vous exposer mes motivations et d'échanger sur la valeur ajoutée de mon profil. Je vous prie d'agréer, Madame, Monsieur, mes respectueuses salutations."
    },
    dynamique: {
      introduction: "Diplômé(e) d'un Bachelor et motivé(e) par les défis opérationnels d'une structure en pleine croissance, je postule avec enthousiasme pour le poste de {poste} chez {entreprise} !",
      corps: "Mon parcours Bac+3 m'a appris à être agile, réactif(ve) et force de proposition. Maîtrisant {competences}, j'aime prendre des initiatives pour optimiser l'efficacité opérationnelle et la satisfaction client. Je souhaite mettre cette culture de la performance au service du développement de {entreprise}.",
      conclusion: "Fixons un rendez-vous ! Je suis disponible rapidement pour échanger sur la manière dont nous pourrons atteindre nos futurs objectifs communs. Bien cordialement."
    },
    sincere: {
      introduction: "C'est avec un vif intérêt et l'envie de m'engager sur le long terme que je postule au poste de {poste} chez {entreprise} après l'obtention de ma Licence.",
      corps: "Je cherche à donner une suite concrète et porteuse de sens à mes études en rejoignant une entreprise humaine et innovante comme {entreprise}. Mon apprentissage théorique de {competences} est complété par un excellent sens relationnel et une volonté sincère d'apporter ma contribution positive à votre collectif.",
      conclusion: "Je vous remercie chaleureusement pour l'intérêt que vous porterez à mon profil. J'espère avoir l'opportunité d'un entretien pour vous convaincre de ma sincérité. Bien à vous."
    }
  },
  master: {
    professionnel: {
      introduction: "Titulaire d'un diplôme de Master (Bac+5), je souhaite vous proposer ma candidature pour le poste de {poste} au sein de {entreprise}. Mon parcours universitaire m'a préparé(e) à assumer des missions d'analyse, de conseil et de gestion de projet d'envergure.",
      corps: "Mon cursus m'a permis d'acquérir une expertise théorique et stratégique approfondie, notamment en {competences}. J'ai appris à concevoir des plans d'action structurés, à piloter des budgets complexes et à manager des projets transversaux en toute autonomie. Je souhaite aujourd'hui mettre cette rigueur au service de {entreprise}.",
      conclusion: "Je me tiens à votre entière disposition pour un entretien afin de détailler mon parcours de formation et mes premières expériences professionnelles. Veuillez agréer, Madame, Monsieur, mes salutations distinguées."
    },
    dynamique: {
      introduction: "Diplômé(e) de Master à la recherche d'un rôle d'impact, je candidate pour le poste de {poste} chez {entreprise}. Ma vision globale et ma réactivité sont prêtes à servir vos ambitions de croissance.",
      corps: "Toujours orienté(e) vers l'innovation et les résultats concrets, je maîtrise {competences} et j'adore concevoir des solutions performantes pour relever des défis complexes. Mon leadership naturel et ma proactivité me permettent de mobiliser des équipes transverses et de maximiser la réussite des projets de {entreprise}.",
      conclusion: "Rencontrons-nous au plus vite pour poser les bases d'un partenariat performant ! Je reste à votre entière disposition pour convenir d'un rendez-vous. Sincèrement."
    },
    sincere: {
      introduction: "C'est avec une grande motivation et l'envie de donner du sens à mon diplôme de Master que je postule en tant que {poste} chez {entreprise}.",
      corps: "Mon parcours de Bac+5 m'a apporté des compétences avancées en {competences}, mais m'a surtout enseigné l'importance de l'éthique, de la collaboration et de l'écoute active dans les affaires. Je cherche à m'investir pleinement dans une entreprise comme {entreprise} dont je respecte profondément l'impact sociétal et l'excellence.",
      conclusion: "Je vous remercie pour votre attention bienveillante et me tiens disponible pour un entretien constructif de vive voix. Respectueusement."
    }
  },
  ingenieur: {
    professionnel: {
      introduction: "Ingénieur diplômé(e), je souhaite vous proposer ma candidature pour le poste de {poste} chez {entreprise}. Ma rigueur scientifique et ma méthodologie projet rigoureuse seront des atouts précieux pour vos développements.",
      corps: "Mon parcours d'ingénieur m'a formé(e) à analyser des systèmes technologiques complexes, à concevoir des architectures innovantes et à optimiser des processus industriels ou numériques autour de {competences}. Habitué(e) aux exigences de qualité, de coût et de délai, je sais piloter des projets complexes avec une rigueur absolue.",
      conclusion: "Je me tiens à votre disposition pour planifier un entretien afin de discuter des challenges d'ingénierie de {entreprise} et de la manière dont je peux y apporter des solutions structurées. Salutations distinguées."
    },
    dynamique: {
      introduction: "Ingénieur passionné(e) d'innovation et d'efficacité opérationnelle, je postule avec enthousiasme pour le poste de {poste} chez {entreprise} !",
      corps: "J'aime résoudre des équations complexes et concevoir des solutions technologiques de pointe. Maîtrisant {competences}, je m'épanouis dans les environnements agiles et hautement technologiques où la vitesse de développement et la robustesse du produit sont indispensables. J'ai hâte d'apporter cette culture de l'innovation à {entreprise}.",
      conclusion: "Prêt(e) à concevoir les technologies de demain à vos côtés ? Rencontrons-nous pour en parler de vive voix ! Cordialement."
    },
    sincere: {
      introduction: "C'est avec une démarche de rigueur et d'alignement avec mes valeurs d'excellence que je candidate au poste d'ingénieur {poste} au sein de {entreprise}.",
      corps: "Au-delà de mes compétences techniques pointues en {competences}, je suis convaincu(e) que la réussite d'un projet d'ingénierie repose sur la communication claire, le respect des normes éthiques et la cohésion d'équipe. Je cherche à m'investir sincèrement dans des projets durables et d'avenir chez {entreprise}.",
      conclusion: "Je serais ravi(e) de vous rencontrer pour partager notre vision technique et nos valeurs communes lors d'un entretien. Respectueusement."
    }
  },
  doctorant: {
    professionnel: {
      introduction: "Titulaire d'un Doctorat (Ph.D.), je pose ma candidature pour le poste de {poste} chez {entreprise}. Mon expertise en recherche avancée et en gestion de l'innovation sera un atout stratégique pour vos projets.",
      corps: "Mes travaux de thèse m'ont permis d'acquérir une rigueur d'analyse incomparable, une méthodologie scientifique stricte et une expertise de pointe en {competences}. Habitué(e) à concevoir des protocoles de recherche, rédiger des publications scientifiques et gérer des projets d'innovation de haut niveau, je souhaite apporter cette rigueur de pointe chez {entreprise}.",
      conclusion: "Je serais ravi(e) de vous présenter mes publications et de discuter des axes de recherche ou d'innovation de {entreprise} lors d'un prochain entretien. Veuillez agréer, Madame, Monsieur, mes salutations distinguées."
    },
    dynamique: {
      introduction: "Ph.D. passionné(e) par le transfert de technologies et la recherche industrielle, je postule avec enthousiasme au poste de {poste} chez {entreprise}.",
      corps: "Je combine la rigueur d'un chercheur à la réactivité d'un profil axé sur le business. Maîtrisant {competences}, je me spécialise dans la résolution de problèmes complexes et de rupture, en appliquant des méthodes d'analyse avancées. Je souhaite catalyser la recherche scientifique de {entreprise} pour lui donner un temps d'avance.",
      conclusion: "Rencontrons-nous pour aborder vos enjeux d'innovation de rupture ! Je me tiens disponible rapidement. Sincèrement."
    },
    sincere: {
      introduction: "C'est avec la volonté d'intégrer une équipe d'innovation de premier plan et de partager mes travaux de recherche que je sollicite le poste de {poste} au sein de {entreprise}.",
      corps: "Mes années d'études doctorales m'ont appris à faire preuve d'une grande persévérance face aux défis complexes. Spécialisé(e) en {competences}, je cherche à collaborer avec {entreprise} dans un esprit d'éthique scientifique, de curiosité permanente et d'excellence, afin de créer des solutions d'impact durable.",
      conclusion: "Je vous remercie pour l'opportunité d'examiner ma candidature de Ph.D. et espère pouvoir en échanger avec vous prochainement. Respectueusement."
    }
  }
};

// 18 combinations dictionary for Students & Pupils (Élèves / Étudiants)
const STUDENT_TEMPLATES: Record<ExperienceLevel, Record<ToneType, LetterTemplate>> = {
  main_doeuvre: {
    professionnel: {
      introduction: "Actuellement élève et désireux(se) d'apprendre un métier de terrain, je recherche un stage pratique de {poste} au sein de {entreprise}.",
      corps: "Sérieux(se) et motivé(e), je souhaite découvrir le fonctionnement de vos ateliers, chantiers ou points de vente et y apporter mon aide active. Mes connaissances de base en {competences} et ma volonté d'apprendre me permettront de m'intégrer rapidement et de respecter scrupuleusement vos règles de travail.",
      conclusion: "Je me tiens à votre disposition pour toute rencontre ou entretien afin de vous exprimer de vive voix mon sérieux. Salutations respectueuses."
    },
    dynamique: {
      introduction: "Super motivé(e) à l'idée d'intégrer vos équipes sur le terrain, je sollicite un stage actif de {poste} chez {entreprise} !",
      corps: "J'ai hâte de découvrir la réalité du métier et de prêter main-forte à vos collaborateurs. Grâce à mon dynamisme et mon intérêt pour {competences}, je serai un renfort actif pour vos opérations quotidiennes. Je suis courageux(se) et déterminé(e) à donner le meilleur de moi-même.",
      conclusion: "Je suis disponible pour un entretien immédiatement. Donnez-moi l'opportunité de vous prouver mon énergie ! À bientôt."
    },
    sincere: {
      introduction: "Je vous écris pour solliciter un stage de découverte de {poste} chez {entreprise}, car j'admire beaucoup la qualité de votre travail au quotidien.",
      corps: "En tant qu'élève volontaire, je souhaite faire mes premiers pas professionnels à vos côtés. Passionné(e) par {competences}, je désire apprendre les bons gestes techniques, comprendre les exigences du métier et me rendre utile au sein de votre équipe avec humilité.",
      conclusion: "Merci beaucoup pour l'attention portée à ma lettre de motivation. J'espoir sincèrement pouvoir vous rencontrer bientôt pour en parler. Bien cordialement."
    }
  },
  technicien: {
    professionnel: {
      introduction: "Actuellement en formation de technicien supérieur (Bac+2), je recherche un stage conventionné de {poste} au sein de {entreprise} pour valider mes compétences terrain.",
      corps: "Mes cours théoriques m'ont apporté des bases solides en {competences} que je souhaite appliquer à vos équipements et processus. Appréciant la rigueur de l'atelier ou du laboratoire, je serai un collaborateur attentif aux consignes et impatient de contribuer à vos opérations de maintenance ou de diagnostic.",
      conclusion: "Je serais ravi(e) d'échanger avec vous lors d'un entretien pour vous présenter mon programme d'études techniques. Salutations distinguées."
    },
    dynamique: {
      introduction: "Futur(e) technicien(ne) motivé(e), je postule pour un stage de {poste} chez {entreprise} afin d'apporter de l'énergie et des idées fraîches à vos équipes techniques !",
      corps: "Je suis passionné(e) par la technique, la résolution de pannes et l'innovation. En m'appuyant sur mes compétences en {competences}, j'ai hâte de participer à vos diagnostics de terrain. Ma curiosité technique et mon goût de l'action me permettront de me rendre rapidement utile.",
      conclusion: "Rencontrons-nous pour parler technique et performance opérationnelle ! Je me tiens à votre entière disposition. À bientôt."
    },
    sincere: {
      introduction: "Recherchant un stage formateur et exigeant au poste de {poste}, je me tourne vers {entreprise} dont le savoir-faire de pointe et la rigueur sont pour moi des modèles.",
      corps: "Je souhaite sincèrement apprendre mon futur métier de technicien auprès de professionnels expérimentés comme les vôtres. Motivé(e) par la maîtrise de {competences}, je m'engage à être attentif(ve), travailleur(se) et à respecter scrupuleusement l'éthique de votre entreprise.",
      conclusion: "Je vous remercie par avance pour cette opportunité d'apprentissage technique et me tiens disponible pour un entretien. Sincèrement."
    }
  },
  licence_bachelor: {
    professionnel: {
      introduction: "Actuellement en 3ème année de Licence ou Bachelor, je recherche un stage de fin d'études de 3 à 6 mois en tant que {poste} chez {entreprise}.",
      corps: "Ce stage s'inscrit au cœur de ma spécialisation en {competences}. Sérieux(se) et doté(e) d'un bon esprit de synthèse, je souhaite assister vos chargés de projet dans leurs missions quotidiennes tout en consolidant mes connaissances opérationnelles au sein de {entreprise}.",
      conclusion: "Je serais ravi(e) de convenir d'un entretien pour vous présenter mon projet universitaire de vive voix. Respectueuses salutations."
    },
    dynamique: {
      introduction: "Étudiant(e) en Bachelor, je recherche un stage rythmé et formateur de {poste} chez {entreprise} pour passer de la théorie à la pratique avec enthousiasme !",
      corps: "Je possède une solide maîtrise de {competences} et une forte envie de me confronter aux réalités du marché de l'emploi. Curieux(se), proactif(ve) et à l'aise dans le travail collectif, je saurai soutenir vos projets avec dynamisme et autonomie.",
      conclusion: "Je suis ultra motivé(e) et disponible immédiatement pour un premier contact téléphonique. Excellente journée à vous !"
    },
    sincere: {
      introduction: "Dans le cadre de ma Licence, je souhaite effectuer un stage de {poste} chez {entreprise} afin de vivre une expérience professionnelle authentique et enrichissante.",
      corps: "Attiré(e) par vos valeurs de partage et de rigueur, j'espère acquérir des bases méthodologiques solides à vos côtés. Mes travaux académiques sur {competences} m'ont préparé(e) à travailler avec méthode, et je serai honoré(e) de mettre cette énergie au service de vos équipes.",
      conclusion: "Je vous remercie pour le temps accordé à ma demande et espère de tout cœur pouvoir échanger avec vous lors d'un entretien. Sincèrement."
    }
  },
  master: {
    professionnel: {
      introduction: "Actuellement étudiant(e) en Master (Bac+5), je recherche un stage de fin d'études ou d'alternance comme {poste} au sein de {entreprise}.",
      corps: "Ce projet représente l'aboutissement de mon parcours académique d'excellence. Grâce à mes études approfondies et à l'apprentissage de {competences}, je suis capable de mener des analyses complexes et de prendre en charge des livrables de niveau professionnel pour soutenir {entreprise} dans sa croissance.",
      conclusion: "Je me tiens à votre entière disposition pour un entretien afin d'évaluer la pertinence de mon profil pour vos projets stratégiques. Veuillez agréer, Madame, Monsieur, mes salutations distinguées."
    },
    dynamique: {
      introduction: "Étudiant(e) en Master d'excellence, je recherche un stage à fort impact comme {poste} chez {entreprise} pour libérer mon plein potentiel opérationnel !",
      corps: "Je combine une vision stratégique globale à une grande réactivité d'exécution. Passionné(e) par {competences}, je souhaite relever des défis ambitieux à vos côtés et insuffler une dynamique de réussite dans vos équipes de pointe. Je suis autonome et force de proposition.",
      conclusion: "Discutons au plus vite de la manière dont je peux soutenir vos indicateurs de performance durant ce stage ! Très cordialement."
    },
    sincere: {
      introduction: "Pour mon projet professionnel de fin de Master, je sollicite l'opportunité de réaliser mon stage au poste de {poste} chez {entreprise}, une entreprise de référence absolue à mes yeux.",
      corps: "Je souhaite que ce stage final soit fondé sur un réel échange de compétences. Spécialisé(e) en {competences}, j'aspire à participer de manière éthique et rigoureuse au succès de vos équipes, tout en consolidant mes propres valeurs de leadership.",
      conclusion: "Je serais très honoré(e) de vous exposer mes aspirations professionnelles de vive voix lors d'un prochain entretien. Sincères salutations."
    }
  },
  ingenieur: {
    professionnel: {
      introduction: "Élève-ingénieur en dernière année de cursus, je recherche un projet de fin d'études (PFE) de 6 mois comme {poste} chez {entreprise}.",
      corps: "Ma formation m'a préparé(e) à appréhender des problématiques technologiques complexes et à structurer des solutions industrielles robustes. Spécialisé(e) en {competences}, je souhaite mener à bien des tâches de conception ou d'optimisation d'envergure pour {entreprise} durant ce stage.",
      conclusion: "Je me tiens à votre entière disposition pour vous présenter mon programme d'études d'ingénieur lors d'un entretien. Veuillez agréer mes respectueuses salutations."
    },
    dynamique: {
      introduction: "Futur(e) ingénieur(e) orienté(e) R&D et efficacité, je postule pour mon stage de fin d'études de {poste} chez {entreprise} !",
      corps: "Je veux relever des défis techniques stimulants et concevoir des solutions technologiques concrètes. Armé(e) d'une solide maîtrise théorique de {competences}, je suis déterminé(e) à travailler en mode agile, tester des hypothèses de pointe et collaborer activement au succès de vos projets industriels.",
      conclusion: "Discutons de vos besoins d'innovation technologique ! Je suis disponible pour fixer un entretien immédiatement. Cordialement."
    },
    sincere: {
      introduction: "Pour mon stage d'ingénieur de fin d'études, je recherche une opportunité de {poste} chez {entreprise} qui place l'innovation responsable et la qualité humaine au centre de ses priorités.",
      corps: "Je souhaite que mon premier grand jalon professionnel s'inscrive dans un cadre rigoureux et éthique. Grâce à mes connaissances avancées en {competences} et ma soif d'apprendre, je m'engage à assister vos équipes avec sérieux, humilité et implication totale.",
      conclusion: "Je vous remercie pour l'attention bienveillante portée à mon parcours académique et reste disponible pour un entretien constructif. Sincèrement."
    }
  },
  doctorant: {
    professionnel: {
      introduction: "Actuellement chercheur(se) ou doctorant(e), je sollicite un stage de recherche ou une opportunité d'études post-doctorales au poste de {poste} chez {entreprise}.",
      corps: "Mon cursus universitaire m'a orienté(e) vers la recherche appliquée et le développement technologique de haut niveau. En mobilisant mes compétences méthodologiques en {competences}, je souhaite mener à bien des analyses d'état de l'art approfondies et participer à vos innovations industrielles de pointe.",
      conclusion: "Je me tiens à votre entière disposition pour détailler mon projet de recherche doctoral lors d'un entretien de vive voix. Veuillez agréer mes salutations respectueuses."
    },
    dynamique: {
      introduction: "Doctorant(e) passionné(e) par le transfert de technologies vers l'industrie, je recherche un stage de recherche ou d'innovation comme {poste} chez {entreprise} !",
      corps: "Je souhaite allier la puissance théorique de mes travaux scientifiques à l'agilité opérationnelle de vos équipes. Spécialisé(e) en {competences}, je suis proactif(ve), extrêmement persévérant(e) et impatient(e) d'apporter ma contribution active à vos brevets ou livrables d'excellence.",
      conclusion: "Faisons avancer la science et l'innovation ensemble ! Je suis disponible pour fixer un entretien rapidement. À très bientôt."
    },
    sincere: {
      introduction: "Dans le cadre de mon projet de recherche doctoral, je sollicite un stage de recherche ou d'assistant {poste} chez {entreprise} afin de m'investir sur des problématiques concrètes et innovantes.",
      corps: "Je crois profondément que la recherche scientifique prend tout son sens lorsqu'elle répond à des besoins industriels réels. Animé(e) d'une passion sincère pour {competences}, je souhaite intégrer vos laboratoires ou services R&D pour apprendre, chercher et participer activement à vos solutions d'excellence.",
      conclusion: "Je vous remercie par avance pour l'attention accordée à ma demande de stage et reste entièrement disponible pour un entretien d'évaluation. Sincèrement."
    }
  }
};

export default function CoverLetterGeneratorView() {
  // Candidate personal details inputs (Prefilled with realistic defaults for outstanding UX)
  const [prenom, setPrenom] = useState("Jean");
  const [nom, setNom] = useState("Dupont");
  const [adresse, setAdresse] = useState("12 Rue de la Paix, 75001 Paris");
  const [telephone, setTelephone] = useState("06 12 34 56 78");
  const [email, setEmail] = useState("jean.dupont@email.com");

  // Letter configuration inputs
  const [candidatureType, setCandidatureType] = useState<"etudiant" | "professionnel">("professionnel");
  const [poste, setPoste] = useState("Développeur Web React");
  const [entreprise, setEntreprise] = useState("ZoneTalent");
  const [experience, setExperience] = useState<ExperienceLevel>("licence_bachelor");
  const [ton, setTon] = useState<ToneType>("professionnel");
  const [competences, setCompetences] = useState("React, Tailwind CSS, rigueur, travail d'équipe");

  const [generatedLetter, setGeneratedLetter] = useState<string>("");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Active accordion/FAQ state for SEO
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const letterRef = useRef<HTMLDivElement>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // Pre-generate default letter on mount for premium, instant-gratification user experience
  useEffect(() => {
    generateDefault();
  }, []);

  const generateDefault = () => {
    const templatesGroup = PROFESSIONAL_TEMPLATES;
    const template = templatesGroup["licence_bachelor"]["professionnel"];
    const defPoste = "Développeur Web React";
    const defEntreprise = "ZoneTalent";
    const defCompetences = "React, Tailwind CSS, rigueur, travail d'équipe";

    const replacePlaceholders = (text: string) => {
      return text
        .replace(/{poste}/g, defPoste)
        .replace(/{entreprise}/g, defEntreprise)
        .replace(/{competences}/g, defCompetences);
    };

    const intro = replacePlaceholders(template.introduction);
    const corps = replacePlaceholders(template.corps);
    const conclusion = replacePlaceholders(template.conclusion);

    const currentDate = new Date().toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });

    const bodyText = `À l'attention du Responsable du Recrutement
ZoneTalent

Fait le ${currentDate}

Objet : Candidature pour le poste de Développeur Web React

Madame, Monsieur,

${intro}

${corps}

${conclusion}

En vous remerciant pour votre considération, je vous prie d'agréer mes respectueuses salutations.

Jean Dupont`;

    setGeneratedLetter(bodyText);
  };

  // Handle manual generation button submit
  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!poste.trim()) {
      setError("Le poste ou la formation visé est requis.");
      return;
    }
    if (!entreprise.trim()) {
      setError("Le nom de l'entreprise ou de l'établissement est requis.");
      return;
    }

    setError(null);
    setIsGenerating(true);

    setTimeout(() => {
      // Pick template library based on chosen type
      const templatesGroup = candidatureType === "etudiant" ? STUDENT_TEMPLATES : PROFESSIONAL_TEMPLATES;
      const template = templatesGroup[experience][ton];
      const selectedCompetences = competences.trim() ? competences.trim() : "mes compétences clés";

      const replacePlaceholders = (text: string) => {
        return text
          .replace(/{poste}/g, poste.trim())
          .replace(/{entreprise}/g, entreprise.trim())
          .replace(/{competences}/g, selectedCompetences);
      };

      const intro = replacePlaceholders(template.introduction);
      const corps = replacePlaceholders(template.corps);
      const conclusion = replacePlaceholders(template.conclusion);

      const currentDate = new Date().toLocaleDateString("fr-FR", {
        year: "numeric",
        month: "long",
        day: "numeric"
      });

      const displayPrenom = prenom.trim() ? prenom.trim() : "[Prénom]";
      const displayNom = nom.trim() ? nom.trim() : "[Nom]";

      const bodyText = `À l'attention du Responsable du Recrutement
${entreprise.trim()}

Fait le ${currentDate}

Objet : Candidature pour le poste de ${poste.trim()}

Madame, Monsieur,

${intro}

${corps}

${conclusion}

En vous remerciant pour votre considération, je vous prie d'agréer mes respectueuses salutations.

${displayPrenom} ${displayNom}`;

      setGeneratedLetter(bodyText);
      setIsGenerating(false);
      triggerToast("Votre lettre de motivation a été générée avec succès !");
    }, 400);
  };

  // Build the complete combined letter text (header block + body block) for download and copy actions
  const getFullLetterText = () => {
    const displayPrenom = prenom.trim() ? prenom.trim() : "[Prénom]";
    const displayNom = nom.trim() ? nom.trim() : "[Nom]";
    const displayAdresse = adresse.trim() ? adresse.trim() : "[Adresse]";
    const displayTelephone = telephone.trim() ? telephone.trim() : "[Téléphone]";
    const displayEmail = email.trim() ? email.trim() : "[Email]";

    const headerBlock = `${displayPrenom} ${displayNom}\n${displayAdresse}\n${displayTelephone} | ${displayEmail}\n\n`;
    const bodyContent = letterRef.current?.innerText || generatedLetter || "";
    
    return headerBlock + bodyContent;
  };

  const handleCopy = () => {
    const textToCopy = getFullLetterText();
    if (!textToCopy) return;

    navigator.clipboard.writeText(textToCopy)
      .then(() => {
        triggerToast("Copié dans le presse-papiers !");
      })
      .catch(() => {
        triggerToast("Erreur lors de la copie.");
      });
  };

  const handleDownloadPDF = () => {
    const text = getFullLetterText();
    if (!text) return;

    try {
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });

      doc.setFont("Helvetica", "normal");
      doc.setFontSize(11);

      const pageHeight = doc.internal.pageSize.height;
      const margin = 20;
      const width = doc.internal.pageSize.width - margin * 2;

      // Split text into lines that fit within standard A4 bounds
      const lines = doc.splitTextToSize(text, width);
      let y = margin;

      lines.forEach((line: string) => {
        if (y + 6 > pageHeight - margin) {
          doc.addPage();
          y = margin;
        }
        doc.text(line, margin, y);
        y += 6;
      });

      const cleanPoste = poste.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const cleanCompany = entreprise.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      doc.save(`lettre-motivation-${cleanPoste}-${cleanCompany}.pdf`);
      triggerToast("Téléchargement du PDF démarré !");
    } catch (err) {
      console.error(err);
      triggerToast("Erreur lors de la création du PDF.");
    }
  };

  const handleReset = () => {
    setPrenom("");
    setNom("");
    setAdresse("");
    setTelephone("");
    setEmail("");
    setPoste("");
    setEntreprise("");
    setCompetences("");
    setExperience("licence_bachelor");
    setTon("professionnel");
    setGeneratedLetter("");
    setError(null);
  };

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  // Updated experience and degree level dropdown choices requested by the user
  const getExperienceOptions = () => {
    return [
      { value: "main_doeuvre", label: "Main-d'œuvre" },
      { value: "technicien", label: "Technicien" },
      { value: "licence_bachelor", label: "Licence / Bachelor" },
      { value: "master", label: "Master" },
      { value: "ingenieur", label: "Ingénieur" },
      { value: "doctorant", label: "Doctorant" }
    ];
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Page outil interactif — Mediavine Interstitial désactivé via balise Blacklist pour ne pas interrompre l'usage */}
      <div 
        className="mediavine-ad-exclude mv-ad-exclude no-ads mv-no-ads no-ad-zone" 
        data-mv-blacklist="true" 
        data-mv-interstitial="disabled" 
        aria-hidden="true" 
        style={{ display: "none" }} 
      />

      {/* Schema.org WebApplication structured data for outstanding SEO */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Générateur de Lettre de Motivation Gratuit - ZoneTalent",
          "description": "Créez une lettre de motivation personnalisée et professionnelle en ligne gratuitement pour stage, alternance, emploi (Main-d'œuvre, Technicien, Licence, Master, Ingénieur, Doctorant). Téléchargement PDF immédiat sans inscription.",
          "url": "https://zonetalent.net/generateur-lettre-motivation",
          "applicationCategory": "BusinessApplication",
          "operatingSystem": "All",
          "browserRequirements": "Requires JavaScript. Requires HTML5.",
          "offers": {
            "@type": "Offer",
            "price": "0.00",
            "priceCurrency": "EUR"
          }
        })}
      </script>

      {/* Schema.org FAQPage structured data for Google rich snippets */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Quels sont les niveaux d'études disponibles sur le générateur ?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Le générateur propose des lettres adaptées aux profils de Main-d'œuvre, Technicien, Licence/Bachelor, Master, Ingénieur, et Doctorant."
              }
            },
            {
              "@type": "Question",
              "name": "La lettre de motivation est-elle vraiment gratuite et modifiable ?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Oui, notre générateur est 100% gratuit et sans inscription. Le document généré est interactif et entièrement modifiable en ligne directement sur la feuille avant de la télécharger en format PDF."
              }
            }
          ]
        })}
      </script>
      
      {/* Dynamic Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-28 right-4 md:right-8 z-50 bg-slate-900 border border-slate-800 text-white py-3 px-5 rounded-xl shadow-xl flex items-center space-x-3 text-xs md:text-sm font-medium animate-bounce"
          >
            <CheckCircle className="w-5 h-5 text-orange-500" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Header Area - Highly SEO-Optimized */}
      <header className="text-center max-w-3xl mx-auto mb-10 space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-orange-50 border border-orange-200 text-orange-600 rounded-full text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
          <span>Générateur Gratuit • Conforme aux filtres ATS • PDF Haute Définition</span>
        </div>
        
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight font-display">
          Générateur de Lettre de Motivation Gratuit en Ligne
        </h1>
        
        <p className="text-sm sm:text-base text-slate-500 leading-relaxed font-sans max-w-2xl mx-auto">
          Rédigez instantanément une lettre de motivation professionnelle optimisée pour votre niveau : <strong>Main d'œuvre</strong>, <strong>Technicien</strong>, <strong>Licence / Bachelor</strong>, <strong>Master</strong>, <strong>Ingénieur</strong> ou <strong>Doctorat</strong>. Éditables en temps réel et prêtes à télécharger au format PDF.
        </p>
      </header>

      {/* MEDIAVINE AD SLOT: COVER LETTER TOP LEADERBOARD */}
      <div className="py-2 mb-6">
        <AdSlot
          id="mediavine-ad-coverletter-top"
          adUnit="zonetalent_coverletter_top"
          format="leaderboard"
          className="max-w-5xl mx-auto"
        />
      </div>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Form Section */}
        <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8 space-y-6 sidebar-content" id="cover-letter-form-sidebar">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-950 flex items-center space-x-2">
              <FileText className="w-5 h-5 text-orange-500" />
              <span>Paramètres de votre lettre</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">Remplissez vos coordonnées et l'objectif de la candidature</p>
          </div>

          <form onSubmit={handleGenerate} className="space-y-5">
            
            {/* Input Toggle: Candidature Type */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Type de lettre / Votre Profil
              </label>
              <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setCandidatureType("professionnel")}
                  className={`py-2 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                    candidatureType === "professionnel"
                      ? "bg-white text-orange-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <div className="flex items-center justify-center space-x-1.5">
                    <Briefcase className="w-4 h-4" />
                    <span>Candidat / Pro</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setCandidatureType("etudiant")}
                  className={`py-2 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                    candidatureType === "etudiant"
                      ? "bg-white text-orange-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <div className="flex items-center justify-center space-x-1.5">
                    <GraduationCap className="w-4 h-4" />
                    <span>Élève / Étudiant</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Candidate Coordinates Box (Prénom, Nom, etc.) */}
            <div className="bg-slate-50/80 border border-slate-200 rounded-xl p-4 space-y-3">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block border-b border-slate-200/60 pb-1">
                Vos Coordonnées (Affichées en haut)
              </span>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="prenom" className="text-[10px] font-semibold text-slate-500">Prénom</label>
                  <input
                    id="prenom"
                    type="text"
                    placeholder="Jean"
                    value={prenom}
                    onChange={(e) => setPrenom(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="nom" className="text-[10px] font-semibold text-slate-500">Nom</label>
                  <input
                    id="nom"
                    type="text"
                    placeholder="Dupont"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="adresse" className="text-[10px] font-semibold text-slate-500">Adresse</label>
                <input
                  id="adresse"
                  type="text"
                  placeholder="12 rue de la Paix, 75001 Paris"
                  value={adresse}
                  onChange={(e) => setAdresse(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-orange-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="telephone" className="text-[10px] font-semibold text-slate-500">Téléphone</label>
                  <input
                    id="telephone"
                    type="text"
                    placeholder="06 12 34 56 78"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="email" className="text-[10px] font-semibold text-slate-500">Email</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="jean.dupont@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Input: Poste visé */}
            <div className="space-y-2">
              <label htmlFor="poste" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Poste ou Formation ciblé <span className="text-red-500">*</span>
              </label>
              <input
                id="poste"
                type="text"
                placeholder={candidatureType === "etudiant" ? "Ex. Stage d'Assistant Marketing" : "Ex. Développeur Front-End React"}
                value={poste}
                onChange={(e) => setPoste(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
              />
            </div>

            {/* Input: Nom de l'entreprise */}
            <div className="space-y-2">
              <label htmlFor="entreprise" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Nom de l'entreprise ou Établissement <span className="text-red-500">*</span>
              </label>
              <input
                id="entreprise"
                type="text"
                placeholder="Ex. ZoneTalent"
                value={entreprise}
                onChange={(e) => setEntreprise(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
              />
            </div>

            {/* Select: Niveau d'expérience */}
            <div className="space-y-2">
              <label htmlFor="experience" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Niveau d'études / Expérience
              </label>
              <select
                id="experience"
                value={experience}
                onChange={(e) => setExperience(e.target.value as ExperienceLevel)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors cursor-pointer"
              >
                {getExperienceOptions().map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            {/* Select: Ton souhaité */}
            <div className="space-y-2">
              <label htmlFor="ton" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Ton de rédaction
              </label>
              <select
                id="ton"
                value={ton}
                onChange={(e) => setTon(e.target.value as ToneType)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors cursor-pointer"
              >
                <option value="professionnel">Professionnel &amp; Structuré</option>
                <option value="dynamique">Dynamique &amp; Enthousiaste</option>
                <option value="sincere">Sincère &amp; Authentique</option>
              </select>
            </div>

            {/* Input: Compétences clés */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label htmlFor="competences" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Compétences à valoriser
                </label>
                <span className="text-[10px] text-slate-400 font-medium">Optionnel</span>
              </div>
              <input
                id="competences"
                type="text"
                placeholder="Ex. Suite Adobe, esprit d'équipe, rigueur"
                value={competences}
                onChange={(e) => setCompetences(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
              />
              <p className="text-[10px] text-slate-400">Si laissé vide, nous adapterons le texte par défaut.</p>
            </div>

            {error && (
              <div className="flex items-start space-x-2 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs">
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isGenerating}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3.5 px-4 rounded-xl text-sm flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md hover:shadow-lg focus:outline-none"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Génération de votre lettre en cours...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Mettre à jour / Générer la lettre</span>
                </>
              )}
            </button>
          </form>
        </aside>

        {/* Right Column: Display / Result Section */}
        <article 
          className="lg:col-span-7 space-y-6 entry-content main-content" 
          id="cover-letter-article"
          data-ad-density="high"
          data-page-group="group-a"
        >
          <div className="space-y-5">
            {/* Editable Letter Visual Container (Stationery Paper Style) */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
              
              {/* Stationery Header Actions */}
              <div className="bg-slate-50 border-b border-slate-200 px-5 py-3.5 flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="text-xs font-semibold text-slate-600">Visualisation interactive (Modifiable)</span>
                </div>
                <div className="text-[10px] text-slate-400 bg-slate-200/60 px-2.5 py-1 rounded-full font-medium">
                  Modifiez directement le texte de la lettre ci-dessous
                </div>
              </div>

              {/* Letter content area (Stationery Style) */}
              <div className="p-6 sm:p-10 bg-white min-h-[550px] font-sans text-slate-800 text-sm leading-relaxed flex flex-col justify-start">
                
                {/* Real-time self-updating Header block matching [Prénom] [Nom] [Adresse] [Téléphone] | [Email] */}
                <div className="mb-6 font-semibold text-slate-800 space-y-1.5 text-left border-b border-slate-100 pb-5">
                  <div className="flex flex-wrap gap-2">
                    <input 
                      type="text" 
                      value={prenom} 
                      onChange={(e) => setPrenom(e.target.value)} 
                      placeholder="[Prénom]" 
                      className="font-bold border-b border-transparent hover:border-slate-300 focus:border-orange-500 outline-none transition-colors w-28 placeholder-slate-400"
                    />
                    <input 
                      type="text" 
                      value={nom} 
                      onChange={(e) => setNom(e.target.value)} 
                      placeholder="[Nom]" 
                      className="font-bold border-b border-transparent hover:border-slate-300 focus:border-orange-500 outline-none transition-colors w-28 placeholder-slate-400"
                    />
                  </div>
                  <div>
                    <input 
                      type="text" 
                      value={adresse} 
                      onChange={(e) => setAdresse(e.target.value)} 
                      placeholder="[Adresse]" 
                      className="w-full border-b border-transparent hover:border-slate-300 focus:border-orange-500 outline-none transition-colors placeholder-slate-400"
                    />
                  </div>
                  <div className="flex items-center space-x-2 text-slate-600 text-xs sm:text-sm flex-wrap">
                    <input 
                      type="text" 
                      value={telephone} 
                      onChange={(e) => setTelephone(e.target.value)} 
                      placeholder="[Téléphone]" 
                      className="border-b border-transparent hover:border-slate-300 focus:border-orange-500 outline-none transition-colors w-32 placeholder-slate-400"
                    />
                    <span className="text-slate-300">|</span>
                    <input 
                      type="email" 
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)} 
                      placeholder="[Email]" 
                      className="border-b border-transparent hover:border-slate-300 focus:border-orange-500 outline-none transition-colors w-48 placeholder-slate-400 text-slate-600"
                    />
                  </div>
                </div>

                {/* Rest of the letter (fully editable via ContentEditable) */}
                <div 
                  ref={letterRef}
                  contentEditable={true} 
                  suppressContentEditableWarning={true}
                  className="focus:outline-none focus:ring-0 select-text outline-none caret-orange-500 cursor-text whitespace-pre-line text-slate-800"
                >
                  {generatedLetter}
                </div>
              </div>
            </div>

            {/* Primary Action Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={handleCopy}
                className="flex items-center justify-center space-x-2 bg-slate-900 hover:bg-slate-950 text-white font-medium py-3 px-4 rounded-xl text-xs sm:text-sm cursor-pointer transition-all shadow-sm"
              >
                <Copy className="w-4 h-4" />
                <span>Copier le texte complet</span>
              </button>

              <button
                onClick={handleDownloadPDF}
                className="flex items-center justify-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-4 rounded-xl text-xs sm:text-sm cursor-pointer transition-all shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Télécharger en PDF</span>
              </button>

              <button
                onClick={handleReset}
                className="flex items-center justify-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 font-medium py-3 px-4 rounded-xl text-xs sm:text-sm cursor-pointer transition-all"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Nouvelle lettre</span>
              </button>
            </div>
          </div>
        </article>

      </main>

      {/* MEDIAVINE AD SLOT: COVER LETTER MID LEADERBOARD */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <AdSlot
          id="mediavine-ad-cover-letter-mid"
          adUnit="zonetalent_coverletter_mid"
          format="leaderboard"
          className="max-w-4xl mx-auto"
        />
      </div>

      {/* SEO & Advice FAQ accordion block below */}
      <article 
        className="mt-16 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-10 entry-content main-content" 
        id="cover-letter-faq-article"
        data-ad-density="low"
        data-page-group="group-b"
      >
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2 font-display">
          Guide de Rédaction &amp; FAQ de la Lettre de Motivation
        </h2>
        <p className="text-sm text-slate-500 mb-8 max-w-4xl font-sans">
          Découvrez nos conseils d'experts pour optimiser vos chances de recrutement en France. Que vous soyez élève à la recherche d'un stage ou d'une alternance de technicien ou d'ingénieur, ou un cadre expérimenté, suivez notre guide de rédaction.
        </p>

        <div className="space-y-4 max-w-5xl">
          
          {/* FAQ 1 */}
          <article className="border border-slate-200 rounded-xl bg-white overflow-hidden transition-all">
            <button 
              onClick={() => toggleFaq(1)}
              className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <span className="font-bold text-slate-800 text-sm sm:text-base">
                1. Quelle est la différence entre une lettre de motivation d'élève/étudiant et de professionnel ?
              </span>
              <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${activeFaq === 1 ? 'transform rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {activeFaq === 1 && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans border-t border-slate-100 pt-4 space-y-2"
                >
                  <p>
                    Une <strong>lettre de motivation pour élève ou étudiant</strong> (recherche de stage, alternance, candidature d'école) doit mettre l'accent sur votre <strong>potentiel de croissance</strong>, vos <strong>valeurs académiques</strong>, vos soft skills, et votre envie d'apprendre au contact des équipes de l'entreprise. Ne pas avoir d'expérience n'est pas un problème si vous montrez de la passion.
                  </p>
                  <p>
                    À l'inverse, une <strong>lettre de motivation professionnelle</strong> s'oriente vers la <strong>valeur ajoutée opérationnelle immédiate</strong>. Vous devez y illustrer votre track-record, l'autonomie sur vos compétences phares, et la façon dont votre expertise va aider l'employeur à résoudre ses défis concrets.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </article>

          {/* FAQ 2 */}
          <article className="border border-slate-200 rounded-xl bg-white overflow-hidden transition-all">
            <button 
              onClick={() => toggleFaq(2)}
              className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <span className="font-bold text-slate-800 text-sm sm:text-base">
                2. Comment valoriser ses compétences sans avoir d'expérience professionnelle ?
              </span>
              <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${activeFaq === 2 ? 'transform rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {activeFaq === 2 && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans border-t border-slate-100 pt-4"
                >
                  <p>
                    Pour un jeune diplômé ou un élève de collège/lycée, le plus efficace est de mettre en avant vos <strong>projets d'école</strong>, vos <strong>projets personnels</strong> (création de site, dessin, bricolage), vos <strong>activités associatives</strong> ou sportives. Expliquez comment les qualités requises dans le sport (esprit d'équipe, discipline) ou dans les projets scolaires (gestion du temps, autonomie) s'appliquent directement au poste visé.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </article>

          {/* FAQ 3 */}
          <article className="border border-slate-200 rounded-xl bg-white overflow-hidden transition-all">
            <button 
              onClick={() => toggleFaq(3)}
              className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <span className="font-bold text-slate-800 text-sm sm:text-base">
                3. Pourquoi est-il crucial d'adapter le ton de sa lettre de motivation ?
              </span>
              <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${activeFaq === 3 ? 'transform rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {activeFaq === 3 && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans border-t border-slate-100 pt-4 space-y-2"
                >
                  <p>
                    Toutes les entreprises n'ont pas la même culture interne :
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li><strong>Professionnel &amp; Structuré</strong> : Idéal pour les grands groupes, l'administration, la banque ou le droit, où le respect absolu des conventions est attendu.</li>
                    <li><strong>Dynamique &amp; Enthousiaste</strong> : Conseillé pour les startups, les agences de communication ou les secteurs créatifs pour prouver votre proactivité.</li>
                    <li><strong>Sincère &amp; Authentique</strong> : Idéal pour les associations, les entreprises familiales ou les secteurs centrés sur l'humain (médico-social, éducation).</li>
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </article>

          {/* FAQ 4 */}
          <article className="border border-slate-200 rounded-xl bg-white overflow-hidden transition-all">
            <button 
              onClick={() => toggleFaq(4)}
              className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <span className="font-bold text-slate-800 text-sm sm:text-base">
                4. Est-il possible de modifier le texte après la génération ?
              </span>
              <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${activeFaq === 4 ? 'transform rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {activeFaq === 4 && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans border-t border-slate-100 pt-4"
                >
                  <p>
                    <strong>Oui, absolument !</strong> La zone de texte générée possède l'attribut <code>contenteditable="true"</code>, ce qui signifie que vous pouvez double-cliquer ou cliquer n'importe où dans le document pour ajouter, supprimer ou modifier des phrases. Une fois vos corrections terminées, le bouton "Copier" et l'export "Télécharger en PDF" prendront automatiquement en compte vos modifications !
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </article>

        </div>
      </article>

      {/* COMPREHENSIVE EDITORIAL COVER LETTER GUIDE & FAQ (>1400 words, high text/HTML ratio) */}
      <section 
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-10 shadow-sm"
        dangerouslySetInnerHTML={{ __html: COVER_LETTER_EDITORIAL_HTML }}
      />

      {/* MEDIAVINE AD SLOT: COVER LETTER BOTTOM */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <AdSlot
          id="mediavine-ad-cover-letter-bottom"
          adUnit="zonetalent_coverletter_bottom"
          format="incontent"
          className="max-w-4xl mx-auto"
        />
      </div>

      {/* Trust & Safety highlights */}
      <footer className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-orange-50/40 border border-orange-100 p-5 rounded-2xl flex items-start space-x-3">
          <CheckCircle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Garantie 100% Client-Side</h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Vos informations privées ne transitent par aucun serveur externe. La génération et la conversion PDF s'effectuent localement dans votre propre navigateur de manière sécurisée.
            </p>
          </div>
        </div>
        <div className="bg-orange-50/40 border border-orange-100 p-5 rounded-2xl flex items-start space-x-3">
          <CheckCircle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Prêt pour les robots ATS</h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Nos templates sont conçus avec une syntaxe claire pour passer avec succès les filtres des logiciels ATS de recrutement d'aujourd'hui.
            </p>
          </div>
        </div>
        <div className="bg-orange-50/40 border border-orange-100 p-5 rounded-2xl flex items-start space-x-3">
          <CheckCircle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Format PDF Standard A4</h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              L'exportation jsPDF est formatée aux dimensions officielles A4 françaises, assurant une impression ou un envoi par e-mail sans perte de qualité.
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
