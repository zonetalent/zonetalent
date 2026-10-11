import React, { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  Briefcase,
  PlusCircle,
  Mail,
  Globe,
  Users,
  BookOpen,
  FileText,
  Coins,
  Sparkles,
  ChevronDown,
  Award,
  Layers,
  GraduationCap,
  Clock,
  Laptop
} from "lucide-react";

interface HeaderProps {
  currentView: string;
}

export default function Header({ currentView }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  // Close desktop dropdowns on click outside or escape key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveDropdown(null);
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggleDropdown = (name: string) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
  };

  const toggleMobileSection = (name: string) => {
    setMobileExpandedSection((prev) => (prev === name ? null : name));
  };

  const closeAllMenus = () => {
    setActiveDropdown(null);
    setIsMenuOpen(false);
  };

  // Determine active parent state
  const isOffersActive = currentView === "offers" || currentView === "detail";
  const isToolsActive =
    currentView === "cv-ats" ||
    currentView === "salary-estimator" ||
    currentView === "cover-letter-generator" ||
    currentView === "interview-simulator";
  const isAdviceActive = currentView === "blog";
  const isRecruiterActive = currentView === "publish";

  return (
    <header className="sticky top-0 z-50 w-full bg-slate-900 border-b border-slate-800 backdrop-blur-md bg-opacity-95 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-22" ref={navRef}>
          
          {/* Logo Area */}
          <div className="flex-shrink-0 flex items-center">
            <a
              href="/"
              id="header-logo-link"
              onClick={closeAllMenus}
              className="flex items-center group/logo transition-all duration-300"
            >
              <img 
                src="/images/logo.svg" 
                alt="ZoneTalent" 
                width="190"
                height="44"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  const fallback = document.getElementById("header-logo-fallback");
                  if (fallback) fallback.classList.remove("hidden");
                }}
                className="h-10 sm:h-12 w-auto object-contain group-hover/logo:scale-102 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              <div id="header-logo-fallback" className="hidden flex items-center space-x-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-500 flex items-center justify-center font-bold text-white text-lg shadow-md group-hover/logo:scale-105 transition-transform duration-200">
                  ZT
                </div>
                <span className="text-xl font-extrabold tracking-tight text-white font-sans">
                  Zone<span className="text-orange-500 font-semibold">Talent</span>
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation with Structured Dropdowns */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2" id="desktop-nav">
            
            {/* 1. Accueil */}
            <a
              href="/"
              onClick={closeAllMenus}
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                currentView === "home"
                  ? "text-orange-400 bg-slate-800/70 font-semibold shadow-inner"
                  : "text-slate-300 hover:text-white hover:bg-slate-800/40"
              }`}
            >
              <Globe className="w-4 h-4 text-slate-400" />
              <span>Accueil</span>
            </a>

            {/* 2. Menu Déroulant : Offres d'emploi */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown("offers")}
                onMouseEnter={() => setActiveDropdown("offers")}
                aria-expanded={activeDropdown === "offers"}
                className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-1.5 cursor-pointer select-none ${
                  isOffersActive || activeDropdown === "offers"
                    ? "text-orange-400 bg-slate-800/70 font-semibold shadow-inner"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/40"
                }`}
              >
                <Briefcase className={`w-4 h-4 ${isOffersActive ? 'text-orange-400' : 'text-slate-400'}`} />
                <span>Offres d'emploi</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === "offers" ? "rotate-180 text-orange-400" : "text-slate-400"}`} />
              </button>

              {activeDropdown === "offers" && (
                <div
                  onMouseLeave={() => setActiveDropdown(null)}
                  className="absolute left-0 mt-2 w-72 bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl p-2 z-50 backdrop-blur-xl animate-fadeIn"
                >
                  <div className="px-3 py-2 border-b border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Explorer par type de contrat
                  </div>
                  <div className="py-1 space-y-0.5">
                    <a
                      href="/offres"
                      onClick={closeAllMenus}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-800/70 text-slate-200 hover:text-white transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-orange-500/10 text-orange-400 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors">
                        <Layers className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold">Toutes les offres</div>
                        <div className="text-[11px] text-slate-400">Plus de 500 annonces en France</div>
                      </div>
                    </a>

                    <a
                      href="/offres/cdi"
                      onClick={closeAllMenus}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-800/70 text-slate-200 hover:text-white transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                        <Award className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold flex items-center gap-1.5">
                          <span>Offres en CDI</span>
                          <span className="text-[9px] bg-emerald-500/20 text-emerald-300 font-bold px-1.5 py-0.5 rounded">Stable</span>
                        </div>
                        <div className="text-[11px] text-slate-400">Contrats durée indéterminée</div>
                      </div>
                    </a>

                    <a
                      href="/offres/cdd"
                      onClick={closeAllMenus}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-800/70 text-slate-200 hover:text-white transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-colors">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold">Offres en CDD</div>
                        <div className="text-[11px] text-slate-400">Missions temporaires & renforts</div>
                      </div>
                    </a>

                    <a
                      href="/offres/stage"
                      onClick={closeAllMenus}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-800/70 text-slate-200 hover:text-white transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center group-hover:bg-purple-500 group-hover:text-white transition-colors">
                        <GraduationCap className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold">Stages & PFE</div>
                        <div className="text-[11px] text-slate-400">Stages gratifiés et projets finaux</div>
                      </div>
                    </a>

                    <a
                      href="/offres/alternance"
                      onClick={closeAllMenus}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-800/70 text-slate-200 hover:text-white transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-colors">
                        <Award className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold">Alternance & Apprentissage</div>
                        <div className="text-[11px] text-slate-400">Contrats pro et apprentissage</div>
                      </div>
                    </a>

                    <a
                      href="/offres/freelance"
                      onClick={closeAllMenus}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-800/70 text-slate-200 hover:text-white transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-teal-500/10 text-teal-400 flex items-center justify-center group-hover:bg-teal-500 group-hover:text-white transition-colors">
                        <Laptop className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold">Missions Freelance</div>
                        <div className="text-[11px] text-slate-400">Missions de conseil et prestations</div>
                      </div>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* 3. Menu Déroulant : Outils Candidats */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown("tools")}
                onMouseEnter={() => setActiveDropdown("tools")}
                aria-expanded={activeDropdown === "tools"}
                className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-1.5 cursor-pointer select-none ${
                  isToolsActive || activeDropdown === "tools"
                    ? "text-orange-400 bg-slate-800/70 font-semibold shadow-inner"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/40"
                }`}
              >
                <Sparkles className={`w-4 h-4 ${isToolsActive ? 'text-orange-400' : 'text-slate-400'}`} />
                <span>Outils Candidats</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === "tools" ? "rotate-180 text-orange-400" : "text-slate-400"}`} />
              </button>

              {activeDropdown === "tools" && (
                <div
                  onMouseLeave={() => setActiveDropdown(null)}
                  className="absolute left-0 mt-2 w-80 bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl p-2 z-50 backdrop-blur-xl animate-fadeIn"
                >
                  <div className="px-3 py-2 border-b border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Simulateurs & IA Carrière Gratuits
                  </div>
                  <div className="py-1 space-y-0.5">
                    <a
                      href="/verificateur-cv-ats-gratuit"
                      onClick={closeAllMenus}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-800/70 text-slate-200 hover:text-white transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-orange-500/10 text-orange-400 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold flex items-center gap-1.5">
                          <span>Test CV ATS Gratuit</span>
                          <span className="text-[9px] bg-orange-500/20 text-orange-300 font-bold px-1.5 py-0.5 rounded">Populaire</span>
                        </div>
                        <div className="text-[11px] text-slate-400">Score et analyse des filtres recruteurs</div>
                      </div>
                    </a>

                    <a
                      href="/generateur-lettre-motivation"
                      onClick={closeAllMenus}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-800/70 text-slate-200 hover:text-white transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center group-hover:bg-purple-500 group-hover:text-white transition-colors">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold">Lettre de Motivation IA</div>
                        <div className="text-[11px] text-slate-400">Génération sur-mesure pour chaque poste</div>
                      </div>
                    </a>

                    <a
                      href="/simulateur-salaire"
                      onClick={closeAllMenus}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-800/70 text-slate-200 hover:text-white transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                        <Coins className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold">Estimer son Salaire</div>
                        <div className="text-[11px] text-slate-400">Calculateur Brut en Net 2026 par région</div>
                      </div>
                    </a>

                    <a
                      href="/simulateur-entretien"
                      onClick={closeAllMenus}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-800/70 text-slate-200 hover:text-white transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-colors">
                        <Users className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold">Simulateur d'Entretien</div>
                        <div className="text-[11px] text-slate-400">Questions réelles et feedback instantané</div>
                      </div>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* 4. Menu Déroulant : Conseils */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown("advice")}
                onMouseEnter={() => setActiveDropdown("advice")}
                aria-expanded={activeDropdown === "advice"}
                className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-1.5 cursor-pointer select-none ${
                  isAdviceActive || activeDropdown === "advice"
                    ? "text-orange-400 bg-slate-800/70 font-semibold shadow-inner"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/40"
                }`}
              >
                <BookOpen className={`w-4 h-4 ${isAdviceActive ? 'text-orange-400' : 'text-slate-400'}`} />
                <span>Conseils</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === "advice" ? "rotate-180 text-orange-400" : "text-slate-400"}`} />
              </button>

              {activeDropdown === "advice" && (
                <div
                  onMouseLeave={() => setActiveDropdown(null)}
                  className="absolute left-0 mt-2 w-72 bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl p-2 z-50 backdrop-blur-xl animate-fadeIn"
                >
                  <div className="px-3 py-2 border-b border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Guides &amp; Actualités Emploi
                  </div>
                  <div className="py-1 space-y-0.5">
                    <a
                      href="/blog"
                      onClick={closeAllMenus}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-800/70 text-slate-200 hover:text-white transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-orange-500/10 text-orange-400 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold">Conseils Carrière</div>
                        <div className="text-[11px] text-slate-400">Guides, astuces d'embauche &amp; CV</div>
                      </div>
                    </a>

                    <a
                      href="/blog"
                      onClick={closeAllMenus}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-800/70 text-slate-200 hover:text-white transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-colors">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold">Blog &amp; Tendances 2026</div>
                        <div className="text-[11px] text-slate-400">Salaires, réformes &amp; métiers d'avenir</div>
                      </div>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* 5. Contact */}
            <a
              href="/contact"
              onClick={closeAllMenus}
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                currentView === "contact"
                  ? "text-orange-400 bg-slate-800/70 font-semibold shadow-inner"
                  : "text-slate-300 hover:text-white hover:bg-slate-800/40"
              }`}
            >
              <Mail className="w-4 h-4 text-slate-400" />
              <span>Contact</span>
            </a>

          </nav>

          {/* Right Action: Bouton distinct pour les recruteurs (Call-to-Action) */}
          <div className="hidden lg:flex items-center pl-4 border-l border-slate-800">
            <a
              href="/publier"
              id="cta-publier-header"
              onClick={closeAllMenus}
              className={`font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 transition-all duration-200 transform hover:-translate-y-0.5 active:scale-95 ${
                isRecruiterActive
                  ? "bg-orange-500 text-white shadow-orange-500/30 ring-2 ring-orange-400/50"
                  : "bg-orange-600 hover:bg-orange-500 text-white shadow-orange-600/30 hover:shadow-orange-500/40 border border-orange-400/30"
              }`}
            >
              <PlusCircle className="w-4 h-4 text-orange-100" />
              <span>Publier une annonce</span>
              <span className="bg-orange-700/80 text-orange-100 text-[10px] px-1.5 py-0.5 rounded font-mono uppercase tracking-wider">
                Recruteur
              </span>
            </a>
          </div>

          {/* Mobile menu trigger */}
          <div className="lg:hidden flex items-center space-x-2">
            <a
              href="/publier"
              onClick={closeAllMenus}
              className="bg-orange-700 hover:bg-orange-800 text-white font-bold text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm shadow-orange-700/20"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Publier</span>
            </a>

            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none transition-colors duration-200"
              aria-expanded={isMenuOpen}
              aria-label="Ouvrir le menu de navigation"
            >
              {isMenuOpen ? <X className="block w-6 h-6 text-orange-400" /> : <Menu className="block w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 animate-fadeIn max-h-[85vh] overflow-y-auto" id="mobile-menu">
          <div className="px-3 pt-3 pb-6 space-y-2">
            
            {/* Direct Home link */}
            <a
              href="/"
              onClick={closeAllMenus}
              className={`flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                currentView === "home" ? "bg-slate-800 text-orange-400" : "text-slate-200 hover:bg-slate-800/60"
              }`}
            >
              <Globe className="w-4 h-4 text-orange-400" />
              <span>Accueil</span>
            </a>

            {/* Mobile Section 1: Offres d'emploi */}
            <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-850/50">
              <button
                type="button"
                onClick={() => toggleMobileSection("offers")}
                className="w-full flex items-center justify-between px-3.5 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800/80 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <Briefcase className="w-4 h-4 text-orange-400" />
                  <span>Offres d'emploi</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileExpandedSection === "offers" ? "rotate-180" : ""}`} />
              </button>

              {mobileExpandedSection === "offers" && (
                <div className="bg-slate-900/80 px-3 py-2 space-y-1 border-t border-slate-800">
                  <a href="/offres" onClick={closeAllMenus} className="block px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800">
                    Toutes les offres d'emploi
                  </a>
                  <a href="/offres/cdi" onClick={closeAllMenus} className="block px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800">
                    Offres en CDI
                  </a>
                  <a href="/offres/cdd" onClick={closeAllMenus} className="block px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800">
                    Offres en CDD
                  </a>
                  <a href="/offres/stage" onClick={closeAllMenus} className="block px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800">
                    Stages &amp; PFE
                  </a>
                  <a href="/offres/alternance" onClick={closeAllMenus} className="block px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800">
                    Alternance &amp; Apprentissage
                  </a>
                  <a href="/offres/freelance" onClick={closeAllMenus} className="block px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800">
                    Missions Freelance
                  </a>
                </div>
              )}
            </div>

            {/* Mobile Section 2: Outils Candidats */}
            <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-850/50">
              <button
                type="button"
                onClick={() => toggleMobileSection("tools")}
                className="w-full flex items-center justify-between px-3.5 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800/80 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span>Outils Candidats</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileExpandedSection === "tools" ? "rotate-180" : ""}`} />
              </button>

              {mobileExpandedSection === "tools" && (
                <div className="bg-slate-900/80 px-3 py-2 space-y-1 border-t border-slate-800">
                  <a href="/verificateur-cv-ats-gratuit" onClick={closeAllMenus} className="block px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800">
                    Test CV ATS Gratuit
                  </a>
                  <a href="/generateur-lettre-motivation" onClick={closeAllMenus} className="block px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800">
                    Lettre de Motivation IA
                  </a>
                  <a href="/simulateur-salaire" onClick={closeAllMenus} className="block px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800">
                    Estimer son Salaire Brut / Net
                  </a>
                  <a href="/simulateur-entretien" onClick={closeAllMenus} className="block px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800">
                    Simulateur d'Entretien d'Embauche
                  </a>
                </div>
              )}
            </div>

            {/* Mobile Section 3: Conseils */}
            <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-850/50">
              <button
                type="button"
                onClick={() => toggleMobileSection("advice")}
                className="w-full flex items-center justify-between px-3.5 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800/80 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <BookOpen className="w-4 h-4 text-blue-400" />
                  <span>Conseils &amp; Blog</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileExpandedSection === "advice" ? "rotate-180" : ""}`} />
              </button>

              {mobileExpandedSection === "advice" && (
                <div className="bg-slate-900/80 px-3 py-2 space-y-1 border-t border-slate-800">
                  <a href="/blog" onClick={closeAllMenus} className="block px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800">
                    Conseils Carrière &amp; Guides Emploi
                  </a>
                  <a href="/blog" onClick={closeAllMenus} className="block px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800">
                    Blog &amp; Tendances du Marché 2026
                  </a>
                </div>
              )}
            </div>

            {/* Direct Contact link */}
            <a
              href="/contact"
              onClick={closeAllMenus}
              className={`flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                currentView === "contact" ? "bg-slate-800 text-orange-400" : "text-slate-200 hover:bg-slate-800/60"
              }`}
            >
              <Mail className="w-4 h-4 text-slate-400" />
              <span>Contact</span>
            </a>

            {/* Distinct Call-to-Action Button in Mobile Drawer for Recruiters */}
            <div className="pt-4 border-t border-slate-800">
              <a
                id="mobile-cta-publier"
                href="/publier"
                onClick={closeAllMenus}
                className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold px-4 py-3.5 rounded-xl text-center flex items-center justify-center gap-2 shadow-lg shadow-orange-600/30 transition-all duration-200"
              >
                <PlusCircle className="w-5 h-5 text-orange-100" />
                <span>Publier une annonce (Espace Recruteur)</span>
              </a>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}
