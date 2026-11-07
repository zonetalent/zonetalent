import React, { useState, useEffect, useRef, useMemo } from "react";
import { 
  Sparkles, 
  Play, 
  Pause, 
  RotateCcw, 
  Star, 
  Download, 
  Copy, 
  Search, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle, 
  HelpCircle, 
  AlertCircle, 
  Info, 
  BookOpen, 
  Clock, 
  FileText, 
  ChevronRight, 
  ChevronDown, 
  Maximize2,
  ListRestart,
  Check,
  Bookmark,
  Share2,
  Code
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { jsPDF } from "jspdf";
import { INTERVIEW_QUESTIONS } from "../data/interviewQuestions";
import { InterviewQuestion, QuestionCategory } from "../types/interview";
import AdSlot from "./AdSlot";

export default function InterviewSimulatorView() {
  // Navigation & Filtering States
  const [activeTab, setActiveTab] = useState<"random" | "course" | "favorites">("random");
  const [selectedCategory, setSelectedCategory] = useState<QuestionCategory | "toutes">("toutes");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Question navigation states
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showTips, setShowTips] = useState(false);
  const [showExample, setShowExample] = useState(false);

  // Favorites & Notes states persisted in localStorage
  const [favorites, setFavorites] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem("zt_interview_favorites");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [userNotes, setUserNotes] = useState<Record<number, string>>(() => {
    try {
      const saved = localStorage.getItem("zt_interview_notes");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Timer States
  const [timerLimit, setTimerLimit] = useState<number>(180); // 180s = 3 mins default
  const [timeLeft, setTimeLeft] = useState<number>(180);
  const [timerActive, setTimerActive] = useState<boolean>(false);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Course / Parcours Complet States
  const [courseRunning, setCourseRunning] = useState(false);
  const [courseQuestionsCount, setCourseQuestionsCount] = useState<number>(5);
  const [coursePool, setCoursePool] = useState<InterviewQuestion[]>([]);
  const [courseCurrentStep, setCourseCurrentStep] = useState(0);
  const [courseCompleted, setCourseCompleted] = useState(false);

  // FAQ state
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Standalone Code Exporter State
  const [showCodeExporter, setShowCodeExporter] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedNotes, setCopiedNotes] = useState(false);

  // Toast notification state
  const [toast, setToast] = useState<{ message: string; show: boolean }>({ message: "", show: false });

  const triggerToast = (msg: string) => {
    setToast({ message: msg, show: true });
    setTimeout(() => setToast({ message: "", show: false }), 3000);
  };

  const copyCurrentNote = () => {
    if (currentQuestion) {
      const text = userNotes[currentQuestion.id] || "";
      if (!text.trim()) {
        triggerToast("Votre brouillon est vide. Écrivez quelque chose d'abord !");
        return;
      }
      navigator.clipboard.writeText(text)
        .then(() => {
          setCopiedNotes(true);
          triggerToast("📋 Brouillon de réponse copié dans le presse-papiers !");
          setTimeout(() => setCopiedNotes(false), 2000);
        })
        .catch(() => {
          triggerToast("Erreur lors de la copie.");
        });
    }
  };

  const clearCurrentNote = () => {
    if (currentQuestion) {
      const text = userNotes[currentQuestion.id] || "";
      if (!text.trim()) {
        return;
      }
      if (window.confirm("Êtes-vous sûr de vouloir effacer votre brouillon de réponse pour cette question ?")) {
        handleNoteChange(currentQuestion.id, "");
        triggerToast("Brouillon effacé.");
      }
    }
  };

  // Sync favorites & notes to localStorage
  useEffect(() => {
    localStorage.setItem("zt_interview_favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("zt_interview_notes", JSON.stringify(userNotes));
  }, [userNotes]);

  // Handle Note Changes
  const handleNoteChange = (qId: number, text: string) => {
    setUserNotes(prev => ({ ...prev, [qId]: text }));
  };

  // Filter Pool based on parameters (only used in Random and Favorites tab)
  const filteredQuestions = useMemo(() => {
    return INTERVIEW_QUESTIONS.filter(q => {
      // Category filter
      if (selectedCategory !== "toutes" && q.category !== selectedCategory) {
        return false;
      }
      // Favorites filter
      if (activeTab === "favorites" && !favorites.includes(q.id)) {
        return false;
      }
      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesQuestion = q.question.toLowerCase().includes(query);
        const matchesTips = q.conseils.toLowerCase().includes(query);
        const matchesKeywords = q.keywords?.some(k => k.toLowerCase().includes(query));
        return matchesQuestion || matchesTips || matchesKeywords;
      }
      return true;
    });
  }, [selectedCategory, searchQuery, activeTab, favorites]);

  // Read current active question based on tab/mode
  const currentQuestion = useMemo<InterviewQuestion | null>(() => {
    if (courseRunning) {
      if (coursePool.length > 0 && courseCurrentStep < coursePool.length) {
        return coursePool[courseCurrentStep];
      }
      return null;
    }

    if (filteredQuestions.length > 0) {
      // Safety bound check
      const idx = Math.min(currentQuestionIndex, filteredQuestions.length - 1);
      return filteredQuestions[idx] || null;
    }
    return null;
  }, [courseRunning, coursePool, courseCurrentStep, filteredQuestions, currentQuestionIndex]);

  // Reset indices if filters or tabs change
  useEffect(() => {
    setCurrentQuestionIndex(0);
    setShowTips(false);
    setShowExample(false);
  }, [selectedCategory, searchQuery, activeTab]);

  // Timer logic
  useEffect(() => {
    if (timerActive) {
      timerIntervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setTimerActive(false);
            if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
            triggerToast("⏰ Temps écoulé pour cette question ! Pas de stress, continuez de rédiger.");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    }

    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [timerActive]);

  // Restart timer on question change if config is active
  useEffect(() => {
    if (timerLimit > 0) {
      setTimeLeft(timerLimit);
      setTimerActive(false);
    }
  }, [currentQuestionIndex, courseCurrentStep, timerLimit, courseRunning]);

  // Toggle Favorite
  const toggleFavorite = (qId: number) => {
    if (favorites.includes(qId)) {
      setFavorites(favorites.filter(id => id !== qId));
      triggerToast("Retiré des favoris.");
    } else {
      setFavorites([...favorites, qId]);
      triggerToast("Ajouté aux favoris ! Retrouvez-le dans l'onglet dédié.");
    }
  };

  // Next Question triggers
  const handleNextQuestion = () => {
    setShowTips(false);
    setShowExample(false);

    if (courseRunning) {
      if (courseCurrentStep < coursePool.length - 1) {
        setCourseCurrentStep(prev => prev + 1);
      } else {
        setCourseCompleted(true);
        setCourseRunning(false);
        setTimerActive(false);
        triggerToast("🎉 Félicitations ! Parcours d'entretien terminé !");
      }
    } else {
      if (filteredQuestions.length > 1) {
        setCurrentQuestionIndex((prev) => (prev + 1) % filteredQuestions.length);
      }
    }
  };

  const handlePrevQuestion = () => {
    setShowTips(false);
    setShowExample(false);

    if (courseRunning) {
      if (courseCurrentStep > 0) {
        setCourseCurrentStep(prev => prev - 1);
      }
    } else {
      if (filteredQuestions.length > 1) {
        setCurrentQuestionIndex((prev) => (prev - 1 + filteredQuestions.length) % filteredQuestions.length);
      }
    }
  };

  const drawRandomQuestion = () => {
    if (filteredQuestions.length > 1) {
      setShowTips(false);
      setShowExample(false);
      let randIdx = Math.floor(Math.random() * filteredQuestions.length);
      // Avoid picking the exact same index consecutive times
      if (randIdx === currentQuestionIndex) {
        randIdx = (randIdx + 1) % filteredQuestions.length;
      }
      setCurrentQuestionIndex(randIdx);
      triggerToast("🎲 Nouvelle question tirée au hasard !");
    } else if (filteredQuestions.length === 1) {
      triggerToast("Un seul élément correspond à vos filtres.");
    } else {
      triggerToast("Aucune question ne correspond aux filtres actifs.");
    }
  };

  // Start course / Parcours complet
  const startCourse = () => {
    // Collect questions according to selected category
    const pool = INTERVIEW_QUESTIONS.filter(q => {
      if (selectedCategory !== "toutes" && q.category !== selectedCategory) {
        return false;
      }
      return true;
    });

    if (pool.length === 0) {
      triggerToast("Erreur : aucune question disponible pour ce filtre.");
      return;
    }

    // Shuffle pool
    const shuffled = [...pool].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, Math.min(courseQuestionsCount, shuffled.length));

    setCoursePool(selected);
    setCourseCurrentStep(0);
    setCourseRunning(true);
    setCourseCompleted(false);
    setShowTips(false);
    setShowExample(false);
    if (timerLimit > 0) {
      setTimeLeft(timerLimit);
      setTimerActive(true);
    }
    triggerToast(`🚀 Parcours de ${selected.length} questions démarré ! À vous de jouer.`);
  };

  const quitCourse = () => {
    setCourseRunning(false);
    setCourseCompleted(false);
    setTimerActive(false);
    triggerToast("Parcours interrompu.");
  };

  // Export PDF via jsPDF
  const exportPDF = (q: InterviewQuestion) => {
    try {
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });

      const primaryColor = "#1e40af"; // Darker blue
      const textColor = "#1e293b";
      const lightGray = "#f8fafc";

      // Styles and headers
      doc.setFillColor(37, 99, 235); // Blue #2563eb
      doc.rect(0, 0, 210, 40, "F");

      doc.setTextColor(255, 255, 255);
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(20);
      doc.text("ZoneTalent - Assistant d'Entretien", 20, 18);
      
      doc.setFont("Helvetica", "normal");
      doc.setFontSize(10);
      doc.text("Fiche de préparation d'entretien d'embauche - 100% gratuit", 20, 26);

      // Section Question
      doc.setTextColor(primaryColor);
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(14);
      doc.text("LA QUESTION D'ENTRETIEN", 20, 55);

      doc.setTextColor(textColor);
      doc.setFontSize(11);
      doc.setFont("Helvetica", "bold");
      const splitQuestion = doc.splitTextToSize(q.question, 170);
      doc.text(splitQuestion, 20, 63);

      let currentY = 63 + (splitQuestion.length * 6) + 6;

      // Badges
      doc.setFillColor(239, 246, 255);
      doc.rect(20, currentY, 170, 8, "F");
      doc.setTextColor(37, 99, 235);
      doc.setFontSize(9);
      doc.setFont("Helvetica", "bold");
      doc.text(`Catégorie : ${q.category.toUpperCase()}  |  Type : ${q.type.toUpperCase()}`, 24, currentY + 5.5);

      currentY += 16;

      // Section Conseils
      doc.setTextColor(primaryColor);
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(12);
      doc.text("CONSEILS DE RÉDACTION :", 20, currentY);

      doc.setTextColor(textColor);
      doc.setFont("Helvetica", "normal");
      doc.setFontSize(10);
      const splitTips = doc.splitTextToSize(q.conseils, 170);
      doc.text(splitTips, 20, currentY + 6);

      currentY += (splitTips.length * 5) + 12;

      // Section Exemple de Réponse
      doc.setTextColor(primaryColor);
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(12);
      doc.text("EXEMPLE DE RÉPONSE RECOMMANDÉE :", 20, currentY);

      doc.setTextColor(textColor);
      doc.setFont("Helvetica", "normal");
      doc.setFontSize(10);
      const splitExample = doc.splitTextToSize(q.exemple, 170);
      doc.text(splitExample, 20, currentY + 6);

      currentY += (splitExample.length * 5) + 14;

      // User Draft Notes
      const notes = userNotes[q.id]?.trim();
      if (notes) {
        // If layout runs out of space, add page
        if (currentY + 40 > 280) {
          doc.addPage();
          currentY = 25;
        }

        doc.setDrawColor(37, 99, 235);
        doc.setLineWidth(0.5);
        doc.line(20, currentY - 4, 190, currentY - 4);

        doc.setTextColor(primaryColor);
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(12);
        doc.text("VOS NOTES / BROUILLON DE RÉPONSE :", 20, currentY);

        doc.setTextColor(textColor);
        doc.setFont("Helvetica", "oblique");
        doc.setFontSize(10);
        const splitNotes = doc.splitTextToSize(notes, 170);
        doc.text(splitNotes, 20, currentY + 6);
        currentY += (splitNotes.length * 5) + 12;
      }

      // Footer
      if (currentY + 20 > 280) {
        doc.addPage();
        currentY = 25;
      }
      doc.setFont("Helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text("Généré gratuitement sur ZoneTalent.net — Préparez vos entretiens, décrochez votre job idéal.", 20, 280);

      const cleanFilename = q.question
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .substring(0, 30);

      doc.save(`preparation-entretien-${cleanFilename}.pdf`);
      triggerToast("📥 Votre fiche PDF a été générée avec succès !");
    } catch (err) {
      console.error(err);
      triggerToast("Erreur technique lors de l'export du PDF.");
    }
  };

  // Code HTML standalone template text (50 questions + responsive CSS + vanilla JS + LocalStorage + jsPDF)
  const standaloneHTMLCode = useMemo(() => {
    const questionsJSON = JSON.stringify(INTERVIEW_QUESTIONS, null, 2);
    return `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Simulateur d'Entretiens d'Embauche - ZoneTalent.net</title>
    <!-- Tailwind CSS Play CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <!-- Lucide Icons (loaded via development script for easy render) -->
    <script src="https://unpkg.com/lucide@latest"></script>
    <!-- jsPDF library CDN -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
    <style>
        body {
            font-family: 'Inter', sans-serif;
            background-color: #f8fafc;
        }
        .custom-shadow {
            box-shadow: 0 10px 25px -5px rgba(37, 99, 235, 0.05), 0 8px 10px -6px rgba(37, 99, 235, 0.05);
        }
    </style>
</head>
<body class="min-h-screen flex flex-col selection:bg-blue-500 selection:text-white text-slate-800">

    <!-- Top Announcement Bar -->
    <div class="bg-blue-600 text-white py-2 px-4 text-center text-xs font-semibold">
        🛡️ 100 % gratuit • Sans API externe • Aucune inscription requise • Conforme RGPD
    </div>

    <!-- Header -->
    <header class="bg-white border-b border-slate-100 py-4 px-6 md:px-12 flex justify-between items-center">
        <div class="flex items-center space-x-2">
            <span class="text-xl font-black tracking-tight text-blue-600">Zone<span class="text-slate-900">Talent</span></span>
            <span class="bg-blue-50 text-blue-700 text-[10px] px-2 py-0.5 rounded-full font-bold">ASSISTANT PRO</span>
        </div>
        <div class="text-xs text-slate-400 font-medium">Préparation aux Entretiens</div>
    </header>

    <main class="max-w-6xl mx-auto px-4 py-8 md:py-12 flex-grow w-full">
        <!-- Hero Header -->
        <div class="text-center max-w-2xl mx-auto mb-10">
            <h1 class="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                Simulateur de Questions d'Entretien d'Embauche
            </h1>
            <p class="text-slate-500 text-sm mt-3 leading-relaxed">
                Entraînez-vous à répondre aux questions les plus redoutées par les recruteurs. Rédigez vos notes directement en ligne, gérez vos favoris et téléchargez vos fiches au format PDF.
            </p>
        </div>

        <!-- Filter Controls -->
        <div class="bg-white border border-slate-200 rounded-2xl p-4 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
            <div class="flex flex-wrap items-center gap-2" id="categoryFilters">
                <button onclick="changeCategory('toutes')" class="category-btn px-4 py-2 rounded-xl text-xs font-semibold bg-blue-600 text-white transition-all">Toutes</button>
                <button onclick="changeCategory('classique')" class="category-btn px-4 py-2 rounded-xl text-xs font-semibold bg-slate-50 text-slate-600 hover:bg-slate-100 transition-all">Générales (20)</button>
                <button onclick="changeCategory('technique')" class="category-btn px-4 py-2 rounded-xl text-xs font-semibold bg-slate-50 text-slate-600 hover:bg-slate-100 transition-all">Métier &amp; Technique (15)</button>
                <button onclick="changeCategory('comportemental')" class="category-btn px-4 py-2 rounded-xl text-xs font-semibold bg-slate-50 text-slate-600 hover:bg-slate-100 transition-all">Méthode STAR (15)</button>
            </div>
            <div class="relative w-full md:w-72">
                <input type="text" id="searchInput" oninput="handleSearch()" placeholder="Rechercher par mots-clés..." class="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 outline-none">
                <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-2.5"></i>
            </div>
        </div>

        <!-- Mode Select Tabs -->
        <div class="flex border-b border-slate-200 mb-6 gap-6">
            <button onclick="setMode('random')" id="tab-random" class="tab-btn pb-3 text-sm font-bold border-b-2 border-blue-600 text-blue-600">🎲 Question Hasard / Libre</button>
            <button onclick="setMode('course')" id="tab-course" class="tab-btn pb-3 text-sm font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-600">⏱️ Parcours Entraînement Chrono</button>
            <button onclick="setMode('favorites')" id="tab-favorites" class="tab-btn pb-3 text-sm font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-600">⭐️ Favoris</button>
        </div>

        <!-- Simulator Frame -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            <!-- Left Side: Simulator Card -->
            <div class="lg:col-span-8 space-y-6">
                
                <!-- Setup Screen for Course Mode (Initially Hidden) -->
                <div id="course-setup" class="hidden bg-white border border-slate-200 rounded-2xl p-6 md:p-8 text-center space-y-6 custom-shadow">
                    <div class="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto">
                        <i data-lucide="clock" class="w-8 h-8"></i>
                    </div>
                    <div class="max-w-md mx-auto space-y-2">
                        <h2 class="text-xl font-bold text-slate-900">Configurez votre Session d'Entraînement</h2>
                        <p class="text-xs text-slate-500">Un parcours aléatoire minuté avec chrono pour simuler l'intensité d'un vrai entretien de recrutement.</p>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto text-left">
                        <div class="space-y-1.5">
                            <label class="text-[11px] font-bold text-slate-500 uppercase">Nombre de questions</label>
                            <select id="courseLength" class="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs outline-none">
                                <option value="5">5 questions</option>
                                <option value="10">10 questions</option>
                                <option value="15">15 questions</option>
                            </select>
                        </div>
                        <div class="space-y-1.5">
                            <label class="text-[11px] font-bold text-slate-500 uppercase">Temps par question</label>
                            <select id="courseTimer" class="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs outline-none">
                                <option value="180">3 minutes (Standard)</option>
                                <option value="120">2 minutes (Rapide)</option>
                                <option value="60">1 minute (Challenge)</option>
                                <option value="0">Pas de chronomètre</option>
                            </select>
                        </div>
                    </div>

                    <button onclick="startCourse()" class="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all inline-flex items-center space-x-2">
                        <i data-lucide="play" class="w-4 h-4"></i>
                        <span>Lancer la Simulation</span>
                    </button>
                </div>

                <!-- Course Complete Recap (Initially Hidden) -->
                <div id="course-complete" class="hidden bg-white border border-slate-200 rounded-2xl p-6 md:p-8 text-center space-y-6 custom-shadow">
                    <div class="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto">
                        <i data-lucide="check-circle" class="w-8 h-8"></i>
                    </div>
                    <div class="space-y-2">
                        <h2 class="text-2xl font-black text-slate-900">Entraînement Terminé !</h2>
                        <p class="text-sm text-slate-500">Félicitations, vous êtes allé au bout de votre session de préparation.</p>
                    </div>
                    <p class="text-xs text-slate-400 max-w-md mx-auto">
                        Chaque effort de préparation augmente vos chances de réussite de 80 %. Vos brouillons de notes sont enregistrés dans votre navigateur.
                    </p>
                    <div class="flex justify-center space-x-3">
                        <button onclick="resetToCourseSetup()" class="px-5 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl text-xs font-semibold transition-all">
                            Relancer une session
                        </button>
                        <button onclick="setMode('random')" class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition-all">
                            Retour aux questions libres
                        </button>
                    </div>
                </div>

                <!-- Main Active Question Card -->
                <div id="question-card" class="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 custom-shadow space-y-6">
                    <!-- Card Top Header -->
                    <div class="flex justify-between items-center">
                        <div class="flex items-center space-x-2">
                            <span id="questionCategoryBadge" class="bg-blue-50 text-blue-600 text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">Classique</span>
                            <span id="questionTypeBadge" class="bg-slate-100 text-slate-500 text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">Générale</span>
                        </div>
                        <button onclick="handleFavoriteToggle()" class="p-2 rounded-full border border-slate-100 text-slate-300 hover:text-yellow-500 hover:bg-yellow-50 transition-all">
                            <i data-lucide="star" class="w-5 h-5 fill-current"></i>
                        </button>
                    </div>

                    <!-- Question Body -->
                    <div class="space-y-2 py-4">
                        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">QUESTION CONCERNÉE</span>
                        <h2 id="questionText" class="text-lg md:text-2xl font-bold text-slate-900 leading-snug">
                            Veuillez charger une question.
                        </h2>
                    </div>

                    <!-- Progress Indicator for Course Mode -->
                    <div id="course-progress-bar" class="hidden space-y-2">
                        <div class="flex justify-between text-[11px] font-bold text-slate-400 uppercase">
                            <span>Progression</span>
                            <span id="courseProgressText">1/5</span>
                        </div>
                        <div class="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div id="courseProgressFill" class="bg-blue-600 h-full transition-all duration-300" style="width: 20%;"></div>
                        </div>
                    </div>

                    <!-- Interactive Draft Notepad -->
                    <div class="space-y-2">
                        <div class="flex justify-between items-center">
                            <label class="text-[11px] font-bold text-slate-500 uppercase flex items-center space-x-1.5">
                                <i data-lucide="file-text" class="w-3.5 h-3.5 text-blue-500"></i>
                                <span>Votre Brouillon de réponse (Notes sauvegardées)</span>
                            </label>
                            <span class="text-[10px] text-slate-400">Persistant localement 🔒</span>
                        </div>
                        <textarea id="answerNotes" oninput="saveNotes()" placeholder="Tapez vos arguments de réponse, des exemples clés STAR, ou votre pitch pour vous entraîner ici..." class="w-full h-32 p-4 bg-slate-50 hover:bg-slate-50/50 border border-slate-200 rounded-2xl text-xs focus:ring-2 focus:ring-blue-500 outline-none transition-all"></textarea>
                    </div>

                    <!-- Navigation Action Bar -->
                    <div class="flex items-center justify-between border-t border-slate-100 pt-6">
                        <div class="flex space-x-2">
                            <button onclick="prevQuestion()" class="p-2.5 border border-slate-200 hover:bg-slate-50 rounded-xl transition-all">
                                <i data-lucide="arrow-left" class="w-4 h-4 text-slate-600"></i>
                            </button>
                            <button onclick="nextQuestion()" class="p-2.5 border border-slate-200 hover:bg-slate-50 rounded-xl transition-all">
                                <i data-lucide="arrow-right" class="w-4 h-4 text-slate-600"></i>
                            </button>
                        </div>

                        <div class="flex space-x-2">
                            <button onclick="drawRandomQuestion()" id="random-btn" class="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-all flex items-center space-x-1.5">
                                <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
                                <span>Question hasard</span>
                            </button>
                            <button onclick="downloadPDF()" class="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-all flex items-center space-x-1.5 shadow-sm">
                                <i data-lucide="download" class="w-3.5 h-3.5"></i>
                                <span>Télécharger Fiche PDF</span>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Revealers: Tips and Example Answers -->
                <div id="revelators-box" class="space-y-4">
                    <!-- Tips Section -->
                    <div class="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                        <button onclick="toggleTips()" class="w-full px-6 py-4 flex justify-between items-center bg-white hover:bg-slate-550/10 cursor-pointer font-semibold text-slate-800">
                            <span class="flex items-center space-x-2 text-xs md:text-sm">
                                <i data-lucide="help-circle" class="w-4 h-4 text-blue-500"></i>
                                <span>Afficher les conseils de rédaction du recruteur</span>
                            </span>
                            <i data-lucide="chevron-down" id="tips-arrow" class="w-4 h-4 text-slate-400 transition-all"></i>
                        </button>
                        <div id="tips-content" class="hidden p-6 border-t border-slate-100 bg-blue-50/20 text-xs md:text-sm text-slate-600 leading-relaxed">
                            Contenu conseil.
                        </div>
                    </div>

                    <!-- Example Section -->
                    <div class="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                        <button onclick="toggleExample()" class="w-full px-6 py-4 flex justify-between items-center bg-white hover:bg-slate-550/10 cursor-pointer font-semibold text-slate-800">
                            <span class="flex items-center space-x-2 text-xs md:text-sm">
                                <i data-lucide="book-open" class="w-4 h-4 text-emerald-500"></i>
                                <span>Afficher un exemple de réponse complète</span>
                            </span>
                            <i data-lucide="chevron-down" id="example-arrow" class="w-4 h-4 text-slate-400 transition-all"></i>
                        </button>
                        <div id="example-content" class="hidden p-6 border-t border-slate-100 bg-emerald-50/10 text-xs md:text-sm text-slate-600 leading-relaxed font-sans">
                            Contenu exemple.
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Side: Chronometer & Stats Widget -->
            <div class="lg:col-span-4 space-y-6">
                <!-- Chronomètre Widget -->
                <div class="bg-white border border-slate-200 rounded-2xl p-6 custom-shadow text-center space-y-4">
                    <div class="flex items-center justify-between border-b border-slate-50 pb-3">
                        <span class="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center space-x-1.5">
                            <i data-lucide="clock" class="w-4 h-4 text-blue-500"></i>
                            <span>CHRONOMÈTRE D'ENTRETIEN</span>
                        </span>
                        <span id="chronoBadge" class="bg-blue-50 text-blue-600 text-[10px] px-2 py-0.5 rounded font-semibold">ACTIF</span>
                    </div>

                    <!-- Digital Timer Display -->
                    <div class="py-2">
                        <h3 id="timerDisplay" class="text-4xl md:text-5xl font-black text-slate-800 font-mono tracking-tight">
                            03:00
                        </h3>
                        <p class="text-[10px] text-slate-400 mt-1">Simulez le rythme idéal de réponse en face-à-face</p>
                    </div>

                    <!-- Timer Bar -->
                    <div class="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div id="timerBarFill" class="bg-blue-600 h-full transition-all duration-1000" style="width: 100%;"></div>
                    </div>

                    <!-- Timer Controls -->
                    <div class="flex justify-center space-x-2 pt-2">
                        <button onclick="toggleTimer()" id="playPauseBtn" class="p-3 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl transition-all">
                            <i data-lucide="play" class="w-4 h-4"></i>
                        </button>
                        <button onclick="resetTimer()" class="p-3 bg-slate-50 hover:bg-slate-100 text-slate-500 rounded-xl transition-all">
                            <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
                        </button>
                    </div>
                    
                    <div class="bg-slate-50 rounded-xl p-3 text-left">
                        <p class="text-[10px] leading-relaxed text-slate-500">
                            <strong>Conseil Chrono :</strong> Une réponse d'entretien efficace doit durer entre <strong>1 min 30 s</strong> et <strong>3 minutes</strong>. Trop court donne une impression d'inachèvement, trop long perd l'intérêt du jury.
                        </p>
                    </div>
                </div>

                <!-- Stats and Quick Links Widget -->
                <div class="bg-slate-900 text-white rounded-2xl p-6 custom-shadow space-y-4">
                    <span class="text-[10px] font-bold text-blue-400 uppercase tracking-widest block">Vos statistiques d'entraînement</span>
                    <div class="grid grid-cols-2 gap-4">
                        <div class="bg-slate-800 p-3 rounded-xl border border-slate-700/50">
                            <span class="text-xl font-bold block text-white" id="statFavoritesCount">0</span>
                            <span class="text-[10px] text-slate-400">Questions favorites</span>
                        </div>
                        <div class="bg-slate-800 p-3 rounded-xl border border-slate-700/50">
                            <span class="text-xl font-bold block text-white" id="statDraftsCount">0</span>
                            <span class="text-[10px] text-slate-400">Brouillons rédigés</span>
                        </div>
                    </div>
                    <div class="text-[10px] text-slate-400 leading-relaxed">
                        Préparation locale sécurisée. Vos données restent sur cet appareil.
                    </div>
                </div>
            </div>
        </div>
    </main>

    <!-- Footer -->
    <footer class="bg-white border-t border-slate-100 py-6 mt-16 text-center text-xs text-slate-400">
        © 2026 ZoneTalent.net — Tous droits réservés. Outils de préparation de carrière gratuit.
    </footer>

    <!-- JS Logic -->
    <script>
        const QUESTIONS_DB = ${questionsJSON};

        // UI States
        let currentMode = 'random'; // 'random' | 'course' | 'favorites'
        let currentCategory = 'toutes';
        let searchQuery = '';
        let currentIdx = 0;
        let activePool = [...QUESTIONS_DB];

        // Favorites & Notes loaded from localStorage
        let favoritesList = JSON.parse(localStorage.getItem('zt_interview_favorites')) || [];
        let draftNotes = JSON.parse(localStorage.getItem('zt_interview_notes')) || {};

        // Chronometer parameters
        let timerActiveState = false;
        let timerLimitSeconds = 180;
        let timerLeftSeconds = 180;
        let timerInterval = null;

        // Course Mode states
        let courseRunningState = false;
        let courseStepIdx = 0;
        let courseLengthVal = 5;
        let courseQuestionsList = [];

        function initApp() {
            lucide.createIcons();
            updateActivePool();
            renderQuestion();
            updateStats();
        }

        function updateActivePool() {
            if (currentMode === 'favorites') {
                activePool = QUESTIONS_DB.filter(q => favoritesList.includes(q.id));
            } else {
                activePool = QUESTIONS_DB.filter(q => {
                    if (currentCategory !== 'toutes' && q.category !== currentCategory) return false;
                    
                    if (searchQuery.trim()) {
                        const qLower = q.question.toLowerCase();
                        const cLower = q.conseils.toLowerCase();
                        const query = searchQuery.toLowerCase();
                        return qLower.includes(query) || cLower.includes(query);
                    }
                    return true;
                });
            }
            
            // Boundary safety
            if (currentIdx >= activePool.length) {
                currentIdx = 0;
            }
        }

        function renderQuestion() {
            const card = document.getElementById('question-card');
            const revelators = document.getElementById('revelators-box');
            const setupScreen = document.getElementById('course-setup');
            const completeScreen = document.getElementById('course-complete');

            // Hide everything first
            card.classList.add('hidden');
            revelators.classList.add('hidden');
            setupScreen.classList.add('hidden');
            completeScreen.classList.add('hidden');

            // Show appropriate view based on state
            if (currentMode === 'course') {
                if (!courseRunningState) {
                    setupScreen.classList.remove('hidden');
                    return;
                }
                if (courseQuestionsList.length === 0) {
                    setupScreen.classList.remove('hidden');
                    return;
                }
            }

            if (currentMode === 'favorites' && activePool.length === 0) {
                // Empty Favorites state
                const qText = document.getElementById('questionText');
                qText.innerText = "Aucune question enregistrée dans vos favoris pour le moment. Cliquez sur l'étoile dorée sur n'importe quelle question pour l'ajouter.";
                card.classList.remove('hidden');
                document.getElementById('questionCategoryBadge').innerText = "FAVORIS";
                document.getElementById('questionTypeBadge').innerText = "VIDE";
                document.getElementById('answerNotes').value = "";
                return;
            }

            if (activePool.length === 0) {
                const qText = document.getElementById('questionText');
                qText.innerText = "Aucun résultat trouvé pour votre recherche ou catégorie sélectionnée. Veuillez réajuster les filtres.";
                card.classList.remove('hidden');
                return;
            }

            // Normal active question display
            let activeQ = activePool[currentIdx];
            if (currentMode === 'course') {
                activeQ = courseQuestionsList[courseStepIdx];
                
                // Show Course Progress
                document.getElementById('course-progress-bar').classList.remove('hidden');
                document.getElementById('courseProgressText').innerText = (courseStepIdx + 1) + "/" + courseQuestionsList.length;
                document.getElementById('courseProgressFill').style.width = ((courseStepIdx + 1) / courseQuestionsList.length * 100) + "%";
                document.getElementById('random-btn').classList.add('hidden');
            } else {
                document.getElementById('course-progress-bar').classList.add('hidden');
                document.getElementById('random-btn').classList.remove('hidden');
            }

            card.classList.remove('hidden');
            revelators.classList.remove('hidden');

            document.getElementById('questionText').innerText = activeQ.question;
            document.getElementById('questionCategoryBadge').innerText = activeQ.category;
            document.getElementById('questionTypeBadge').innerText = activeQ.type;

            // Load and render favorite state
            const favBtn = card.querySelector('button i');
            if (favoritesList.includes(activeQ.id)) {
                favBtn.parentElement.classList.add('text-yellow-500');
                favBtn.parentElement.classList.remove('text-slate-300');
            } else {
                favBtn.parentElement.classList.remove('text-yellow-500');
                favBtn.parentElement.classList.add('text-slate-300');
            }

            // Load saved notes
            document.getElementById('answerNotes').value = draftNotes[activeQ.id] || "";

            // Reset revelators visual UI state
            document.getElementById('tips-content').classList.add('hidden');
            document.getElementById('tips-arrow').style.transform = "rotate(0deg)";
            document.getElementById('tips-content').innerText = activeQ.conseils;

            document.getElementById('example-content').classList.add('hidden');
            document.getElementById('example-arrow').style.transform = "rotate(0deg)";
            document.getElementById('example-content').innerText = activeQ.exemple;

            // Handle timer limits and loading
            resetTimer();
        }

        function setMode(mode) {
            currentMode = mode;
            
            // Adjust tabs state active
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('border-blue-600', 'text-blue-600');
                btn.classList.add('border-transparent', 'text-slate-400');
            });

            const activeTabBtn = document.getElementById('tab-' + mode);
            activeTabBtn.classList.remove('border-transparent', 'text-slate-400');
            activeTabBtn.classList.add('border-blue-600', 'text-blue-600');

            if (mode !== 'course') {
                courseRunningState = false;
            }

            currentIdx = 0;
            updateActivePool();
            renderQuestion();
        }

        function changeCategory(cat) {
            currentCategory = cat;
            document.querySelectorAll('.category-btn').forEach(btn => {
                btn.classList.remove('bg-blue-600', 'text-white');
                btn.classList.add('bg-slate-50', 'text-slate-600');
            });
            event.target.classList.add('bg-blue-600', 'text-white');
            
            updateActivePool();
            renderQuestion();
        }

        function handleSearch() {
            searchQuery = document.getElementById('searchInput').value;
            updateActivePool();
            renderQuestion();
        }

        function handleFavoriteToggle() {
            let activeQ = currentMode === 'course' ? courseQuestionsList[courseStepIdx] : activePool[currentIdx];
            if (!activeQ) return;

            if (favoritesList.includes(activeQ.id)) {
                favoritesList = favoritesList.filter(id => id !== activeQ.id);
            } else {
                favoritesList.push(activeQ.id);
            }
            localStorage.setItem('zt_interview_favorites', JSON.stringify(favoritesList));
            updateStats();
            renderQuestion();
        }

        function saveNotes() {
            let activeQ = currentMode === 'course' ? courseQuestionsList[courseStepIdx] : activePool[currentIdx];
            if (!activeQ) return;

            const text = document.getElementById('answerNotes').value;
            draftNotes[activeQ.id] = text;
            localStorage.setItem('zt_interview_notes', JSON.stringify(draftNotes));
            updateStats();
        }

        function updateStats() {
            document.getElementById('statFavoritesCount').innerText = favoritesList.length;
            document.getElementById('statDraftsCount').innerText = Object.keys(draftNotes).length;
        }

        function prevQuestion() {
            if (currentMode === 'course') {
                if (courseStepIdx > 0) {
                    courseStepIdx--;
                    renderQuestion();
                }
            } else {
                if (activePool.length > 1) {
                    currentIdx = (currentIdx - 1 + activePool.length) % activePool.length;
                    renderQuestion();
                }
            }
        }

        function nextQuestion() {
            if (currentMode === 'course') {
                if (courseStepIdx < courseQuestionsList.length - 1) {
                    courseStepIdx++;
                    renderQuestion();
                } else {
                    // Complete Course
                    courseRunningState = false;
                    document.getElementById('question-card').classList.add('hidden');
                    document.getElementById('revelators-box').classList.add('hidden');
                    document.getElementById('course-complete').classList.remove('hidden');
                    clearInterval(timerInterval);
                }
            } else {
                if (activePool.length > 1) {
                    currentIdx = (currentIdx + 1) % activePool.length;
                    renderQuestion();
                }
            }
        }

        function drawRandomQuestion() {
            if (activePool.length > 1) {
                let rand = Math.floor(Math.random() * activePool.length);
                if (rand === currentIdx) {
                    rand = (rand + 1) % activePool.length;
                }
                currentIdx = rand;
                renderQuestion();
            }
        }

        function toggleTips() {
            const content = document.getElementById('tips-content');
            const arrow = document.getElementById('tips-arrow');
            if (content.classList.contains('hidden')) {
                content.classList.remove('hidden');
                arrow.style.transform = "rotate(180deg)";
            } else {
                content.classList.add('hidden');
                arrow.style.transform = "rotate(0deg)";
            }
        }

        function toggleExample() {
            const content = document.getElementById('example-content');
            const arrow = document.getElementById('example-arrow');
            if (content.classList.contains('hidden')) {
                content.classList.remove('hidden');
                arrow.style.transform = "rotate(180deg)";
            } else {
                content.classList.add('hidden');
                arrow.style.transform = "rotate(0deg)";
            }
        }

        // Timer actions
        function toggleTimer() {
            if (timerActiveState) {
                timerActiveState = false;
                clearInterval(timerInterval);
                document.getElementById('playPauseBtn').innerHTML = '<i data-lucide="play" class="w-4 h-4"></i>';
            } else {
                if (timerLeftSeconds <= 0) {
                    timerLeftSeconds = timerLimitSeconds;
                }
                timerActiveState = true;
                timerInterval = setInterval(() => {
                    if (timerLeftSeconds <= 1) {
                        timerLeftSeconds = 0;
                        timerActiveState = false;
                        clearInterval(timerInterval);
                        alert("⏰ Temps écoulé !");
                    } else {
                        timerLeftSeconds--;
                    }
                    updateChronoDisplay();
                }, 1000);
                document.getElementById('playPauseBtn').innerHTML = '<i data-lucide="pause" class="w-4 h-4"></i>';
            }
            lucide.createIcons();
        }

        function resetTimer() {
            clearInterval(timerInterval);
            timerActiveState = false;
            
            if (currentMode === 'course') {
                timerLimitSeconds = parseInt(document.getElementById('courseTimer').value);
            } else {
                timerLimitSeconds = 180; // 3 mins default
            }

            timerLeftSeconds = timerLimitSeconds;
            updateChronoDisplay();
            document.getElementById('playPauseBtn').innerHTML = '<i data-lucide="play" class="w-4 h-4"></i>';
            lucide.createIcons();
        }

        function updateChronoDisplay() {
            if (timerLimitSeconds === 0) {
                document.getElementById('timerDisplay').innerText = "OFF";
                document.getElementById('timerBarFill').style.width = "0%";
                return;
            }

            const mins = Math.floor(timerLeftSeconds / 60);
            const secs = timerLeftSeconds % 60;
            const formatted = String(mins).padStart(2, '0') + ":" + String(secs).padStart(2, '0');
            document.getElementById('timerDisplay').innerText = formatted;

            const percent = (timerLeftSeconds / timerLimitSeconds) * 100;
            const bar = document.getElementById('timerBarFill');
            bar.style.width = percent + "%";

            if (timerLeftSeconds < 30) {
                bar.classList.add('bg-red-500');
                bar.classList.remove('bg-blue-600');
            } else {
                bar.classList.add('bg-blue-600');
                bar.classList.remove('bg-red-500');
            }
        }

        // Course Mode Actions
        function startCourse() {
            courseLengthVal = parseInt(document.getElementById('courseLength').value);
            const selectedTimer = parseInt(document.getElementById('courseTimer').value);
            timerLimitSeconds = selectedTimer;

            // Collect active questions filtered
            let pool = QUESTIONS_DB.filter(q => {
                if (currentCategory !== 'toutes' && q.category !== currentCategory) return false;
                return true;
            });

            if (pool.length === 0) pool = [...QUESTIONS_DB];

            // Shuffle
            courseQuestionsList = [...pool].sort(() => 0.5 - Math.random()).slice(0, courseLengthVal);
            courseStepIdx = 0;
            courseRunningState = true;

            document.getElementById('course-setup').classList.add('hidden');
            renderQuestion();

            if (timerLimitSeconds > 0) {
                toggleTimer(); // Start automatically
            }
        }

        function resetToCourseSetup() {
            courseRunningState = false;
            courseStepIdx = 0;
            renderQuestion();
        }

        // PDF Exporter using jsPDF (CDN package loaded)
        function downloadPDF() {
            let activeQ = currentMode === 'course' ? courseQuestionsList[courseStepIdx] : activePool[currentIdx];
            if (!activeQ) return;

            const { jsPDF } = window.jspdf;
            const doc = new jsPDF({
                orientation: "portrait",
                unit: "mm",
                format: "a4"
            });

            // Header color background
            doc.setFillColor(37, 99, 235);
            doc.rect(0, 0, 210, 40, "F");

            doc.setTextColor(255, 255, 255);
            doc.setFont("Helvetica", "bold");
            doc.setFontSize(20);
            doc.text("ZoneTalent - Assistant d'Entretien", 20, 18);
            
            doc.setFont("Helvetica", "normal");
            doc.setFontSize(10);
            doc.text("Fiche de préparation d'entretien d'embauche - 100% gratuit", 20, 26);

            // Section Question
            doc.setTextColor("#1e40af");
            doc.setFont("Helvetica", "bold");
            doc.setFontSize(14);
            doc.text("LA QUESTION D'ENTRETIEN", 20, 55);

            doc.setTextColor("#1e293b");
            doc.setFontSize(11);
            doc.setFont("Helvetica", "bold");
            const splitQuestion = doc.splitTextToSize(activeQ.question, 170);
            doc.text(splitQuestion, 20, 63);

            let currentY = 63 + (splitQuestion.length * 6) + 6;

            // Badges
            doc.setFillColor(239, 246, 255);
            doc.rect(20, currentY, 170, 8, "F");
            doc.setTextColor(37, 99, 235);
            doc.setFontSize(9);
            doc.text("Catégorie : " + activeQ.category.toUpperCase() + "  |  Type : " + activeQ.type.toUpperCase(), 24, currentY + 5.5);

            currentY += 16;

            // Section Conseils
            doc.setTextColor("#1e40af");
            doc.setFont("Helvetica", "bold");
            doc.setFontSize(12);
            doc.text("CONSEILS DE RÉDACTION :", 20, currentY);

            doc.setTextColor("#1e293b");
            doc.setFont("Helvetica", "normal");
            doc.setFontSize(10);
            const splitTips = doc.splitTextToSize(activeQ.conseils, 170);
            doc.text(splitTips, 20, currentY + 6);

            currentY += (splitTips.length * 5) + 12;

            // Section Exemple
            doc.setTextColor("#1e40af");
            doc.setFont("Helvetica", "bold");
            doc.setFontSize(12);
            doc.text("EXEMPLE DE RÉPONSE RECOMMANDÉE :", 20, currentY);

            doc.setTextColor("#1e293b");
            doc.setFont("Helvetica", "normal");
            doc.setFontSize(10);
            const splitExample = doc.splitTextToSize(activeQ.exemple, 170);
            doc.text(splitExample, 20, currentY + 6);

            currentY += (splitExample.length * 5) + 14;

            // Notes
            const notes = draftNotes[activeQ.id] || "";
            if (notes.trim()) {
                if (currentY + 40 > 280) {
                    doc.addPage();
                    currentY = 25;
                }
                doc.setDrawColor(37, 99, 235);
                doc.line(20, currentY - 4, 190, currentY - 4);

                doc.setTextColor("#1e40af");
                doc.setFont("Helvetica", "bold");
                doc.setFontSize(12);
                doc.text("VOS NOTES / BROUILLON DE RÉPONSE :", 20, currentY);

                doc.setTextColor("#1e293b");
                doc.setFont("Helvetica", "oblique");
                doc.setFontSize(10);
                const splitNotes = doc.splitTextToSize(notes, 170);
                doc.text(splitNotes, 20, currentY + 6);
            }

            doc.setFont("Helvetica", "normal");
            doc.setFontSize(8);
            doc.setTextColor(150, 150, 150);
            doc.text("Généré gratuitement sur ZoneTalent.net — Préparez vos entretiens, décrochez votre job idéal.", 20, 280);

            doc.save("preparation-entretien-" + activeQ.id + ".pdf");
        }

        window.onload = initApp;
    </script>
</body>
</html>`;
  }, []);

  const copyStandaloneCode = () => {
    navigator.clipboard.writeText(standaloneHTMLCode)
      .then(() => {
        setCopiedCode(true);
        triggerToast("📋 Code source autonome copié ! Vous pouvez le coller dans un fichier .html");
        setTimeout(() => setCopiedCode(false), 2000);
      })
      .catch(() => {
        triggerToast("Erreur lors de la copie du code.");
      });
  };

  const handleShare = () => {
    if (currentQuestion) {
      const shareUrl = `${window.location.origin}/simulateur-entretien`;
      navigator.clipboard.writeText(shareUrl)
        .then(() => triggerToast("🔗 Lien de l'outil copié dans le presse-papiers ! Partagez-le avec vos proches."));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 selection:bg-blue-500 selection:text-white">
      
      {/* Page outil interactif — Mediavine Interstitial désactivé via balise Blacklist pour ne pas interrompre l'usage */}
      <div 
        className="mediavine-ad-exclude mv-ad-exclude no-ads mv-no-ads no-ad-zone" 
        data-mv-blacklist="true" 
        data-mv-interstitial="disabled" 
        aria-hidden="true" 
        style={{ display: "none" }} 
      />

      {/* Schema.org WebApplication & FAQPage structured data for maximum search engine optimization (SEO) */}
      <script type="application/ld+json">
        {JSON.stringify([
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "Simulateur de Questions d'Entretien Gratuit - ZoneTalent",
            "description": "Simulateur gratuit de questions d'entretien d'embauche en français (50 questions clés Classiques, Techniques et STAR) avec conseils de recruteurs et exemples de réponses. Chronomètre et export PDF.",
            "url": "https://zonetalent.net/simulateur-entretien",
            "applicationCategory": "BusinessApplication",
            "operatingSystem": "All",
            "browserRequirements": "Requires JavaScript. Requires HTML5.",
            "offers": {
              "@type": "Offer",
              "price": "0.00",
              "priceCurrency": "EUR"
            }
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Qu'est-ce que la méthode STAR ?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "La méthode STAR est une structure universelle pour répondre aux questions comportementales. STAR signifie : S - Situation (poser le contexte), T - Tâche (expliquer l'objectif), A - Action (décrire vos actions concrètes), R - Résultat (prouver l'impact chiffré obtenu)."
                }
              },
              {
                "@type": "Question",
                "name": "Comment surmonter le stress de l'entretien d'embauche ?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "La clé réside dans la préparation à 90%. Entraînez-vous à l'oral avec notre chronomètre d'entretien, préparez 3 ou 4 projets vécus à l'avance et écrivez vos notes. Pensez également à poser des questions constructives à la fin."
                }
              },
              {
                "@type": "Question",
                "name": "Quelles sont les questions les plus courantes posées par les recruteurs ?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Les recruteurs posent souvent des questions classiques (motivation, présentation générale, qualités/défauts), des questions de compétences dures (hard skills) et des questions comportementales évaluant vos soft skills."
                }
              },
              {
                "@type": "Question",
                "name": "Comment présenter ses défauts de manière positive en entretien ?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Présentez un vrai défaut mais indiquez la solution concrète mise en place pour vous améliorer. Exemple : si vous aviez du mal à déléguer, expliquez que vous utilisez désormais des outils collaboratifs de suivi pour impliquer l'équipe."
                }
              },
              {
                "@type": "Question",
                "name": "Pourquoi s'entraîner avec un simulateur gratuit de questions d'entretien ?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "S'exercer en amont avec un simulateur gratuit de questions d'entretien permet de cadrer ses réponses, de s'habituer à respecter un temps de parole idéal grâce au chronomètre et de télécharger gratuitement des fiches PDF de révision."
                }
              }
            ]
          }
        ])}
      </script>

      {/* Dynamic Toast System */}
      <AnimatePresence>
        {toast.show && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-28 right-4 md:right-8 z-50 bg-slate-900 border border-slate-800 text-white py-3 px-5 rounded-xl shadow-xl flex items-center space-x-3 text-xs md:text-sm font-medium"
          >
            <CheckCircle className="w-5 h-5 text-blue-500" />
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Announcement & Title Area */}
      <header className="relative text-center max-w-4xl mx-auto mb-12 space-y-6 pt-4">
        {/* Decorative backdrop elements for luxury feel */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-72 bg-gradient-to-tr from-blue-500/10 to-orange-500/10 rounded-full filter blur-3xl -z-10 animate-pulse" />

        <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-white border border-slate-200 text-slate-700 shadow-sm rounded-full text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
          <span>100 % gratuit</span>
          <span className="text-slate-300">•</span>
          <span className="text-blue-600">50 questions d'excellence carrières</span>
          <span className="text-slate-300">•</span>
          <span className="text-emerald-600">sans inscription</span>
        </div>
        
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight font-display">
          Simulateur de Questions d'Entretien
        </h1>
        
        <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-3xl mx-auto font-sans font-medium">
          Entraînez-vous à répondre aux questions clés posées par les recruteurs. Structurez votre discours avec la méthode <strong className="text-slate-800 font-bold">STAR</strong>, maîtrisez votre temps grâce au chronomètre d'entretien, et exportez vos fiches personnalisées en <strong className="text-blue-600 font-bold">PDF de révision</strong>.
        </p>
      </header>

      {/* Control Hub: Search & Category filter */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 mb-8 shadow-[0_4px_20px_rgb(0,0,0,0.02)] space-y-4 sm:space-y-0 sm:flex sm:items-center sm:justify-between gap-6">
        
        {/* Category filtering pills */}
        <div className="flex flex-wrap items-center gap-2">
          {(["toutes", "classique", "technique", "comportemental"] as const).map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setCourseRunning(false);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer flex items-center space-x-1.5 border ${
                  isActive
                    ? "bg-slate-950 border-slate-950 text-white shadow-md shadow-slate-950/10 scale-[1.02]"
                    : "bg-white border-slate-200 text-slate-600 hover:text-slate-800 hover:bg-slate-50 hover:border-slate-300"
                }`}
              >
                {cat === "classique" && <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />}
                {cat === "technique" && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                {cat === "comportemental" && <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />}
                
                <span>
                  {cat === "toutes" && "Toutes les Questions (50)"}
                  {cat === "classique" && "Générales (20)"}
                  {cat === "technique" && "Métier (15)"}
                  {cat === "comportemental" && "Méthode STAR (15)"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Search input */}
        <div className="relative w-full sm:w-72 md:w-80">
          <input
            type="text"
            placeholder="Rechercher par mot-clé (ex: stress, API)..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCourseRunning(false);
            }}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium placeholder-slate-400 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none transition-all shadow-sm"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
        </div>
      </div>

      {/* Navigation Mode Tabs */}
      <div className="flex border-b border-slate-200 mb-8 gap-6 overflow-x-auto scrollbar-none items-center justify-between">
        <div className="flex gap-6 overflow-x-auto scrollbar-none pb-0.5">
          <button
            onClick={() => {
              setActiveTab("random");
              setCourseRunning(false);
            }}
            className={`pb-3 text-sm font-extrabold border-b-2 transition-all cursor-pointer flex items-center space-x-2 whitespace-nowrap ${
              activeTab === "random" && !courseRunning
                ? "border-orange-500 text-orange-600 scale-[1.01]"
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            <span className="text-xs">🎲</span>
            <span>Question Hasard / Libre</span>
          </button>

          <button
            onClick={() => {
              setActiveTab("course");
              if (!courseRunning) {
                setCourseQuestionsCount(5);
              }
            }}
            className={`pb-3 text-sm font-extrabold border-b-2 transition-all cursor-pointer flex items-center space-x-2 whitespace-nowrap ${
              activeTab === "course" || courseRunning
                ? "border-orange-500 text-orange-600 scale-[1.01]"
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            <span className="text-xs">⏱️</span>
            <span>Entraînement Chronométré</span>
          </button>

          <button
            onClick={() => {
              setActiveTab("favorites");
              setCourseRunning(false);
            }}
            className={`pb-3 text-sm font-extrabold border-b-2 transition-all cursor-pointer flex items-center space-x-2 whitespace-nowrap ${
              activeTab === "favorites" && !courseRunning
                ? "border-orange-500 text-orange-600 scale-[1.01]"
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            <Star className={`w-4 h-4 ${favorites.length > 0 ? "fill-yellow-500 text-yellow-500" : "text-slate-400"}`} />
            <span>Mes Favoris ({favorites.length})</span>
          </button>
        </div>

        <button
          onClick={() => setShowCodeExporter(!showCodeExporter)}
          className={`pb-3 text-xs font-bold text-slate-500 hover:text-orange-600 cursor-pointer flex items-center space-x-1 whitespace-nowrap transition-colors`}
        >
          <Code className="w-4 h-4" />
          <span>Intégrer sur votre site (HTML)</span>
        </button>
      </div>

      {/* Standalone Code Exporter Container */}
      <AnimatePresence>
        {showCodeExporter && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8 border border-slate-200 bg-slate-50 rounded-2xl overflow-hidden shadow-inner p-6 space-y-4"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                  <Code className="w-4 h-4 text-blue-600" />
                  <span>Code source HTML autonome pour votre site web</span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Ce fichier contient l'intégralité du code (CSS, JS, et la base de données de 50 questions). Il est 100% autonome et fonctionne sans serveur.
                </p>
              </div>
              <button
                onClick={copyStandaloneCode}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer self-stretch sm:self-auto justify-center"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedCode ? "Copié !" : "Copier le code HTML"}</span>
              </button>
            </div>
            
            <div className="bg-slate-950 rounded-xl p-4 overflow-x-auto max-h-72 border border-slate-800">
              <pre className="text-[11px] text-slate-300 font-mono leading-relaxed">
                {standaloneHTMLCode}
              </pre>
            </div>
            <p className="text-[11px] text-slate-400 italic">
              💡 Astuce : Enregistrez ce code dans un fichier nommé "simulateur.html", et vous pourrez l'ouvrir directement dans n'importe quel navigateur ou l'héberger sur votre serveur statique ZoneTalent.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MEDIAVINE AD SLOT: INTERVIEW TOP LEADERBOARD */}
      <div className="py-2 mb-6">
        <AdSlot
          id="mediavine-ad-interview-top"
          adUnit="zonetalent_interview_top"
          format="leaderboard"
          className="max-w-6xl mx-auto"
        />
      </div>

      {/* Main Grid Content Area */}
      <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side Column: Main Interactive Cards */}
        <article 
          className="lg:col-span-8 space-y-6 entry-content main-content" 
          id="interview-simulator-main-article"
          data-ad-density="high"
          data-page-group="group-a"
        >
          
          {/* COURSE SETUP CARD (visible in course mode if not active yet) */}
          {activeTab === "course" && !courseRunning && !courseCompleted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 text-center space-y-6 shadow-sm"
            >
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto">
                <Clock className="w-8 h-8" />
              </div>
              <div className="max-w-md mx-auto space-y-2">
                <h2 className="text-xl font-bold text-slate-900">Session d'Entraînement Intensive</h2>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Une simulation rythmée par un chronomètre pour travailler votre capacité de synthèse et votre fluidité en situation de pression de recrutement.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto text-left bg-slate-50 p-5 rounded-2xl border border-slate-100">
                <div className="space-y-1.5">
                  <label htmlFor="course-len" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Nombre de questions</label>
                  <select
                    id="course-len"
                    value={courseQuestionsCount}
                    onChange={(e) => setCourseQuestionsCount(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none cursor-pointer font-medium"
                  >
                    <option value="5">5 questions aléatoires</option>
                    <option value="10">10 questions aléatoires</option>
                    <option value="15">15 questions aléatoires</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="course-time" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Temps de réponse par question</label>
                  <select
                    id="course-time"
                    value={timerLimit}
                    onChange={(e) => {
                      setTimerLimit(Number(e.target.value));
                      setTimeLeft(Number(e.target.value));
                    }}
                    className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none cursor-pointer font-medium"
                  >
                    <option value="180">3 minutes (Rythme standard)</option>
                    <option value="120">2 minutes (Esprit de synthèse)</option>
                    <option value="60">1 minute (Ultra-rapide / Pitch)</option>
                    <option value="0">Pas de chronomètre (Prendre son temps)</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                <button
                  onClick={startCourse}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all inline-flex items-center justify-center space-x-2 cursor-pointer shadow-sm"
                >
                  <Play className="w-4 h-4" />
                  <span>Démarrer l'entraînement</span>
                </button>
                <button
                  onClick={() => {
                    setActiveTab("random");
                    setCourseRunning(false);
                  }}
                  className="px-6 py-3 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl text-xs font-semibold transition-all cursor-pointer"
                >
                  Annuler et rester libre
                </button>
              </div>
            </motion.div>
          )}

          {/* COURSE COMPLETED RECAP */}
          {courseCompleted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 text-center space-y-6 shadow-sm"
            >
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8" />
              </div>
              <div className="max-w-md mx-auto space-y-2">
                <h2 className="text-2xl font-black text-slate-900">Entraînement Terminé !</h2>
                <p className="text-sm text-slate-500">
                  Félicitations, vous êtes allé au bout de votre session de préparation accélérée.
                </p>
              </div>

              <div className="max-w-lg mx-auto bg-slate-50 border border-slate-100 rounded-2xl p-5 text-left grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Session terminée le</span>
                  <span className="text-xs font-bold text-slate-700">{new Date().toLocaleDateString("fr-FR")}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Type d'exercice</span>
                  <span className="text-xs font-bold text-slate-700">{coursePool.length} Questions d'excellence</span>
                </div>
                <div className="col-span-2 border-t border-slate-200/60 pt-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Rappel important :</span>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Vos notes et brouillons de réponses rédigés sont enregistrés en toute sécurité sur votre appareil. Vous pouvez réexporter les questions concernées individuellement en PDF pour en conserver une version papier irréprochable.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <button
                  onClick={() => {
                    setCourseCompleted(false);
                    setCourseRunning(false);
                  }}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Préparer une nouvelle session
                </button>
                <button
                  onClick={() => {
                    setActiveTab("random");
                    setCourseCompleted(false);
                    setCourseRunning(false);
                  }}
                  className="px-5 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl text-xs font-semibold transition-all cursor-pointer"
                >
                  Retour aux questions libres
                </button>
              </div>
            </motion.div>
          )}

          {/* ACTIVE SIMULATION CARD */}
          {((activeTab !== "course" && currentQuestion) || (courseRunning && currentQuestion)) && !courseCompleted && (
            <motion.div
              layoutId="main_question_card"
              className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.03)] space-y-6 relative overflow-hidden"
            >
              {/* Card Header metadata and bookmark star */}
              <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <span className={`text-[10px] px-3 py-1 rounded-full font-extrabold uppercase tracking-wider border ${
                    currentQuestion.category === "classique" 
                      ? "bg-blue-50/70 text-blue-700 border-blue-100" 
                      : currentQuestion.category === "technique"
                      ? "bg-emerald-50/70 text-emerald-700 border-emerald-100"
                      : "bg-amber-50/70 text-amber-700 border-amber-100"
                  }`}>
                    {currentQuestion.category === "classique" && "📁 Recrutement Général"}
                    {currentQuestion.category === "technique" && "⚙️ Métier / Technique"}
                    {currentQuestion.category === "comportemental" && "🤝 Comportemental (STAR)"}
                  </span>
                  <span className="bg-slate-100 text-slate-600 text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider border border-slate-200/40">
                    Type : {currentQuestion.type}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleShare}
                    title="Partager cet outil"
                    className="p-2 rounded-xl border border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => toggleFavorite(currentQuestion.id)}
                    title={favorites.includes(currentQuestion.id) ? "Retirer des favoris" : "Ajouter aux favoris"}
                    className={`p-2 rounded-xl border transition-all cursor-pointer ${
                      favorites.includes(currentQuestion.id) 
                        ? "text-yellow-500 bg-yellow-50/80 border-yellow-200 hover:bg-yellow-100/80" 
                        : "text-slate-300 border-slate-200 hover:text-yellow-500 hover:bg-yellow-50 hover:border-yellow-200"
                    }`}
                  >
                    <Star className={`w-4 h-4 ${favorites.includes(currentQuestion.id) ? "fill-current" : ""}`} />
                  </button>
                </div>
              </div>

              {/* Course Progress Bar overlay */}
              {courseRunning && (
                <div className="space-y-2 bg-slate-50/80 p-4 rounded-2xl border border-slate-200/50">
                  <div className="flex justify-between text-[10px] font-extrabold text-slate-500 uppercase tracking-wider">
                    <span>Progression de la session</span>
                    <span className="text-blue-600">{courseCurrentStep + 1} / {coursePool.length} questions</span>
                  </div>
                  <div className="w-full bg-slate-200/70 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 h-full transition-all duration-300 rounded-full"
                      style={{ width: `${((courseCurrentStep + 1) / coursePool.length) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Question Text Title Area */}
              <div className="relative py-4 px-1 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-100/60 p-6">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">QUESTION POSÉE</span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug font-display text-balance">
                  « {currentQuestion.question} »
                </h2>
                
                {/* Keywords helper */}
                {currentQuestion.keywords && currentQuestion.keywords.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-4">
                    {currentQuestion.keywords.map((kw, i) => (
                      <span key={i} className="text-[10px] text-slate-400 font-mono bg-white px-2 py-0.5 rounded border border-slate-100">
                        #{kw}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Editable Answer draft Notes Area */}
              <div className="space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-50 border border-slate-200/60 rounded-xl px-4 py-2">
                  <label htmlFor="notes-draft" className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-2">
                    <FileText className="w-4 h-4 text-orange-500" />
                    <span>Brouillon de réponse (Écrivez vos idées)</span>
                  </label>
                  
                  {/* Notepad Action Bar */}
                  <div className="flex items-center space-x-3 self-end sm:self-auto">
                    {/* Character/Words count */}
                    <span className="text-[10px] font-mono text-slate-400 font-semibold pr-2 border-r border-slate-200">
                      {((userNotes[currentQuestion.id] || "").trim().split(/\s+/).filter(Boolean).length)} mots
                    </span>

                    {/* Copy draft button */}
                    <button
                      onClick={copyCurrentNote}
                      disabled={!(userNotes[currentQuestion.id] || "").trim()}
                      className={`text-[10px] font-bold flex items-center space-x-1 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                        copiedNotes ? "text-green-600" : "text-slate-500 hover:text-blue-600"
                      }`}
                      title="Copier mon brouillon de réponse"
                    >
                      {copiedNotes ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedNotes ? "Copié !" : "Copier"}</span>
                    </button>

                    {/* Clear draft button */}
                    <button
                      onClick={clearCurrentNote}
                      disabled={!(userNotes[currentQuestion.id] || "").trim()}
                      className="text-[10px] font-bold text-slate-500 hover:text-red-500 flex items-center space-x-1 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                      title="Réinitialiser le brouillon de réponse"
                    >
                      <ListRestart className="w-3.5 h-3.5" />
                      <span>Vider</span>
                    </button>
                  </div>
                </div>

                <textarea
                  id="notes-draft"
                  placeholder="Notez vos exemples STAR (Situation, Tâche, Action, Résultat), votre pitch d'accroche ou vos arguments clés ici..."
                  value={userNotes[currentQuestion.id] || ""}
                  onChange={(e) => handleNoteChange(currentQuestion.id, e.target.value)}
                  className="w-full h-36 p-4 bg-slate-50/50 hover:bg-white/80 focus:bg-white border border-slate-200 focus:border-blue-500 rounded-2xl text-xs md:text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all font-sans leading-relaxed text-slate-800 shadow-inner"
                />
              </div>

              {/* Simulation Navigation and trigger Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-slate-100 pt-6">
                
                {/* Prev & Next arrows */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handlePrevQuestion}
                    className="p-2.5 border border-slate-200 hover:bg-slate-50 rounded-xl transition-all cursor-pointer flex-1 sm:flex-none justify-center flex hover:border-slate-300 active:scale-95"
                    title="Question précédente"
                  >
                    <ArrowLeft className="w-4 h-4 text-slate-600" />
                  </button>
                  
                  <button
                    onClick={handleNextQuestion}
                    className="p-2.5 border border-slate-200 hover:bg-slate-50 rounded-xl transition-all cursor-pointer flex-1 sm:flex-none justify-center flex hover:border-slate-300 active:scale-95"
                    title={courseRunning && courseCurrentStep === coursePool.length - 1 ? "Terminer le parcours" : "Question suivante"}
                  >
                    {courseRunning && courseCurrentStep === coursePool.length - 1 ? (
                      <span className="text-xs font-bold text-emerald-600 px-2 flex items-center gap-1">
                        Terminer <Check className="w-3.5 h-3.5" />
                      </span>
                    ) : (
                      <ArrowRight className="w-4 h-4 text-slate-600" />
                    )}
                  </button>
                </div>

                {/* Right hand buttons: Random trigger, Quit option, and PDF exporter */}
                <div className="flex flex-col sm:flex-row gap-2">
                  {/* Quit Course mode option if running */}
                  {courseRunning && (
                    <button
                      onClick={quitCourse}
                      className="px-4 py-2.5 text-xs font-bold text-red-500 hover:bg-red-50 border border-transparent hover:border-red-100 rounded-xl transition-all cursor-pointer"
                    >
                      Quitter le parcours
                    </button>
                  )}

                  {!courseRunning && filteredQuestions.length > 1 && (
                    <button
                      onClick={drawRandomQuestion}
                      className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all flex items-center justify-center space-x-1.5 cursor-pointer border border-transparent hover:border-slate-300"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Question au hasard</span>
                    </button>
                  )}
                  
                  <button
                    onClick={() => exportPDF(currentQuestion)}
                    className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center space-x-1.5 cursor-pointer shadow-md shadow-orange-500/15"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Exporter Fiche en PDF</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* EMPTY FAVORITES FALLBACK */}
          {activeTab === "favorites" && filteredQuestions.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white border border-slate-200 rounded-3xl p-10 text-center space-y-4 shadow-sm"
            >
              <div className="w-12 h-12 bg-yellow-50 text-yellow-500 rounded-full flex items-center justify-center mx-auto">
                <Star className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-900">Aucune question favorite</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Enregistrez des questions complexes en cliquant sur l'étoile dorée pour y travailler de manière approfondie à tête reposée.
                </p>
              </div>
              <button
                onClick={() => setActiveTab("random")}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-all cursor-pointer"
              >
                Parcourir les questions
              </button>
            </motion.div>
          )}

          {/* SEARCH EMPTY FALLBACK */}
          {activeTab !== "course" && filteredQuestions.length === 0 && searchQuery.trim() !== "" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white border border-slate-200 rounded-3xl p-10 text-center space-y-4 shadow-sm"
            >
              <div className="w-12 h-12 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-900">Aucun résultat pour "{searchQuery}"</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Essayez avec des termes plus larges comme "stress", "API", "conflit" ou réinitialisez vos filtres de recherche.
                </p>
              </div>
              <button
                onClick={() => setSearchQuery("")}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-all cursor-pointer"
              >
                Réinitialiser la recherche
              </button>
            </motion.div>
          )}

          {/* PROGRESSIVE REVEALERS: TIPS & COMPLETE EXAMPLES */}
          {currentQuestion && !courseCompleted && (
            <div className="space-y-4">
              
              {/* ACCORDION 1: COACHING TIPS */}
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <button
                  onClick={() => setShowTips(!showTips)}
                  className="w-full px-6 py-4 flex justify-between items-center bg-white hover:bg-slate-50/50 cursor-pointer font-semibold text-slate-800"
                >
                  <span className="flex items-center space-x-2 text-xs md:text-sm">
                    <HelpCircle className="w-4.5 h-4.5 text-blue-500" />
                    <span>Afficher les conseils de rédaction du recruteur</span>
                  </span>
                  <ChevronDown 
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                      showTips ? "rotate-180" : ""
                    }`}
                  />
                </button>
                
                <AnimatePresence>
                  {showTips && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 border-t border-slate-100 bg-blue-50/20 text-xs md:text-sm text-slate-600 leading-relaxed font-sans">
                        {currentQuestion.conseils}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* ACCORDION 2: DETAILED ANSWER EXAMPLES */}
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <button
                  onClick={() => setShowExample(!showExample)}
                  className="w-full px-6 py-4 flex justify-between items-center bg-white hover:bg-slate-50/50 cursor-pointer font-semibold text-slate-800"
                >
                  <span className="flex items-center space-x-2 text-xs md:text-sm">
                    <BookOpen className="w-4.5 h-4.5 text-emerald-500" />
                    <span>Afficher un exemple de réponse complète d'excellence</span>
                  </span>
                  <ChevronDown 
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                      showExample ? "rotate-180" : ""
                    }`}
                  />
                </button>
                
                <AnimatePresence>
                  {showExample && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 border-t border-slate-100 bg-emerald-50/10 text-xs md:text-sm text-slate-600 leading-relaxed font-sans whitespace-pre-line">
                        {currentQuestion.exemple}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          )}

        </article>

        {/* Right Side Column: Chronometer, Quick Stats & SEO FAQ */}
        <aside className="lg:col-span-4 space-y-6 sidebar-content no-ads mv-no-ads no-ad-zone" data-mv-no-ads="true" id="interview-simulator-sidebar">
          
          {/* CHRONOMETER / TIMER MODULE */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm text-center space-y-4">
            <div className="flex items-center justify-between border-b border-slate-50 pb-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center space-x-1.5">
                <Clock className="w-4 h-4 text-blue-500" />
                <span>CHRONOMÈTRE D'ENTRETIEN</span>
              </span>
              <span className={`text-[10px] px-2 py-0.5 rounded font-semibold ${
                timerActive ? "bg-green-50 text-green-700 animate-pulse" : "bg-slate-50 text-slate-400"
              }`}>
                {timerActive ? "ACTIF" : "STATIQUE"}
              </span>
            </div>

            {/* Timer visual numeric clock */}
            <div className="py-2">
              <h3 className={`text-4xl sm:text-5xl font-black font-mono tracking-tight ${
                timeLeft < 30 && timerLimit > 0 ? "text-red-500 animate-pulse" : "text-slate-800"
              }`}>
                {timerLimit === 0 ? "DESACTIVÉ" : `${Math.floor(timeLeft / 60).toString().padStart(2, "0")}:${(timeLeft % 60).toString().padStart(2, "0")}`}
              </h3>
              <p className="text-[10px] text-slate-400 mt-1">Durée conseillée de réponse à une question</p>
            </div>

            {/* Visual timer countdown bar */}
            {timerLimit > 0 && (
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-1000 ${
                    timeLeft < 30 ? "bg-red-500" : "bg-blue-600"
                  }`}
                  style={{ width: `${(timeLeft / timerLimit) * 100}%` }}
                ></div>
              </div>
            )}

            {/* Timer interaction play, pause, reset */}
            {timerLimit > 0 && (
              <div className="flex justify-center space-x-2 pt-2">
                <button
                  onClick={() => setTimerActive(!timerActive)}
                  className={`p-3 rounded-xl transition-all cursor-pointer ${
                    timerActive 
                      ? "bg-amber-50 hover:bg-amber-100 text-amber-700" 
                      : "bg-blue-50 hover:bg-blue-100 text-blue-600"
                  }`}
                >
                  {timerActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => {
                    setTimerActive(false);
                    setTimeLeft(timerLimit);
                  }}
                  className="p-3 bg-slate-50 hover:bg-slate-100 text-slate-500 rounded-xl transition-all cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Static tips explanation */}
            <div className="bg-slate-50 rounded-xl p-3.5 text-left border border-slate-100">
              <p className="text-[10px] leading-relaxed text-slate-500">
                <strong>Conseil Chrono :</strong> Une réponse d'entretien optimale doit durer idéalement entre <strong>1 min 30 s</strong> et <strong>3 minutes</strong>. Trop succincte, elle semble vide ; trop verbeuse, elle perd l'intérêt de vos interlocuteurs.
              </p>
            </div>
          </div>

          {/* INDEX DES QUESTIONS PANEL */}
          {((!courseRunning && filteredQuestions.length > 0) || (courseRunning && coursePool.length > 0)) && (
            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <span className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-orange-500 animate-pulse" />
                  <span>{courseRunning ? "Questions du Parcours" : "Index des Questions"}</span>
                </span>
                <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-sans">
                  {courseRunning ? `${courseCurrentStep + 1} / ${coursePool.length}` : `${filteredQuestions.length}`}
                </span>
              </div>

              <div className="space-y-1.5 max-h-64 overflow-y-auto scrollbar-thin pr-1">
                {(courseRunning ? coursePool : filteredQuestions).map((q, idx) => {
                  const isActive = courseRunning ? idx === courseCurrentStep : idx === currentQuestionIndex;
                  const hasNote = !!userNotes[q.id]?.trim();
                  const isFav = favorites.includes(q.id);
                  
                  return (
                    <button
                      key={q.id}
                      onClick={() => {
                        if (courseRunning) {
                          setCourseCurrentStep(idx);
                        } else {
                          // Find index of this question in the filteredQuestions list
                          setCurrentQuestionIndex(idx);
                        }
                        setShowTips(false);
                        setShowExample(false);
                      }}
                      className={`w-full text-left p-2.5 rounded-xl text-xs font-medium transition-all duration-200 flex items-start gap-2 border cursor-pointer ${
                        isActive
                          ? "bg-orange-50/70 border-orange-200 text-orange-800 shadow-sm font-bold"
                          : "bg-slate-50/50 hover:bg-slate-50 border-slate-100/80 text-slate-600 hover:border-slate-200"
                      }`}
                    >
                      <div className="flex flex-col gap-1 items-center justify-center shrink-0 mt-0.5">
                        <span className={`w-2 h-2 rounded-full ${
                          q.category === "classique" ? "bg-blue-500" :
                          q.category === "technique" ? "bg-emerald-500" : "bg-amber-500"
                        }`} title={q.category} />
                        <span className="text-[9px] font-mono text-slate-400">
                          #{q.id.toString().padStart(2, "0")}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className={`line-clamp-2 leading-snug ${isActive ? "text-orange-950 font-bold" : "text-slate-700 font-medium"}`}>
                          {q.question}
                        </p>
                      </div>

                      <div className="flex items-center gap-1 shrink-0 ml-1 mt-0.5">
                        {isFav && <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />}
                        {hasNote && <span className="text-[10px] text-emerald-500 font-extrabold" title="Rédigée">✓</span>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* USER PROGRESS / STATS HIGHLIGHT */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md space-y-4">
            <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block">Statistiques d'Entraînement</span>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800 p-3.5 rounded-xl border border-slate-700/40">
                <span className="text-2xl font-bold block text-white">{favorites.length}</span>
                <span className="text-[10px] text-slate-400">Favoris enregistrés</span>
              </div>
              <div className="bg-slate-800 p-3.5 rounded-xl border border-slate-700/40">
                <span className="text-2xl font-bold block text-white">{Object.keys(userNotes).filter(k => userNotes[Number(k)]?.trim()).length}</span>
                <span className="text-[10px] text-slate-400">Questions rédigées</span>
              </div>
            </div>
            
            <p className="text-[10px] text-slate-400 leading-relaxed">
              Vos brouillons et favoris sont conservés localement sous chiffrement de votre navigateur. Aucune donnée personnelle n'est envoyée vers un serveur tiers.
            </p>
          </div>

          {/* FAQ ACCORDION FOR MAXIMUM SEO CRITERIA */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider block border-b border-slate-50 pb-2">
              Questions Fréquentes — Entretien d'Embauche
            </h3>

            <div className="space-y-3">
              {[
                {
                  q: "Qu'est-ce que la méthode STAR ?",
                  a: "La méthode STAR est une structure universelle pour répondre aux questions comportementales. STAR signifie : S - Situation (poser le contexte), T - Tâche (expliquer l'objectif), A - Action (décrire vos actions concrètes), R - Résultat (prouver l'impact chiffré obtenu)."
                },
                {
                  q: "Comment surmonter le stress de l'entretien ?",
                  a: "La clé réside dans la préparation à 90%. Entraînez-vous à l'oral avec notre chronomètre d'entretien, préparez 3 ou 4 projets vécus à l'avance et écrivez vos fiches de préparation."
                },
                {
                  q: "Quelles sont les questions les plus courantes ?",
                  a: "Les recruteurs alternent entre questions classiques (motivation, présentation générale, qualités/défauts), questions de compétences dures (hard skills) et questions situationnelles de comportements (soft skills)."
                },
                {
                  q: "Comment présenter ses défauts de façon positive ?",
                  a: "Présentez un vrai défaut mais indiquez la solution concrète mise en place pour vous améliorer. Exemple : si vous aviez du mal à déléguer, expliquez que vous utilisez désormais des outils collaboratifs de suivi."
                },
                {
                  q: "Pourquoi s'entraîner avec un simulateur ?",
                  a: "S'exercer en amont avec un simulateur gratuit de questions d'entretien permet de cadrer ses réponses, de s'habituer à respecter un temps de parole idéal grâce au chronomètre et d'enregistrer des fiches PDF de révision."
                }
              ].map((faq, index) => (
                <div key={index} className="border-b border-slate-50 pb-2 last:border-0 last:pb-0">
                  <button
                    onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                    className="w-full text-left text-xs font-bold text-slate-800 hover:text-blue-600 flex justify-between items-center py-1 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${activeFaq === index ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {activeFaq === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden mt-1 text-[11px] text-slate-500 leading-relaxed"
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          {/* MEDIAVINE AD SLOT: INTERVIEW SIDEBAR */}
          <div className="pt-2">
            <AdSlot
              id="mediavine-ad-interview-sidebar"
              adUnit="zonetalent_interview_sidebar"
              format="rectangle"
              className="w-full"
            />
          </div>

        </aside>

      </main>

      {/* MEDIAVINE AD SLOT: INTERVIEW MID LEADERBOARD */}
      <div className="max-w-6xl mx-auto px-4 py-4">
        <AdSlot
          id="mediavine-ad-interview-mid"
          adUnit="zonetalent_interview_mid"
          format="leaderboard"
          className="max-w-4xl mx-auto"
        />
      </div>

      {/* SECTION RÉDACTIONNELLE DÉDIÉE AU SEO — GUIDE DE PRÉPARATION AUX ENTRETIENS */}
      <article 
        className="mt-16 border-t border-slate-200 pt-12 space-y-12 entry-content main-content" 
        id="interview-guide-article"
        data-ad-density="low"
        data-page-group="group-b"
      >
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display text-center">
            Guide Complet : Comment Réussir son Entretien d'Embauche ?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-center">
            Passer un entretien d'embauche est une étape cruciale pour décrocher le poste de vos rêves. Que vous soyez jeune diplômé à la recherche d'un premier emploi, alternant, ou professionnel chevronné, une préparation méthodique est indispensable pour séduire les recruteurs. Découvrez nos secrets de spécialistes RH pour faire sensation.
          </p>
        </div>

        {/* Bento Grid layout for SEO advice */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <span className="text-lg">🎯</span>
            </div>
            <h3 className="text-base font-bold text-slate-900">Le Pitch de Présentation (2 min)</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Les premières minutes sont déterminantes. Préparez un exposé synthétique de votre parcours en trois étapes : qui vous êtes, vos réalisations clés en rapport avec le poste, et pourquoi vous postulez aujourd'hui dans cette entreprise. Soyez fluide, dynamique et concis.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
            <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
              <span className="text-lg">🌟</span>
            </div>
            <h3 className="text-base font-bold text-slate-900">La Méthode STAR pour convaincre</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Pour répondre aux questions de type comportemental (&quot;Parlez-moi d'une fois où...&quot;), structurez votre récit de manière logique. Présentez la <strong>Situation</strong>, la <strong>Tâche</strong> confiée, l'<strong>Action</strong> mise en œuvre et le <strong>Résultat</strong> mesurable.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
            <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-lg">💬</span>
            </div>
            <h3 className="text-base font-bold text-slate-900">Poser des Questions Pertinentes</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              En fin d'entretien, le recruteur vous demandera toujours : &quot;Avez-vous des questions ?&quot;. C'est l'occasion de prouver votre intérêt. Interrogez-le sur l'organisation de l'équipe, les défis du service à court terme ou les prochaines étapes du processus de recrutement.
            </p>
          </div>
        </div>

        {/* Detailed deep dive into STAR method & interview types */}
        <div className="max-w-4xl mx-auto bg-slate-50 border border-slate-200 rounded-3xl p-8 space-y-6">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
            <span>💡</span> Comprendre les 3 grandes typologies de questions des recruteurs
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Pour maximiser vos chances de réussite, notre simulateur gratuit de questions d'entretien d'embauche classe les questions selon les standards actuels des plus grands cabinets de recrutement et services RH :
          </p>

          <div className="space-y-4 pt-2">
            <div className="border-l-4 border-blue-600 pl-4 space-y-1">
              <h4 className="text-sm font-bold text-slate-900">1. Les Questions Classiques et Générales (Motivation, personnalité)</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                &quot;Présentez-vous&quot;, &quot;Quels sont vos points forts et points faibles ?&quot;, &quot;Pourquoi vous et pas un autre ?&quot;. Ces questions permettent au recruteur d'évaluer votre adéquation culturelle avec l'entreprise (culture fit), votre aisance à l'oral, et la cohérence de votre projet professionnel.
              </p>
            </div>

            <div className="border-l-4 border-emerald-500 pl-4 space-y-1">
              <h4 className="text-sm font-bold text-slate-900">2. Les Questions Techniques et Métier (Savoir-faire, compétences)</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                &quot;Comment gérez-vous un conflit technique ?&quot;, &quot;Quels outils ou technologies maîtrisez-vous le mieux ?&quot;. Elles valident vos compétences opérationnelles dures (hard skills). Le but est de prouver votre maîtrise professionnelle à l'aide d'exemples précis de projets réalisés.
              </p>
            </div>

            <div className="border-l-4 border-amber-500 pl-4 space-y-1">
              <h4 className="text-sm font-bold text-slate-900">3. Les Questions Comportementales (Soft skills, méthode STAR)</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                &quot;Parlez-moi d'une fois où vous avez dû gérer un retard sur un projet important&quot;. Ces questions évaluent vos compétences douces (soft skills) comme la gestion du stress, la résilience, le leadership et l'esprit d'équipe. Elles nécessitent l'utilisation de la structure STAR pour rester clair et percutant.
              </p>
            </div>
          </div>
        </div>

        {/* Tips for Oral practice and Simulator explanation */}
        <div className="max-w-4xl mx-auto space-y-6 text-center">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">
            Pourquoi s'entraîner avec notre Simulateur d'Entretien d'Embauche ?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
            <div className="space-y-2">
              <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                <span className="text-blue-500">✓</span> Entraînement en conditions réelles
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Notre chronomètre intégré vous force à respecter un timing idéal de réponse (environ 2 minutes par question). Cela évite les réponses fleuves ou les blancs déstabilisants face au jury de recrutement.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                <span className="text-blue-500">✓</span> Prise de notes et export PDF gratuit
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Rédigez vos structures de réponses, vos arguments clés et vos exemples STAR directement dans l'outil, puis téléchargez-les au format PDF de haute qualité pour les relire juste avant votre rendez-vous.
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* MEDIAVINE AD SLOT: INTERVIEW BOTTOM */}
      <div className="max-w-6xl mx-auto px-4 py-4">
        <AdSlot
          id="mediavine-ad-interview-bottom"
          adUnit="zonetalent_interview_bottom"
          format="incontent"
          className="max-w-4xl mx-auto"
        />
      </div>

    </div>
  );
}
