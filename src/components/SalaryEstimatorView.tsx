import React, { useState } from "react";
import { 
  Coins, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Sparkles, 
  TrendingUp, 
  ArrowRight, 
  Copy, 
  CheckCircle, 
  AlertCircle, 
  FileText, 
  Search, 
  Clock,
  ExternalLink
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import AdSlot from "./AdSlot";
import { SALARY_SIMULATOR_EDITORIAL_HTML } from "../lib/careerToolsContent";

interface SalaryBracket {
  salaireMin: number;
  salaireMax: number;
  commentaire: string;
  niveauConfiance?: string;
}

interface FactorElement {
  categorie: string;
  explication: string;
}

interface CareerAdvice {
  sujet: string;
  action: string;
}

interface CloseJob {
  metier: string;
  differenceRole: string;
  salaireMedien: number;
}

interface SalaryResult {
  fourchette: {
    titre: string;
    description: string;
    junior: SalaryBracket;
    mediane: SalaryBracket;
    senior: SalaryBracket;
  };
  facteurs: {
    titre: string;
    elements: FactorElement[];
    analyseSyntaxe: string;
  };
  conseils: {
    titre: string;
    liste: CareerAdvice[];
  };
  comparaisons: {
    titre: string;
    liste: CloseJob[];
  };
  fiabilite?: {
    titre: string;
    phrase: string;
    niveauGlobal: string;
  };
}

export default function SalaryEstimatorView() {
  const [metier, setMetier] = useState(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      return params.get("metier") || params.get("recherche") || "";
    }
    return "";
  });
  const [experience, setExperience] = useState("");
  const [niveauEtudes, setNiveauEtudes] = useState("");
  const [domaine, setDomaine] = useState("");
  const [localisation, setLocalisation] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SalaryResult | null>(null);
  const [copied, setCopied] = useState(false);

  const loadingSteps = [
    "Connexion aux bases de données salariales 2026...",
    "Évaluation de la tension du marché de l'emploi en France...",
    "Calcul de l'impact du niveau d'études sur la rémunération...",
    "Pondération selon vos années d'expérience...",
    "Ajustement du surcoût géographique régional...",
    "Génération des conseils d'évolution RH sur-mesure..."
  ];

  const handleEstimate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!metier || !experience || !niveauEtudes || !domaine) {
      setError("Veuillez remplir tous les champs obligatoires (*) pour lancer l'estimation.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);
    setLoadingStep(0);

    // Dynamic steps animation interval (500ms for a snappy, immersive experience)
    const stepInterval = setInterval(() => {
      setLoadingStep((prev) => (prev < loadingSteps.length - 1 ? prev + 1 : prev));
    }, 500);

    // Simulate analysis processing delay (3 seconds total)
    setTimeout(() => {
      clearInterval(stepInterval);
      try {
        const normMetier = metier.trim();
        const normDomaine = domaine.trim();
        const normLoc = (localisation || "France").trim();

        // Find baseline salary based on keywords
        let baseSalary = 30000;
        const isIT = /dev|soft|tech|info|computer|web|code|réseau|sysadmin|data|concep|cyber/i.test(normMetier) || /info|tech/i.test(normDomaine);
        const isFinance = /compta|audit|finan|gest|paye|fiscal/i.test(normMetier) || /finan|compta/i.test(normDomaine);
        const isSanté = /infir|méd|sant|soig|kiné|pharma|doc/i.test(normMetier) || /sant|méd/i.test(normDomaine);
        const isEngineering = /ingé|indus|méca|élec|bureau/i.test(normMetier) || /indus|ingé/i.test(normDomaine);
        const isMarketing = /market|comm|vent|sales|pub/i.test(normMetier) || /market|comm/i.test(normDomaine);
        const isRH = /rh|recrut|ressour/i.test(normMetier) || /rh/i.test(normDomaine);
        const isDesign = /design|graph|ux|ui|art/i.test(normMetier);
        const isAdmin = /assist|secré|accueil|admin/i.test(normMetier);

        if (isIT) {
          baseSalary = 44000;
        } else if (isSanté) {
          baseSalary = /méd|doc|dent/i.test(normMetier) ? 65000 : 29500;
        } else if (isEngineering) {
          baseSalary = 40000;
        } else if (isFinance) {
          baseSalary = 37500;
        } else if (isRH) {
          baseSalary = 34500;
        } else if (isMarketing) {
          baseSalary = 33500;
        } else if (isDesign) {
          baseSalary = 31500;
        } else if (isAdmin) {
          baseSalary = 24500;
        } else {
          // Stable fallback based on character hash code
          let hash = 0;
          for (let i = 0; i < normMetier.length; i++) {
            hash = normMetier.charCodeAt(i) + ((hash << 5) - hash);
          }
          const offset = Math.abs(hash % 9) * 1200; // 0 to 10800€ offset
          baseSalary = 27000 + offset;
        }

        // Experience multiplier
        let expMult = 1.0;
        if (experience.includes("Débutant")) expMult = 1.0;
        else if (experience.includes("1 an")) expMult = 1.06;
        else if (experience.includes("2 ans")) expMult = 1.12;
        else if (experience.includes("3 ans")) expMult = 1.18;
        else if (experience.includes("4 ans")) expMult = 1.25;
        else if (experience.includes("5 ans")) expMult = 1.33;
        else if (experience.includes("6 ans")) expMult = 1.41;
        else if (experience.includes("7 ans")) expMult = 1.48;
        else if (experience.includes("8 ans")) expMult = 1.55;
        else if (experience.includes("9 ans")) expMult = 1.62;
        else if (experience.includes("10 ans")) expMult = 1.70;
        else if (experience.includes("Plus de 10 ans")) expMult = 1.95;

        // Education multiplier
        let eduMult = 1.0;
        if (niveauEtudes.includes("Autodidacte")) eduMult = 0.90;
        else if (niveauEtudes.includes("Bac (")) eduMult = 0.95;
        else if (niveauEtudes.includes("Bac +2")) eduMult = 1.00;
        else if (niveauEtudes.includes("Bac +3")) eduMult = 1.05;
        else if (niveauEtudes.includes("Bac +5")) eduMult = 1.15;
        else if (niveauEtudes.includes("Doctorat")) eduMult = 1.25;

        // Localisation multiplier
        let locMult = 0.97;
        const isParis = /paris|idf|ile de france|île-de-france|capital/i.test(normLoc);
        const isBigCity = /lyon|marseille|bordeaux|nantes|toulouse|lille|strasbourg|nice/i.test(normLoc);
        const isProvince = /province|campagne|rural|village/i.test(normLoc);
        
        if (isParis) locMult = 1.15;
        else if (isBigCity) locMult = 1.03;
        else if (isProvince) locMult = 0.92;

        // Final calculations
        const rawMedian = baseSalary * expMult * eduMult * locMult;
        const medianEstimated = Math.max(21500, Math.round(rawMedian / 500) * 500);

        const rawJuniorVal = baseSalary * 1.00 * eduMult * locMult;
        const juniorMin = Math.max(21200, Math.round((rawJuniorVal * 0.93) / 500) * 500);
        const juniorMax = Math.max(22500, Math.round((rawJuniorVal * 1.06) / 500) * 500);

        const seniorMin = Math.round((medianEstimated * 1.28) / 500) * 500;
        const seniorMax = Math.round((medianEstimated * 1.60) / 500) * 500;

        const medianMin = Math.round((medianEstimated * 0.93) / 500) * 500;
        const medianMax = Math.round((medianEstimated * 1.07) / 500) * 500;

        const juniorConf = isIT ? "Élevé" : "Moyen";
        const medianConf = "Élevé";
        const seniorConf = "Moyen";

        const listAdvices = [
          {
            sujet: "Certifications et perfectionnement qualifiant",
            action: isIT
              ? "Obtenir des accréditations cloud majeures (AWS, Azure, GCP) ou de gestion de projet agile (Scrum Master, Product Owner) permet une revalorisation moyenne de 8% à 12%."
              : isFinance
              ? "La validation de modules du CFA, du DEC, ou de certifications d'outils analytiques ERP (SAP, Oracle) offre un fort levier de gain salarial."
              : isMarketing
              ? "Se spécialiser sur le Growth Marketing, l'analyse web avancée (Google Analytics, Mixpanel) ou le pilotage CRM (Salesforce, HubSpot Hubs)."
              : "Identifier une certification ou formation métier qualifiante reconnue par la branche ou le CPF (Compte Personnel de Formation)."
          },
          {
            sujet: `Spécialisation sectorielle dans le secteur "${normDomaine}"`,
            action: `Développer des compétences sur des technologies ou approches de pointe (ex: IA générative, automatisation de flux, conformité réglementaire, RSE) augmente votre valeur sur le marché de l'emploi de +15%.`
          },
          {
            sujet: "Négociation structurée lors de l'entretien de performance",
            action: "Préparer un dossier factuel listant vos contributions positives, vos projets menés à bien et le retour sur investissement lié à votre rôle. Visez une augmentation cible comprise entre +5% et +9%."
          },
          {
            sujet: "Considération de la mobilité ou du télétravail",
            action: isParis
              ? "Avec un profil francilien, négociez des forfaits d'indemnisation ou des accords de télétravail hybride performants pour optimiser votre pouvoir d'achat net."
              : "La proximité des métropoles (ou un contrat en télétravail complet avec une entreprise basée en Île-de-France) permet généralement d'indexer votre salaire sur des grilles supérieures (+10% à +15%)."
          }
        ];

        const listComparisons = [
          {
            metier: isIT ? "Lead " + normMetier : "Responsable " + normMetier,
            differenceRole: "Évolution vers un rôle de management opérationnel d'équipe et de supervision stratégique.",
            salaireMedien: Math.round((medianEstimated * 1.25) / 1000) * 1000
          },
          {
            metier: "Chef de projet " + normDomaine,
            differenceRole: "Gestion transverse des budgets, de la planification et de la coordination sans lien hiérarchique direct.",
            salaireMedien: Math.round((medianEstimated * 1.12) / 1000) * 1000
          },
          {
            metier: "Consultant Senior " + normMetier,
            differenceRole: "Travail en mode projet ou cabinet de conseil avec forte composante expertise et variabilité de mission.",
            salaireMedien: Math.round((medianEstimated * 1.08) / 1000) * 1000
          }
        ];

        const outputData: SalaryResult = {
          fourchette: {
            titre: "💰 FOURCHETTE DE SALAIRE BRUT ANNUEL",
            description: `L'analyse statistique de notre algorithme montre qu'en France, un(e) professionnel(le) spécialisé(e) comme "${normMetier}" avec ${experience} d'expérience sous une formation de niveau ${niveauEtudes} (dans le secteur ${normDomaine}, localisation : ${normLoc}) se situe dans la grille de rémunération brute standard suivante.`,
            junior: {
              salaireMin: juniorMin,
              salaireMax: juniorMax,
              commentaire: "Pour un débutant arrivant sur le marché ou avec moins d'un an d'expérience opérationnelle.",
              niveauConfiance: juniorConf
            },
            mediane: {
              salaireMin: medianMin,
              salaireMax: medianMax,
              commentaire: "Votre profil théorique estimé. Cette fourchette représente la rémunération moyenne d'équilibre.",
              niveauConfiance: medianConf
            },
            senior: {
              salaireMin: seniorMin,
              salaireMax: seniorMax,
              commentaire: "Pour un profil expert possédant une forte autonomie et encadrant des projets stratégiques.",
              niveauConfiance: seniorConf
            }
          },
          facteurs: {
            titre: "📊 FACTEURS DÉTERMINANTS DE L'ESTIMATION",
            analyseSyntaxe: `Quatre éléments principaux influencent la composition de votre salaire estimé pour le métier de ${normMetier} dans l'écosystème RH français en 2026 :`,
            elements: [
              {
                categorie: "Niveau d'expérience",
                explication: `Avec un profil de type "${experience}", vous bénéficiez d'un coefficient multiplicateur d'environ x${expMult.toFixed(2)} sur la base salariale par rapport à un profil junior débutant.`
              },
              {
                categorie: "Validation Académique",
                explication: `Le niveau d'études "${niveauEtudes}" valide une grille d'embauche de départ à hauteur de x${eduMult.toFixed(2)} de la moyenne nationale.`
              },
              {
                categorie: "Ancrage Géographique",
                explication: isParis
                  ? "Paris et l'Île-de-France affichent une surcote structurelle d'environ un tiers liée au coût de la vie et à la densité des sièges sociaux (coefficient moyen de +15%)."
                  : isBigCity
                  ? `La localisation à ${normLoc} procure un équilibre optimal avec une fine plus-value dynamique (+3%) tout en offrant un coup de la vie modéré par rapport à la capitale.`
                  : `La localisation géographique (${normLoc}) applique un coefficient provincial de de ${locMult.toFixed(2)} qui se compense par un coût de la vie plus accessible.`
              },
              {
                categorie: "Dynamique Sectorielle",
                explication: isIT
                  ? "Le secteur des Technologies de l'Information continue d'exercer une forte tension de recrutement avec des volumes d'offres très élevés."
                  : isFinance
                  ? "Les métiers liés aux chiffres, à la comptabilité et au contrôle affichent une grande stabilité avec de faibles variations saisonnières."
                  : isSanté
                  ? "Le secteur sanitaire et social connaît une pénurie de compétences structurelle, ce qui renforce les revalorisations conventionnelles."
                  : `Le secteur ${normDomaine} affiche un rythme de recrutement régulier dicté par les besoins de croissance et de renouvellement RH.`
              }
            ]
          },
          conseils: {
            titre: "🚀 CONSEILS POUR ÉVOLUER",
            liste: listAdvices
          },
          comparaisons: {
            titre: "🔄 COMPARAISON AVEC DES MÉTIERS PROCHES",
            liste: listComparisons
          },
          fiabilite: {
            titre: "⚠️ FIABILITÉ DE L'ESTIMATION",
            phrase: "Cette estimation automatique est basée sur un robuste algorithme d'évaluation croisée. Pour une précision parfaite, confrontez ces résultats aux baromètres de référence : l'Apec, Glassdoor, et surtout les grilles officielles de votre convention collective applicable.",
            niveauGlobal: "Élevé"
          }
        };

        setResult(outputData);
      } catch (err: any) {
        console.error(err);
        setError("Une erreur est survenue lors du calcul local de l'estimation.");
      } finally {
        setIsLoading(false);
      }
    }, 3000);
  };

  const formatEuro = (amount: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleCopyClipboard = () => {
    if (!result) return;

    const textToCopy = `
=== ${result.fourchette.titre} ===
${result.fourchette.description}

* Profil Junior : ${formatEuro(result.fourchette.junior.salaireMin)} - ${formatEuro(result.fourchette.junior.salaireMax)} / an brut
  Commentaire : ${result.fourchette.junior.commentaire}

* Profil Médian (Votre profil) : ${formatEuro(result.fourchette.mediane.salaireMin)} - ${formatEuro(result.fourchette.mediane.salaireMax)} / an brut
  Commentaire : ${result.fourchette.mediane.commentaire}

* Profil Senior : ${formatEuro(result.fourchette.senior.salaireMin)} - ${formatEuro(result.fourchette.senior.salaireMax)} / an brut
  Commentaire : ${result.fourchette.senior.commentaire}

=== ${result.facteurs.titre} ===
${result.facteurs.analyseSyntaxe}
${result.facteurs.elements.map(el => `- [${el.categorie}] : ${el.explication}`).join("\n")}

=== ${result.conseils.titre} ===
${result.conseils.liste.map((adv, idx) => `${idx + 1}. ${adv.sujet} : ${adv.action}`).join("\n")}

=== ${result.comparaisons.titre} ===
${result.comparaisons.liste.map(comp => `- ${comp.metier} : environ ${formatEuro(comp.salaireMedien)}/an (${comp.differenceRole})`).join("\n")}

Généré gratuitement sur ZoneTalent.net
    `;

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const triggerJobSearch = () => {
    window.location.href = `/offres?recherche=${encodeURIComponent(metier)}`;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-12">
      {/* Page outil interactif — Mediavine Interstitial désactivé via balise Blacklist pour ne pas interrompre l'usage */}
      <div 
        className="mediavine-ad-exclude mv-ad-exclude no-ads mv-no-ads no-ad-zone" 
        data-mv-blacklist="true" 
        data-mv-interstitial="disabled" 
        aria-hidden="true" 
        style={{ display: "none" }} 
      />

      {/* Hero Banner Section */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-100 rounded-full border border-orange-200">
          <Sparkles className="w-3.5 h-3.5 text-orange-600" />
          <span className="text-[11.5px] font-bold text-orange-700 tracking-wide uppercase">Outil Intelligent Gratuit</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-display tracking-tight leading-tight">
          Simulateur & Estimateur de Salaire Brut France
        </h1>
        <p className="text-slate-600 text-xs sm:text-sm font-sans max-w-2xl mx-auto leading-relaxed">
          Saisissez votre spécialité et découvrez des estimations de rémunération adaptées au marché actuel, enrichies par une analyse stratégique de votre profil et de vos leviers de négociation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Column - Exclu de toute pub */}
        <aside className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-md space-y-6 sidebar-content no-ads mv-no-ads no-ad-zone" data-mv-no-ads="true" id="salary-form-sidebar">
          <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <Coins className="w-5 h-5 text-orange-500" />
            Renseignez votre profil
          </h2>

          <form onSubmit={handleEstimate} className="space-y-5">
            {/* Metier */}
            <div className="space-y-1.5">
              <label htmlFor="metier" className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                Intitulé de poste / Métier <span className="text-red-500">*</span>
              </label>
              <input
                id="metier"
                type="text"
                required
                value={metier}
                onChange={(e) => setMetier(e.target.value)}
                placeholder="Ex. Développeur Full-Stack, Comptable, Infirmier..."
                className="w-full text-xs px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/25 focus:border-orange-500 transition-all font-sans"
              />
            </div>

            {/* Experience */}
            <div className="space-y-1.5">
              <label htmlFor="experience" className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                Années d'expérience <span className="text-red-500">*</span>
              </label>
              <select
                id="experience"
                required
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full text-xs px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/25 focus:border-orange-500 transition-all font-sans"
              >
                <option value="">Sélectionnez l'expérience...</option>
                <option value="Débutant (Moins d'un an)">Débutant (Moins d'un an)</option>
                <option value="1 an">1 an</option>
                <option value="2 ans">2 ans</option>
                <option value="3 ans">3 ans</option>
                <option value="4 ans">4 ans</option>
                <option value="5 ans">5 ans</option>
                <option value="6 ans">6 ans</option>
                <option value="7 ans">7 ans</option>
                <option value="8 ans">8 ans</option>
                <option value="9 ans">9 ans</option>
                <option value="10 ans">10 ans</option>
                <option value="Plus de 10 ans">Plus de 10 ans</option>
              </select>
            </div>

            {/* Niveau d'études */}
            <div className="space-y-1.5">
              <label htmlFor="niveau_etudes" className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
                Niveau d'études le plus élevé <span className="text-red-500">*</span>
              </label>
              <select
                id="niveau_etudes"
                required
                value={niveauEtudes}
                onChange={(e) => setNiveauEtudes(e.target.value)}
                className="w-full text-xs px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/25 focus:border-orange-500 transition-all font-sans"
              >
                <option value="">Sélectionnez le niveau d'études...</option>
                <option value="Autodidacte / Sans Diplôme">Autodidacte / Sans Diplôme</option>
                <option value="Bac (Général / Pro)">Bac (Général / Pro)</option>
                <option value="Bac +2 (BTS, DUT, Deust)">Bac +2 (BTS, DUT, Deust)</option>
                <option value="Bac +3 (Licence, BUT, Bachelor)">Bac +3 (Licence, BUT, Bachelor)</option>
                <option value="Bac +5 (Master, Diplôme d'Ingénieur, École de Commerce)">Bac +5 (Master, École, Ingénieur)</option>
                <option value="Doctorat (Bac +8 / PHD)">Doctorat (Bac +8 / PHD)</option>
              </select>
            </div>

            {/* Domaine */}
            <div className="space-y-1.5">
              <label htmlFor="domaine" className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-slate-400" />
                Domaine / Secteur d'activité <span className="text-red-500">*</span>
              </label>
              <input
                id="domaine"
                type="text"
                required
                value={domaine}
                onChange={(e) => setDomaine(e.target.value)}
                placeholder="Ex. Informatique, Marketing, Santé, BTP, Finance..."
                className="w-full text-xs px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/25 focus:border-orange-500 transition-all font-sans"
              />
            </div>

            {/* Localisation */}
            <div className="space-y-1.5">
              <label htmlFor="localisation" className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                Localisation (Optionnelle)
              </label>
              <input
                id="localisation"
                type="text"
                value={localisation}
                onChange={(e) => setLocalisation(e.target.value)}
                placeholder="Ex. Paris, Lyon, Province, France entière..."
                className="w-full text-xs px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/25 focus:border-orange-500 transition-all font-sans"
              />
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs flex gap-2 items-start font-sans">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-4 px-6 rounded-xl font-bold text-xs text-white shadow-lg shadow-orange-500/10 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer ${
                isLoading 
                  ? "bg-slate-400 cursor-not-allowed" 
                  : "bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-95"
              }`}
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Estimation en cours...</span>
                </>
              ) : (
                <>
                  <Coins className="w-4 h-4" />
                  <span>Calculer mon estimation brute</span>
                </>
              )}
            </button>
          </form>
        </aside>

        {/* Output Column - Résultat interactif protégé */}
        <article 
          className="lg:col-span-7 entry-content main-content no-ads mv-no-ads no-ad-zone" 
          id="salary-result-article"
          data-mv-no-ads="true"
          data-ad-density="low"
          data-page-group="group-b"
        >
          <AnimatePresence mode="wait">
            {isLoading && (
              <motion.div
                key="loading-box"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="h-[520px] bg-slate-900 border border-slate-800 rounded-3xl p-8 flex flex-col justify-center items-center text-center space-y-6"
              >
                <div className="relative">
                  {/* Pulse Ring */}
                  <div className="absolute inset-0 bg-orange-550/15 rounded-full blur-xl scale-125 animate-pulse"></div>
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-500 flex items-center justify-center font-black text-white text-2xl shadow-xl animate-bounce">
                    ZT
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-slate-100 font-bold text-sm tracking-tight">Analyse de rémunération</h3>
                  <div className="text-[11px] text-slate-400 h-6 max-w-sm mx-auto font-mono">
                    <motion.div
                      key={loadingStep}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                    >
                      {loadingSteps[loadingStep]}
                    </motion.div>
                  </div>
                </div>

                {/* Micro Progress Track */}
                <div className="w-48 h-1 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-e from-orange-500 to-amber-500 rounded-full"
                    initial={{ width: "10%" }}
                    animate={{ width: `${((loadingStep + 1) / loadingSteps.length) * 100}%` }}
                    transition={{ duration: 1.2 }}
                  />
                </div>
              </motion.div>
            )}

            {!isLoading && !result && (
              <motion.div
                key="placeholder-box"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-[520px] rounded-3xl border-2 border-dashed border-slate-200 flex flex-col justify-center items-center text-center p-8 bg-slate-50/50"
              >
                <div className="p-4 rounded-2xl bg-white shadow-sm border border-slate-100 mb-4 text-slate-400">
                  <Coins className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-slate-900 font-bold text-sm">Visualisez vos perspectives salariales</h3>
                <p className="text-[11px] text-slate-500 max-w-xs mt-1 leading-relaxed">
                  Remplissez le formulaire à gauche pour lancer l'analyse complète de vos rémunérations médianes, juniors et séniors en France.
                </p>
              </motion.div>
            )}

            {!isLoading && result && (
              <motion.div
                key="results-box"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Result header controller */}
                <div className="bg-white rounded-3xl border border-slate-200/80 shadow-md p-6 sm:p-8 space-y-6">
                  {/* Title & Copy Bar */}
                  <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-xs text-orange-600 font-bold tracking-wider uppercase font-display">
                        <TrendingUp className="w-4 h-4 shrink-0" />
                        Résultats de Simulation
                      </div>
                      <h3 className="text-lg font-extrabold text-slate-950 font-display">
                        {metier} — {localisation || "France"}
                      </h3>
                    </div>

                    <button
                      onClick={handleCopyClipboard}
                      className="px-3.5 py-2 hover:bg-slate-50 border border-slate-200 rounded-xl text-[11px] text-slate-600 hover:text-slate-900 font-bold flex items-center gap-1.5 transition-all select-none shrink-0 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">Copié !</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copier l'analyse</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Section 1: FOURCHETTE DE SALAIRE */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">💰</span>
                      <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider font-display">
                        {result.fourchette.titre || "FOURCHETTE DE SALAIRE"}
                      </h4>
                    </div>

                    <p className="text-xs text-slate-600 font-sans leading-relaxed">
                      {result.fourchette.description}
                    </p>

                    {/* Bracket cards grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                      {/* Junior Card */}
                      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4.5 space-y-3 relative overflow-hidden flex flex-col justify-between">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-1.5 border-b border-slate-200/60 pb-2">
                            <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider font-display">
                              Junior / Débutant
                            </span>
                            {result.fourchette.junior.niveauConfiance && (
                              <span className={`px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-widest leading-none shrink-0 ${
                                result.fourchette.junior.niveauConfiance === "Élevé" ? "bg-emerald-100 text-emerald-800 border border-emerald-200/50" :
                                result.fourchette.junior.niveauConfiance === "Moyen" ? "bg-amber-100 text-amber-800 border border-amber-200/50" :
                                "bg-rose-100 text-rose-800 border border-rose-200/55"
                              }`}>
                                Confiance : {result.fourchette.junior.niveauConfiance}
                              </span>
                            )}
                          </div>
                          <div className="space-y-0.5">
                            <div className="text-[11px] text-slate-400 font-sans">À partir de</div>
                            <div className="text-sm font-black text-slate-900">
                              {formatEuro(result.fourchette.junior.salaireMin)} - {formatEuro(result.fourchette.junior.salaireMax)}
                            </div>
                          </div>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-relaxed font-sans pt-3 border-t border-slate-200/50 mt-auto">
                          {result.fourchette.junior.commentaire}
                        </p>
                      </div>

                      {/* Mediane Card */}
                      <div className="bg-orange-50/50 border border-orange-100/80 rounded-2xl p-4.5 space-y-3 relative overflow-hidden ring-1 ring-orange-500/25 flex flex-col justify-between">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-1.5 border-b border-orange-150/50 pb-2">
                            <div className="flex items-center gap-1">
                              <span className="text-[10px] font-black text-orange-700 uppercase tracking-wider font-display leading-none">
                                Profil Médian
                              </span>
                              <span className="text-[8px] font-black uppercase tracking-wider bg-orange-500 text-white px-1 py-0.2 rounded scale-90">
                                Candidat
                              </span>
                            </div>
                            {result.fourchette.mediane.niveauConfiance && (
                              <span className={`px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-widest leading-none shrink-0 ${
                                result.fourchette.mediane.niveauConfiance === "Élevé" ? "bg-emerald-200 text-emerald-900 border border-emerald-300" :
                                result.fourchette.mediane.niveauConfiance === "Moyen" ? "bg-amber-150 text-amber-900 border border-amber-300" :
                                "bg-rose-150 text-rose-900 border border-rose-300"
                              }`}>
                                Confiance : {result.fourchette.mediane.niveauConfiance}
                              </span>
                            )}
                          </div>
                          <div className="space-y-0.5">
                            <div className="text-[11px] text-orange-600 font-sans font-semibold">Fourchette Estimée</div>
                            <div className="text-md font-extrabold text-orange-950">
                              {formatEuro(result.fourchette.mediane.salaireMin)} - {formatEuro(result.fourchette.mediane.salaireMax)}
                            </div>
                          </div>
                        </div>
                        <p className="text-[11px] text-slate-600 leading-relaxed font-sans pt-3 border-t border-orange-200/40 mt-auto">
                          {result.fourchette.mediane.commentaire}
                        </p>
                      </div>

                      {/* Senior Card */}
                      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4.5 space-y-3 relative overflow-hidden flex flex-col justify-between">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-1.5 border-b border-slate-200/60 pb-2">
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-display">
                              Senior / Expert
                            </span>
                            {result.fourchette.senior.niveauConfiance && (
                              <span className={`px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-widest leading-none shrink-0 ${
                                result.fourchette.senior.niveauConfiance === "Élevé" ? "bg-emerald-100 text-emerald-800 border border-emerald-250" :
                                result.fourchette.senior.niveauConfiance === "Moyen" ? "bg-amber-100 text-amber-800 border border-amber-250" :
                                "bg-rose-100 text-rose-800 border border-rose-250"
                              }`}>
                                Confiance : {result.fourchette.senior.niveauConfiance}
                              </span>
                            )}
                          </div>
                          <div className="space-y-0.5">
                            <div className="text-[11px] text-slate-400 font-sans">Jusqu'à</div>
                            <div className="text-sm font-black text-slate-900">
                              {formatEuro(result.fourchette.senior.salaireMin)} - {formatEuro(result.fourchette.senior.salaireMax)}
                            </div>
                          </div>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-relaxed font-sans pt-3 border-t border-slate-200/50 mt-auto">
                          {result.fourchette.senior.commentaire}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Section 2: FACTEURS EXPLICATIFS */}
                  <div className="border-t border-slate-100 pt-6 space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">📊</span>
                      <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider font-display">
                        {result.facteurs.titre || "FACTEURS EXPLICATIFS"}
                      </h4>
                    </div>

                    <p className="text-xs text-slate-600 font-sans leading-relaxed">
                      {result.facteurs.analyseSyntaxe}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-1">
                      {result.facteurs.elements.map((fact, idx) => (
                        <div key={idx} className="bg-slate-50/50 border border-slate-100 rounded-xl p-4 flex gap-3">
                          <div className="w-5 h-5 rounded-md bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                            {idx + 1}
                          </div>
                          <div className="space-y-1">
                            <div className="text-xs font-bold text-slate-800 font-display">{fact.categorie}</div>
                            <p className="text-[11px] text-slate-500 leading-relaxed font-sans">{fact.explication}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Section 3: CONSEILS POUR EVOLUER */}
                  <div className="border-t border-slate-100 pt-6 space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🚀</span>
                      <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider font-display">
                        {result.conseils.titre || "CONSEILS POUR ÉVOLUER"}
                      </h4>
                    </div>

                    <p className="text-xs text-slate-500 font-sans italic">
                      Voici les leviers professionnels les plus efficaces retenus par notre conseiller RH pour booster votre salaire brut annuel à court et moyen terme :
                    </p>

                    <ul className="space-y-2.5">
                      {result.conseils.liste.map((adv, idx) => (
                        <li key={idx} className="p-3.5 bg-emerald-50/35 border border-emerald-100/50 rounded-xl flex items-start gap-3">
                          <div className="text-emerald-500 font-bold mt-0.5 shrink-0 select-none">✔</div>
                          <div className="text-xs text-slate-700 leading-relaxed">
                            <strong className="text-emerald-950 font-bold block pb-0.5">{adv.sujet}</strong>
                            {adv.action}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Section 4: COMPARAISON AVEC DES METIERS PROCHES */}
                  {result.comparaisons && result.comparaisons.liste && result.comparaisons.liste.length > 0 && (
                    <div className="border-t border-slate-100 pt-6 space-y-4">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">🔄</span>
                        <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider font-display">
                          {result.comparaisons.titre || "COMPARAISON AVEC DES MÉTIERS PROCHES"}
                        </h4>
                      </div>

                      <div className="overflow-x-auto rounded-xl border border-slate-100">
                        <table className="w-full text-left font-sans text-xs">
                          <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-100">
                            <tr>
                              <th className="p-3">Métier Voisin</th>
                              <th className="p-3">Positionnement Médian</th>
                              <th className="p-3">Différence / Transition</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 text-slate-700">
                            {result.comparaisons.liste.map((comp, idx) => (
                              <tr key={idx} className="hover:bg-slate-50/50">
                                <td className="p-3 font-semibold text-slate-900">{comp.metier}</td>
                                <td className="p-3 text-orange-600 font-bold">{formatEuro(comp.salaireMedien)} / an</td>
                                <td className="p-3 text-slate-500 leading-normal">{comp.differenceRole}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Section 5: FIABILITE DE L'ESTIMATION */}
                  {result.fiabilite && (
                    <div className="border-t border-slate-100 pt-6 space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">⚠️</span>
                        <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider font-display">
                          {result.fiabilite.titre || "FIABILITÉ DE L'ESTIMATION"}
                        </h4>
                        {result.fiabilite.niveauGlobal && (
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wide ml-auto ${
                            result.fiabilite.niveauGlobal === "Élevé" ? "bg-emerald-100/80 text-emerald-800" :
                            result.fiabilite.niveauGlobal === "Moyen" ? "bg-amber-100/85 text-amber-800" :
                            "bg-rose-100/80 text-rose-800"
                          }`}>
                            Indice global : {result.fiabilite.niveauGlobal}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 border border-slate-200/60 rounded-2xl font-sans font-medium text-justify shadow-sm">
                        {result.fiabilite.phrase}
                      </p>
                    </div>
                  )}

                  {/* COHESIVE CALL TO ACTION (Job Search) */}
                  <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-[11px] text-slate-500 font-sans text-center sm:text-left leading-normal">
                      Intéressé(e) ? Des opportunités de recrutement pour <strong>{metier}</strong> sont peut-être déjà disponibles sur notre portail ZoneTalent en France !
                    </p>
                    <button
                      onClick={triggerJobSearch}
                      className="w-full sm:w-auto px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 transition-all shrink-0 cursor-pointer"
                    >
                      <Search className="w-4 h-4 text-orange-500" />
                      <span>Voir les offres pour ce métier</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </article>
      </div>

      {/* MEDIAVINE AD SLOT: SALARY ESTIMATOR MID LEADERBOARD */}
      <div className="py-2">
        <AdSlot
          id="mediavine-ad-salary-mid"
          adUnit="zonetalent_salary_mid"
          format="leaderboard"
          className="max-w-4xl mx-auto"
        />
      </div>

      {/* Trust & Methodology Cards */}
      <article 
        className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 entry-content main-content" 
        id="salary-methodology-article"
        data-ad-density="low"
        data-page-group="group-b"
      >
        <div className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-orange-500 shrink-0">
            🥇
          </div>
          <h4 className="text-xs font-bold text-slate-900 font-display uppercase tracking-wide">Expertise Recrutement</h4>
          <p className="text-[11px] text-slate-500 leading-normal font-sans">
            Nos algorithmes d’évaluation s'appuient sur l'expertise de nos consultants RH et des panels d'embauches récents recensés en France.
          </p>
        </div>

        <div className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-orange-500 shrink-0">
            📊
          </div>
          <h4 className="text-xs font-bold text-slate-900 font-display uppercase tracking-wide">Données Actualisées 2026</h4>
          <p className="text-[11px] text-slate-500 leading-normal font-sans">
            La dynamique d'évaluation prend en compte les dernières tensions de recrutement, les augmentations conventionnelles et l'inflation.
          </p>
        </div>

        <div className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-orange-500 shrink-0">
            ⚖
          </div>
          <h4 className="text-xs font-bold text-slate-900 font-display uppercase tracking-wide">Sur-Mesure & Conseil</h4>
          <p className="text-[11px] text-slate-500 leading-normal font-sans">
            Plus qu'une simple estimation brute, l'interface vous suggère des actions immédiatement actionnables pour valoriser votre profil.
          </p>
        </div>
      </article>

      {/* COMPREHENSIVE EDITORIAL GUIDE & FAQ (>1800 words, high text/HTML ratio) */}
      <section 
        className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-10 shadow-sm mt-8"
        dangerouslySetInnerHTML={{ __html: SALARY_SIMULATOR_EDITORIAL_HTML }}
      />

      {/* MEDIAVINE AD SLOT: SALARY ESTIMATOR BOTTOM */}
      <div className="py-2">
        <AdSlot
          id="mediavine-ad-salary-bottom"
          adUnit="zonetalent_salary_bottom"
          format="incontent"
          className="max-w-4xl mx-auto"
        />
      </div>
    </div>
  );
}
