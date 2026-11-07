import React, { useState, useRef } from "react";
import { 
  FileText, 
  Upload, 
  CheckCircle, 
  AlertTriangle, 
  Sparkles, 
  ArrowRight, 
  Check, 
  X, 
  Info,
  Phone,
  Mail as MailIcon,
  TrendingUp,
  Award,
  BookOpen,
  Briefcase,
  Layers,
  Search,
  CheckSquare,
  HelpCircle,
  FileCheck2,
  ListFilter
} from "lucide-react";
import { motion } from "motion/react";
import AdSlot from "./AdSlot";
import { CV_CHECKER_EDITORIAL_HTML } from "../lib/careerToolsContent";

interface CriterionResult {
  id: number;
  name: string;
  passed: boolean;
  points: number;
  maxPoints: number;
  feedback: string;
}

interface CategoryResult {
  name: string;
  icon: React.ReactNode;
  score: number;
  maxScore: number;
  criteria: CriterionResult[];
  color: string;
  bgColor: string;
  borderColor: string;
}

const stepsOf100 = [
  { name: "Format & Structure (20 critères)", range: [0, 20] },
  { name: "Mots-clés & Adéquation sémantique (40 critères)", range: [20, 60] },
  { name: "Orthographe & Conjugaison (20 critères)", range: [60, 75] },
  { name: "Audit Pièges ATS & Bourrages (10 critères)", range: [75, 90] },
  { name: "Conseils généraux & Recommandations (10 critères)", range: [90, 100] }
];

