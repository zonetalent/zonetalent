import React, { useState } from "react";
import { Search, MapPin, Briefcase, ChevronRight, Award, Laptop, Users, RefreshCw, Star, ArrowRight, Layers, FileText, CheckCircle2, ChevronDown, ChevronUp, BookOpen, Clock, User, Calendar } from "lucide-react";
import { Offre } from "../types";
import { LISTE_VILLES, LISTE_TYPES_CONTRAT, getOfferSlug } from "../lib/dataService";
import { BLOG_METAS } from "../lib/blogIndex";
import AdSlot from "./AdSlot";

interface HomeViewProps {
  offres: Offre[];
  onNavigateToDetail: (id: number) => void;
  onSearchSubmit: (search: string, city: string, contractType: string) => void;
  onNavigateToOffers: () => void;
  onCategoryClick: (contractType: string) => void;
  onNavigateToArticle?: (slug: string) => void;
  onNavigateToBlog?: () => void;
}

const getArticleImageSrc = (index: number, category: string, title: string) => {
  const cleanTitle = (title || "").toLowerCase();
  const cleanCategory = (category || "").toLowerCase();

  const cvImages = [
    "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=400&q=60",
    "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=400&q=60",
    "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=400&q=60"
  ];

  const interviewImages = [
    "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=60",
    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=400&q=60",
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=400&q=60"
  ];

  const alternanceImages = [
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400&q=60",
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=400&q=60",
    "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=60"
  ];

  const legalImages = [
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=400&q=60",
    "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=400&q=60",
    "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=60"
  ];

  const freelanceImages = [
    "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=400&q=60",
    "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=400&q=60",
    "https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&w=400&q=60"
  ];

  const generalBusinessImages = [
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=60",
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=400&q=60",
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=400&q=60"
  ];

  let matchedSet = generalBusinessImages;

  if (cleanTitle.includes("cv") || cleanTitle.includes("motivation") || cleanTitle.includes("lettre") || cleanTitle.includes("profil")) {
    matchedSet = cvImages;
  } else if (cleanTitle.includes("entretien") || cleanTitle.includes("embauche") || cleanTitle.includes("recrute") || cleanTitle.includes("candidat")) {
    matchedSet = interviewImages;
  } else if (cleanTitle.includes("alternance") || cleanTitle.includes("apprentissage") || cleanTitle.includes("etudiant") || cleanTitle.includes("jeune")) {
    matchedSet = alternanceImages;
  } else if (cleanTitle.includes("droit") || cleanTitle.includes("salaire") || cleanTitle.includes("juridique") || cleanTitle.includes("contrat") || cleanTitle.includes("aide") || cleanTitle.includes("impot") || cleanTitle.includes("réglementation") || cleanCategory.includes("règlementation")) {
    matchedSet = legalImages;
  } else if (cleanTitle.includes("freelance") || cleanTitle.includes("independant") || cleanTitle.includes("portage") || cleanCategory.includes("freelance")) {
    matchedSet = freelanceImages;
  } else {
    if (cleanCategory === "candidat") {
      matchedSet = alternanceImages;
    } else if (cleanCategory === "employeur") {
      matchedSet = interviewImages;
    } else if (cleanCategory === "freelance") {
      matchedSet = freelanceImages;
    } else if (cleanCategory === "réglementation") {
      matchedSet = legalImages;
    }
  }

  const imageIndex = index % matchedSet.length;
  return matchedSet[imageIndex];
};

