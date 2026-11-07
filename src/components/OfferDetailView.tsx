import React, { useState, useMemo, useEffect } from "react";
import { MapPin, Briefcase, Calendar, Check, Send, AlertCircle, ArrowLeft, Mail, Phone, User, FileText, Sparkles, X, Share2, Eye, ShieldCheck, Gift, Compass, Building2, UserCheck, Clock, Award, CheckCircle2, ExternalLink, HelpCircle } from "lucide-react";
import { Offre, PostulerForm } from "../types";
import JobPostingSchema from "./JobPostingSchema";
import { enrichJobDescription } from "../lib/enrichOffer";
import { getOfferSlug } from "../lib/dataService";
import Breadcrumbs from "./Breadcrumbs";
import AdSlot from "./AdSlot";
import PublicCommentsSection from "./PublicCommentsSection";

interface OfferDetailViewProps {
  offre: Offre;
  toutesOffres: Offre[];
  onNavigateToDetail: (id: number) => void;
  onBackToOffers: () => void;
  onNavigateToConfirmation?: (offre: Offre) => void;
  onNavigateToApply?: (offre: Offre) => void;
}

export default function OfferDetailView({
  offre,
  toutesOffres,
  onNavigateToDetail,
  onBackToOffers,
  onNavigateToConfirmation,
  onNavigateToApply,
}: OfferDetailViewProps) {
  // Modal visibility for Application (backward compatibility fallback)
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  // Trigger redirection to the dedicated application page
  const handleTriggerApply = () => {
    if (onNavigateToApply) {
      onNavigateToApply(offre);
    } else {
      window.location.href = `/postuler/${getOfferSlug(offre)}`;
    }
  };
  
  // Custom states for link copying
  const [copied, setCopied] = useState(false);

  const shareUrl = useMemo(() => {
    try {
      return `${window.location.origin}/${getOfferSlug(offre)}`;
    } catch {
      return `https://zonetalent.net/${getOfferSlug(offre)}`;
    }
  }, [offre]);

  const shareText = `Découvrez cette offre d'emploi sur ZoneTalent : ${offre.titre} chez ${offre.entreprise} !`;

  const handleCopyLink = () => {
    try {
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // safe fallback
    }
  };
  
  // Application Form States
  const [form, setForm] = useState<PostulerForm>({
    nomComplet: "",
    email: "",
    telephone: "",
    cvFichier: "",
    lettreMotivation: ""
  });
  
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  // Similar offers logic: same sector or same city, excluding this item, sorted by date_publication desc
  const offresSimilaires = useMemo(() => {
    return [...toutesOffres]
      .filter((o) => o.id !== offre.id && (o.secteur === offre.secteur || o.ville === offre.ville))
      .sort((a, b) => {
        const dateComp = b.date_publication.localeCompare(a.date_publication);
        if (dateComp !== 0) return dateComp;
        return b.id - a.id;
      })
      .slice(0, 3); // Max 3 items
  }, [toutesOffres, offre]);

  // If no same sector/city ones found, just suggest any 3 other offers sorted by date_publication desc
  const suggestions = useMemo(() => {
    if (offresSimilaires.length > 0) return offresSimilaires;
    return [...toutesOffres]
      .filter((o) => o.id !== offre.id)
      .sort((a, b) => {
        const dateComp = b.date_publication.localeCompare(a.date_publication);
        if (dateComp !== 0) return dateComp;
        return b.id - a.id;
      })
      .slice(0, 3);
  }, [offresSimilaires, toutesOffres, offre]);

  // Form input changes handler
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Fake file selection stimulation
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setForm((prev) => ({ ...prev, cvFichier: e.target.files![0].name }));
    }
  };

  // Process Apply form
  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!form.nomComplet || !form.email || !form.telephone || !form.cvFichier) {
      setFormError("Veuillez remplir tous les champs obligatoires (Nom, Email, Téléphone et votre CV).");
      return;
    }

    setIsApplyModalOpen(false);
    if (onNavigateToConfirmation) {
      onNavigateToConfirmation(offre);
    } else {
      window.history.pushState(null, "", `/confirmation-candidature?id=${offre.id}`);
    }
  };

  const handleResetModal = () => {
    setIsApplyModalOpen(false);
    setFormSubmitted(false);
    setForm({
      nomComplet: "",
      email: "",
      telephone: "",
      cvFichier: "",
      lettreMotivation: ""
    });
    setFormError("");
  };

  // Parse salary string to comply with numeric parameters
  const parsedSalary = useMemo(() => {
    try {
      if (!offre.salaire) return undefined;
      const cleanString = offre.salaire.replace(/\s/g, "");
      const matchNumbers = cleanString.match(/(\d+)/g);
      if (matchNumbers && matchNumbers.length > 0) {
        const hasK = cleanString.toLowerCase().includes("k");
        const multiplier = hasK ? 1000 : 1;
        const minVal = parseInt(matchNumbers[0], 10) * multiplier;
        const maxVal = matchNumbers[1] ? parseInt(matchNumbers[1], 10) * multiplier : minVal;
        return {
          min: minVal,
          max: maxVal,
          currency: "EUR",
          unit: cleanString.toLowerCase().includes("m") || cleanString.includes("mois") ? "MONTH" : "YEAR",
        };
      }
    } catch (e) {
      // safe fallback
    }
    return undefined;
  }, [offre.salaire]);

  const enriched = useMemo(() => {
    return enrichJobDescription(offre);
  }, [offre]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12" id="detail-view-container">
      
      {/* Dynamic SEO JSON-LD Job Posting structured markup */}
      <JobPostingSchema
        id={offre.id}
        title={offre.titre}
        description={enriched.fullText}
        datePosted={offre.date_publication}
        validThrough={offre.date_limite}
        employmentType={offre.type_contrat}
        hiringOrganization={{
          name: offre.entreprise,
          url: "https://zonetalent.net",
          logo: offre.logo_url ? (offre.logo_url.startsWith("http") ? offre.logo_url : `https://zonetalent.net${offre.logo_url}`) : "https://zonetalent.net/images/logo-zonetalent.png"
        }}
        jobLocation={{ city: offre.ville, country: "FR" }}
        salary={parsedSalary}
        remote={offre.teletravail}
      />
      
      {/* BREADCRUMBS WITH SCHEMA.ORG MICRODATA */}
      <div className="mb-2">
        <Breadcrumbs
          items={[
            { label: "Offres d'emploi", url: "/offres" },
            { label: offre.type_contrat, url: `/offres/${offre.type_contrat.toLowerCase()}` },
            { label: offre.titre }
          ]}
        />
      </div>

      {/* Back button */}
      <div>
        <button
          onClick={onBackToOffers}
          className="inline-flex items-center space-x-2 text-slate-500 hover:text-orange-500 font-semibold text-sm transition-colors cursor-pointer group select-none"
          id="back-to-offers-btn"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Retour à la liste des offres</span>
        </button>
      </div>

      {/* MEDIAVINE AD SLOT: DETAIL TOP LEADERBOARD */}
      <div className="py-2">
        <AdSlot
          id="mediavine-ad-detail-top"
          adUnit="zonetalent_detail_top"
          format="leaderboard"
          className="max-w-4xl mx-auto"
        />
      </div>

      {/* HEADER JOB PROFILE PANEL */}
      <section className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 md:p-10 shadow-sm relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6" id="job-detail-header-card">
        {/* Decorative corner tag */}
        <div className="absolute top-0 left-0 w-3 h-full bg-orange-500"></div>

        <div className="flex gap-5 items-start pl-2">
          {/* Logo Fallback icon card */}
          <div className="w-16 h-16 rounded-2xl bg-slate-900 text-white font-bold text-lg flex items-center justify-center font-display select-none shadow-md shrink-0 border border-slate-800">
            {offre.entreprise.slice(0, 2).toUpperCase()}
          </div>
          
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-extrabold text-slate-900 text-base">{offre.entreprise}</span>
              <span className="text-slate-300">•</span>
              <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
                💼 {offre.secteur}
              </span>
              <span className="text-xs font-semibold text-orange-700 bg-orange-50 border border-orange-200/60 px-2.5 py-1 rounded-md flex items-center gap-1">
                🎓 {enriched.niveauExperience}
              </span>
            </div>
            
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight font-display leading-tight">
              {offre.titre}
            </h1>

            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-mono text-slate-500 pt-1">
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-orange-500" />
                {offre.ville} ({enriched.localisation.remote ? "Télétravail dispo" : "Sur site"})
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-orange-500" />
                Publié le {offre.date_publication}
              </span>
              <span>•</span>
              <span className="text-orange-600 font-bold" title="Rémunération ou gratification">
                💰 {offre.salaire}
              </span>
            </div>
          </div>
        </div>

        {/* Action column header block - Exclu de toute insertion pub (KEEP OUT) */}
        <div className="no-ads mv-no-ads no-ad-zone flex flex-wrap items-center gap-3 w-full md:w-auto md:self-center shrink-0 border-t border-slate-100 pt-4 md:border-0 md:pt-0" data-mv-no-ads="true">
          {/* Contract Badge type representation inside detail */}
          <span className={`px-4 py-2 text-xs font-bold rounded-xl border uppercase tracking-wider ${
            offre.type_contrat === 'CDI' ? 'bg-blue-50 text-blue-700 border-blue-200' :
            offre.type_contrat === 'CDD' ? 'bg-amber-50 text-amber-700 border-amber-200' :
            offre.type_contrat === 'Stage' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
            offre.type_contrat === 'Alternance' ? 'bg-purple-50 text-purple-700 border-purple-200' :
            'bg-rose-50 text-rose-700 border-rose-200'
          }`}>
            {offre.type_contrat}
          </span>

          {offre.source_url && (
            <a
              href={offre.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-none justify-center bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-sm px-5 py-3.5 rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer select-none"
            >
              <span>Voir sur {offre.source_name || "France Travail"}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}

          <button
            id="open-apply-modal-btn"
            onClick={handleTriggerApply}
            className="flex-1 md:flex-none justify-center bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all shadow-md hover:shadow-xl hover:shadow-orange-500/10 flex items-center gap-2 cursor-pointer select-none"
          >
            <span>Postuler sur ZoneTalent</span>
            <Send className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* CORE BODY COLUMNS DESCRIPTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left main content column describing job details */}
        <article 
          id="offer-detail-article" 
          className="lg:col-span-2 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 space-y-8 shadow-sm entry-content main-content"
          data-ad-density="high"
          data-page-group="group-a"
        >
          
          {/* 1. Résumé de l'offre (Executive Summary) */}
          <div className="bg-gradient-to-r from-orange-500/10 via-orange-500/5 to-transparent border-l-4 border-orange-500 p-4 rounded-r-2xl space-y-1.5" id="offer-summary-box">
            <h2 className="text-xs font-bold uppercase text-orange-700 tracking-wider flex items-center gap-1.5 font-mono">
              <FileText className="w-4 h-4 text-orange-500" /> Résumé de l'offre
            </h2>
            <p className="text-sm font-medium text-slate-800 leading-relaxed font-sans">
              {enriched.resumeOffre}
            </p>
          </div>

          {/* 2. Présentation de l'entreprise */}
          <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 space-y-3" id="company-presentation-box">
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2 font-display">
              <Building2 className="w-5 h-5 text-orange-500" />
              Présentation de l'entreprise : {offre.entreprise}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed font-sans">
              {enriched.presentationEntreprise}
            </p>
          </div>

          {/* 3. Contexte & Présentation du Poste */}
          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900 border-b border-slate-100 pb-2.5 font-display flex items-center gap-2">
              <Eye className="w-5.5 h-5.5 text-orange-500" />
              Contexte &amp; Présentation du Poste
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed font-sans whitespace-pre-wrap">
              {enriched.intro}
            </p>
          </div>

          {/* 4. Missions détaillées */}
          <div className="space-y-4 pt-2" id="detailed-missions-section">
            <h2 className="text-lg font-extrabold text-slate-900 border-b border-slate-100 pb-2.5 font-display flex items-center gap-2">
              <Briefcase className="w-5.5 h-5.5 text-orange-500" />
              Missions détaillées du poste
            </h2>
            <p className="text-xs text-slate-500 font-sans leading-relaxed">
              En tant que {offre.titre} chez {offre.entreprise}, vous serez pleinement intégré(e) aux initiatives stratégiques et assurerez les responsabilités clés suivantes :
            </p>
            <ul className="space-y-3" id="missions-checklist">
              {enriched.missions.map((mission, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="p-0.5 mt-1 bg-orange-100 text-orange-600 rounded-full text-xs font-bold flex-shrink-0">✓</span>
                  <span className="text-xs sm:text-sm text-slate-650 font-sans leading-relaxed">{mission}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* MEDIAVINE AD SLOT: DETAIL IN-CONTENT */}
          <div className="my-6">
            <AdSlot
              id="mediavine-ad-detail-incontent"
              adUnit="zonetalent_detail_incontent"
              format="incontent"
              className="w-full"
            />
          </div>

          {/* 5. Profil recherché & 6. Compétences nécessaires */}
          <div className="space-y-5 pt-2" id="profile-requirements-section">
            <h2 className="text-lg font-extrabold text-slate-900 border-b border-slate-100 pb-2.5 font-display flex items-center gap-2">
              <UserCheck className="w-5.5 h-5.5 text-orange-500" />
              Profil recherché &amp; Attentes des recruteurs
            </h2>

            {/* Niveau d'expérience card summary */}
            <div className="flex flex-wrap items-center justify-between p-3.5 bg-orange-50/50 border border-orange-100 rounded-xl text-xs gap-2">
              <span className="text-slate-600 font-medium flex items-center gap-1.5">
                <Award className="w-4 h-4 text-orange-500" /> Niveau d'expérience requis :
              </span>
              <span className="font-bold text-orange-700 bg-white px-3 py-1 rounded-lg border border-orange-200 shadow-xs">
                {enriched.niveauExperience}
              </span>
            </div>

            <p className="text-xs text-slate-500 font-sans leading-relaxed">
              Pour vous épanouir sur ce poste et relever ces défis avec succès, nous recherchons une personne présentant les qualités professionnelles suivantes :
            </p>
            <ul className="space-y-3" id="profil-checklist">
              {enriched.profil.map((p, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="p-0.5 mt-1 bg-orange-100 text-orange-600 rounded-full text-xs font-bold flex-shrink-0">✓</span>
                  <span className="text-xs sm:text-sm text-slate-650 font-sans leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-3 font-mono flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-orange-500" /> Compétences nécessaires &amp; technologies requises :
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5" id="skills-requirement-checklist">
                {offre.competences.map((skill, index) => (
                  <div key={index} className="flex items-center space-x-2.5 p-2.5 bg-slate-50 border border-slate-200/50 rounded-xl">
                    <div className="w-4 h-4 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </div>
                    <span className="text-[11px] font-bold text-slate-800">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 7. Avantages sociaux */}
          <div className="space-y-4 pt-2" id="benefits-section">
            <h2 className="text-lg font-extrabold text-slate-900 border-b border-slate-100 pb-2.5 font-display flex items-center gap-2">
              <Gift className="w-5.5 h-5.5 text-orange-500" />
              Avantages sociaux &amp; Environnement de travail
            </h2>
            <p className="text-xs text-slate-500 font-sans leading-relaxed">
              {offre.entreprise} accorde une attention particulière à l'équilibre vie pro / vie perso. Voici le détail des avantages inclus dans ce poste :
            </p>
            <ul className="space-y-3" id="advantages-checklist">
              {enriched.avantages.map((adv, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="p-0.5 mt-1 bg-orange-100 text-orange-600 rounded-full text-xs font-bold flex-shrink-0">✓</span>
                  <span className="text-xs sm:text-sm text-slate-650 font-sans leading-relaxed">{adv}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 8. Processus de recrutement */}
          <div className="space-y-4 pt-2" id="recruitment-process-section">
            <h2 className="text-lg font-extrabold text-slate-900 border-b border-slate-100 pb-2.5 font-display flex items-center gap-2">
              <Compass className="w-5.5 h-5.5 text-orange-500" />
              Informations sur le processus de recrutement (4 étapes)
            </h2>
            <p className="text-xs text-slate-500 font-sans leading-relaxed">
              Pour vous assurer une expérience fluide et transparente, le processus de recrutement se déroule selon les jalons suivants :
            </p>
            <div className="space-y-3" id="recruitment-process-steps-block">
              {enriched.processus.map((proc, index) => (
                <div key={index} className="flex items-start gap-3.5 p-3.5 bg-orange-50/20 border border-orange-100/40 rounded-xl">
                  <div className="w-6 h-6 rounded-lg bg-orange-500 text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 font-sans leading-normal">{proc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 9. Conseils pour candidater */}
          <div className="bg-gradient-to-br from-orange-50/60 via-slate-50 to-orange-50/20 border border-orange-200/50 p-6 sm:p-8 rounded-2xl space-y-5" id="application-advice-section">
            <div className="flex items-center space-x-2 text-orange-600">
              <Sparkles className="w-5 h-5" />
              <h2 className="text-sm font-extrabold uppercase tracking-wide font-display text-slate-900">
                Conseils ZoneTalent pour réussir votre candidature
              </h2>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Pour maximiser vos chances de réussite auprès de l'équipe RH de <strong>{offre.entreprise}</strong> à <strong>{offre.ville}</strong> :
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {enriched.conseilsCandidature.map((c, index) => (
                <div key={index} className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs space-y-2">
                  <span className="text-xs font-bold text-slate-900 block font-display">{c.titre}</span>
                  <p className="text-xs text-slate-600 leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 10. Informations de dates & sécurité de candidature */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-3">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide flex items-center gap-1.5 font-mono">
              <ShieldCheck className="w-4.5 h-4.5 text-orange-500" /> Dates clés et transmission sécurisée
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
              <div>
                <span className="text-slate-400 block font-mono text-[11px]">Date de publication :</span>
                <strong className="text-slate-800">{offre.date_publication}</strong>
              </div>
              <div>
                <span className="text-slate-400 block font-mono text-[11px]">Date limite de candidature :</span>
                <strong className={enriched.dateLimite.disponible ? "text-orange-600 font-bold" : "text-emerald-600 font-bold"}>
                  {enriched.dateLimite.date}
                </strong>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed pt-1">
              ZoneTalent.net s'engage à transmettre directement votre dossier au service RH de <strong>{offre.entreprise}</strong> sous 2 heures ouvrées après votre dépôt.
            </p>
          </div>

          {/* FAQ Spécifique à l'offre si disponible */}
          {offre.faq && offre.faq.length > 0 && (
            <div className="space-y-4 pt-2" id="offer-faq-section">
              <h2 className="text-lg font-extrabold text-slate-900 border-b border-slate-100 pb-2.5 font-display flex items-center gap-2">
                <HelpCircle className="w-5.5 h-5.5 text-orange-500" />
                Foire Aux Questions sur ce poste
              </h2>
              <div className="space-y-3">
                {offre.faq.map((item, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-200/60 rounded-2xl p-4.5 space-y-1.5">
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900">{item.question}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-sans">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 11. Zone d'action Postuler In-Content - Protégée de toute insertion publicitaire (KEEP OUT avec marge de sécurité) */}
          <div 
            className="no-ads mv-no-ads no-ad-zone bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 space-y-4 my-8 text-center" 
            data-mv-no-ads="true" 
            id="in-content-apply-zone"
          >
            <div className="max-w-md mx-auto space-y-2">
              <h3 className="text-base font-extrabold text-slate-900 font-display">
                Postuler à cette opportunité professionnelle
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                Vous souhaitez intégrer les équipes de <strong>{offre.entreprise}</strong> en tant que <strong>{offre.titre}</strong> ? Transmettez vos coordonnées et votre profil dès maintenant.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              {offre.source_url && (
                <a
                  href={offre.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-3.5 px-6 rounded-xl transition-all shadow-md cursor-pointer select-none"
                >
                  <span>Postuler via {offre.source_name || "France Travail"}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <button
                onClick={handleTriggerApply}
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-bold text-xs py-3.5 px-8 rounded-xl transition-all shadow-md hover:shadow-lg cursor-pointer select-none"
                id="in-article-apply-btn"
              >
                <span>Déposer ma candidature sur ZoneTalent</span>
                <Send className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[11px] text-slate-400 font-sans pt-1">
              Plateforme 100% gratuite pour les candidats. Vos données sont protégées et conformes au RGPD.
            </p>
          </div>

        </article>

        {/* Right side contact panel card & stats */}
        <aside id="offer-detail-aside" className="lg:col-span-1 space-y-6 sidebar-content">
          <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-md relative overflow-hidden">
            {/* Ambient indicator lights */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/20 rounded-full blur-xl pointer-events-none"></div>

            <h3 className="text-base font-extrabold font-display text-white border-b border-slate-800 pb-3 flex items-center gap-2">
              <FileText className="w-4.5 h-4.5 text-orange-400" />
              Fiche récapitulative de l'offre
            </h3>

            <div className="space-y-4 text-xs font-sans">
              <div className="flex justify-between items-center py-2 border-b border-slate-800/40">
                <span className="text-slate-400">Entreprise :</span>
                <span className="font-bold text-white">{offre.entreprise}</span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-slate-800/40">
                <span className="text-slate-400">Rémunération :</span>
                <div className="text-right">
                  <span className="font-bold text-orange-400 block">{enriched.salaireAffiche.valeur}</span>
                  <span className="text-[10px] text-slate-400">{enriched.salaireAffiche.statut}</span>
                </div>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-slate-800/40">
                <span className="text-slate-400">Type de contrat :</span>
                <span className="font-bold text-white bg-slate-800 px-2 py-0.5 rounded text-xs">
                  {offre.type_contrat}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-slate-800/40">
                <span className="text-slate-400">Niveau d'expérience :</span>
                <span className="font-bold text-orange-300 text-right">
                  {enriched.niveauExperience}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-slate-800/40">
                <span className="text-slate-400">Localisation :</span>
                <span className="font-bold text-white">{offre.ville}</span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-slate-800/40">
                <span className="text-slate-400">Télétravail :</span>
                <span className="font-mono font-bold text-white bg-slate-800 px-2 py-0.5 rounded">
                  {offre.teletravail ? "Oui (Hybride/Total)" : "Non (Sur site)"}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-slate-800/40">
                <span className="text-slate-400">Date de publication :</span>
                <span className="font-mono text-slate-300">{offre.date_publication}</span>
              </div>

              <div className="flex justify-between items-center py-2">
                <span className="text-slate-400">Date limite :</span>
                <span className="font-mono font-bold text-orange-400 text-right">
                  {enriched.dateLimite.date}
                </span>
              </div>
            </div>

            {/* Action Buttons: Exclues d'insertions publicitaires intempestives */}
            <div className="no-ads mv-no-ads no-ad-zone pt-2 space-y-2.5" data-mv-no-ads="true">
              {offre.source_url && (
                <a
                  href={offre.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-xs py-3.5 px-4 rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer select-none"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Voir sur {offre.source_name || "France Travail"}</span>
                </a>
              )}

              <button
                onClick={handleTriggerApply}
                className="w-full bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-bold text-xs py-3.5 px-4 rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer select-none"
              >
                <Send className="w-4 h-4" />
                <span>Postuler sur ZoneTalent.net</span>
              </button>
              
              <p className="text-[10px] text-slate-500 text-center mt-3 leading-relaxed">
                {offre.source_name ? `Offre issue de ${offre.source_name}. Candidature directe disponible.` : "Service gratuit, sécurisé et conforme RGPD. Transmis directement au recruteur."}
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-100 rounded-3xl p-6 space-y-4 shadow-sm">
            <span className="text-xs font-bold text-slate-700 block uppercase tracking-wide text-center">Partager cette offre</span>
            
            {/* Branded sharing buttons group */}
            <div className="grid grid-cols-5 gap-2 text-slate-500">
              
              {/* WhatsApp */}
              <a 
                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`}
                target="_blank" 
                rel="noopener noreferrer"
                title="Partager sur WhatsApp"
                className="flex items-center justify-center p-2.5 rounded-xl border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/50 hover:text-emerald-600 transition-all duration-200"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.864-9.83.002-2.623-1.01-5.092-2.852-6.937C16.642 1.993 14.186 1.99 12.01 1.99c-5.44 0-9.863 4.414-9.867 9.831-.001 1.83.511 3.613 1.483 5.17l-.974 3.556 3.655-.958zm12.336-6.11c-.328-.164-1.94-.959-2.241-1.07-.301-.11-.521-.164-.74.164-.219.329-.848 1.07-1.04 1.289-.191.219-.383.246-.711.082-.328-.164-1.385-.511-2.637-1.63-1.012-.903-1.694-2.017-1.892-2.346-.197-.328-.021-.505.143-.668.147-.146.328-.383.492-.575.164-.191.219-.328.328-.547.11-.219.055-.411-.027-.575-.082-.164-.74-1.782-1.013-2.44-.267-.643-.539-.556-.74-.566-.19-.01-.41-.012-.628-.012-.218 0-.575.082-.876.411-.301.329-1.15 1.122-1.15 2.736l.001.033c0 1.626 1.182 3.197 1.344 3.416.164.218 2.325 3.55 5.63 4.98.784.34 1.397.543 1.874.694.789.251 1.507.215 2.074.13.633-.095 1.94-.793 2.214-1.52.274-.727.274-1.35.192-1.48-.082-.13-.301-.219-.629-.383z"/>
                </svg>
              </a>

              {/* Facebook */}
              <a 
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Partager sur Facebook"
                className="flex items-center justify-center p-2.5 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/50 hover:text-blue-600 transition-all duration-200"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8H7v3h2v9h4v-9h3.6l.4-3H13V6c0-.5.5-1 1-1h3V1H13c-3 0-4 2-4 4v3z"/>
                </svg>
              </a>

              {/* Twitter / X */}
              <a 
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Partager sur X (Twitter)"
                className="flex items-center justify-center p-2.5 rounded-xl border border-slate-100 hover:border-slate-350 hover:bg-slate-50 hover:text-slate-900 transition-all duration-200"
              >
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>

              {/* Email */}
              <a 
                href={`mailto:?subject=${encodeURIComponent('Opportunité de carrière : ' + offre.titre)}&body=${encodeURIComponent("Bonjour,\n\nJe pense que cette offre d'emploi pourrait t'intéresser :\n\nPoste : " + offre.titre + " chez " + offre.entreprise + "\nLieu : " + offre.ville + "\n\nDécouvrir l'offre : " + shareUrl + "\n\nBonne lecture !")}`}
                title="Envoyer par Email"
                className="flex items-center justify-center p-2.5 rounded-xl border border-slate-100 hover:border-orange-200 hover:bg-orange-50/50 hover:text-orange-500 transition-all duration-200"
              >
                <Mail className="w-4.5 h-4.5" />
              </a>

              {/* Copier le lien */}
              <button 
                onClick={handleCopyLink}
                title="Copier le lien"
                className="flex items-center justify-center p-2.5 rounded-xl border border-slate-100 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-700 transition-all duration-200 relative cursor-pointer"
              >
                <Share2 className="w-4.5 h-4.5" />
                {copied && (
                  <span className="absolute -top-9 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded shadow-md whitespace-nowrap animate-bounce z-10">
                    Copié !
                  </span>
                )}
              </button>

            </div>

            <p className="text-[10px] text-slate-400 text-center leading-normal">
              Partagez instantanément cette offre avec votre réseau professionnel ou vos contacts.
            </p>
          </div>

          {/* MEDIAVINE AD SLOT: DETAIL SIDEBAR */}
          <div className="pt-2">
            <AdSlot
              id="mediavine-ad-detail-sidebar"
              adUnit="zonetalent_detail_sidebar"
              format="rectangle"
              className="w-full"
            />
          </div>
        </aside>

      </div>

      {/* DENSE HIGH-QUALITY SEO ARTICLE FOR THE DETAIL VIEW PAGE (600+ WORDS) */}
      <section className="bg-orange-50/50 rounded-3xl p-6 sm:p-10 border border-orange-100/60 space-y-8" id="security-charter-article">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <span className="text-[10px] text-orange-600 font-extrabold uppercase tracking-widest font-mono">
            Charte de Protection du Candidat
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
            Garanties et Déontologie de vos Candidatures sur ZoneTalent
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-sans">
            Pour que votre démarche professionnelle s'opère dans des conditions de sérénité et de rigueur absolue, ZoneTalent encadre chaque dépôt d'offre d'un arsenal contractuel exigeant.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans" id="charter-grid-article">
          
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600">
              1. Double Vérification de l'Identité Sociale des Sociétés Émettrices
            </h3>
            <p>
              Chaque entreprise souhaitant publier une annonce de recrutement sur le portail <strong>ZoneTalent</strong> est soumise à une procédure de vérification d'identité corporative rigoureuse effectuée par notre cellule d'enregistrement. Nous exigeons la fourniture d'un numéro de registre d'immatriculation d'entreprise officiel de son pays d'origine (par exemple, le numéro SIRET/SIREN pour les entités de droit français) afin de confirmer l'existence active et légitime de l'employeur.
            </p>
            <p>
              Ce filtre manuel élimine d'emblée plus de 98% des tentatives d'usurpations de marques ou de création d'annonces fantômes visant à capter indûment les coordonnées des professionnels en recherche d'emploi. De plus, nos administrateurs confrontent les adresses d'expédition d'emails d'annonces aux noms de domaines web d'origine de ces entreprises, garantissant que seuls les services RH ou de direction habilités puissent déposer un recrutement officiel au nom de leur enseigne commerciale sur notre outil.
            </p>

            <h3 className="text-xs font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600 pt-3">
              2. Chiffrement de vos Pièces Jointes de Candidature
            </h3>
            <p>
              Lors de l'utilisation de nos boutons d’envoi instantané pour postuler à un poste d'ingénieur ou d'expert, vos documents d'évaluation (papiers d'identité éventuels de dossier, curriculum vitae rédigé par vos soins, relevés de références ou lettres d'accompagnement de motivation) subissent un traitement de chiffrement de transfert via le protocole sécurisé <strong>HTTPS / TLS 1.3</strong>.
            </p>
            <p>
              Ces mesures logicielles interdisent à tout intermédiaire réseau d'intercepter les données hautement personnelles (numéro de téléphone mobile, coordonnées de résidence privées, prétentions de rémunération) que vous confiez à la plateforme. Vos fichiers de CV ne sont stockés de façon transitoire que pour satisfaire aux contraintes d'acheminement immédiat vers les interfaces ATS sécurisées de l'employeur d'origine, garantissant une étanchéité de données optimale contre d’éventuelles fuites de bases distantes.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600">
              3. Protection Renforcée Contre le Démarchage Commercial Non Désiré
            </h3>
            <p>
              L'une des dérives contemporaines des espaces d'offres en ligne réside dans la revente ou le siphonnage massif de fichiers de talents pour alimenter des campagnes de spam ou de prospection commerciale intrusive d'assurances ou de formation éligible au CPF. ZoneTalent condamne fermement ces agissements commerciaux contraires à l'éthique de protection numérique.
            </p>
            <p>
              Nous interdisons contractuellement à nos recruteurs partenaires d’utiliser vos données de contact pour d'autres buts d'affaires que l’examen strict du dossier de candidature au poste publié. Tout constat d'évaluation frauduleux d'une entreprise déviant de cette charte s'expose à la fermeture immédiate de son compte recruteur et à des poursuites judiciaires de notre pôle légal pour abus de confiance et violation délibérée du cadre de consentement RGPD.
            </p>

            <h3 className="text-xs font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600 pt-3">
              4. Droit d'Accès, Archivage Responsable et Écologie Numérique
            </h3>
            <p>
              Dans le but de préserver au maximum notre emprunte carbone de stockage réseau et conformément aux recommandations de la Commission Nationale de l'Informatique et des Libertés (CNIL), ZoneTalent mène une politique d'éco-responsabilité et d'archivage rationnel.
            </p>
            <p>
              Les données de formulaires de candidatures inactives sont soumises à un nettoyage automatique récurrent. De plus, à tout moment, vous conservez le contrôle unilatéral sur votre profil d'évaluation : vous pouvez solliciter une copie brute structurée de l'ensemble des éléments informationnels associés à votre personne ou réclamer leur effacement définitif en nous adressant un courrier électronique de liaison à l'adresse officielle de notre support (<em>zonetalent.fr@gmail.com</em>). Nous nous faisons un devoir d'appliquer vos décisions de manière intègre et d'ajuster nos bases de production sous les plus courts délais administratifs de vigueur.
            </p>
          </div>

        </div>
      </section>

      {/* MEDIAVINE AD SLOT: DETAIL BOTTOM LEADERBOARD */}
      <div className="max-w-7xl mx-auto pt-6">
        <AdSlot
          id="mediavine-ad-detail-bottom"
          adUnit="zonetalent_detail_bottom"
          format="leaderboard"
          className="max-w-4xl mx-auto"
        />
      </div>

      {/* OFFRES SIMILAIRES SECTION */}
      <section className="space-y-6 pt-6" id="similar-offers-block">
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display tracking-tight">
          Offres d'emploi similaires suggérées
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {suggestions.map((item) => (
            <div
              key={item.id}
              onClick={() => { onNavigateToDetail(item.id); window.scrollTo(0, 0); }}
              className="bg-white border border-slate-100 rounded-2xl p-5 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-500/5 transition-all duration-300 cursor-pointer flex flex-col justify-between h-48 group select-none relative"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-400">{item.entreprise}</span>
                  <span className="bg-slate-100 text-slate-600 text-[9px] font-bold px-2 py-0.5 rounded font-mono uppercase tracking-wide">
                    {item.type_contrat}
                  </span>
                </div>
                
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-orange-500 tracking-tight font-display line-clamp-2 leading-tight">
                  {item.titre}
                </h3>
              </div>

              <div className="border-t border-slate-100 pt-3 flex items-center justify-between text-[11px] font-mono">
                <span className="text-slate-500 truncate max-w-[120px]">{item.ville}</span>
                <span className="text-orange-500 font-bold group-hover:underline">Consulter &rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION COMMENTAIRES ET AVIS DES LECTEURS */}
      <PublicCommentsSection
        contentType="offre"
        contentId={getOfferSlug(offre) || offre.id.toString()}
        contentTitle={offre.titre}
      />

      {/* POSTULER FORM MODAL BACKDROP POPUP */}
      {isApplyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 overflow-y-auto animate-fadeIn" id="apply-form-modal">
          <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden relative max-h-[90vh] flex flex-col animate-scaleUp">
            
            {/* Modal header */}
            <div className="bg-slate-900 text-white p-6 relative">
              <button
                id="close-apply-modal-btn"
                onClick={handleResetModal}
                className="absolute top-4 right-4 bg-slate-800 text-slate-400 hover:text-white p-2 rounded-xl transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="space-y-1 pr-6">
                <span className="text-[10px] text-orange-400 font-bold uppercase tracking-wider font-mono">Candidature instantanée</span>
                <h3 className="text-base sm:text-lg font-bold font-display line-clamp-1">Postuler chez {offre.entreprise}</h3>
                <p className="text-[11px] text-slate-400 leading-none">Poste visé : {offre.titre}</p>
              </div>
            </div>

            {/* Modal content body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-4">
              {formSubmitted ? (
                // SUCCESS NOTIFICATION ELEMENT
                <div className="text-center py-8 space-y-4" id="apply-success-alert">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-xl font-bold animate-bounce">
                    ✓
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="text-lg font-extrabold text-slate-900 font-display">Candidature transmise avec succès !</h4>
                    <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                      Félicitations <strong className="text-slate-800">{form.nomComplet}</strong>. Vos informations, votre CV ainsi que votre message ont été transmis de manière sécurisée aux équipes de recrutement de <strong className="text-slate-800">{offre.entreprise}</strong>.
                    </p>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 text-left text-xs text-slate-500 font-sans space-y-2">
                    <p><strong>Récapitulatif de votre dossier :</strong></p>
                    <p>• <strong>E-mail :</strong> {form.email}</p>
                    <p>• <strong>Téléphone :</strong> {form.telephone}</p>
                    <p>• <strong>Document joint :</strong> {form.cvFichier}</p>
                    <p className="pt-2 border-t border-slate-200 text-[11px]">Un accusé de réception automatique vient de vous être envoyé à l'adresse renseignée.</p>
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={handleResetModal}
                      className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold py-3 px-6 rounded-xl transition-all cursor-pointer"
                    >
                      Fermer la fenêtre
                    </button>
                  </div>
                </div>
              ) : (
                // FORM FIELDS
                <form onSubmit={handleApplySubmit} className="space-y-4" id="apply-form">
                  {formError && (
                    <div className="bg-rose-50 border border-rose-100 text-rose-600 rounded-xl p-3.5 flex items-start gap-2 text-xs">
                      <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {/* Nom complet */}
                  <div className="space-y-1.5Fixed">
                    <label className="text-xs font-bold text-slate-700 block">Nom et prénom <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                      <input
                        type="text"
                        name="nomComplet"
                        placeholder="Ex: Jean Dupont"
                        value={form.nomComplet}
                        onChange={handleChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-xs focus:ring-2 focus:ring-orange-500 text-slate-850"
                        id="apply-form-name"
                        required
                      />
                    </div>
                  </div>

                  {/* Email & Telephone row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block">Adresse e-mail <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                          type="email"
                          name="email"
                          placeholder="jean.dupont@gmail.com"
                          value={form.email}
                          onChange={handleChange}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-xs focus:ring-2 focus:ring-orange-500 text-slate-850"
                          id="apply-form-email"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block">Numéro de téléphone <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                          type="tel"
                          name="telephone"
                          placeholder="06 12 34 56 78"
                          value={form.telephone}
                          onChange={handleChange}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-xs focus:ring-2 focus:ring-orange-500 text-slate-850"
                          id="apply-form-phone"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* CV Selection */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">Votre Curriculum Vitae (CV) <span className="text-red-500">*</span></label>
                    <div className="border-2 border-dashed border-slate-200 hover:border-orange-400 rounded-2xl p-4 text-center cursor-pointer transition-all relative">
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        id="apply-file-selector"
                        required={!form.cvFichier}
                      />
                      <div className="space-y-1">
                        <FileText className="w-8 h-8 text-slate-400 mx-auto" />
                        <p className="text-xs font-bold text-slate-700">Clisez pour joindre votre fichier</p>
                        <p className="text-[10px] text-slate-400">PDF, DOC, DOCX autorisés de format inférieur à 5 Mo</p>
                      </div>
                    </div>
                    {form.cvFichier && (
                      <div className="bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-xl p-2.5 flex items-center justify-between font-mono">
                        <span className="truncate">{form.cvFichier}</span>
                        <button type="button" onClick={() => setForm(f => ({ ...f, cvFichier: "" }))} className="text-rose-500 hover:text-rose-600 font-bold">Supprimer</button>
                      </div>
                    )}
                  </div>

                  {/* Motivation text */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">Lettre de motivation ou message au recruteur</label>
                    <textarea
                      name="lettreMotivation"
                      rows={4}
                      placeholder="Présentez brièvement vos points forts pour ce poste..."
                      value={form.lettreMotivation}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs focus:ring-2 focus:ring-orange-500 text-slate-850"
                      id="apply-form-motivation"
                    ></textarea>
                  </div>

                  {/* Footer apply submit */}
                  <div className="pt-2 border-t border-slate-100 flex justify-end gap-3 font-semibold">
                    <button
                      type="button"
                      onClick={handleResetModal}
                      className="bg-slate-150 hover:bg-slate-200 text-slate-800 text-xs py-3 px-5 rounded-xl transition-all cursor-pointer"
                    >
                      Annuler
                    </button>
                    <button
                      type="submit"
                      id="apply-form-submit-btn"
                      className="bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white text-xs py-3 px-6 rounded-xl transition-all shadow-md cursor-pointer flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Envoyer ma candidature</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
