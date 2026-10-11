import React, { useEffect } from "react";
import { 
  CheckCircle2, ArrowRight, Briefcase, Clock, ShieldCheck, 
  UserCheck, Award, FileSearch, Send, Sparkles, Compass, 
  HelpCircle, ChevronRight, Calculator, MessageSquare,
  Building2, MapPin
} from "lucide-react";
import AdSlot from "./AdSlot";

interface ApplicationConfirmationViewProps {
  offerTitle?: string;
  enterpriseName?: string;
  offerCity?: string;
  offerContract?: string;
  offerId?: number | null;
  onNavigateToOffers: () => void;
  onNavigateToHome: () => void;
  onNavigateToSimulator: () => void;
  onNavigateToSalaryCalc: () => void;
  onNavigateToCvChecker: () => void;
}

export default function ApplicationConfirmationView({
  offerTitle = "Poste sélectionné",
  enterpriseName = "Entreprise partenaire ZoneTalent",
  offerCity,
  offerContract,
  offerId,
  onNavigateToOffers,
  onNavigateToHome,
  onNavigateToSimulator,
  onNavigateToSalaryCalc,
  onNavigateToCvChecker,
}: ApplicationConfirmationViewProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50/70 py-10 sm:py-14 text-slate-850">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* ======================================================== */}
        {/* 1. EN-TÊTE : MESSAGE DE SUCCÈS CHALEUREUX ET CLAIR       */}
        {/* ======================================================== */}
        <section 
          id="confirmation-hero"
          className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm relative overflow-hidden text-center space-y-6"
        >
          {/* Subtle decorative gradient top bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-400 via-orange-500 to-amber-500"></div>

          {/* Success Animated Icon Badge */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-50 border-2 border-emerald-200 text-emerald-600 shadow-inner mx-auto animate-bounce-subtle">
            <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
          </div>

          <div className="space-y-3 max-w-2xl mx-auto">
            <span className="inline-block px-3.5 py-1 bg-emerald-100/70 text-emerald-800 rounded-full text-xs font-bold tracking-wide uppercase font-mono">
              Candidature transmise avec succès
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
              Félicitations, votre candidature a bien été reçue !
            </h1>
            <p className="text-sm sm:text-base text-slate-600 font-sans leading-relaxed">
              Votre dossier de candidature a été validé et sécurisé dans notre système. 
              Notre équipe d'experts en recrutement et les responsables des ressources humaines de l'entreprise vont examiner votre profil dans les plus brefs délais.
            </p>
          </div>

          {/* Offer Details Recap Card */}
          {(offerTitle || enterpriseName) && (
            <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-4 sm:p-5 max-w-xl mx-auto text-left flex items-start gap-4 shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 font-bold flex items-center justify-center shrink-0 text-base font-display">
                {enterpriseName.slice(0, 2).toUpperCase()}
              </div>
              <div className="space-y-1 flex-1 min-w-0">
                <span className="text-[11px] font-bold text-orange-600 uppercase tracking-wider font-mono">
                  Poste ciblé
                </span>
                <div className="text-sm sm:text-base font-extrabold text-slate-900 truncate">
                  {offerTitle}
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 font-sans">
                  <span className="flex items-center gap-1 font-semibold text-slate-700">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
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
            </div>
          )}

          {/* Quick SLA reassurance tags */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-600 pt-2 border-t border-slate-100">
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-orange-500" />
              Réponse moyenne sous 48h à 5 jours
            </span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              Données protégées RGPD & confidentielles
            </span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-blue-500" />
              Recruteurs directs certifiés
            </span>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* MONÉTISATION : ESPACE PUBLICITAIRE N°1 (SOUS LE MESSAGE DE SUCCÈS)        */}
        {/* Bloc <div> clairement identifié prévu pour scripts Google AdSense/Mediavine */}
        {/* ========================================================================= */}
        {/* <!-- Début espace publicitaire sous le message de succès (Google AdSense / Mediavine) --> */}
        <div 
          id="adsense-confirmation-top" 
          aria-label="Publicité partenaire sous message de succès"
          className="mediavine-ad ad-slot mv-ad-box w-full max-w-4xl mx-auto my-6 p-4 sm:p-6 bg-white border border-slate-200/90 rounded-2xl text-center min-h-[260px] sm:min-h-[290px] flex flex-col items-center justify-center shadow-xs"
          data-ad-unit="confirmation-top"
          data-ad-slot="confirmation-top-leaderboard"
        >
          {/* Commentaire développeur : Placez ici votre script Google AdSense (<ins className="adsbygoogle" ...></ins>) ou votre tag Journey by Mediavine */}
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 font-mono">
            PUBLICITÉ PARTENAIRE RECOMMANDÉE (ADSENSE / MEDIAVINE)
          </span>
          <div className="w-full flex justify-center items-center">
            <AdSlot id="confirmation-top-banner" adUnit="confirmation_top" />
          </div>
          <p className="text-[11px] text-slate-400 mt-2 font-sans">
            ZoneTalent sélectionne des opportunités de formation et de mobilité professionnelle en partenariat certifié.
          </p>
        </div>
        {/* <!-- Fin espace publicitaire sous le message de succès --> */}

        {/* ======================================================== */}
        {/* 2. PROCESSUS DE VALIDATION DÉTAILLÉ (OPTIMISÉ SEO)        */}
        {/* Structure sémantique H2/H3 riche en mots-clés recrutement */}
        {/* ======================================================== */}
        <section 
          id="processus-validation-candidature" 
          className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-8"
        >
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-50 text-orange-700 rounded-full text-xs font-bold font-mono uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Transparence & Déroulement du Recrutement</span>
            </div>
            <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
              Processus de validation et étapes de traitement de votre candidature sur ZoneTalent
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
              Afin de garantir une égalité des chances totale et une mise en relation optimale entre candidats, talents freelances et recruteurs en France, chaque candidature déposée sur le portail ZoneTalent suit un protocole rigoureux en 3 étapes clés.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Étape 1 */}
            <article className="bg-slate-50/70 border border-slate-200/80 rounded-2xl p-5 sm:p-6 space-y-3 relative hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-orange-500 text-white font-black text-sm flex items-center justify-center font-mono">
                01
              </div>
              <h3 className="text-base font-bold text-slate-900 font-display">
                Étape 1 : Réception & Vérification technique du dossier
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                Dès l'envoi de votre formulaire, vos pièces jointes (Curriculum Vitae en PDF/Word, coordonnées, lettre de motivation) sont chiffrées et enregistrées selon les normes RGPD. Nos algorithmes analysent la compatibilité ATS du document pour s'assurer que vos compétences clés sont lisibles sans altération.
              </p>
              <ul className="text-[11px] text-slate-550 space-y-1 font-sans pt-1 border-t border-slate-200/60">
                <li className="flex items-center gap-1.5">✓ Accusé de transmission immédiat</li>
                <li className="flex items-center gap-1.5">✓ Contrôle d'intégrité du fichier CV</li>
                <li className="flex items-center gap-1.5">✓ Respect strict de la confidentialité</li>
              </ul>
            </article>

            {/* Étape 2 */}
            <article className="bg-slate-50/70 border border-slate-200/80 rounded-2xl p-5 sm:p-6 space-y-3 relative hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-slate-900 text-white font-black text-sm flex items-center justify-center font-mono">
                02
              </div>
              <h3 className="text-base font-bold text-slate-900 font-display">
                Étape 2 : Analyse du profil & Matching des compétences
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                Nos conseillers RH et chargés de recrutement examinent vos expériences professionnelles, diplômes, compétences techniques (hard skills) et qualités relationnelles (soft skills) par rapport aux exigences du poste (CDI, CDD, Alternance ou mission freelance).
              </p>
              <ul className="text-[11px] text-slate-550 space-y-1 font-sans pt-1 border-t border-slate-200/60">
                <li className="flex items-center gap-1.5">✓ Évaluation de l'adéquation au poste</li>
                <li className="flex items-center gap-1.5">✓ Analyse des prétentions de salaire / TJM</li>
                <li className="flex items-center gap-1.5">✓ Disponibilité et zone géographique</li>
              </ul>
            </article>

            {/* Étape 3 */}
            <article className="bg-slate-50/70 border border-slate-200/80 rounded-2xl p-5 sm:p-6 space-y-3 relative hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-black text-sm flex items-center justify-center font-mono">
                03
              </div>
              <h3 className="text-base font-bold text-slate-900 font-display">
                Étape 3 : Décision, Shortlist & Entretien d'embauche
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                Lorsque votre profil correspond aux critères requis, votre candidature est transmise au manager opérationnel et aux directeurs RH de l'entreprise. Vous êtes ensuite contacté directement par courriel ou téléphone pour planifier un premier entretien de qualification.
              </p>
              <ul className="text-[11px] text-slate-550 space-y-1 font-sans pt-1 border-t border-slate-200/60">
                <li className="flex items-center gap-1.5">✓ Transmission directe aux décideurs</li>
                <li className="flex items-center gap-1.5">✓ Prise de rendez-vous pour entretien</li>
                <li className="flex items-center gap-1.5">✓ Feedback constructif pour le candidat</li>
              </ul>
            </article>

          </div>

          {/* Section spécifique talents freelances & consultants */}
          <div className="bg-orange-50/60 border border-orange-200/70 rounded-2xl p-5 sm:p-6 space-y-2">
            <h3 className="text-sm font-bold text-orange-950 font-display flex items-center gap-2">
              <Award className="w-4 h-4 text-orange-600" />
              Spécificité pour les Talents Freelances et Consultants Indépendants
            </h3>
            <p className="text-xs text-orange-900/90 leading-relaxed font-sans">
              Si vous postulez en tant que travailleur indépendant (freelance, portage salarial ou sous-traitance), la vérification porte également sur votre Tarif Journalier Moyen (TJM), vos références de projets antérieurs et vos modalités de facturation pour un démarrage rapide sans friction contractuelle.
            </p>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 3. CONSEILS POUR PRENDRE DE L'AVANCE SUR VOTRE ENTRETIEN */}
        {/* ======================================================== */}
        <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 font-display">
              Que faire en attendant la réponse du recruteur ?
            </h2>
            <p className="text-xs text-slate-500 font-sans">
              Multipliez vos opportunités et préparez-vous sereinement grâce à nos outils de carrière 100% gratuits.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            <button
              onClick={onNavigateToSimulator}
              className="p-4 bg-slate-50 hover:bg-orange-50/50 border border-slate-200 rounded-2xl text-left transition-all group cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="text-xs font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                Simulateur d'Entretien
              </h3>
              <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                Entraînez-vous sur les 50 questions pièges des recruteurs avec la méthode STAR.
              </p>
            </button>

            <button
              onClick={onNavigateToSalaryCalc}
              className="p-4 bg-slate-50 hover:bg-orange-50/50 border border-slate-200 rounded-2xl text-left transition-all group cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <Calculator className="w-5 h-5" />
              </div>
              <h3 className="text-xs font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                Calculateur Brut en Net
              </h3>
              <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                Estimez précisément votre rémunération nette mensuelle et vos cotisations en France.
              </p>
            </button>

            <button
              onClick={onNavigateToCvChecker}
              className="p-4 bg-slate-50 hover:bg-orange-50/50 border border-slate-200 rounded-2xl text-left transition-all group cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <FileSearch className="w-5 h-5" />
              </div>
              <h3 className="text-xs font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                Testeur de CV ATS
              </h3>
              <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                Vérifiez gratuitement si votre CV passe les filtres automatiques des recruteurs.
              </p>
            </button>

          </div>
        </section>

        {/* ========================================================================= */}
        {/* MONÉTISATION : ESPACE PUBLICITAIRE N°2 (EN BAS DE PAGE)                   */}
        {/* Bloc <div> clairement identifié prévu pour scripts Google AdSense/Mediavine */}
        {/* ========================================================================= */}
        {/* <!-- Début espace publicitaire en bas de page (Google AdSense / Mediavine) --> */}
        <div 
          id="adsense-confirmation-bottom" 
          aria-label="Publicité partenaire bas de page"
          className="mediavine-ad ad-slot mv-ad-box w-full max-w-4xl mx-auto my-6 p-4 sm:p-6 bg-white border border-slate-200/90 rounded-2xl text-center min-h-[260px] sm:min-h-[290px] flex flex-col items-center justify-center shadow-xs"
          data-ad-unit="confirmation-bottom"
          data-ad-slot="confirmation-bottom-multiplex"
        >
          {/* Commentaire développeur : Placez ici votre script publicitaire Google AdSense (Multiplex / Display) ou votre tag Mediavine */}
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 font-mono">
            OFFRES DE NOS PARTENAIRES SÉLECTIONNÉS (ADSENSE / MEDIAVINE)
          </span>
          <div className="w-full flex justify-center items-center">
            <AdSlot id="confirmation-bottom-banner" adUnit="confirmation_bottom" />
          </div>
          <p className="text-[11px] text-slate-400 mt-2 font-sans">
            Annonces sponsorisées certifiées pour l'évolution professionnelle et la reconversion en France.
          </p>
        </div>
        {/* <!-- Fin espace publicitaire en bas de page --> */}

        {/* ======================================================== */}
        {/* 4. ACTIONS DE NAVIGATION FINALE                          */}
        {/* ======================================================== */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onNavigateToOffers}
            className="w-full sm:w-auto bg-orange-600 hover:bg-orange-700 active:bg-orange-800 text-white font-bold text-xs py-3.5 px-8 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <Briefcase className="w-4 h-4" />
            <span>Explorer d'autres offres d'emploi</span>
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