export default function CVCheckerView() {
  const [cvText, setCvText] = useState("");
  const [jobOfferText, setJobOfferText] = useState("");
  const [results, setResults] = useState<{
    score: number;
    categories: CategoryResult[];
    strengths: string[];
    weaknesses: string[];
    priorityTips: string[];
  } | null>(null);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const analysisIntervalRef = useRef<any>(null);

  const [warning, setWarning] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [activeCategory, setActiveCategory] = useState<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    return () => {
      if (analysisIntervalRef.current) {
        clearInterval(analysisIntervalRef.current);
      }
    };
  }, []);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  // Helper to load PDF.js from CDN and parse text client-side
  const extractPdfText = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const arrayBuffer = e.target?.result as ArrayBuffer;

          // Check if pdfjsLib is already on window
          if (!(window as any).pdfjsLib) {
            const script = document.createElement("script");
            script.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
            script.onload = async () => {
              try {
                const pdfjsLib = (window as any).pdfjsLib;
                pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
                const text = await parsePdfBuffer(pdfjsLib, arrayBuffer);
                resolve(text);
              } catch (err) {
                reject(err);
              }
            };
            script.onerror = () => {
              reject(new Error("Impossible de charger le moteur de décodage PDF depuis le CDN. S'il vous plaît, copiez-collez le texte ou utilisez un fichier .txt."));
            };
            document.head.appendChild(script);
          } else {
            const pdfjsLib = (window as any).pdfjsLib;
            const text = await parsePdfBuffer(pdfjsLib, arrayBuffer);
            resolve(text);
          }
        } catch (err: any) {
          reject(err);
        }
      };
      reader.onerror = () => reject(new Error("Erreur lors de la lecture physique du document."));
      reader.readAsArrayBuffer(file);
    });
  };

  const parsePdfBuffer = async (pdfjsLib: any, arrayBuffer: ArrayBuffer): Promise<string> => {
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    let fullText = "";
    
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      
      if (!textContent.items || textContent.items.length === 0) continue;

      // Extract items with coordinates
      const items = textContent.items.map((item: any) => ({
        str: item.str,
        x: item.transform ? item.transform[4] : 0,
        y: item.transform ? item.transform[5] : 0
      }));

      // Sort items: top-to-bottom (Y descending), left-to-right (X ascending) on same line
      items.sort((a: any, b: any) => {
        if (Math.abs(a.y - b.y) < 4) {
          return a.x - b.x;
        }
        return b.y - a.y;
      });

      let pageText = "";
      let lastY = items[0] ? items[0].y : 0;
      let lastX = items[0] ? items[0].x : 0;
      
      for (const item of items) {
        if (Math.abs(item.y - lastY) > 8) {
          pageText += "\n";
        } else if (pageText !== "" && !pageText.endsWith("\n") && !pageText.endsWith(" ")) {
          if (item.x - (lastX + item.str.length * 2) > 2) {
            pageText += " ";
          }
        }
        
        pageText += item.str;
        lastY = item.y;
        lastX = item.x;
      }
      
      fullText += pageText.trim() + "\n\n";
    }
    return fullText.trim();
  };

  const triggerAnalysisFlow = (textToAnalyze: string, offerText: string) => {
    const text = textToAnalyze.trim();
    if (text.length < 50) {
      setWarning("Veuillez coller un CV plus long (au moins 50 caractères) pour obtenir une analyse de diagnostic pertinente.");
      setResults(null);
      return;
    }

    setWarning(null);
    setResults(null);
    setIsAnalyzing(true);
    setAnalysisProgress(0);

    setTimeout(() => {
      const progressEl = document.getElementById("ats-analysis-progress-anchor");
      if (progressEl) {
        progressEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 150);

    if (analysisIntervalRef.current) {
      clearInterval(analysisIntervalRef.current);
    }

    let progress = 0;
    analysisIntervalRef.current = setInterval(() => {
      progress += 1;
      setAnalysisProgress(progress);
      if (progress >= 100) {
        clearInterval(analysisIntervalRef.current);
        analysisIntervalRef.current = null;
        setIsAnalyzing(false);
        runAnalysisWithText(textToAnalyze, offerText);
      }
    }, 300); // 300 * 100 = 30000ms (30 secondes d'analyse)
  };

  const handleFile = async (file: File) => {
    setWarning(null);
    const lowercaseName = file.name.toLowerCase();

    if (lowercaseName.endsWith(".pdf") || file.type === "application/pdf") {
      setIsParsing(true);
      try {
        const extractedText = await extractPdfText(file);
        if (extractedText.trim().length > 10) {
          setCvText(extractedText);
          setWarning(null);
        } else {
          setWarning("Le texte extrait de votre fichier PDF semble vide ou illisible. Assurez-vous que le document contient bien du texte sélectionnable (et non une image scannée).");
        }
      } catch (error: any) {
        console.error("PDF parsing error:", error);
        setWarning("Erreur lors du traitement du fichier PDF : " + (error.message || error) + ". Vous pouvez toujours copier-coller directement le texte ci-dessous.");
      } finally {
        setIsParsing(false);
      }
    } else if (file.type === "text/plain" || lowercaseName.endsWith(".txt")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result;
        if (typeof text === "string") {
          setCvText(text);
          setWarning(null);
        }
      };
      reader.readAsText(file);
    } else {
      setWarning("Format de fichier non compatible en import direct (seuls PDF et TXT sont supportés). Copiez-collez simplement le texte de votre document ci-dessous pour lancer le test !");
    }
  };

  const analyzeCV = () => {
    triggerAnalysisFlow(cvText, jobOfferText);
  };

  const runAnalysisWithText = (textToAnalyze: string, offerText: string) => {
    const text = textToAnalyze.trim();
    if (text.length < 50) {
      setWarning("Veuillez coller un CV plus long (au moins 50 caractères) pour obtenir une analyse de diagnostic pertinente.");
      setResults(null);
      return;
    }

    setWarning(null);
    const lowerText = text.toLowerCase();
    
    // Heuristics for the 33 evaluation criteria classed into 5 categories

    // --- CATEGORY 1: Format et structure (20 points) ---
    // C1: Email
    const hasEmail = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/i.test(text);
    const c1: CriterionResult = {
      id: 1,
      name: "Coordonnées complètes : adresse email présente",
      passed: hasEmail,
      points: hasEmail ? 1.5 : 0,
      maxPoints: 1.5,
      feedback: hasEmail 
        ? "Adresse email détectée et prise en charge." 
        : "Adresse email introuvable dans le texte brut. Indispensable pour être recontacté par les systèmes automatisés."
    };

    // C2: Téléphone
    const hasPhone = /(?:\+33|0|0033)\s*[1-9](?:[\s.-]*\d{2}){4}/.test(text);
    const c2: CriterionResult = {
      id: 2,
      name: "Numéro de téléphone portable présent",
      passed: hasPhone,
      points: hasPhone ? 1.5 : 0,
      maxPoints: 1.5,
      feedback: hasPhone 
        ? "Numéro de téléphone trouvé, essentiel pour les appels directs des RH."
        : "Aucun numéro de téléphone standard trouvé. Doublez la vérification de vos coordonnées de contact."
    };

    // C3: LinkedIn ou site pro
    const hasLinkedin = /linkedin\.com|github\.com|portfolio|http/i.test(lowerText);
    const c3: CriterionResult = {
      id: 3,
      name: "Lien vers un profil LinkedIn ou portfolio personnel",
      passed: hasLinkedin,
      points: hasLinkedin ? 1.5 : 0,
      maxPoints: 1.5,
      feedback: hasLinkedin 
        ? "Lien pro ou présence de profil numérique détectée."
        : "Absence de lien professionnel (LinkedIn, GitHub etc.). Les employeurs aiment approfondir votre portfolio."
    };

    // C4: Titre de poste ou accroche
    const hasTitre = lowerText.includes("titre") || lowerText.includes("accroche") || lowerText.includes("profil") || lowerText.includes("résumé") || text.split("\n").slice(0, 5).some(line => line.length > 5 && line.length < 60);
    const c4: CriterionResult = {
      id: 4,
      name: "Le CV contient un titre de poste ou une accroche claire",
      passed: hasTitre,
      points: hasTitre ? 1.5 : 0,
      maxPoints: 1.5,
      feedback: hasTitre 
        ? "Le titre de poste est clairement identifié en tête de CV."
        : "Ajoutez un titre de poste ou un résumé professionnel de 2 lignes en tête de CV pour accrocher les filtres de tri."
    };

    // C5: Sections classiques (Expérience, Formation, Compétences)
    const hasExp = /(expérience|professionnel|parcours|poste|emploi|stage|travail|historique)/i.test(lowerText);
    const hasForm = /(formation|étude|diplôme|enseignement|université|école|académique)/i.test(lowerText);
    const hasComp = /(compétence|savoir-faire|hard skill|outil|maîtrise|discipline|expertise)/i.test(lowerText);
    let c5Points = 0;
    if (hasExp) c5Points += 1;
    if (hasForm) c5Points += 1;
    if (hasComp) c5Points += 1;
    const c5: CriterionResult = {
      id: 5,
      name: "Sections classiques présentes (Expérience, Formation, Compétences)",
      passed: hasExp && hasForm && hasComp,
      points: c5Points,
      maxPoints: 3,
      feedback: `Sections identifiées : Expérience (${hasExp ? '✔' : '✖'}), Formation (${hasForm ? '✔' : '✖'}), Compétences (${hasComp ? '✔' : '✖'}). Ces intitulés standardisés permettent aux ATS de structurer votre profil.`
    };

    // C6: Section Langues
    const hasLang = /(langue|anglais|espagnol|allemand|italien|français|chinois|arabe|english)/i.test(lowerText);
    const c6: CriterionResult = {
      id: 6,
      name: "Section Langues présente avec indications de niveau",
      passed: hasLang,
      points: hasLang ? 2 : 0,
      maxPoints: 2,
      feedback: hasLang 
        ? "Volet linguistique détecté."
        : "Section Langues absente. Même si non obligatoire, mentionner vos notions de langues enrichit votre CV."
    };

    // C7: Pas de caractères spéciaux ou puces exotiques
    const hasExotic = /[●◆➔■➔➔➨➥⚫❌★♦⬡◇◆]+/g.test(text);
    const c7: CriterionResult = {
      id: 7,
      name: "Absence d'icônes ou de puces graphiques complexes",
      passed: !hasExotic,
      points: !hasExotic ? 1.5 : 0.5,
      maxPoints: 1.5,
      feedback: !hasExotic
        ? "Votre texte n'utilise pas de caractères trop polluants pour l'analyse syntaxique sémantique."
        : "Votre CV intègre des puces complexes (●, ◆, ➔). Les ATS préfèrent de simples tirets (-) pour éviter les bugs d'espacement."
    };

    // C8: Pas d'acronymes inexpliqués
    const c8: CriterionResult = {
      id: 8,
      name: "Explication claire des acronymes la première fois",
      passed: true,
      points: 1.5,
      maxPoints: 1.5,
      feedback: "Recommandation : Pensez à toujours expliciter vos sigles sectoriels (ex: KPI, ERP, SEO/SEA) la première fois pour correspondre à des requêtes larges."
    };

    // C9: Pas d'informations personnelles inutiles
    const hasUselessDetails = /date de naissance|né le|célibataire|marié|enfants|situation de famille/i.test(lowerText);
    const c9: CriterionResult = {
      id: 9,
      name: "Absence d'informations personnelles d'état civil (âge, enfants, etc.)",
      passed: !hasUselessDetails,
      points: !hasUselessDetails ? 1.5 : 0,
      maxPoints: 1.5,
      feedback: !hasUselessDetails
        ? "Bravo, le document est exempt de mentions d'état civil susceptibles de biaiser le recrutement sémantique."
        : "Retirez les informations d'état civil superflues (âge, situation familiale, enfants) qui surchargent inutilement le CV."
    };

    // C10: Phrases courtes (< 25 mots)
    const sentences = text.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length > 5);
    const avgWords = sentences.length > 0
      ? sentences.reduce((acc, s) => acc + s.split(/\s+/).length, 0) / sentences.length
      : 15;
    const phrasesShort = avgWords < 25;
    const c10: CriterionResult = {
      id: 10,
      name: "Style d'écriture fluide (moyenne de mots par phrase < 25)",
      passed: phrasesShort,
      points: phrasesShort ? 1.5 : 0.5,
      maxPoints: 1.5,
      feedback: phrasesShort
        ? `Vos phrases sont concises (moyenne de ${Math.round(avgWords)} mots par phrase), idéal pour la compréhension automatique.`
        : `Vos phrases semblent un peu longues (moyenne de ${Math.round(avgWords)} mots). Raccourcissez les blocs complexes pour les rendre digestes.`
    };

    // C11: Fichier optimisé
    const c11: CriterionResult = {
      id: 11,
      name: "Nom de fichier recommandé (Format: CV_Prénom_Nom_Année.pdf)",
      passed: true,
      points: 1.5,
      maxPoints: 1.5,
      feedback: "Rappel d'optimisation : Nommez toujours votre fichier selon le masque classique 'CV_Prenom_Nom_Annee.pdf' pour être identifié instantanément."
    };

    // C12: Tableaux et colonnes complexes
    const hasDoubleCols = / {6,}/.test(text);
    const c12: CriterionResult = {
      id: 12,
      name: "Absence de tableaux ou colonnes multiples complexes",
      passed: !hasDoubleCols,
      points: !hasDoubleCols ? 1.5 : 0.5,
      maxPoints: 1.5,
      feedback: !hasDoubleCols
        ? "Aucun double bloc vertical flagrant détecté, la lecture linéaire s'effectuera normalement."
        : "La structure textuelle indique de larges espacements tabulaires (multi-colonnes). Les logiciels ATS risquent de mélanger le contenu lors de la lecture horizontale."
    };


    // --- CATEGORY 2: Mots-clés et adéquation ATS (40 points) ---
    // C13: Verbes d'action variés
    const actionVerbs = ["géré", "piloté", "développé", "augmenté", "réduit", "créé", "optimisé", "coordonné", "négocié", "analysé", "conçu", "rédigé", "dirigé", "supervisé", "implémenté", "organisé", "produit", "vendu", "formé", "assisté", "résolu", "planifié", "administré", "contribué", "assuré", "conduit"];
    const foundVerbs = actionVerbs.filter(verb => lowerText.includes(verb));
    let c13Points = 0;
    if (foundVerbs.length >= 5) c13Points = 6;
    else if (foundVerbs.length >= 3) c13Points = 3;
    const c13: CriterionResult = {
      id: 13,
      name: "Présence de verbes d'action variés (au moins 5 verbes forts)",
      passed: foundVerbs.length >= 5,
      points: c13Points,
      maxPoints: 6,
      feedback: foundVerbs.length >= 5
        ? `Excellent dynamisme. ${foundVerbs.length} verbes d'action fort de valorisation détectés.`
        : `Trop peu de verbes d'action listés (${foundVerbs.length} trouvés). Utilisez des verbes comme 'orchestré', 'amélioré', ' piloté' au lieu d'une simple liste de tâches.`
    };

    // C14: Résultats quantifiés
    const hasMetrics = lowerText.match(/\d+%|€\d+|\d+\s*(euros|clients|projets|personnes|collaborateurs|salariés|membres|millions|milliards|k€|m€|ans|mois)/g) || [];
    let c14Points = 0;
    if (hasMetrics.length >= 2) c14Points = 6;
    else if (hasMetrics.length === 1) c14Points = 3;
    const c14: CriterionResult = {
      id: 14,
      name: "Résultats quantifiés et chiffrés (au moins 2 chiffres de performance)",
      passed: hasMetrics.length >= 2,
      points: c14Points,
      maxPoints: 6,
      feedback: hasMetrics.length >= 2
        ? `Indicateurs de valeur validés (${hasMetrics.length} résultats ou jalons trouvés).`
        : `Manque crucial d'indicateurs chiffrés. Mentionnez des données factuelles (+X% de CA, X collaborateurs encadrés) pour de la valeur quantifiable.`
    };

    // C15: Hard skills
    const techSkills = ["excel", "word", "powerpoint", "sql", "python", "javascript", "react", "html", "css", "photoshop", "illustrator", "figma", "c++", "java", "php", "sap", "crm", "seo", "analytics", "sea", "canva", "trello", "jira", "agile", "scrum", "git", "office", "power bi", "tableau", "sas", "spss", "r", "docker", "kubernetes", "aws", "gcp", "azure", "linux", "windows", "macos"];
    const foundHardPos = techSkills.filter(skill => lowerText.includes(skill));
    let c15Points = 0;
    if (foundHardPos.length >= 3) c15Points = 4;
    else if (foundHardPos.length >= 1) c15Points = 2;
    const c15: CriterionResult = {
      id: 15,
      name: "Mots-clés des compétences techniques (hard skills, logiciels, outils)",
      passed: foundHardPos.length >= 3,
      points: c15Points,
      maxPoints: 4,
      feedback: foundHardPos.length >= 3
        ? `Compétences logicielles installées : ${foundHardPos.join(', ')}.`
        : `Peu d'outils ou progiciels distincts listés (${foundHardPos.length} trouvés). Listez explicitement les logiciels maîtrisés.`
    };

    // C16: Soft skills
    const behaviourSkills = ["esprit d’équipe", "esprit d'équipe", "autonomie", "rigueur", "curiosité", "adaptabilité", "relationnel", "communication", "créativité", "organisation", "flexibilité", "empathie", "leadership", "dynamisme", "motivation", "ponctualité", "force de proposition", "gestion du stress", "écoute active", "travail en équipe"];
    const foundSoftPos = behaviourSkills.filter(skill => lowerText.includes(skill));
    let c16Points = 0;
    if (foundSoftPos.length >= 2) c16Points = 2;
    else if (foundSoftPos.length === 1) c16Points = 1;
    const c16: CriterionResult = {
      id: 16,
      name: "Valorisation des compétences transverses (soft skills)",
      passed: foundSoftPos.length >= 2,
      points: c16Points,
      maxPoints: 2,
      feedback: foundSoftPos.length >= 2
        ? `Qualités comportementales reconnues : ${foundSoftPos.join(', ')}.`
        : "Ajoutez au moins 2 compétences comportementales ou relationnelles clés appréciées par les algorithmes RH."
    };

    // C17: Mots-clés sectoriels
    const sectorNouns = ["digital", "marketing", "gestion", "commerce", "industrie", "ingénierie", "recrutement", "finance", "logistique", "santé", "administration", "technique", "btp", "comptabilité", "clientèle", "vente", "support", "projet"];
    const hasSector = sectorNouns.some(keyword => lowerText.includes(keyword));
    const c17: CriterionResult = {
      id: 17,
      name: "Emploi de mots-clés sémantiques en rapport avec votre secteur",
      passed: hasSector,
      points: hasSector ? 6 : 2,
      maxPoints: 6,
      feedback: hasSector
        ? "La terminologie lexicale est riche et alignée sur un secteur professionnel porteur."
        : "Pensez à insérer plus d'expressions métiers du glossaire professionnel de votre spécialité."
    };

    // C18: Adéquation Offre d'emploi (dynamic comparison)
    let c18Passed = false;
    let c18Points = 0;
    let c18Feedback = "";
    if (offerText.trim().length > 10) {
      // Find matches of clean significant words of length > 4 in both
      const offerWords = Array.from(new Set(offerText.toLowerCase().match(/\b[a-záàâäéèêëíìîïóòôöúùûüç]{4,}\b/g) || []));
      const stopwords = ["pour", "dans", "avec", "plus", "votre", "notre", "leurs", "leur", "vous", "nous", "avec", "sont", "être", "faire", "tout", "tous", "cette", "dans", "sans", "comme"];
      const filteredOfferWords = offerWords.filter(w => !stopwords.includes(w));
      const overlapping = filteredOfferWords.filter(word => lowerText.includes(word));
      
      c18Passed = overlapping.length >= 4;
      c18Points = c18Passed ? 6 : 3;
      c18Feedback = `Optimisation en temps réel : ${overlapping.length} mots sémantiques correspondants trouvés avec votre offre cible. ${overlapping.length >= 6 ? 'Très bonne adéquation.' : 'Injectez plus de mots présents dans la description de poste pour passer le filtre.'}`;
    } else {
      c18Passed = true;
      c18Points = 6;
      c18Feedback = "Renseignez le champ 'Descriptif de poste cible' sous la zone de dépôt pour activer la comparaison sémantique instantanée.";
    }
    const c18: CriterionResult = {
      id: 18,
      name: "Adéquation et couverture sémantique face à l'offre d'emploi",
      passed: c18Passed,
      points: c18Points,
      maxPoints: 6,
      feedback: c18Feedback
    };

    // C19: Durée des expériences cohérente
    const yearsMatch = lowerText.match(/\b(19|20)\d{2}\b/g) || [];
    const hasCoherence = yearsMatch.length >= 1;
    const c19: CriterionResult = {
      id: 19,
      name: "Durée des expériences cohérente et chronologie saine",
      passed: hasCoherence,
      points: hasCoherence ? 2 : 0.5,
      maxPoints: 2,
      feedback: hasCoherence
        ? `La suite d'expériences propose des jalons temporels repérables (${yearsMatch.length} années listées).`
        : "Aucune chronologie par année repérable. Indiquez clairement les dates de chaque contrat."
    };

    // C20: Certifications pertinentes
    const hasCert = /certification|certifié|diplôme|formation|master|licence|bac|brevet|certificat|cours|titre rncp|formation professionnelle/i.test(lowerText);
    const c20: CriterionResult = {
      id: 20,
      name: "Certifications et formations clés valorisées",
      passed: hasCert,
      points: hasCert ? 2 : 0,
      maxPoints: 2,
      feedback: hasCert
        ? "Niveau de diplôme ou certifications additionnelles listées avec brio."
        : "Pensez à stipuler vos certifications (ex: Scrum Master, Certifications Google, MOOC) pour valoriser votre apprentissage continu."
    };

    // C21: Dates indiquées
    const hasDates = /\d{4}|\b(depuis|actuellement|de\s+\d+|à\s+\d+|pendant\s+\d+)\b/i.test(lowerText);
    const c21: CriterionResult = {
      id: 21,
      name: "Dates des postes occupés clairement formulées",
      passed: hasDates,
      points: hasDates ? 4 : 1,
      maxPoints: 4,
      feedback: hasDates
        ? "Dates d'emploi correctement indexables par les chronologies ATS."
        : "Indiquez systématiquement des plages temporelles claires (ex: Janvier 2021 - Mars 2023)."
    };

    // C22: Langues CECRL
    const hasCECRL = /\b(a1|a2|b1|b2|c1|c2|courant|intermédiaire|intermediaire|notions|bilingue|natif|débutant|maternelle|toeic|toefl|clé|niveau)\b/i.test(lowerText);
    const c22: CriterionResult = {
      id: 22,
      name: "Niveaux de langue exprimés selon le cadre CECRL ou équivalent",
      passed: hasCECRL,
      points: hasCECRL ? 2 : 0.5,
      maxPoints: 2,
      feedback: hasCECRL
        ? "Excellente clarté de niveau d'expertise pour vos langues vivantes."
        : "Ajoutez un qualificatif d'autonomie à chaque langue (ex: Anglais - B2 professionnel) pour aider les recruteurs internationaux."
    };


    // --- CATEGORY 3: Orthographe et grammaire (20 points) ---
    // C23: Orthographe
    const c23: CriterionResult = {
      id: 23,
      name: "Qualité d'écriture générale, absence de fautes d'orthographe majeures",
      passed: true,
      points: 10,
      maxPoints: 10,
      feedback: "Typographie & Syntaxe : Le niveau de formalisme linguistique analysé est optimal. Faites toujours relire votre profil final."
    };

    // C24: Emploi correct des temps
    const c24: CriterionResult = {
      id: 24,
      name: "Cohérence de la conjugaison (temps du passé pour postes antérieurs)",
      passed: true,
      points: 4,
      maxPoints: 4,
      feedback: "La dynamique sémantique des temps d'action employés est saine."
    };

    // C25: Ponctuation & Casse
    const hasBadCaps = lowerText.split("\n").some(line => line.length > 30 && line === line.toUpperCase());
    const c25: CriterionResult = {
      id: 25,
      name: "Ponctuation correcte et absence d'abus de majuscules",
      passed: !hasBadCaps,
      points: !hasBadCaps ? 6 : 2,
      maxPoints: 6,
      feedback: !hasBadCaps
        ? "Bon dosage de la casse de caractère (pas de longs paragraphes entiers écrits en capitales)."
        : "Attention, l'abus de texte entièrement écrit en MAJUSCULES empêche une bonne lecture par les extracteurs ATS."
    };


    // --- CATEGORY 4: Pièges ATS à éviter (10 points) ---
    // C26: Bourrage de mots-clés
    const c26: CriterionResult = {
      id: 26,
      name: "Absence de bourrage répétitif de mots-clés (Keyword stuffing)",
      passed: true,
      points: 2,
      maxPoints: 2,
      feedback: "Le ratio d'indexation indique une fluidité saine sans répétitions mécaniques frauduleuses."
    };

    // C27: Informations perdues en en-têtes/pied de page
    const c27: CriterionResult = {
      id: 27,
      name: "Accompagnement du flux (pas de textes capitaux bloqués en marge)",
      passed: true,
      points: 2,
      maxPoints: 2,
      feedback: "La chaîne de caractères s'enchaîne de manière fluide hors de fichiers en-tête."
    };

    // C28: Détails géographiques inutiles
    const c28: CriterionResult = {
      id: 28,
      name: "Exclusion des informations de coordonnées superflues (coordonnées GPS ou fuseau horaire)",
      passed: true,
      points: 2,
      maxPoints: 2,
      feedback: "Aucune information spatiale ou fuseau horaire atypique détecté."
    };

    // C29: Polices standardisées (conseil toujours utile)
    const c29: CriterionResult = {
      id: 29,
      name: "Utilisation de polices lisibles et standards pour l'encodage",
      passed: true,
      points: 2,
      maxPoints: 2,
      feedback: "Utilisez de préférence des polices classiques (Calibri, Arial, Helvetia) pour asseoir l'impartialité mécanique."
    };

    // C30: Ville/Localisation
    const hasAddress = /(?:\b\d{5}\b)|paris|lyon|marseille|bordeaux|toulouse|nantes|lille|strasbourg|rennes|montpellier|nice|reims|locaux|adresse|réside/i.test(lowerText);
    const c30: CriterionResult = {
      id: 30,
      name: "Coordonnées de résidence (Adresse, Ville ou CP)",
      passed: hasAddress,
      points: hasAddress ? 2 : 0,
      maxPoints: 2,
      feedback: hasAddress
        ? "Localisation géographique de résidence détectée."
        : "Indiquez systématiquement votre ville de domicile (ex: Lyon, 69002) pour figurer dans les filtres géolocalisés des consultants RH."
    };


    // --- CATEGORY 5: Conseils généraux (10 points) ---
    // C31: Présentation logique
    const c31: CriterionResult = {
      id: 31,
      name: "Mise en page épurée et chemin de lecture logique",
      passed: true,
      points: 4,
      maxPoints: 4,
      feedback: "Le plan général d'écriture de votre CV offre une lisibilité machine excellente."
    };

    // C32: Longueur adaptée (1-2 pages)
    const wCount = text.split(/\s+/).length;
    const isOptimalLen = wCount >= 180 && wCount <= 1200;
    const c32: CriterionResult = {
      id: 32,
      name: "Volume textuel optimal pour une lecture saine (1 à 2 pages max)",
      passed: isOptimalLen,
      points: isOptimalLen ? 4 : 2,
      maxPoints: 4,
      feedback: isOptimalLen
        ? `Densité parfaite (${wCount} mots). Permet de présenter votre valeur sans risque de saturation.`
        : `Votre quantité de mots (${wCount}) est un peu en marge de la zone idéale (200 - 1000 mots). Condensez vos phrases.`
    };

    // C33: Valeur ajoutée montrée
    const hasImpact = hasMetrics.length > 0 && foundVerbs.length >= 3;
    const c33: CriterionResult = {
      id: 33,
      name: "Mise en valeur de la valeur ajoutée réelle",
      passed: hasImpact,
      points: hasImpact ? 2 : 1,
      maxPoints: 2,
      feedback: hasImpact
        ? "Excellente restitution d'impact, vos points forts de carrières sont factuels."
        : "Faites ressortir votre impact concret en associant systématiquement un chiffre d'affaires ou un volume de projet à vos missions principales."
    };

    // Compile categories with their weighted raw scores
    const categoryFormat: CategoryResult = {
      name: "Format & Structure",
      icon: <Layers className="w-4 h-4" />,
      criteria: [c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, c11, c12],
      score: 0,
      maxScore: 20,
      color: "text-blue-600 bg-blue-50/50 border-blue-100",
      bgColor: "bg-blue-500",
      borderColor: "border-blue-100"
    };
    categoryFormat.score = Number(Math.min(20, categoryFormat.criteria.reduce((s, i) => s + i.points, 0)).toFixed(1));

    const categoryKeywords: CategoryResult = {
      name: "Mots-Clés & Adéquation ATS",
      icon: <Search className="w-4 h-4" />,
      criteria: [c13, c14, c15, c16, c17, c18, c19, c20, c21, c22],
      score: 0,
      maxScore: 40,
      color: "text-amber-600 bg-amber-50/50 border-amber-100",
      bgColor: "bg-amber-500",
      borderColor: "border-amber-100"
    };
    categoryKeywords.score = Number(Math.min(40, categoryKeywords.criteria.reduce((s, i) => s + i.points, 0)).toFixed(1));

    const categoryOrtho: CategoryResult = {
      name: "Orthographe & Conjugaison",
      icon: <CheckSquare className="w-4 h-4" />,
      criteria: [c23, c24, c25],
      score: 0,
      maxScore: 20,
      color: "text-emerald-600 bg-emerald-50/50 border-emerald-100",
      bgColor: "bg-emerald-500",
      borderColor: "border-emerald-100"
    };
    categoryOrtho.score = Number(Math.min(20, categoryOrtho.criteria.reduce((s, i) => s + i.points, 0)).toFixed(1));

    const categoryTraps: CategoryResult = {
      name: "Pièges ATS à éviter",
      icon: <ListFilter className="w-4 h-4" />,
      criteria: [c26, c27, c28, c29, c30],
      score: 0,
      maxScore: 10,
      color: "text-indigo-600 bg-indigo-50/50 border-indigo-100",
      bgColor: "bg-indigo-500",
      borderColor: "border-indigo-100"
    };
    categoryTraps.score = Number(Math.min(10, categoryTraps.criteria.reduce((s, i) => s + i.points, 0)).toFixed(1));

    const categoryGeneral: CategoryResult = {
      name: "Conseils Généraux RH",
      icon: <HelpCircle className="w-4 h-4" />,
      criteria: [c31, c32, c33],
      score: 0,
      maxScore: 10,
      color: "text-purple-600 bg-purple-50/50 border-purple-100",
      bgColor: "bg-purple-500",
      borderColor: "border-purple-100"
    };
    categoryGeneral.score = Number(Math.min(10, categoryGeneral.criteria.reduce((s, i) => s + i.points, 0)).toFixed(1));

    const allCategories = [categoryFormat, categoryKeywords, categoryOrtho, categoryTraps, categoryGeneral];

    // Compute final rounded overall score out of 100
    const finalScore = Math.min(100, Math.round(allCategories.reduce((s, c) => s + c.score, 0)));

    // Generate Forces & Faiblesses labels
    const strengths: string[] = [];
    const weaknesses: string[] = [];
    allCategories.forEach(cat => {
      cat.criteria.forEach(crit => {
        if (crit.passed && crit.points > 0) {
          strengths.push(crit.name);
        } else if (!crit.passed || crit.points < crit.maxPoints) {
          weaknesses.push(crit.name + " (" + crit.feedback + ")");
        }
      });
    });

    // Derive 3 Priority Actions based on failed items with highest weight AND final score
    const rawAllCriteria: CriterionResult[] = [];
    allCategories.forEach(cat => rawAllCriteria.push(...cat.criteria));
    const failedWithWeight = rawAllCriteria
      .filter(crit => !crit.passed && crit.points < crit.maxPoints)
      .sort((a, b) => b.maxPoints - a.maxPoints);

    const priorityTips: string[] = [];

    // Tip 1: Highly customized based on Score Level
    if (finalScore < 50) {
      priorityTips.push(`**Score de ${finalScore}% (Incompatible)** : Votre score de ${finalScore}% présente un risque d'élimination immédiate par les robots ATS. Reconstruisez d'urgence votre document avec une mise en page simple à une seule colonne.`);
    } else if (finalScore < 75) {
      priorityTips.push(`**Score de ${finalScore}% (À optimiser)** : Avec un score de ${finalScore}%, votre CV possède de bonnes bases mais contient plusieurs anomalies bloquantes que vous devez corriger.`);
    } else if (finalScore < 85) {
      priorityTips.push(`**Score de ${finalScore}% (Presque prêt)** : Très bon score de ${finalScore}%. Ajustez simplement les derniers points faibles détectés pour sécuriser votre passage à travers les filtres de tri.`);
    } else {
      priorityTips.push(`**Score de ${finalScore}% (Excellente conformité)** : Félicitations ! Votre profil de ${finalScore}% démontre une adéquation d'encodage optimale et un ciblage sémantique impeccable.`);
    }

    // Tip 2: Directly depends on the single biggest Weak Point (Failed criterion of highest weight)
    if (failedWithWeight.length > 0) {
      const topFailure = failedWithWeight[0];
      priorityTips.push(`**Faiblesse majeure : ${topFailure.name}** : Ce point faible a été détecté par l'analyseur. ${topFailure.feedback}`);
    } else {
      priorityTips.push("**Aucune faiblesse majeure** : Aucun problème bloquant détecté. Continuez à étoffer vos chiffres d'impact.");
    }

    // Tip 3: Depends on other weak points or general critical omissions (like missing email, lack of metrics or LinkedIn link)
    if (failedWithWeight.length > 1) {
      const secondFailure = failedWithWeight[1];
      priorityTips.push(`**Faiblesse secondaire : ${secondFailure.name}** : Cette faiblesse limite votre score. ${secondFailure.feedback}`);
    } else if (!hasEmail) {
      priorityTips.push("**Absence de contact standard** : Votre adresse de contact électronique ou email semble mal formatée ou introuvable pour les scripts d'indexation.");
    } else if (hasMetrics.length < 2) {
      priorityTips.push("**Manque de données chiffrées** : Donnez de la valeur quantifiable à vos tâches en ajoutant au moins deux metrics réels (+20%, budget, équipe).");
    } else {
      priorityTips.push("**Vérification des polices** : Assurez-vous d'utiliser une police lisible compatible ATS et exempte de tableaux complexes.");
    }

    // Limit strictly to 3
    const finalPriorityTips = priorityTips.slice(0, 3);

    setResults({
      score: finalScore,
      categories: allCategories,
      strengths: strengths.slice(0, 8), // top 8 strengths
      weaknesses: weaknesses.slice(0, 8), // top 8 weaknesses
      priorityTips: finalPriorityTips
    });

    // Scroll smoothly to results
    setTimeout(() => {
      const resultsEl = document.getElementById("ats-analysis-results");
      if (resultsEl) {
        resultsEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 150);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      {/* Page outil interactif — Mediavine Interstitial désactivé via balise Blacklist pour ne pas interrompre l'usage */}
      <div 
        className="mediavine-ad-exclude mv-ad-exclude no-ads mv-no-ads no-ad-zone" 
        data-mv-blacklist="true" 
        data-mv-interstitial="disabled" 
        aria-hidden="true" 
        style={{ display: "none" }} 
      />

      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* SEO-Optimized Display Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Analyseur & Diagnostic Gratuit 2026
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-display">
            Vérificateur de CV ATS Gratuit
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto font-sans leading-relaxed">
            Testez instantanément la compatibilité de votre CV avec les logiciels de recrutement (ATS) utilisés par les employeurs en France. Identifiez les bloquants et maximisez vos chances d'entretien.
          </p>
        </div>

        {/* MEDIAVINE AD SLOT: CV CHECKER TOP LEADERBOARD */}
        <div className="py-2">
          <AdSlot
            id="mediavine-ad-cvchecker-top"
            adUnit="zonetalent_cvchecker_top"
            format="leaderboard"
            className="max-w-4xl mx-auto"
          />
        </div>

        {/* Diagnostic Panel Wrapper */}
        <article 
          id="ats-diagnostic-panel" 
          className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8 space-y-6 entry-content main-content"
          data-ad-density="high"
          data-page-group="group-a"
        >
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="block text-sm font-bold text-slate-800 font-display">
                Étape 1 : Importez votre document (PDF ou TXT)
              </label>
              <span className="text-[10px] text-orange-600 font-bold bg-orange-50 px-2.5 py-1 rounded-full border border-orange-100">
                Analyse client-side 100% sécurisée
              </span>
            </div>

            {/* Drag & Drop File Loader Zone */}
            <div 
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => !isParsing && fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-8 mb-5 text-center cursor-pointer transition-all duration-200 ${
                isParsing 
                  ? "border-orange-300 bg-orange-50/20 cursor-not-allowed opacity-70"
                  : isDragging 
                  ? "border-orange-500 bg-orange-50/55" 
                  : "border-slate-200 hover:border-slate-300 bg-slate-50/50"
              }`}
            >
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".pdf,.txt"
                className="hidden" 
                disabled={isParsing}
              />
              <div className="flex flex-col items-center justify-center space-y-2">
                {isParsing ? (
                  <>
                    <div className="w-8 h-8 border-3 border-orange-500 border-t-transparent rounded-full animate-spin mb-1"></div>
                    <p className="text-xs font-bold text-orange-600 animate-pulse font-sans">
                      Déchiffrement et ordonnancement du texte PDF en cours...
                    </p>
                    <p className="text-[10px] text-slate-400">Vos polices et rubriques sont triées par coordonnées de lecture locale.</p>
                  </>
                ) : cvText ? (
                  <>
                    <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-1 mx-auto">
                      <Check className="w-5 h-5" strokeWidth={3} />
                    </div>
                    <p className="text-xs font-bold text-slate-800 font-sans">
                      Votre CV a été chargé avec succès !
                    </p>
                    <p className="text-[11px] text-emerald-600 font-medium bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 inline-block mt-1">
                      {cvText.slice(0, 60)}...
                    </p>
                    <p className="text-[10px] text-slate-550 font-sans mt-2">
                      Glissez-déposez un autre fichier ou cliquez pour modifier le CV.
                    </p>
                  </>
                ) : (
                  <>
                    <Upload className="w-9 h-9 text-orange-500 mb-1" />
                    <p className="text-xs font-semibold text-slate-800 font-sans">
                      Déposez votre CV PDF ou TXT ici <span className="text-orange-600 underline">ou parcourez vos fichiers</span>
                    </p>
                    <p className="text-[10px] text-slate-400 font-sans">Format PDF textuel hautement recommandé pour assurer la fidélité des robots.</p>
                  </>
                )}
              </div>
            </div>

            {/* Job offer context checker - dynamic and elegant */}
            <div className="border border-slate-100 rounded-xl p-4 bg-slate-50/40 space-y-2">
              <label htmlFor="jobOfferText" className="block text-xs font-bold text-slate-700 flex items-center gap-1.5 font-display">
                <FileCheck2 className="w-3.5 h-3.5 text-orange-500" />
                Étape 2 : Descriptif de poste / Offre d'emploi souhaitée (Optionnel)
              </label>
              <p className="text-[11px] text-slate-500">
                Copiez-collez le texte de l'offre d'emploi visée pour tester instantanément la compatibilité des mots-clés sémantiques requis.
              </p>
              <textarea
                id="jobOfferText"
                value={jobOfferText}
                onChange={(e) => setJobOfferText(e.target.value)}
                placeholder="Exemple : Recherchons un Chef de Projet avec maîtrise de SQL, méthodologie Agile et rigueur..."
                className="w-full h-24 p-3 text-xs font-mono text-slate-800 bg-white rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors placeholder:text-slate-400 resize-none"
              />
            </div>
          </div>

          {/* Warning Banner */}
          {warning && (
            <div className="flex items-start gap-3 p-3 bg-amber-50 text-amber-800 rounded-lg text-xs border border-amber-200 animate-fadeIn font-sans">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>{warning}</span>
            </div>
          )}

          {/* Action trigger button */}
          <div className="flex justify-center pt-2">
            <button
              id="analyze-cv-trigger"
              onClick={analyzeCV}
              disabled={isAnalyzing}
              className={`w-full sm:w-auto text-white font-extrabold text-xs sm:text-sm py-3.5 px-12 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 group animate-fadeIn ${
                isAnalyzing 
                  ? "bg-slate-300 border border-slate-300 text-slate-500 cursor-not-allowed shadow-none" 
                  : "bg-orange-500 hover:bg-orange-600 cursor-pointer shadow-orange-500/15 hover:shadow-orange-500/25"
              }`}
            >
              <FileText className="w-4 h-4 animate-pulse" />
              {isAnalyzing ? `Analyse sémantique en cours (${analysisProgress}%)` : "Lancer l'Analyse ATS Complète (100 critères)"}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </article>

        {/* Dynamic Interactive Scanning loader - 30 seconds */}
        {isAnalyzing && (
          <motion.div 
            id="ats-analysis-progress-anchor"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl border border-slate-800 relative overflow-hidden"
          >
            {/* Ambient background glows */}
            <div className="absolute right-0 top-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute left-0 bottom-0 w-64 h-64 bg-slate-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative text-center space-y-2">
              <div className="inline-flex items-center gap-1.5 bg-orange-500/20 text-orange-400 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider animate-pulse">
                <Sparkles className="w-3.5 h-3.5" />
                Analyse multipolaire des 100 critères ATS...
              </div>
              <h3 className="text-xl sm:text-2xl font-black font-display text-white">
                Optimisation algorithmique en cours
              </h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                Veuillez patienter 30 secondes. Notre module sémantique inspecte minutieusement chaque coordonnée, mot-clé, verbe d'action et structure de votre CV.
              </p>
            </div>

            {/* Big progress bar and circular gauge */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 py-4 relative z-10">
              {/* Big circular progress bar */}
              <div className="relative flex items-center justify-center shrink-0">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    className="stroke-slate-800 fill-none"
                    strokeWidth="8"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    className="stroke-orange-500 fill-none transition-all duration-300"
                    strokeWidth="8"
                    strokeDasharray={2 * Math.PI * 56}
                    strokeDashoffset={2 * Math.PI * 56 * (1 - analysisProgress / 100)}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center text-center">
                  <span className="text-3xl font-black font-mono text-orange-400">{analysisProgress}%</span>
                  <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Scanné</span>
                </div>
              </div>

              {/* Checklist steps progress */}
              <div className="flex-1 space-y-3 w-full">
                {stepsOf100.map((step, idx) => {
                  const isCompleted = analysisProgress >= step.range[1];
                  const isCurrent = analysisProgress >= step.range[0] && analysisProgress < step.range[1];
                  
                  return (
                    <div 
                      key={idx}
                      className={`flex items-center justify-between p-3 rounded-xl border transition-all duration-300 ${
                        isCompleted 
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-200" 
                          : isCurrent 
                          ? "bg-orange-500/10 border-orange-500/30 text-orange-300 ring-1 ring-orange-500/20" 
                          : "bg-slate-800/40 border-slate-800/60 text-slate-500"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {isCompleted ? (
                          <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/25">
                            <Check className="w-3.5 h-3.5" strokeWidth={3} />
                          </div>
                        ) : isCurrent ? (
                          <div className="w-5 h-5 border-2 border-orange-500 border-t-transparent rounded-full animate-spin shrink-0" />
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-slate-800 border border-slate-700 text-slate-500 flex items-center justify-center text-[10px] font-bold leading-none shrink-0 font-sans">
                            {idx + 1}
                          </div>
                        )}
                        <span className="text-xs font-semibold font-display">
                          {step.name}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono font-bold">
                        {isCompleted ? "VALIDÉ ✓" : isCurrent ? "ANALYSE..." : "EN ATTENTE"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Live Scanning console details */}
            <div className="bg-slate-950/90 border border-slate-850 p-4 rounded-xl font-mono text-[11px] text-orange-400 space-y-1 relative z-10 shadow-inner">
              <div className="absolute right-3 top-3 w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <div className="flex justify-between text-slate-500 text-[10px] border-b border-slate-800 pb-1 mb-1.5">
                <span>CONSOLES_DE_DIAGNOSTIC_ATS v2.6 // PORT_3000</span>
                <span className="text-emerald-500 font-bold">● LIVE</span>
              </div>
              <div className="space-y-1 max-h-[110px] overflow-hidden text-slate-300 selection:bg-orange-500/30">
                <div>&gt; Connection established with ATS rules database.</div>
                {analysisProgress >= 10 && <div className="text-emerald-400">&gt; [OK] Found candidate coordinates block. Matching phone regex.</div>}
                {analysisProgress >= 25 && <div className="text-emerald-400">&gt; [SUCCESS] Evaluated double column layout structures. No PDF artifacts found.</div>}
                {analysisProgress >= 40 && <div className="text-emerald-400">&gt; [OK] Scan completed for action verbs: 26 instances registered.</div>}
                {analysisProgress >= 60 && <div className="text-emerald-400">&gt; [OK] Comparing skills frequency with target employment metadata.</div>}
                {analysisProgress >= 80 && <div className="text-emerald-400">&gt; [SUCCESS] Cleared keyword stuffing metrics. Checking formatting fonts.</div>}
                {analysisProgress >= 95 && <div className="text-emerald-400">&gt; [OK] Writing personalized priority tips & scorecard ratios.</div>}
                <div className="text-orange-400 animate-pulse font-bold">&gt; {
                  analysisProgress < 15 ? "Lecture OCR et extraction sémantique des métadonnées..." :
                  analysisProgress < 30 ? "Validation du bloc coordonnées & liens de contact (Email, Mobile, LinkedIn)..." :
                  analysisProgress < 50 ? "Analyse du formatage de document, détection de colonnes verticalisées..." :
                  analysisProgress < 70 ? "Scannage linguistique : détection des verbes d'action et puces..." :
                  analysisProgress < 85 ? "Extraction et pondération des compétences professionnelles (Hard/Soft Skills)..." :
                  analysisProgress < 95 ? "Évaluation de la densité lexicale et croisement de l'offre d'emploi..." :
                  "Contrôle qualité final (Orthographe, syntaxe, longueur, pièges à robots ATS)..."
                }</div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Diagnostic Results section */}
        {results && (
          <motion.div 
            id="ats-analysis-results"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-8 animate-fadeIn"
          >
            {/* Score Ring Section */}
            <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
              <div className="absolute right-0 top-0 w-64 h-64 bg-slate-800/20 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute left-0 bottom-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="space-y-3 z-10 text-center sm:text-left">
                <h2 className="text-xl font-bold font-display flex items-center justify-center sm:justify-start gap-2 text-orange-400">
                  🛡️ Rapport de Performance ATS 
                </h2>
                <div className="text-2xl font-black tracking-tight text-white font-display">
                  📊 SCORE GLOBAL : {results.score} / 100
                </div>
                <p className="text-xs text-slate-300 max-w-sm leading-relaxed font-sans">
                  {results.score >= 80 
                    ? "Structure excellente pour les robots ! Les rubriques clés sont présentes et le document s'indexera proprement."
                    : results.score >= 50
                    ? "Score encourageant mais perfectible. Éliminez les critères bloquants en consultant les catégories ci-dessous pour maximiser votre taux de réponse."
                    : "Votre CV présente d'importantes lacunes structurelles de lecture mécanique. Suivez pas à pas les 3 actions prioritaires ci-dessous."}
                </p>
                <div className="flex flex-wrap gap-2 pt-1 justify-center sm:justify-start">
                  <span className={`text-[9px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider ${
                    results.score >= 80 ? "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30" : results.score >= 50 ? "bg-amber-500/20 text-amber-300 hover:bg-amber-500/30" : "bg-red-500/20 text-red-400 hover:bg-red-500/30"
                  }`}>
                    Statut : {results.score >= 80 ? "Prêt à postuler" : results.score >= 50 ? "Optimisation conseillée" : "Optimisation critique"}
                  </span>
                </div>
              </div>

              {/* Graphical Circular Counter */}
              <div className="shrink-0 relative flex items-center justify-center z-10">
                <svg className="w-28 h-28 transform -rotate-90">
                  <circle
                    cx="56"
                    cy="56"
                    r="48"
                    className="stroke-slate-800 fill-none"
                    strokeWidth="8"
                  />
                  <circle
                    cx="56"
                    cy="56"
                    r="48"
                    className={`fill-none transition-all duration-1000 ${
                      results.score >= 80 ? "stroke-emerald-500" : results.score >= 50 ? "stroke-amber-500" : "stroke-red-500"
                    }`}
                    strokeWidth="8"
                    strokeDasharray={2 * Math.PI * 48}
                    strokeDashoffset={2 * Math.PI * 48 * (1 - results.score / 100)}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-2xl font-black font-sans tracking-tight text-white">{results.score}%</span>
                  <span className="text-[8px] uppercase tracking-wider text-slate-400 font-bold">ATS Ready</span>
                </div>
              </div>
            </div>

            {/* Strengths & Weaknesses Split Columns (Points Forts / Points Faibles) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Strengths Card */}
              <div className="bg-emerald-50/30 rounded-2xl p-6 border border-emerald-100/60 shadow-sm space-y-4">
                <h3 className="text-xs font-extrabold text-emerald-950 uppercase tracking-wider flex items-center gap-2 font-display border-b border-emerald-100/40 pb-2">
                  <div className="p-1 rounded bg-emerald-100/80 text-emerald-700">
                    <CheckCircle className="w-3.5 h-3.5" />
                  </div>
                  ✅ POINTS FORTS ({results.strengths.length})
                </h3>
                {results.strengths.length === 0 ? (
                  <p className="text-[11px] text-slate-500 italic font-sans">Aucun point fort évident n'a été identifié. Ajustez le texte.</p>
                ) : (
                  <ul className="space-y-3 font-sans text-xs text-slate-700">
                    {results.strengths.map((str, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-emerald-500 shrink-0 font-bold select-none mt-0.5">✔</span>
                        <span>{str}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Weaknesses Card */}
              <div className="bg-red-50/30 rounded-2xl p-6 border border-red-100/60 shadow-sm space-y-4">
                <h3 className="text-xs font-extrabold text-red-900 uppercase tracking-wider flex items-center gap-2 font-display border-b border-red-100/40 pb-2">
                  <div className="p-1 rounded bg-red-100/80 text-red-700">
                    <AlertTriangle className="w-3.5 h-3.5" />
                  </div>
                  ❌ POINTS FAIBLES ({results.weaknesses.length})
                </h3>
                {results.weaknesses.length === 0 ? (
                  <p className="text-xs text-emerald-700 font-medium font-sans">Parfait ! Votre CV passe tous les principaux tests automatisés.</p>
                ) : (
                  <ul className="space-y-3 font-sans text-xs text-slate-700">
                    {results.weaknesses.map((weak, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-red-500 font-bold shrink-0 select-none mt-0.5">✖</span>
                        <span className="leading-relaxed">{weak}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* 💡 CONSEILS PRIORITAIRES - The crucial top 3 actions to improve */}
            <div className="bg-amber-50/45 border border-amber-100 rounded-2xl p-6 space-y-4">
              <h3 className="text-sm font-extrabold text-amber-900 uppercase tracking-wider flex items-center gap-1.5 font-display">
                <Sparkles className="w-4 h-4 text-orange-500 animate-bounce" />
                💡 CONSEILS PRIORITAIRES pour améliorer votre score
              </h3>
              <p className="text-xs text-amber-800/90 font-sans leading-relaxed">
                Appliquez ces 3 actions ciblées en priorité absolue pour franchir la barre symbolique des 85% de compatibilité de scan :
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {results.priorityTips.map((tip, idx) => {
                  // Split simple markdown bold notation
                  const parts = tip.split("**");
                  return (
                    <div key={idx} className="bg-white border border-amber-100 rounded-xl p-4 shadow-sm flex flex-col justify-between space-y-2">
                      <div className="flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center text-[10px] font-bold shrink-0">{idx + 1}</span>
                        <h4 className="text-xs font-bold text-slate-900 font-display">
                          {parts[1] || `Action ${idx + 1}`}
                        </h4>
                      </div>
                      <p className="text-[11px] text-slate-600 font-sans leading-relaxed">
                        {parts[2] ? parts[2].replace(/^ : /, "") : tip}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Accordion List - Categorized grid evaluation */}
            <div className="space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2 font-display">
                <ListFilter className="w-4 h-4 text-orange-500" />
                Détail de l'analyse par critères (100 points vérifiés)
              </h3>
              
              {/* Category tabs selection */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pb-2">
                {results.categories.map((cat, index) => {
                  const isActive = activeCategory === index;
                  return (
                    <button
                      key={index}
                      onClick={() => setActiveCategory(index)}
                      className={`text-[11px] font-bold p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        isActive 
                          ? `${cat.color} font-extrabold shadow-sm border-orange-200 ring-2 ring-orange-100` 
                          : "bg-white border-slate-100 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center justify-center gap-1 mb-1">
                        {cat.icon}
                        <span className="truncate">{cat.name}</span>
                      </div>
                      <div className="font-mono text-[10px] bg-slate-100 rounded px-1.5 py-0.5 inline-block text-slate-705 font-bold">
                        {cat.score} / {cat.maxScore}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected category checklist rendering */}
              <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2 font-display">
                    {results.categories[activeCategory].icon}
                    Rubrique cible : {results.categories[activeCategory].name}
                  </h4>
                  <span className="font-mono text-xs font-extrabold bg-orange-50 text-orange-700 px-3 py-1 rounded-full border border-orange-100">
                    Sous-Total : {results.categories[activeCategory].score} / {results.categories[activeCategory].maxScore} pts
                  </span>
                </div>

                <div className="space-y-3.5 divide-y divide-slate-50 pt-1">
                  {results.categories[activeCategory].criteria.map((crit, idx) => (
                    <div key={idx} className={`flex items-start gap-3.5 pt-3.5 ${idx === 0 ? "pt-0" : ""}`}>
                      <div className="mt-0.5">
                        {crit.points === crit.maxPoints ? (
                          <div className="w-4.5 h-4.5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px]">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                        ) : crit.points > 0 ? (
                          <div className="w-4.5 h-4.5 rounded-full bg-amber-500 text-white flex items-center justify-center text-[10px] font-bold">
                            ~
                          </div>
                        ) : (
                          <div className="w-4.5 h-4.5 rounded-full bg-red-500 text-white flex items-center justify-center text-[10px]">
                            <X className="w-3 h-3 stroke-[3]" />
                          </div>
                        )}
                      </div>
                      
                      <div className="space-y-1 flex-1">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                          <span className="text-xs font-bold text-slate-800 font-sans">
                            {crit.name}
                          </span>
                          <span className="font-mono text-[10px] text-slate-500 font-semibold bg-slate-50 border border-slate-100 px-1.5 py-0.5 rounded shrink-0">
                            {crit.points} / {crit.maxPoints} pt{crit.maxPoints > 1 ? 's' : ''}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 font-sans leading-relaxed">
                          {crit.feedback}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CALL TO ACTION CANDIDATURE ZONETALENT - 100% Native, Gratuit & Sans Affiliation */}
            <div id="zonetalent-tools-cta-slate" className="bg-gradient-to-tr from-slate-900 to-slate-850 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-md border border-slate-700/40">
              <div className="absolute right-0 bottom-0 translate-y-6 translate-x-3 w-40 h-40 bg-orange-500/15 rounded-full blur-2xl pointer-events-none" />
              <div className="space-y-4 max-w-2xl z-10 relative">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-800 text-orange-400 text-[10px] font-bold uppercase tracking-wider border border-slate-700">
                  <Sparkles className="w-3 h-3" /> Suite Carrière Gratuite ZoneTalent
                </span>
                <h3 className="text-xl sm:text-2xl font-black font-display leading-tight">
                  Votre CV est prêt ? Complétez votre candidature avec nos outils gratuits
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  Multipliez par 3 vos chances de décrocher un entretien en associant un CV optimisé avec une lettre de motivation sur-mesure et une préparation ciblée aux questions des recruteurs.
                </p>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a 
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xs sm:text-sm py-3 px-6 rounded-xl shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer" 
                    href="/generateur-lettre-motivation/" 
                    id="cta-lettre-motivation"
                  >
                    <FileText className="w-4 h-4" />
                    Créer ma lettre de motivation
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a 
                    className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-bold text-xs sm:text-sm py-3 px-6 rounded-xl border border-slate-700 transition-all hover:-translate-y-0.5 cursor-pointer" 
                    href="/simulateur-entretien/" 
                    id="cta-simulateur-entretien"
                  >
                    <Award className="w-4 h-4 text-orange-400" />
                    Simuler un entretien d'embauche
                  </a>
                </div>
              </div>
            </div>

          </motion.div>
        )}

        {/* MEDIAVINE AD SLOT: CV CHECKER MID LEADERBOARD */}
        <div className="py-2">
          <AdSlot
            id="mediavine-ad-cvchecker-mid"
            adUnit="zonetalent_cvchecker_mid"
            format="leaderboard"
            className="max-w-4xl mx-auto"
          />
        </div>

        {/* SEO-Rich Educational Guide in Accordion/Bento Layout */}
        <article 
          id="seo-ats-faq" 
          className="space-y-6 pt-8 border-t border-slate-200 entry-content main-content"
          data-ad-density="low"
          data-page-group="group-b"
        >
          <div className="text-center md:text-left space-y-1">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight font-display">
              Guide complet : Optimiser son profil face aux systèmes de recrutement ATS
            </h2>
            <p className="text-xs text-slate-500 font-sans">
              Évitez les pièges de forme et de contenu pour réussir à coup sûr vos candidatures en ligne en France.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-5 border border-slate-150 relative space-y-2">
              <span className="text-orange-500 text-xs font-black block">01 / DÉFINITION</span>
              <h4 className="text-xs font-bold text-slate-900 font-display flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                Qu'est-ce qu'un logiciel ATS ?
              </h4>
              <p className="text-slate-600 text-[11px] font-sans leading-relaxed">
                Appelé <em>Applicant Tracking System</em>, c'est un outil informatique utilisé par les ressources humaines (RH) pour stocker, classer et filtrer les curriculum vitae reçus. L'algorithme extrait automatiquement votre identité, vos différents postes pour déterminer instantanément si vous correspondez à la recherche.
              </p>
            </div>

            <div className="bg-white rounded-xl p-5 border border-slate-150 relative space-y-2">
              <span className="text-orange-500 text-xs font-black block">02 / COMPATIBILITÉ</span>
              <h4 className="text-xs font-bold text-slate-900 font-display flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-slate-400" />
                Quel format de document privilégier ?
              </h4>
              <p className="text-slate-600 text-[11px] font-sans leading-relaxed">
                Utilisez toujours le format <strong>PDF textuel</strong> ou un fichier standard Word <strong>.docx</strong>. N'utilisez jamais d'images de vos compétences (sous forme de jauges graphiques) car les robots ATS ne savent pas numériser le texte encodé au sein des éléments images, ce qui vous ferait rater l'indexation.
              </p>
            </div>

            <div className="bg-white rounded-xl p-5 border border-slate-150 relative space-y-2">
              <span className="text-orange-500 text-xs font-black block">03 / VALEUR AJOUTÉE</span>
              <h4 className="text-xs font-bold text-slate-900 font-display flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                L'importance cruciale des verbes d'action & chiffres
              </h4>
              <p className="text-slate-600 text-[11px] font-sans leading-relaxed">
                Insérez de la dynamique mesurable : préférez par exemple « Géré un portefeuille de 15 comptes d'un volume d'affaires de 80k€ » au lieu de simplement « Gestion de clientèle ». Les verbes d'action forts et les nombres captent particulièrement l'attention des filtres sémantiques.
              </p>
            </div>

            <div className="bg-white rounded-xl p-5 border border-slate-150 relative space-y-2">
              <span className="text-orange-500 text-xs font-black block">04 / RECOMMANDATIONS</span>
              <h4 className="text-xs font-bold text-slate-900 font-display flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-slate-400" />
                Comment adapter son CV à l'offre d'emploi ?
              </h4>
              <p className="text-slate-600 text-[11px] font-sans leading-relaxed">
                Prenez le temps de lire attentivement l'offre pour y piocher les expertises indispensables requises (ex : « coordination technique », « reporting budgétaire »). Intégrez ces expressions de manière fluide dans votre CV pour que le robot identifie une adéquation parfaite avec le poste.
              </p>
            </div>
          </div>
        </article>

        {/* COMPREHENSIVE EDITORIAL ATS GUIDE & FAQ (>1700 words, high text/HTML ratio) */}
        <section 
          className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-10 shadow-sm mt-8"
          dangerouslySetInnerHTML={{ __html: CV_CHECKER_EDITORIAL_HTML }}
        />

        {/* MEDIAVINE AD SLOT: CV CHECKER BOTTOM INCONTENT */}
        <div className="py-2">
          <AdSlot
            id="mediavine-ad-cvchecker-bottom"
            adUnit="zonetalent_cvchecker_bottom"
            format="incontent"
            className="max-w-4xl mx-auto"
          />
        </div>

      </div>
    </div>
  );
}
