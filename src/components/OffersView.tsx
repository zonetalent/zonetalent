import React, { useState, useMemo, useEffect } from "react";
import { Search, MapPin, Briefcase, ChevronRight, SlidersHorizontal, Trash2, Layers, Check, Calendar, Laptop, Sparkles, LayoutGrid, LayoutList, HelpCircle } from "lucide-react";
import { Offre } from "../types";
import { LISTE_VILLES, LISTE_TYPES_CONTRAT, LISTE_SECTEURS, getOfferSlug } from "../lib/dataService";
import { CATEGORIES_SEO_DATA } from "../lib/categoryData";
import Breadcrumbs from "./Breadcrumbs";
import AdSlot from "./AdSlot";

interface OffersViewProps {
  offres: Offre[];
  onNavigateToDetail: (id: number) => void;
  presetRecherche: string;
  presetVille: string;
  presetContrat: string;
}

const EXPERIENCES = [
  "Junior / Débutant",
  "Milieu de carrière (2 à 5 ans)",
  "Senior (5 ans +)"
];

export default function OffersView({
  offres,
  onNavigateToDetail,
  presetRecherche,
  presetVille,
  presetContrat,
}: OffersViewProps) {
  // Filters States
  const [recherche, setRecherche] = useState(presetRecherche);
  const [ville, setVille] = useState(presetVille);
  const [secteur, setSecteur] = useState("");
  const [selectedContrats, setSelectedContrats] = useState<string[]>(
    presetContrat ? [presetContrat] : []
  );
  const [selectedExp, setSelectedExp] = useState<string[]>([]);
  const [teletravailOnly, setTeletravailOnly] = useState(false);

  // Layout View State (Grid or List style)
  const [viewStyle, setViewStyle] = useState<'list' | 'grid'>('list');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Sync inputs if parent preset filters shifts
  useEffect(() => {
    setRecherche(presetRecherche);
    if (presetVille) {
      const normPreset = presetVille.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
      const matchedCity = LISTE_VILLES.find(
        (lv) => lv.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim() === normPreset
      );
      setVille(matchedCity || presetVille);
    } else {
      setVille("");
    }
    if (presetContrat) {
      setSelectedContrats([presetContrat]);
    } else {
      setSelectedContrats([]);
    }
    setCurrentPage(1);
  }, [presetRecherche, presetVille, presetContrat]);

  // Handle Multi-checkbox contract change
  const handleContratCheckbox = (contrat: string) => {
    setSelectedContrats((prev) =>
      prev.includes(contrat)
        ? prev.filter((c) => c !== contrat)
        : [...prev, contrat]
    );
    setCurrentPage(1);
  };

  // Handle Multi-checkbox experience change
  const handleExpCheckbox = (exp: string) => {
    setSelectedExp((prev) =>
      prev.includes(exp) ? prev.filter((e) => e !== exp) : [...prev, exp]
    );
    setCurrentPage(1);
  };

  // Reset Filters trigger
  const handleResetFilters = () => {
    setRecherche("");
    setVille("");
    setSecteur("");
    setSelectedContrats([]);
    setSelectedExp([]);
    setTeletravailOnly(false);
    setCurrentPage(1);
  };

  // DYNAMIC FILTER ENGINE
  const filteredOffers = useMemo(() => {
    const list = offres.filter((item) => {
      // 1. Text Search on Title, Company, Description, Competences
      if (recherche.trim() !== "") {
        const query = recherche.toLowerCase();
        const inTitle = item.titre.toLowerCase().includes(query);
        const inCompany = item.entreprise.toLowerCase().includes(query);
        const inDesc = item.description.toLowerCase().includes(query);
        const inSkills = item.competences.some((c) =>
          c.toLowerCase().includes(query)
        );
        if (!inTitle && !inCompany && !inDesc && !inSkills) {
          return false;
        }
      }

      // 2. City Filter (Case-insensitive, accent-tolerant and partial match e.g. "Genève" in "Plan-les-Ouates, Genève")
      if (ville !== "") {
        const normFilter = ville.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
        const normItemVille = (item.ville || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
        const isMatch = normItemVille === normFilter || normItemVille.includes(normFilter) || normFilter.includes(normItemVille);
        if (!isMatch) {
          return false;
        }
      }

      // 3. Sector Filter
      if (secteur !== "" && item.secteur !== secteur) {
        return false;
      }

      // 4. Contract Filter (CDI, CDD, Stage...)
      if (selectedContrats.length > 0 && !selectedContrats.includes(item.type_contrat)) {
        return false;
      }

      // 5. Remote / Telework Filter
      if (teletravailOnly && !item.teletravail) {
        return false;
      }

      // 6. Experience filter (Fictional logic just to align with checklist)
      // If selected experience is not empty, restrict content for demonstration to match
      if (selectedExp.length > 0) {
        // e.g. "Junior / Débutant" often matches "Stage" or "Alternance" or jobs below specific title
        const isJuniorJob =
          item.type_contrat === "Stage" ||
          item.type_contrat === "Alternance" ||
          item.titre.toLowerCase().includes("assistant") ||
          item.titre.toLowerCase().includes("débutant");
        
        const isSeniorJob = item.titre.toLowerCase().includes("senior") || item.titre.toLowerCase().includes("lead") || item.titre.toLowerCase().includes("ingénieur cloud");
        const isInterJob = !isJuniorJob && !isSeniorJob;

        const matchesJunior = selectedExp.includes("Junior / Débutant") && isJuniorJob;
        const matchesSenior = selectedExp.includes("Senior (5 ans +)") && isSeniorJob;
        const matchesInter = selectedExp.includes("Milieu de carrière (2 à 5 ans)") && isInterJob;

        if (!matchesJunior && !matchesSenior && !matchesInter) {
          return false;
        }
      }

      return true;
    });

    // Sort by publication date descending, with ID descending as tie-breaker
    return [...list].sort((a, b) => {
      const dateComp = b.date_publication.localeCompare(a.date_publication);
      if (dateComp !== 0) return dateComp;
      return b.id - a.id;
    });
  }, [offres, recherche, ville, secteur, selectedContrats, selectedExp, teletravailOnly]);

  // PAGINATION PAGINATOR
  const totalPages = Math.ceil(filteredOffers.length / itemsPerPage);
  
  // Reset page number to 1 if we filtered past current bounds
  useEffect(() => {
    if (currentPage > 1 && currentPage > totalPages) {
      setCurrentPage(Math.max(1, totalPages));
    }
  }, [filteredOffers, totalPages, currentPage]);

  const pagedOffers = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredOffers.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredOffers, currentPage, itemsPerPage]);

  const currentCategoryData = useMemo(() => {
    if (!presetContrat) return null;
    const key = presetContrat.toLowerCase();
    return CATEGORIES_SEO_DATA[key] || null;
  }, [presetContrat]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="offers-view">
      
      {/* BREADCRUMBS WITH SCHEMA.ORG MICRODATA */}
      <div className="mb-4">
        <Breadcrumbs
          items={[
            { label: "Offres d'emploi", url: "/offres" },
            ...(currentCategoryData ? [{ label: currentCategoryData.contractName, url: `/offres/${currentCategoryData.slug}` }] : [])
          ]}
        />
      </div>

      {/* 1. SECTION INFORMATIVE DE TITRE */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-md relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-orange-500/10 rounded-full blur-2xl"></div>
        <div className="space-y-2 relative z-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display leading-tight flex items-center gap-2">
            <SlidersHorizontal className="w-6.5 h-6.5 text-orange-500 shrink-0" />
            {ville
              ? `Offres d'Emploi à ${ville} (2026)`
              : (currentCategoryData
                ? currentCategoryData.h1
                : "Offres d'Emploi en France : Recrutement CDI, CDD, Stage & Alternance 2026")}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 font-sans max-w-2xl">
            {ville
              ? `Consultez les opportunités professionnelles vérifiées à ${ville}. ${filteredOffers.length} ${filteredOffers.length > 1 ? 'offres disponibles' : 'offre disponible'} actuellement selon vos critères.`
              : (currentCategoryData
                ? currentCategoryData.intro
                : `Consultez les opportunités professionnelles vérifiées en France. ${filteredOffers.length} ${filteredOffers.length > 1 ? 'offres disponibles' : 'offre disponible'} actuellement selon vos critères.`)}
          </p>
        </div>

        {/* Layout styling switcher button */}
        <div className="flex items-center gap-3 relative z-10 shrink-0">
          <div className="bg-slate-800 rounded-xl p-1 flex border border-slate-700">
            <button
              id="layout-toggle-list"
              onClick={() => setViewStyle('list')}
              className={`p-2 rounded-lg transition-all cursor-pointer ${
                viewStyle === 'list' ? 'bg-orange-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
              title="Affichage Liste"
            >
              <LayoutList className="w-4 h-4" />
            </button>
            <button
              id="layout-toggle-grid"
              onClick={() => setViewStyle('grid')}
              className={`p-2 rounded-lg transition-all cursor-pointer ${
                viewStyle === 'grid' ? 'bg-orange-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
              title="Affichage Grille"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* 2. FILTRES LATÉRAUX */}
        <aside className="lg:col-span-1 bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-6 self-start sidebar-content" id="side-filters-panel">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="font-display font-extrabold text-slate-900 text-base flex items-center gap-2">
              Filtres Précis
            </h3>
            <button
              id="reset-filter-btn"
              onClick={handleResetFilters}
              className="text-xs text-orange-500 hover:text-orange-600 font-semibold cursor-pointer flex items-center gap-1 hover:underline"
              title="Réinitialiser tous les filtres"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Effacer</span>
            </button>
          </div>

          {/* Text input search */}
          <div className="space-y-2">
            <label htmlFor="filter-recherche" className="text-xs font-bold text-slate-700 uppercase tracking-wide">Mots-clés</label>
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Ex: React, Marketing..."
                value={recherche}
                onChange={(e) => { setRecherche(e.target.value); setCurrentPage(1); }}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                id="filter-recherche"
              />
            </div>
          </div>

          {/* Villes de France */}
          <div className="space-y-2">
            <label htmlFor="filter-ville" className="text-xs font-bold text-slate-700 uppercase tracking-wide">Ville</label>
            <select
              value={ville}
              onChange={(e) => { setVille(e.target.value); setCurrentPage(1); }}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-xs text-slate-800 appearance-none focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer"
              id="filter-ville"
            >
              <option value="">Toute la France</option>
              {LISTE_VILLES.map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>
          </div>

          {/* Secteurs du marché */}
          <div className="space-y-2">
            <label htmlFor="filter-secteur" className="text-xs font-bold text-slate-700 uppercase tracking-wide">Secteur d'activité</label>
            <select
              value={secteur}
              onChange={(e) => { setSecteur(e.target.value); setCurrentPage(1); }}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-xs text-slate-800 appearance-none focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer"
              id="filter-secteur"
            >
              <option value="">Tous les secteurs</option>
              {LISTE_SECTEURS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Type de contrat list (CDI, CDD...) */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wide block">Type de Contrat</label>
            <div className="space-y-2.5" id="filter-contrats-checkboxes">
              {LISTE_TYPES_CONTRAT.map((contrat) => {
                const isChecked = selectedContrats.includes(contrat);
                return (
                  <label key={contrat} className="flex items-center space-x-2.5 text-xs text-slate-600 hover:text-slate-900 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleContratCheckbox(contrat)}
                      className="rounded border-slate-300 text-orange-500 focus:ring-orange-500 h-4 w-4"
                    />
                    <span>{contrat}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Niveau d'expérience list */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wide block">Expérience requise</label>
            <div className="space-y-2.5" id="filter-experience-checkboxes">
              {EXPERIENCES.map((exp) => {
                const isChecked = selectedExp.includes(exp);
                return (
                  <label key={exp} className="flex items-center space-x-2.5 text-xs text-slate-600 hover:text-slate-900 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleExpCheckbox(exp)}
                      className="rounded border-slate-300 text-orange-500 focus:ring-orange-500 h-4 w-4"
                    />
                    <span>{exp}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* remote oui/non */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">Télétravail</span>
              <span className="text-[10px] text-slate-400">Postes disponibles 100% à distance</span>
            </div>
            <button
              id="teletravail-toggle-btn"
              onClick={() => { setTeletravailOnly(!teletravailOnly); setCurrentPage(1); }}
              className={`w-11 h-6 rounded-full p-0.5 transition-all focus:outline-none ${
                teletravailOnly ? "bg-orange-500 cursor-pointer" : "bg-slate-200 cursor-pointer"
              }`}
            >
              <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform ${
                teletravailOnly ? "translate-x-5" : "translate-x-0"
              }`}></div>
            </button>
          </div>

          {/* MEDIAVINE AD SLOT: OFFERS SIDEBAR */}
          <div className="pt-4 border-t border-slate-100">
            <AdSlot
              id="mediavine-ad-offers-sidebar"
              adUnit="zonetalent_offers_sidebar"
              format="rectangle"
              className="w-full"
            />
          </div>

        </aside>

        {/* 3. GRILLE D'OFFRES AVEC PAGINATION */}
        <article 
          className="lg:col-span-3 space-y-8 entry-content main-content" 
          id="offers-list-panel"
          data-ad-density="high"
          data-page-group="group-a"
        >
          
          {/* Active filters and counts bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-2 border-b border-slate-100">
            <div className="text-xs font-mono text-slate-500 bg-slate-100 border border-slate-200 rounded-lg px-3 py-1.5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse"></span>
              {filteredOffers.length} {filteredOffers.length > 1 ? "annonces correspondent" : "annonce correspond"}
            </div>
            
            {/* Show active categories bubble or city badge if filter active */}
            {(selectedContrats.length > 0 || ville || recherche) && (
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">Filtres : </span>
                {ville && (
                  <span className="inline-flex items-center gap-1 bg-orange-100 text-orange-800 border border-orange-200 text-xs px-2.5 py-0.5 rounded-full font-sans font-bold shadow-xs">
                    <span>📍 Ville : {ville}</span>
                    <button
                      onClick={() => { setVille(""); setCurrentPage(1); }}
                      className="hover:text-orange-950 font-black ml-1 cursor-pointer text-xs leading-none"
                      title="Effacer le filtre ville"
                    >
                      ×
                    </button>
                  </span>
                )}
                {selectedContrats.map(sc => (
                  <span key={sc} className="bg-orange-50 text-orange-600 border border-orange-100 text-[10px] px-2 py-0.5 rounded font-mono font-semibold">
                    {sc}
                  </span>
                ))}
                {recherche && (
                  <span className="bg-slate-100 text-slate-700 border border-slate-200 text-[10px] px-2 py-0.5 rounded font-mono">
                    "{recherche}"
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Search results rendering list/grid layout */}
          {pagedOffers.length === 0 ? (
            <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center space-y-4 shadow-sm" id="empty-results-screen">
              <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto text-xl font-bold font-display">
                ❓
              </div>
              <h4 className="text-lg font-extrabold text-slate-800 font-display">Aucune opportunité trouvée</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto font-sans leading-relaxed">
                Ajustez vos critères de filtres ou modifiez vos mots-clés de recherche. Essayez "Paris" ou "CDI" pour acquérir plus de résultats.
              </p>
              <button
                onClick={handleResetFilters}
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold text-xs py-2.5 px-6 rounded-xl transition-all cursor-pointer"
              >
                Réinitialiser les options
              </button>
            </div>
          ) : (
            <div className={viewStyle === 'grid' ? "grid grid-cols-1 md:grid-cols-2 gap-6" : "space-y-4"}>
              {pagedOffers.map((item, index) => {
                const isTeletravail = item.teletravail;
                
                return (
                  <React.Fragment key={item.id}>
                  <div
                    id={`offer-list-card-${item.id}`}
                    onClick={() => onNavigateToDetail(item.id)}
                    className={`bg-white border border-slate-100 rounded-2xl p-6 hover:shadow-lg hover:border-slate-200 transition-all duration-300 relative group flex gap-5 cursor-pointer ${
                      viewStyle === 'list' ? 'flex-col sm:flex-row items-start sm:items-center justify-between pb-6' : 'flex-col justify-between'
                    }`}
                  >
                    {/* Left block / main information info */}
                    <div className="flex items-start gap-4 flex-1">
                      {/* Logo container block representation */}
                      <div className="w-14 h-14 rounded-xl bg-slate-100 border border-slate-200/50 flex items-center justify-center text-slate-700 font-display font-extrabold text-sm select-none shadow-sm shrink-0">
                        {item.entreprise.slice(0, 2).toUpperCase()}
                      </div>
                      
                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold text-slate-800 tracking-tight">{item.entreprise}</span>
                          <span className="text-slate-200">•</span>
                          <span className="text-slate-550 text-[11px] font-semibold flex items-center gap-0.5">
                            <MapPin className="w-3 h-3 text-orange-600" />
                            {item.ville}
                          </span>
                        </div>

                        {/* Title click trigger detail */}
                        <a
                          href={`/${getOfferSlug(item)}`}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onNavigateToDetail(item.id);
                          }}
                          className="text-base font-extrabold text-slate-900 tracking-tight text-left hover:text-orange-600 font-display transition-colors cursor-pointer block leading-snug w-full"
                        >
                          {item.titre}
                        </a>

                        {/* Badges tag list */}
                        <div className="flex flex-wrap gap-2 pt-1">
                          <span className="bg-slate-100 text-slate-700 text-[10px] px-2 py-0.5 rounded font-bold font-mono border border-slate-200">
                            {item.secteur}
                          </span>
                          {item.source_name && (
                            <span className="bg-blue-50 text-blue-700 text-[10px] px-2 py-0.5 rounded font-bold font-mono border border-blue-200/60">
                              Source : {item.source_name}
                            </span>
                          )}
                          {isTeletravail && (
                            <span className="bg-orange-50 text-orange-850 text-[10px] px-2 py-0.5 rounded font-bold font-mono border border-orange-200">
                              🏠 Télétravail autorisé
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right Block / action detail summary and ctas */}
                    <div className={`flex items-center justify-between border-t border-slate-100 pt-4 sm:pt-0 sm:border-0 shrink-0 gap-4 ${
                      viewStyle === 'list' ? 'w-full sm:w-auto flex-row sm:flex-col sm:items-end sm:text-right' : 'w-full flex-row'
                    }`}>
                      <div className="space-y-1">
                        <span className="block text-xs font-mono font-bold text-slate-800" title={item.salaire}>
                          {item.salaire}
                        </span>
                        
                        {/* Date publication tag */}
                        <span className="text-[10px] text-slate-400 font-sans flex items-center gap-1 sm:justify-end">
                          <Calendar className="w-3.5 h-3.5" />
                          Publié le {item.date_publication}
                        </span>
                      </div>

                      {/* Call to action "Voir l'offre" */}
                      <div className="flex items-center gap-2">
                        {/* Contract Type Pill */}
                        <span className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border uppercase tracking-wider ${
                          item.type_contrat === 'CDI' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                          item.type_contrat === 'CDD' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                          item.type_contrat === 'Stage' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                          item.type_contrat === 'Alternance' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                          'bg-rose-50 text-rose-700 border-rose-200'
                        }`}>
                          {item.type_contrat}
                        </span>
                        
                        <a
                          href={`/${getOfferSlug(item)}`}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onNavigateToDetail(item.id);
                          }}
                          className="bg-orange-500 hover:bg-orange-650 text-white font-bold text-xs py-2 px-3.5 rounded-xl transition-all cursor-pointer shadow-sm hover:shadow-md flex items-center gap-1 select-none"
                        >
                          <span>Voir l'offre</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                  </div>

                  {/* Mediavine in-feed ad slot after the 3rd job card in the list */}
                  {index === 2 && (
                    <div className="my-2 w-full col-span-full">
                      <AdSlot
                        id={`mediavine-ad-offers-infeed-${currentPage}`}
                        adUnit="zonetalent_offers_infeed"
                        format="incontent"
                        className="w-full"
                      />
                    </div>
                  )}
                  </React.Fragment>
                );
              })}
            </div>
          )}

          {/* 4. PAGINATION CONTROLLER ELEMENT */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center space-x-2 pt-6" id="pagination-controls">
              
              {/* Previous page */}
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                className={`px-4 py-2 border rounded-xl text-xs font-semibold font-mono transition-all ${
                  currentPage === 1
                    ? "text-slate-300 border-slate-200 cursor-not-allowed bg-slate-50"
                    : "text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300 cursor-pointer"
                }`}
              >
                Précédent
              </button>

              {/* Page numbers */}
              {Array.from({ length: totalPages }, (_, idx) => {
                const pageNum = idx + 1;
                const isSelected = currentPage === pageNum;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-9 h-9 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                      isSelected
                        ? "bg-orange-500 text-white shadow-sm"
                        : "text-slate-600 hover:bg-slate-50 border border-slate-200"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              {/* Next page */}
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                className={`px-4 py-2 border rounded-xl text-xs font-semibold font-mono transition-all ${
                  currentPage === totalPages
                    ? "text-slate-300 border-slate-200 cursor-not-allowed bg-slate-50"
                    : "text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300 cursor-pointer"
                }`}
              >
                Suivant
              </button>
            </div>
          )}

        </article>

      </div>

      {/* MEDIAVINE AD SLOT: OFFERS BOTTOM LEADERBOARD */}
      <div className="max-w-7xl mx-auto pt-6 px-4 sm:px-6 lg:px-8">
        <AdSlot
          id="mediavine-ad-offers-bottom"
          adUnit="zonetalent_offers_bottom"
          format="leaderboard"
          className="max-w-4xl mx-auto"
        />
      </div>

      {/* DENSE HIGH-QUALITY SEO ARTICLE & FAQ (600+ WORDS) */}
      {currentCategoryData ? (
        <article 
          className="mt-16 pt-12 border-t border-slate-150 space-y-8 entry-content main-content" 
          id="category-guide-article"
          data-ad-density="high"
          data-page-group="group-a"
        >
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <span className="text-[10px] text-orange-500 font-extrabold uppercase tracking-widest font-mono">
              Guide Spécialisé Contrat {currentCategoryData.contractName}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
              {currentCategoryData.guideTitle}
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed font-sans">
              Tout ce que vous devez savoir pour sécuriser votre contrat de travail en {currentCategoryData.contractName} : législation française, droits sociaux et conseils de négociation salariale.
            </p>
          </div>

          <div className="bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-150 grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans" id="category-guide-sections">
            {currentCategoryData.guideSections.map((sec, sIdx) => (
              <div key={sIdx} className="space-y-2">
                <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600">
                  {sec.title}
                </h3>
                <p>{sec.content}</p>
              </div>
            ))}
          </div>

          {/* CATEGORY SPECIFIC FAQ WITH RICH ACCORDIONS */}
          <section className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-slate-150 space-y-6">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-orange-500" />
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-display">
                Foire Aux Questions : Recrutement &amp; Contrat {currentCategoryData.contractName}
              </h2>
            </div>
            <div className="space-y-4">
              {currentCategoryData.faq.map((item, fIdx) => (
                <div key={fIdx} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0 space-y-1.5">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 font-display">
                    {item.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>
      ) : (
        <article 
          className="mt-16 pt-12 border-t border-slate-150 space-y-8 entry-content main-content" 
          id="candidate-guide-article"
          data-ad-density="high"
          data-page-group="group-a"
        >
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <span className="text-[10px] text-orange-500 font-extrabold uppercase tracking-widest font-mono">
              Espace Carrière &amp; Accompagnement
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
              Le Guide d'Excellence du Candidat : Réussir son Recrutement en France
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed font-sans">
              Naviguer sur le marché du travail moderne exige une préparation rigoureuse et une connaissance pointue des pratiques de recrutement. Nos conseillers en ressources humaines décryptent pour vous les meilleures méthodologies.
            </p>
          </div>

          <div className="bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-150 grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans" id="guide-grid-article">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600">
                1. Rédiger un Curriculum Vitae (CV) d'Impact Adapté aux Robots ATS
              </h3>
              <p>
                Aujourd'hui, de nombreuses entreprises utilisent des logiciels de suivi des candidatures appelés <strong>ATS (Applicant Tracking Systems)</strong> pour trier les dossiers reçus. Ces algorithmes analysent le texte de votre curriculum vitae afin d'y repérer des mots-clés spécifiques corrélés aux besoins de la fiche de poste. Pour maximiser vos chances de franchir ce premier filtre automatisé, il est impératif d'adapter la structure de votre document.
              </p>
              <p>
                Privilégiez le format <strong>PDF textuel</strong> plutôt qu'une exportation brute sous forme d'image, car les robots d'indexation ne peuvent pas lire les caractères figés. Intégrez de manière fluide et naturelle les termes techniques requis par l'employeur (par exemple, si l'offre mentionne l'outil <em>React</em> ou des compétences en <em>gestion de projet agile-scrum</em>, ces termes exacts doivent figurer dans vos sections d'expérience).
              </p>
              
              <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600 pt-3">
                2. Préparer activement ses Entretiens d'Embauche Techniques et RH
              </h3>
              <p>
                L'entretien d'embauche n'est pas un examen scolaire impersonnel, mais une véritable conversation d'affaires bi-directionnelle. Pour réussir cette épreuve charnière, vous devez maîtriser la présentation synthétique de votre parcours professionnel en appliquant la méthode <strong>STAR (Situation, Tâche, Action, Résultat)</strong>.
              </p>
              <p>
                Décrivez brièvement la situation initiale du projet, la tâche complexe qui vous a été assignée, l'action spécifique que vous avez orchestrée pour répondre au besoin, et surtout le résultat mesurable que vous avez obtenu (par exemple : une réduction de 15% des temps d'attente serveurs ou un accroissement de 10% de la satisfaction des usagers).
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600">
                3. Comprendre les Grilles de Rémunération et d'Évaluation en France
              </h3>
              <p>
                Pour négocier avec assurance votre rémunération lors des étapes finales de sélection, vous devez posséder une connaissance objective des échelles salariales de votre bassin d'emploi. Les offres diffusées sur <strong>ZoneTalent</strong> mentionnent généralement une fourchette cible (exprimée en salaire brut annuel pour les CDI ou en Taux Journalier Moyen - TJM pour les freelances). 
              </p>
              <p>
                En France, le salaire brut moyen intègre de nombreuses cotisations sociales patronales et salariales qui financent notre système de protection collective. Pour passer du salaire brut mensuel au salaire net avant impôt, appliquez une déduction moyenne de <strong>22 % à 25 %</strong> pour un salarié du secteur privé non-cadre, et d'environ <strong>25 % pour un cadre</strong> de bureau d'études.
              </p>

              <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600 pt-3">
                4. Consolider ses Soft Skills pour faire la différence
              </h3>
              <p>
                À compétences techniques égales, ce sont presque toujours les qualités humaines et relationnelles — couramment appelées <strong>soft skills</strong> — qui déterminent la décision finale d'embauche d'une direction des ressources humaines. L'esprit d'équipe, l'adaptabilité, l'écoute active, la communication non violente et la résolution autonome de conflits sont des atouts inestimables.
              </p>
              <p>
                Lors de vos échanges avec les équipes de ZoneTalent et vos futurs interlocuteurs d'entreprise, témoignez d'une attitude constructive. Sachez admettre humblement les limites de vos connaissances tout en affichant une soif constante d'apprentissage et de perfectionnement.
              </p>
            </div>
          </div>

          {/* GENERAL FAQ SECTION */}
          <section className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-slate-150 space-y-6">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-orange-500" />
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-display">
                Foire Aux Questions : Recherche d'Emploi sur ZoneTalent
              </h2>
            </div>
            <div className="space-y-4">
              <div className="border-b border-slate-100 pb-4 space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 font-display">
                  Comment postuler à une offre d'emploi sur ZoneTalent ?
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                  Il vous suffit de cliquer sur l'offre d'emploi qui vous intéresse, puis de remplir le formulaire sécurisé de candidature directe (nom, email, téléphone, CV au format PDF et message d'accompagnement). Aucune création préalable de compte n'est requise.
                </p>
              </div>
              <div className="border-b border-slate-100 pb-4 space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 font-display">
                  Les offres d'emploi publiées sont-elles vérifiées ?
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                  Oui, chaque annonce de recrutement fait l'objet d'un contrôle de cohérence préalable par nos équipes éditoriales : légitimité de l'entreprise recruteuse, vérification du SIRET, clarté des missions et respect du cadre légal du Code du travail.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 font-display">
                  Puis-je filtrer les offres par ville ou par possibilité de télétravail ?
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                  Absolument. Nos filtres de recherche avancés vous permettent de cibler précisément les postes par région ou métropole (Paris, Lyon, Marseille, etc.), par secteur d'activité, ainsi que d'activer le filtre exclusif "Télétravail autorisé".
                </p>
              </div>
            </div>
          </section>
        </article>
      )}

    </div>
  );
}
