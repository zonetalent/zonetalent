import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Briefcase,
  Clock,
  ShieldCheck,
  Building2,
  MapPin,
  Mail,
  Hash,
  ArrowRight,
  Sparkles,
  MessageSquare,
  Calculator,
  FileSearch,
  ExternalLink,
  ChevronRight,
  Info
} from "lucide-react";
import { getLastApplication, ApplicationResult } from "../lib/applicationsService";
import AdSlot from "./AdSlot";

interface ApplicationConfirmationViewProps {
  offerTitle?: string;
  enterpriseName?: string;
  offerCity?: string;
  offerContract?: string;
  offerId?: number | null;
  candidateEmail?: string;
  applicationReference?: string;
  onNavigateToOffers: () => void;
  onNavigateToHome: () => void;
  onNavigateToSimulator: () => void;
  onNavigateToSalaryCalc: () => void;
  onNavigateToCvChecker: () => void;
}

export default function ApplicationConfirmationView({
  offerTitle,
  enterpriseName = "Entreprise partenaire ZoneTalent",
  offerCity,
  offerContract,
  offerId,
  candidateEmail,
  applicationReference,
  onNavigateToOffers,
  onNavigateToHome,
  onNavigateToSimulator,
  onNavigateToSalaryCalc,
  onNavigateToCvChecker,
}: ApplicationConfirmationViewProps) {
  const [cachedApp, setCachedApp] = useState<ApplicationResult | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const last = getLastApplication();
    if (last) {
      setCachedApp(last);
    }
  }, []);

  // Determine active values (props prioritize over session cache)
  const displayTitle = offerTitle || cachedApp?.offreTitre || "Poste sélectionné";
  const displayEmail = candidateEmail || cachedApp?.emailCandidat || "votre adresse email";
  const displayReference = applicationReference || cachedApp?.reference || "CAND-2026-VAL";

  return (
    <div className="min-h-screen bg-slate-50/70 py-8 sm:py-12 text-slate-850">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Fil d'Ariane SEO (Breadcrumb) */}
        <nav aria-label="Fil d'Ariane" className="text-xs text-slate-500 font-sans flex items-center gap-2 flex-wrap">
          <a href="/" onClick={(e) => { e.preventDefault(); onNavigateToHome(); }} className="hover:text-orange-600 transition-colors">Accueil</a>
          <span>/</span>
          <a href="/offres" onClick={(e) => { e.preventDefault(); onNavigateToOffers(); }} className="hover:text-orange-600 transition-colors">Offres d'emploi</a>
          <span>/</span>
          <span className="text-slate-900 font-semibold" aria-current="page">Confirmation de candidature</span>
        </nav>

        {/* MEDIAVINE AD SLOT: CONFIRMATION TOP LEADERBOARD */}
        <div className="py-2">
          <AdSlot
            id="mediavine-ad-confirm-top"
            adUnit="zonetalent_confirm_top"
            format="leaderboard"
            className="max-w-4xl mx-auto"
          />
        </div>

        {/* 1. CARTE PRINCIPALE : MESSAGE OFFICIEL DE CONFIRMATION */}
        <section
          id="confirmation-hero"
          className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm relative overflow-hidden text-center space-y-6"
        >
          {/* Bordure décorative supérieure */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-orange-500" />

          {/* Badge animé de succès */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-50 border-2 border-emerald-200 text-emerald-600 shadow-inner mx-auto">
            <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
          </div>

          <div className="space-y-3 max-w-2xl mx-auto">
            <span className="inline-block px-3.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold tracking-wide uppercase font-mono">
              Candidature enregistrée avec succès
            </span>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
              Votre candidature a bien été validée.
            </h1>

            {/* MESSAGE ESSENTIEL REQUIS */}
            <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl text-left text-xs sm:text-sm text-emerald-950 font-sans space-y-2">
              <p className="flex items-center gap-2 font-bold text-emerald-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Elle a bien été transmise à l’équipe RH.
              </p>
              <p className="flex items-start gap-2 text-slate-700">
                <Clock className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <span>
                  <strong>Délai de réponse :</strong> Si votre profil est accepté pour cette offre, vous recevrez un email sous 30 jours.
                </span>
              </p>
              <div className="pt-2 border-t border-emerald-200/70 flex items-center justify-between flex-wrap gap-2">
                <span className="text-[11px] font-mono font-bold text-slate-600 uppercase">
                  Référence de candidature :
                </span>
                <span className="px-3 py-1 bg-white border border-emerald-300 rounded-lg font-mono font-black text-xs sm:text-sm text-emerald-700 shadow-xs">
                  {displayReference}
                </span>
              </div>
            </div>

            {/* Clarification : candidature envoyée, pas encore acceptée */}
            <div className="flex items-start gap-2 p-3 bg-amber-50/80 border border-amber-200/80 rounded-xl text-left text-[11px] sm:text-xs text-amber-900">
              <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p>
                <strong>Information importante :</strong> Cette confirmation atteste que votre dossier complet a été chiffré et réceptionné par le service RH de l'employeur. Elle ne constitue pas une promesse d'embauche définitive : l'acceptation intervient à l'issue de l'analyse du recruteur.
              </p>
            </div>
          </div>

          {/* Récapitulatif du poste et de l'adresse de contact */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 max-w-xl mx-auto text-left space-y-3">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">
              Récapitulatif de votre démarche
            </span>

            <div className="space-y-1">
              <div className="text-sm sm:text-base font-extrabold text-slate-900">
                {displayTitle}
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 font-sans">
                <span className="flex items-center gap-1 font-semibold text-slate-800">
                  <Building2 className="w-3.5 h-3.5 text-orange-500" />
                  {enterpriseName}
                </span>
                {offerCity && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {offerCity}
                  </span>
                )}
                {offerContract && (
                  <span className="px-2 py-0.5 bg-slate-200 text-slate-700 rounded text-[10px] font-bold uppercase">
                    {offerContract}
                  </span>
                )}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200/60 flex items-center gap-2 text-xs text-slate-600 font-sans">
              <Mail className="w-3.5 h-3.5 text-orange-500 shrink-0" />
              <span>
                Notification envoyée à : <strong>{displayEmail}</strong>
              </span>
            </div>
          </div>

          {/* Recommandations rapides */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-600 pt-2 border-t border-slate-100">
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-orange-500" />
              Délai moyen d'analyse : 48h à 5 jours
            </span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              Données protégées RGPD & Chiffrées
            </span>
          </div>
        </section>

        {/* 2. ÉTAPES SUIVANTES DU RECRUTEMENT */}
        <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 font-display">
              Prochaines étapes de votre processus de recrutement
            </h2>
            <p className="text-xs text-slate-500 font-sans">
              Voici le parcours de sélection appliqué par l'équipe des ressources humaines :
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150 space-y-2">
              <div className="w-7 h-7 rounded-lg bg-orange-500 text-white font-black text-xs flex items-center justify-center font-mono">
                1
              </div>
              <h3 className="text-xs font-bold text-slate-900">
                Lecture du CV & Vérification ATS
              </h3>
              <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
                Le recruteur compare vos compétences techniques et expériences avec le cahier des charges du poste.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150 space-y-2">
              <div className="w-7 h-7 rounded-lg bg-slate-800 text-white font-black text-xs flex items-center justify-center font-mono">
                2
              </div>
              <h3 className="text-xs font-bold text-slate-900">
                Prise de contact téléphonique
              </h3>
              <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
                Si votre profil est retenu, un premier entretien de qualification (15 à 30 minutes) est organisé.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150 space-y-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-black text-xs flex items-center justify-center font-mono">
                3
              </div>
              <h3 className="text-xs font-bold text-slate-900">
                Entretien RH & Décision
              </h3>
              <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
                Entretien approfondi avec le manager opérationnel suivi de la proposition contractuelle.
              </p>
            </div>
          </div>
        </section>

        {/* 3. OUTILS PRÉPARATOIRES GRATUITS */}
        <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 font-display">
              Optimisez dès aujourd'hui vos prochains entretiens
            </h2>
            <p className="text-xs text-slate-500 font-sans">
              Préparez-vous sereinement avec nos outils carrière sans création de compte :
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={onNavigateToSimulator}
              className="p-4 bg-slate-50 hover:bg-orange-50/50 border border-slate-200 rounded-2xl text-left transition-all cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                <MessageSquare className="w-4 h-4" />
              </div>
              <p className="text-xs font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                Simulateur d'Entretien
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug font-sans">
                Entraînement avec la méthode STAR et questions pièges.
              </p>
            </button>

            <button
              onClick={onNavigateToSalaryCalc}
              className="p-4 bg-slate-50 hover:bg-orange-50/50 border border-slate-200 rounded-2xl text-left transition-all cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                <Calculator className="w-4 h-4" />
              </div>
              <p className="text-xs font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                Estimateur de Salaire
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug font-sans">
                Grilles salariales brutes et nettes en France pour 2026.
              </p>
            </button>

            <button
              onClick={onNavigateToCvChecker}
              className="p-4 bg-slate-50 hover:bg-orange-50/50 border border-slate-200 rounded-2xl text-left transition-all cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                <FileSearch className="w-4 h-4" />
              </div>
              <p className="text-xs font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                Vérificateur CV ATS
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug font-sans">
                Audit gratuit de compatibilité avec les filtres recruteurs.
              </p>
            </button>
          </div>
        </section>

        {/* MEDIAVINE AD SLOT: CONFIRMATION BOTTOM INCONTENT */}
        <div className="py-4">
          <AdSlot
            id="mediavine-ad-confirm-bottom"
            adUnit="zonetalent_confirm_bottom"
            format="incontent"
            className="max-w-4xl mx-auto"
          />
        </div>

        {/* 4. ACTIONS DE NAVIGATION */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            onClick={onNavigateToOffers}
            className="w-full sm:w-auto bg-orange-600 hover:bg-orange-700 active:bg-orange-800 text-white font-bold text-xs py-3.5 px-8 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <Briefcase className="w-4 h-4" />
            <span>Postuler à une autre offre d'emploi</span>
          </button>

          <button
            onClick={onNavigateToHome}
            className="w-full sm:w-auto bg-white hover:bg-slate-100 text-slate-700 font-semibold text-xs py-3.5 px-6 rounded-xl border border-slate-300 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Retourner à l'accueil ZoneTalent</span>
          </button>
        </div>

      </div>
    </div>
  );
}