export default function HomeView({
  offres,
  onNavigateToDetail,
  onSearchSubmit,
  onNavigateToOffers,
  onCategoryClick,
  onNavigateToArticle,
  onNavigateToBlog,
}: HomeViewProps) {
  const [recherche, setRecherche] = useState("");
  const [ville, setVille] = useState("");
  const [typeContrat, setTypeContrat] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit(recherche, ville, typeContrat);
  };

  // Get 6 newest offers (sort by date_publication descending, with ID descending as tie-breaker)
  const sortedOffers = [...offres]
    .sort((a, b) => {
      const dateComp = b.date_publication.localeCompare(a.date_publication);
      if (dateComp !== 0) return dateComp;
      return b.id - a.id;
    })
    .slice(0, 6);

  // Get 3 newest blog articles (sort by date descending)
  const latestArticles = [...BLOG_METAS]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  // Stats setup
  const stats = [
    { value: `${offres.length + 1420}+`, label: "Annonces actives", detail: "Mises à jour quotidiennes" },
    { value: "310+", label: "Entreprises partenaires", detail: "De la startup au CAC 40" },
    { value: "48 900+", label: "Candidats qualifiés", detail: "Profils validés par ZoneTalent" },
    { value: "94.2%", label: "Taux de satisfaction", detail: "Candidatures pertinentes" },
  ];

  // Category list
  const categories = [
    { name: "CDI", desc: "Contrat à Durée Indéterminée", count: offres.filter(o => o.type_contrat === "CDI").length + 240, icon: Briefcase, color: "from-blue-500/10 to-blue-600/10 text-blue-600 border-blue-100" },
    { name: "CDD", desc: "Contrat à Durée Déterminée", count: offres.filter(o => o.type_contrat === "CDD").length + 80, icon: Award, color: "from-amber-500/10 to-amber-600/10 text-amber-600 border-amber-100" },
    { name: "Stage", desc: "Stages étudiants de 1 à 6 mois", count: offres.filter(o => o.type_contrat === "Stage").length + 120, icon: Laptop, color: "from-emerald-500/10 to-emerald-600/10 text-emerald-600 border-emerald-100" },
    { name: "Alternance", desc: "Contrat d'apprentissage / pro", count: offres.filter(o => o.type_contrat === "Alternance").length + 150, icon: RefreshCw, color: "from-purple-500/10 to-purple-600/10 text-purple-600 border-purple-100" },
    { name: "Freelance", desc: "Indépendants et sous-traitants", count: offres.filter(o => o.type_contrat === "Freelance").length + 45, icon: Users, color: "from-rose-500/10 to-rose-600/10 text-rose-600 border-rose-100" },
  ];

  return (
    <div id="home-view" className="space-y-16 pb-16">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-slate-950 text-white overflow-hidden py-16 lg:py-24 rounded-b-[2.5rem] shadow-xl">
        {/* Decorative Grid and Ambient Lights */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-500 rounded-full blur-[120px] opacity-10 pointer-events-none"></div>
        <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[150px] opacity-10 pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/60 text-xs sm:text-sm text-slate-300 font-medium">
            <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-pulse"></span>
            <span>La plateforme française de recrutement responsable & efficace</span>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-white leading-tight">
              Offres d'Emploi en France 2026 : <span className="bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">CDI</span>, <span className="underline decoration-orange-500/80 decoration-4 underline-offset-8">CDD</span>, Stage &amp; Alternance
            </h1>
            <p className="text-slate-300 text-lg sm:text-xl max-w-2xl mx-auto font-sans leading-relaxed pt-2">
              Consultez des milliers d'<strong>offres d'emploi en France</strong> en CDI, CDD, stage et alternance. Postulez facilement, rapidement et 100% gratuitement auprès des entreprises qui recrutent en 2026.
            </p>
          </div>

          {/* DYNAMIC SEARCH BAR */}
          <div className="max-w-4xl mx-auto bg-slate-900/90 border border-slate-800 p-3 sm:p-4 rounded-2xl sm:rounded-3xl shadow-2xl backdrop-blur-md">
            <form onSubmit={handleSearchSubmit} className="flex flex-col lg:flex-row gap-3">
              
              {/* Keywords */}
              <div className="flex-1 relative flex items-center">
                <label htmlFor="hero-search-keywords" className="sr-only">Rechercher par métier, mots-clés ou entreprise</label>
                <Search className="absolute left-4.5 text-slate-400 w-5 h-5 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Métier, mots-clés ou entreprise..."
                  value={recherche}
                  onChange={(e) => setRecherche(e.target.value)}
                  className="w-full bg-slate-800/60 border border-slate-700/50 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-all"
                  id="hero-search-keywords"
                />
              </div>

              {/* City Selection */}
              <div className="w-full lg:w-56 relative flex items-center">
                <label htmlFor="hero-search-city" className="sr-only">Filtrer par ville</label>
                <MapPin className="absolute left-4.5 text-slate-400 w-5 h-5 pointer-events-none" />
                <select
                  value={ville}
                  onChange={(e) => setVille(e.target.value)}
                  className="w-full bg-slate-800/60 border border-slate-700/50 rounded-xl py-3.5 pl-12 pr-4 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-all cursor-pointer"
                  id="hero-search-city"
                >
                  <option value="" className="bg-slate-900">Toute la France</option>
                  {LISTE_VILLES.slice(0, 35).map((v) => (
                    <option key={v} value={v} className="bg-slate-900">{v}</option>
                  ))}
                </select>
                <div className="absolute right-4 text-slate-400 pointer-events-none">▼</div>
              </div>

              {/* Contract Type Selection */}
              <div className="w-full lg:w-56 relative flex items-center">
                <label htmlFor="hero-search-contract" className="sr-only">Filtrer par type de contrat</label>
                <Briefcase className="absolute left-4.5 text-slate-400 w-5 h-5 pointer-events-none" />
                <select
                  value={typeContrat}
                  onChange={(e) => setTypeContrat(e.target.value)}
                  className="w-full bg-slate-800/60 border border-slate-700/50 rounded-xl py-3.5 pl-12 pr-4 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-all cursor-pointer"
                  id="hero-search-contract"
                >
                  <option value="" className="bg-slate-900">Tous types de contrat</option>
                  {LISTE_TYPES_CONTRAT.map((tc) => (
                    <option key={tc} value={tc} className="bg-slate-900">{tc}</option>
                  ))}
                </select>
                <div className="absolute right-4 text-slate-400 pointer-events-none">▼</div>
              </div>

              {/* CTA Submit Button */}
              <button
                type="submit"
                id="hero-search-submit-btn"
                className="w-full lg:w-auto bg-orange-700 hover:bg-orange-800 active:bg-orange-900 text-white py-3.5 px-8 rounded-xl font-bold text-sm transition-all duration-200 hover:shadow-xl hover:shadow-orange-700/20 flex items-center justify-center space-x-2 shrink-0 cursor-pointer"
              >
                <Search className="w-4.5 h-4.5" />
                <span>Rechercher</span>
              </button>
            </form>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-y-2 gap-x-6 text-xs text-slate-400 pt-2 font-mono" id="hero-quick-suggest">
            <span>Suggestions populaires :</span>
            <button onClick={() => { setRecherche("React"); onSearchSubmit("React", "", ""); }} className="text-orange-400 hover:underline">Développeur React</button>
            <span>•</span>
            <button onClick={() => { setRecherche("Alternance"); onSearchSubmit("", "", "Alternance"); }} className="text-orange-400 hover:underline">Alternance Marketing</button>
            <span>•</span>
            <button onClick={() => { setVille("Paris"); onSearchSubmit("", "Paris", ""); }} className="text-orange-400 hover:underline">Paris</button>
          </div>

          {/* Mission statement card for Journey by Mediavine & clear user intent */}
          <div className="max-w-4xl mx-auto mt-12 p-6 sm:p-8 rounded-2xl bg-slate-900/40 border border-slate-800 text-left space-y-4" id="platform-intent-box">
            <h2 className="text-xs sm:text-sm font-extrabold text-orange-500 uppercase tracking-widest font-mono">
              Plateforme d'Emploi ZoneTalent : Notre Mission de Recrutement en France
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              <strong>ZoneTalent.net</strong> est un portail numérique d'emploi et de recrutement indépendant, conçu pour faciliter la mise en relation directe des candidats qualifiés avec les recruteurs régionaux et les entreprises majeures situées en France. Notre vocation est d'offrir une diffusion transparente, réactive et totalement gratuite de nos annonces de postes en CDI, CDD, Alternance et Stages de fin d'études.
            </p>
          </div>
        </div>
      </section>

      {/* 2. STATISTIQUES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12" id="stats-section">
        <div className="bg-white rounded-3xl border border-slate-100 p-8 sm:p-10 shadow-xl grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center space-y-2 relative group">
              {idx > 0 && (
                <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-[1px] h-12 bg-slate-100"></div>
              )}
              <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display transition-transform duration-300 group-hover:scale-105">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-700 uppercase tracking-wider">
                {stat.label}
              </div>
              <div className="text-[11px] sm:text-xs text-slate-600 font-normal">
                {stat.detail}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CATEGORIES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6" id="categories-section">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
            Parcourir par Type de Contrat
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed font-sans">
            Sélectionnez directement le format de travail correspondant à vos objectifs de vie professionnelle
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <a
                key={cat.name}
                href={`/offres/${cat.name.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault();
                  onCategoryClick(cat.name);
                }}
                className={`flex flex-col items-center justify-between p-6 bg-white border border-slate-100 rounded-2xl hover:border-orange-200 hover:shadow-lg hover:shadow-orange-500/5 transition-all duration-300 text-center cursor-pointer relative group no-underline`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110`}>
                  <Icon className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-display">
                    {cat.name}
                  </h3>
                  <p className="text-[11px] text-slate-600 font-sans mt-1 line-clamp-1 h-4">
                    {cat.desc}
                  </p>
                </div>
                <div className="mt-4 bg-slate-50 border border-slate-100 rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-slate-600 font-mono">
                  {cat.count} postes
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* MEDIAVINE AD SLOT 1: HOME LEADERBOARD TOP */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <AdSlot
          id="mediavine-ad-home-leaderboard"
          adUnit="zonetalent_home_leaderboard"
          format="leaderboard"
          className="max-w-4xl mx-auto"
        />
      </div>

      {/* 4. DERNIÈRES OFFRES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8" id="latest-offers-section">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
              Dernières Offres d'Emploi en France
            </h2>
            <p className="text-sm text-slate-500 font-sans">
              Fraîchement soumises par nos entreprises partenaires en France. Postulez en avant-première !
            </p>
          </div>
          <a
            href="/offres"
            onClick={(e) => {
              e.preventDefault();
              onNavigateToOffers();
            }}
            className="group flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-orange-700 hover:text-orange-850 transition-colors cursor-pointer"
          >
            <span>Voir toutes les offres</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Dynamic Job grid list (6 items) */}
        {sortedOffers.length === 0 ? (
          <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl py-12 text-center text-slate-400">
            Aucune offre disponible pour le moment.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="latest-offers-grid">
            {sortedOffers.map((item) => {
              // Custom colors based on type of contrat
              const isTeletravail = item.teletravail;
              return (
                <div
                  key={item.id}
                  id={`latest-offer-card-${item.id}`}
                  onClick={() => onNavigateToDetail(item.id)}
                  className="bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-xl hover:border-slate-200 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden relative group cursor-pointer"
                >
                  
                  {/* Decorator Tag bar */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-400 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <div className="p-6 space-y-4 flex-1">
                    
                    {/* Upper row: enterprise logo fallback + contract badge */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200/60 flex items-center justify-center text-slate-800 font-bold text-center text-sm font-display select-none shadow-sm">
                          {item.entreprise.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-slate-800 line-clamp-1">{item.entreprise}</div>
                          <span className="text-[11px] font-semibold text-slate-550 flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-orange-600 shrink-0" />
                            {item.ville}
                          </span>
                        </div>
                      </div>

                      {/* Contract Type Badge */}
                      <span className={`px-2.5 py-1 text-[11px] font-bold rounded-lg border uppercase tracking-wider ${
                        item.type_contrat === 'CDI' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                        item.type_contrat === 'CDD' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                        item.type_contrat === 'Stage' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                        item.type_contrat === 'Alternance' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                        'bg-rose-50 text-rose-700 border-rose-200'
                      }`}>
                        {item.type_contrat}
                      </span>
                    </div>

                    {/* Job Title and Short description */}
                    <div className="space-y-2 pt-2">
                      <a
                        href={`/${getOfferSlug(item)}`}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          onNavigateToDetail(item.id);
                        }}
                        className="text-base font-extrabold text-slate-900 tracking-tight text-left hover:text-orange-600 line-clamp-1 font-display transition-colors cursor-pointer block"
                      >
                        {item.titre}
                      </a>
                      <p className="text-xs text-slate-650 line-clamp-2 h-8 font-sans leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Quick Metadata tags */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      <span className="bg-slate-100 border border-slate-200 text-slate-700 text-[10px] px-2 py-0.5 rounded-md font-mono">
                        💼 {item.secteur}
                      </span>
                      {isTeletravail && (
                        <span className="bg-orange-50 border border-orange-200 text-orange-800 text-[10px] px-2 py-0.5 rounded-md font-mono font-bold">
                          🏠 Télétravail
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Foot action panel */}
                  <div className="bg-slate-50 border-t border-slate-100 px-6 py-4 flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-700 font-semibold truncate max-w-[130px]" title={item.salaire}>
                      {item.salaire}
                    </span>
                    <a
                      href={`/${getOfferSlug(item)}`}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onNavigateToDetail(item.id);
                      }}
                      aria-label={`Voir l'offre d'emploi : ${item.titre} chez ${item.entreprise}`}
                      className="text-orange-800 hover:text-orange-950 font-bold flex items-center gap-1 py-1.5 px-3 rounded-lg hover:bg-orange-50 transition-all cursor-pointer"
                    >
                      <span>Voir l'offre</span>
                      <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* CTA section under latest offers grid */}
        <div className="pt-4 text-center">
          <a
            href="/offres"
            onClick={(e) => {
              e.preventDefault();
              onNavigateToOffers();
            }}
            className="inline-block bg-transparent border-2 border-slate-200 text-slate-700 hover:border-orange-500 hover:text-orange-600 font-bold px-8 py-3.5 rounded-xl text-sm transition-all duration-300 shadow-sm cursor-pointer"
          >
            Découvrir l'intégralité des opportunités en ligne
          </a>
        </div>
      </section>

      {/* Dynamic CV ATS Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="home-ats-banner">
        <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 rounded-3xl p-8 sm:p-10 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
          <div className="space-y-3 max-w-2xl relative z-10 text-center md:text-left">
            <span className="inline-block bg-white/10 text-white border border-white/20 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Nouveau &amp; Gratuit
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display leading-tight">
              🔍 Testez la compatibilité ATS de votre CV
            </h2>
            <p className="text-xs sm:text-sm text-orange-50/90 leading-relaxed font-sans">
              Avant d'envoyer votre candidature, vérifiez si votre CV passe les filtres des robots recruteurs. Rapport détaillé et conseils d'optimisation instantanés.
            </p>
          </div>
          <div className="relative z-10 shrink-0">
            <a
              href="/verificateur-cv-ats-gratuit"
              className="bg-white hover:bg-orange-50 text-orange-800 font-extrabold text-xs sm:text-sm py-3.5 px-6 rounded-xl shadow-lg transition-transform duration-200 hover:scale-102 flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              Analyser mon CV gratuitement
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Dynamic Interview Simulator Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="home-interview-banner">
        <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 rounded-3xl p-8 sm:p-10 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
          <div className="space-y-3 max-w-2xl relative z-10 text-center md:text-left">
            <span className="inline-block bg-white/10 text-white border border-white/20 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              100 % Gratuit • Sans inscription
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display leading-tight">
              🤝 Simulateur de Questions d'Entretien d'Embauche
            </h2>
            <p className="text-xs sm:text-sm text-blue-50/90 leading-relaxed font-sans">
              Entraînez-vous face aux questions réelles de recruteurs : questions classiques, techniques et comportementales (méthode STAR). Inclus : conseils de réponse, chrono intégré et export PDF.
            </p>
          </div>
          <div className="relative z-10 shrink-0">
            <a
              href="/simulateur-entretien"
              className="bg-white hover:bg-blue-50 text-blue-700 font-extrabold text-xs sm:text-sm py-3.5 px-6 rounded-xl shadow-lg transition-transform duration-200 hover:scale-102 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Users className="w-4 h-4" />
              Lancer le simulateur d'entretien
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* MEDIAVINE AD SLOT 2: HOME BILLBOARD MID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <AdSlot
          id="mediavine-ad-home-billboard"
          adUnit="zonetalent_home_billboard"
          format="billboard"
          className="max-w-4xl mx-auto"
        />
      </div>

      {/* 4.5. DERNIERS ARTICLES DE CONSEIL CARRIÈRE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 animate-fadeIn" id="latest-articles-section">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
              Nos Derniers Guides &amp; Conseils Carrière
            </h2>
            <p className="text-sm text-slate-500 font-sans">
              Découvrez nos articles d'experts pour booster votre recherche, négocier votre salaire et réussir vos entretiens.
            </p>
          </div>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              if (onNavigateToBlog) onNavigateToBlog();
              else window.history.pushState(null, "", "/blog");
            }}
            className="group flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-orange-700 hover:text-orange-850 transition-colors cursor-pointer"
          >
            <span>Voir tous les articles</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="latest-articles-grid">
          {latestArticles.map((art, idx) => {
            const articleImg = getArticleImageSrc(idx, art.category, art.title);
            return (
              <a
                key={art.id}
                href={`/${art.slug}`}
                id={`latest-article-card-${art.id}`}
                className="bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-xl hover:border-slate-200 hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden relative group cursor-pointer block text-inherit no-underline"
                onClick={(e) => {
                  e.preventDefault();
                  if (onNavigateToArticle) onNavigateToArticle(art.slug);
                  else window.history.pushState(null, "", `/${art.slug}`);
                }}
              >
                {/* Image header */}
                <div className="relative h-48 overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={articleImg}
                    alt={art.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    width="378"
                    height="192"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent"></div>
                  
                  {/* Category overlay */}
                  <span className={`absolute top-4 left-4 px-2.5 py-1 text-[11px] font-extrabold rounded-lg border shadow-sm uppercase tracking-wider ${
                    art.category === 'Candidat' ? 'bg-blue-600 text-white border-blue-500' :
                    art.category === 'Employeur' ? 'bg-emerald-600 text-white border-emerald-500' :
                    art.category === 'Réglementation' ? 'bg-amber-600 text-white border-amber-500' :
                    'bg-purple-600 text-white border-purple-500'
                  }`}>
                    {art.category}
                  </span>
                </div>

                <div className="p-6 space-y-3 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    {/* Date and read time row */}
                    <div className="flex items-center gap-4 text-xs text-slate-500 font-mono">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
                        {art.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-orange-500" />
                        {art.readTime}
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-slate-900 tracking-tight group-hover:text-orange-600 font-display transition-colors line-clamp-2 leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-xs text-slate-650 line-clamp-3 font-sans leading-relaxed">
                      {art.excerpt}
                    </p>
                  </div>

                  {/* Foot action */}
                  <div className="pt-4 border-t border-slate-100 bg-white flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-650 flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-slate-500" />
                      Par {art.author.split(',')[0]}
                    </span>
                    <span className="text-orange-700 hover:text-orange-850 font-bold flex items-center gap-1">
                      <span>Lire</span>
                      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* 5. BRAND VALUE COMMITMENT SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6" id="value-commit-section">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-display text-center">
          Pourquoi choisir la Plateforme de Recrutement ZoneTalent ?
        </h2>
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-8 text-center sm:text-left shadow-sm">
          <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-100 shrink-0 text-orange-600 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="font-display font-bold text-slate-800 text-base">Candidature directe</h3>
              <p className="font-sans text-xs text-slate-650 leading-relaxed">
                Zéro intermédiaire déroutant. Vous postulez directement auprès des recruteurs agréés par nos services de modération.
              </p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-100 shrink-0 text-orange-600 flex items-center justify-center">
              <Layers className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="font-display font-bold text-slate-800 text-base">Filtres ultra précis</h3>
              <p className="font-sans text-xs text-slate-650 leading-relaxed">
                Ciblez des critères sélectifs : niveau d'expérience, télétravail hybride ou total, villes phares et types de salaire.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-100 shrink-0 text-orange-600 flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="font-display font-bold text-slate-800 text-base">Garantie anti-spam</h3>
              <p className="font-sans text-xs text-slate-650 leading-relaxed">
                Pas de doublons, pas d'annonces obsolètes expirées depuis des mois. Toutes nos informations sont régulièrement purgées.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. GUIDES & ARTICLES DE RECRUTEMENT EN FRANCE (SEO Content & Structured Headings) */}
      <article 
        className="entry-content main-content bg-slate-50 rounded-3xl border border-slate-100 p-8 sm:p-12 space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" 
        id="home-editorial-article"
        data-ad-density="high"
        data-page-group="group-a"
      >
        <div className="space-y-4 max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
            Guide Emploi et Recrutement en France : CDI, CDD, Stage et Alternance
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed sm:text-base">
            Le marché de l'emploi en France est dynamique. Une recherche efficace exige des outils précis. ZoneTalent sélectionne des annonces d'emploi vérifiées sur toute la France. Vous cherchez un premier stage, une alternance ou un CDI ? Notre guide vous accompagne pas à pas vers la réussite.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-slate-800 font-display flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-orange-500 shrink-0"></span>
              Les contrats CDI et CDD en France
            </h3>
            <p className="text-slate-500 text-xs leading-relaxed sm:text-sm">
              Le **CDI** garantit la stabilité financière et la protection sociale. Il constitue la norme principale en France. Le **CDD** offre plus de flexibilité temporelle. Il répond à un besoin ponctuel ou à un remplacement. ZoneTalent vous aide à cibler le contrat adapté à vos objectifs.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-bold text-slate-800 font-display flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-orange-500 shrink-0"></span>
              Stages pratiques et Alternances
            </h3>
            <p className="text-slate-500 text-xs leading-relaxed sm:text-sm">
              Le **stage** permet de valider des compétences théoriques en entreprise. L'**alternance** combine formation théorique et expérience professionnelle payée. Elle est financée par l'employeur. Elle garantit un salaire mensuel fixé par la loi française.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-bold text-slate-800 font-display flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-orange-500 shrink-0"></span>
              Rédiger un CV percutant
            </h3>
            <p className="text-slate-500 text-xs leading-relaxed sm:text-sm">
              Un CV clair retient l'attention des recruteurs. Privilégiez une seule page A4. Valorisez vos réalisations concrètes et vos compétences techniques. Joignez toujours un message d'accompagnement soigné.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-bold text-slate-800 font-display flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-orange-500 shrink-0"></span>
              Comprendre les salaires et avantages
            </h3>
            <p className="text-slate-500 text-xs leading-relaxed sm:text-sm">
              En France, le salaire respecte le SMIC ou les conventions collectives. Les avantages complètent la rémunération : transports remboursés à 50%, titres-restaurant et mutuelle santé d'entreprise.
            </p>
          </div>
        </div>

        <div className="bg-orange-50/50 border border-orange-100 rounded-2xl p-6 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2 mt-6 font-sans">
          <p className="font-bold text-slate-900">
            💡 Astuce recrutement :
          </p>
          <p>
            Préparez vos entretiens en vous informant sur l'entreprise. Relancez poliment le recruteur après 10 jours sans réponse. Cela témoigne de votre réelle motivation.
          </p>
        </div>
      </article>

      {/* MEDIAVINE AD SLOT 3: HOME IN-CONTENT BOTTOM */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <AdSlot
          id="mediavine-ad-home-incontent"
          adUnit="zonetalent_home_incontent"
          format="incontent"
          className="max-w-4xl mx-auto"
        />
      </div>

      {/* 7. DENSE FAQ SECTION FOR USER EDUCATION & MONETIZATION */}
      <article 
        className="entry-content main-content max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8" 
        id="home-faq-article"
        data-ad-density="high"
        data-page-group="group-a"
      >
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-[11px] text-orange-800 font-extrabold uppercase tracking-widest font-mono">
            Ressources Juridiques &amp; Conseils Carrière
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
            Foire Aux Questions : Emploi et Droit du Travail
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed font-sans">
            Retrouvez les réponses essentielles de nos experts sur vos droits et vos candidatures.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white border border-slate-150 rounded-3xl p-6 sm:p-10 shadow-sm space-y-4" id="faq-accordion-box">
          
          {/* FAQ Item 1 */}
          <div className="border-b border-slate-100 pb-4" id="faq-item-1">
            <button
              onClick={() => toggleFaq(0)}
              className="w-full text-left flex items-center justify-between gap-4 py-3 text-slate-900 font-bold font-display text-sm sm:text-base hover:text-orange-600 transition-colors cursor-pointer select-none"
            >
              <span>1. Comment est calculée la gratification de stage en France ?</span>
              {openFaqIndex === 0 ? <ChevronUp className="w-5 h-5 text-orange-600 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
            </button>
            {openFaqIndex === 0 && (
              <p className="text-slate-655 text-xs sm:text-sm leading-relaxed font-sans mt-2 pr-6 animate-fadeIn">
                En France, tout stage supérieur à 2 mois consécutifs doit être rémunéré. Le montant minimal légal est d'environ 4,35 € par heure. Pour un mois de 35 heures par semaine, la gratification minimale s'élève à environ 650 €. Le stagiaire bénéficie aussi de la prise en charge de 50 % de ses transports publics et des titres-restaurant.
              </p>
            )}
          </div>

          {/* FAQ Item 2 */}
          <div className="border-b border-slate-100 pb-4" id="faq-item-2">
            <button
              onClick={() => toggleFaq(1)}
              className="w-full text-left flex items-center justify-between gap-4 py-3 text-slate-900 font-bold font-display text-sm sm:text-base hover:text-orange-600 transition-colors cursor-pointer select-none"
            >
              <span>2. Quelle différence entre apprentissage et contrat de professionnalisation ?</span>
              {openFaqIndex === 1 ? <ChevronUp className="w-5 h-5 text-orange-600 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
            </button>
            {openFaqIndex === 1 && (
              <p className="text-slate-655 text-xs sm:text-sm leading-relaxed font-sans mt-2 pr-6 animate-fadeIn">
                L'apprentissage relève de la formation initiale pour les jeunes de 16 à 29 ans. Le salaire dépend de l'âge et de l'année d'études. Le contrat de professionnalisation relève de la formation continue. Il s'adresse aux jeunes et aux demandeurs d'emploi. La rémunération est souvent plus élevée, fixée selon le diplôme préparé.
              </p>
            )}
          </div>

          {/* FAQ Item 3 */}
          <div className="border-b border-slate-100 pb-4" id="faq-item-3">
            <button
              onClick={() => toggleFaq(2)}
              className="w-full text-left flex items-center justify-between gap-4 py-3 text-slate-900 font-bold font-display text-sm sm:text-base hover:text-orange-600 transition-colors cursor-pointer select-none"
            >
              <span>3. Comment fixer son Tarif Journalier Moyen (TJM) en Freelance ?</span>
              {openFaqIndex === 2 ? <ChevronUp className="w-5 h-5 text-orange-600 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
            </button>
            {openFaqIndex === 2 && (
              <p className="text-slate-655 text-xs sm:text-sm leading-relaxed font-sans mt-2 pr-6 animate-fadeIn">
                Le TJM dépend de votre expérience et de la rareté de vos compétences. Il varie aussi selon la localisation de la mission. Un indépendant doit inclure les charges sociales et ses frais professionnels dans son calcul. Pour un profil intermédiaire, le TJM moyen oscille généralement entre 350 € et 600 € par jour.
              </p>
            )}
          </div>

          {/* FAQ Item 4 */}
          <div className="border-b border-slate-100 pb-4" id="faq-item-4">
            <button
              onClick={() => toggleFaq(3)}
              className="w-full text-left flex items-center justify-between gap-4 py-3 text-slate-900 font-bold font-display text-sm sm:text-base hover:text-orange-600 transition-colors cursor-pointer select-none"
            >
              <span>4. Quelles sont les obligations clés d'un employeur lors d'une embauche ?</span>
              {openFaqIndex === 3 ? <ChevronUp className="w-5 h-5 text-orange-600 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
            </button>
            {openFaqIndex === 3 && (
              <p className="text-slate-655 text-xs sm:text-sm leading-relaxed font-sans mt-2 pr-6 animate-fadeIn">
                L'employeur doit réaliser la DPAE auprès de l'URSSAF avant l'embauche. Il doit fournir un contrat de travail écrit au salarié. Il inscrit le salarié sur le Registre Unique du Personnel et organise la visite médicale. Enfin, l'entreprise doit financer au moins 50 % de la mutuelle santé collective.
              </p>
            )}
          </div>

          {/* FAQ Item 5 */}
          <div className="border-slate-100 pb-2" id="faq-item-5">
            <button
              onClick={() => toggleFaq(4)}
              className="w-full text-left flex items-center justify-between gap-4 py-3 text-slate-900 font-bold font-display text-sm sm:text-base hover:text-orange-600 transition-colors cursor-pointer select-none"
            >
              <span>5. Comment optimiser ses candidatures sur ZoneTalent ?</span>
              {openFaqIndex === 4 ? <ChevronUp className="w-5 h-5 text-orange-600 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
            </button>
            {openFaqIndex === 4 && (
              <p className="text-slate-655 text-xs sm:text-sm leading-relaxed font-sans mt-2 pr-6 animate-fadeIn">
                Lisez attentivement l'offre d'emploi. Adaptez votre CV aux compétences requises. Rédigez un court message d'accompagnement ciblé. Transmettez un fichier PDF bien structuré. Indiquez vos disponibilités et vos critères de mobilité.
              </p>
            )}
          </div>

        </div>
      </article>

      {/* Section Maillage Interne & Navigation Thématique */}
      <section className="bg-slate-50 border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-6" id="home-internal-links-hub">
        <div className="border-b border-slate-200 pb-4">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
            Explorez les Opportunités &amp; Outils de Recrutement ZoneTalent
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-sans mt-1">
            Accédez directement à nos sélections d'offres par contrat, grandes métropoles, secteurs porteurs et outils d'optimisation de candidature.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
          {/* Bloc 1 : Contrats */}
          <div className="space-y-2.5">
            <h3 className="font-bold text-slate-900 uppercase font-mono tracking-wider text-[11px] text-orange-600">
              Contrats d'Emploi
            </h3>
            <ul className="space-y-1 text-slate-600">
              <li><a href="/offres/cdi/" className="hover:text-orange-600 font-medium transition-colors min-h-[44px] py-2 px-1 flex items-center rounded-lg">Offres d'Emploi en CDI</a></li>
              <li><a href="/offres/cdd/" className="hover:text-orange-600 font-medium transition-colors min-h-[44px] py-2 px-1 flex items-center rounded-lg">Offres d'Emploi en CDD</a></li>
              <li><a href="/offres/stage/" className="hover:text-orange-600 font-medium transition-colors min-h-[44px] py-2 px-1 flex items-center rounded-lg">Offres de Stage Rémunéré</a></li>
              <li><a href="/offres/alternance/" className="hover:text-orange-600 font-medium transition-colors min-h-[44px] py-2 px-1 flex items-center rounded-lg">Contrats d'Alternance &amp; Apprentissage</a></li>
              <li><a href="/offres/freelance/" className="hover:text-orange-600 font-medium transition-colors min-h-[44px] py-2 px-1 flex items-center rounded-lg">Missions Freelance &amp; Prestations</a></li>
            </ul>
          </div>

          {/* Bloc 2 : Outils Gratuits */}
          <div className="space-y-2.5">
            <h3 className="font-bold text-slate-900 uppercase font-mono tracking-wider text-[11px] text-orange-600">
              Outils Candidats Gratuits
            </h3>
            <ul className="space-y-1 text-slate-600">
              <li><a href="/verificateur-cv-ats-gratuit/" className="hover:text-orange-600 font-medium transition-colors min-h-[44px] py-2 px-1 flex items-center rounded-lg">Testeur de CV ATS Gratuit</a></li>
              <li><a href="/simulateur-salaire/" className="hover:text-orange-600 font-medium transition-colors min-h-[44px] py-2 px-1 flex items-center rounded-lg">Simulateur de Salaire Brut / Net</a></li>
              <li><a href="/simulateur-entretien/" className="hover:text-orange-600 font-medium transition-colors min-h-[44px] py-2 px-1 flex items-center rounded-lg">Simulateur d'Entretien (50 Questions)</a></li>
              <li><a href="/generateur-lettre-motivation/" className="hover:text-orange-600 font-medium transition-colors min-h-[44px] py-2 px-1 flex items-center rounded-lg">Générateur de Lettre de Motivation</a></li>
              <li><a href="/blog/" className="hover:text-orange-600 font-medium transition-colors min-h-[44px] py-2 px-1 flex items-center rounded-lg">Guides Carrière &amp; Conseils RH</a></li>
            </ul>
          </div>

          {/* Bloc 3 : Emploi par Ville */}
          <div className="space-y-2.5">
            <h3 className="font-bold text-slate-900 uppercase font-mono tracking-wider text-[11px] text-orange-600">
              Villes qui Recrutent
            </h3>
            <ul className="space-y-1 text-slate-600">
              <li><a href="/offres?ville=Paris" className="hover:text-orange-600 font-medium transition-colors min-h-[44px] py-2 px-1 flex items-center rounded-lg">Offres d'emploi à Paris &amp; IDF</a></li>
              <li><a href="/offres?ville=Lyon" className="hover:text-orange-600 font-medium transition-colors min-h-[44px] py-2 px-1 flex items-center rounded-lg">Offres d'emploi à Lyon</a></li>
              <li><a href="/offres?ville=Marseille" className="hover:text-orange-600 font-medium transition-colors min-h-[44px] py-2 px-1 flex items-center rounded-lg">Offres d'emploi à Marseille</a></li>
              <li><a href="/offres?ville=Bordeaux" className="hover:text-orange-600 font-medium transition-colors min-h-[44px] py-2 px-1 flex items-center rounded-lg">Offres d'emploi à Bordeaux</a></li>
              <li><a href="/offres?ville=Saint-Étienne" className="hover:text-orange-600 font-medium transition-colors min-h-[44px] py-2 px-1 flex items-center rounded-lg">Offres d'emploi à Saint-Étienne</a></li>
            </ul>
          </div>

          {/* Bloc 4 : Secteurs Clés */}
          <div className="space-y-2.5">
            <h3 className="font-bold text-slate-900 uppercase font-mono tracking-wider text-[11px] text-orange-600">
              Filières d'Avenir
            </h3>
            <ul className="space-y-1 text-slate-600">
              <li><a href="/offres?secteur=Santé" className="hover:text-orange-600 font-medium transition-colors min-h-[44px] py-2 px-1 flex items-center rounded-lg">Santé, Soins &amp; Hôpitaux</a></li>
              <li><a href="/offres?secteur=Notariat" className="hover:text-orange-600 font-medium transition-colors min-h-[44px] py-2 px-1 flex items-center rounded-lg">Notariat, Droit &amp; Juridique</a></li>
              <li><a href="/offres?secteur=Informatique" className="hover:text-orange-600 font-medium transition-colors min-h-[44px] py-2 px-1 flex items-center rounded-lg">Informatique, Dev &amp; Cybersécurité</a></li>
              <li><a href="/offres?secteur=BTP" className="hover:text-orange-600 font-medium transition-colors min-h-[44px] py-2 px-1 flex items-center rounded-lg">Ingénierie BTP &amp; Construction</a></li>
              <li><a href="/publier/" className="hover:text-orange-600 font-medium transition-colors min-h-[44px] py-2 px-1 flex items-center rounded-lg">Espace Recruteur : Publier une Annonce</a></li>
            </ul>
          </div>
        </div>
      </section>

    </div>
  );
}
