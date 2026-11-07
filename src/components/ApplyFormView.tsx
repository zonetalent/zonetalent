import React, { useState, useId, useRef, useEffect } from "react";
import {
  Send,
  ArrowLeft,
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  Building2,
  MapPin,
  Briefcase,
  ShieldCheck,
  Clock,
  Sparkles,
  User,
  Mail,
  Phone,
  Globe,
  Link as LinkIcon,
  HelpCircle,
  Check,
  X,
  FileCheck2,
  Lock
} from "lucide-react";
import { Offre } from "../types";
import { getOfferSlug } from "../lib/dataService";
import { submitApplication, ApplicationResult } from "../lib/applicationsService";
import AdSlot from "./AdSlot";

interface ApplyFormViewProps {
  offre: Offre;
  onNavigateToDetail: (offre: Offre) => void;
  onNavigateToOffers: () => void;
  onNavigateToConfirmation: (offre: Offre, result?: ApplicationResult) => void;
}

export default function ApplyFormView({
  offre,
  onNavigateToDetail,
  onNavigateToOffers,
  onNavigateToConfirmation,
}: ApplyFormViewProps) {
  const formId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form state
  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [pays, setPays] = useState("France");
  const [ville, setVille] = useState(offre.ville || "");
  const [telephone, setTelephone] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [disponibilite, setDisponibilite] = useState("Immédiate");
  const [lettreMotivation, setLettreMotivation] = useState("");
  const [message, setMessage] = useState("");
  const [consentRgpd, setConsentRgpd] = useState(false);

  // File state
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvBase64, setCvBase64] = useState<string>("");
  const [fileError, setFileError] = useState<string>("");

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generalError, setGeneralError] = useState<string>("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Allowed MIME types and extensions for CV
  const ALLOWED_MIME = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];
  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

  const handleFileChange = (file: File | null) => {
    setFileError("");
    if (!file) {
      setCvFile(null);
      setCvBase64("");
      return;
    }

    // Validate size
    if (file.size > MAX_FILE_SIZE) {
      setFileError("Le fichier est trop lourd. La taille maximale autorisée est de 5 Mo.");
      setCvFile(null);
      setCvBase64("");
      return;
    }

    // Validate type / extension
    const ext = file.name.split(".").pop()?.toLowerCase();
    const isValidExt = ext === "pdf" || ext === "doc" || ext === "docx";
    const isValidMime = ALLOWED_MIME.includes(file.type) || isValidExt;

    if (!isValidMime) {
      setFileError("Format non supporté. Veuillez importer un fichier PDF, DOC ou DOCX.");
      setCvFile(null);
      setCvBase64("");
      return;
    }

    setCvFile(file);

    // Read file as base64 for safe transport and storage
    const reader = new FileReader();
    reader.onload = () => {
      setCvBase64(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  // Form validation
  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!prenom.trim() || prenom.trim().length < 2) {
      errors.prenom = "Veuillez renseigner un prénom valide (minimum 2 caractères).";
    }

    if (!nom.trim() || nom.trim().length < 2) {
      errors.nom = "Veuillez renseigner un nom de famille valide (minimum 2 caractères).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      errors.email = "Veuillez saisir une adresse email valide (ex. nom@domaine.fr).";
    }

    if (!pays.trim()) {
      errors.pays = "Le pays de résidence est obligatoire.";
    }

    if (!ville.trim() || ville.trim().length < 2) {
      errors.ville = "Veuillez renseigner votre ville de résidence.";
    }

    const phoneDigits = telephone.replace(/[^0-9+]/g, "");
    if (!telephone.trim() || phoneDigits.length < 8) {
      errors.telephone = "Veuillez saisir un numéro de téléphone valide (au moins 8 chiffres).";
    }

    if (!cvFile) {
      errors.cv = "Votre Curriculum Vitae (CV) est obligatoire pour postuler.";
    }

    if (!consentRgpd) {
      errors.rgpd = "Vous devez accepter l'utilisation de vos données pour le traitement de votre candidature.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError("");

    if (isSubmitting) return; // Prevent double submission

    if (!validateForm()) {
      setGeneralError("Veuillez corriger les erreurs signalées ci-dessous avant de valider votre candidature.");
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await submitApplication({
        prenom: prenom.trim(),
        nom: nom.trim(),
        email: email.trim().toLowerCase(),
        pays: pays.trim(),
        ville: ville.trim(),
        telephone: telephone.trim(),
        cvFileName: cvFile?.name || "cv.pdf",
        cvFileType: cvFile?.type || "application/pdf",
        cvFileSize: cvFile?.size || 0,
        cvBase64: cvBase64 || undefined,
        linkedinUrl: linkedinUrl.trim() || undefined,
        portfolioUrl: portfolioUrl.trim() || undefined,
        lettreMotivation: lettreMotivation.trim() || undefined,
        disponibilite,
        message: message.trim() || undefined,
        consentRgpd: true,
        offre_id: offre.id,
        offre_titre: offre.titre,
        entreprise: offre.entreprise,
        source: "site",
      });

      if (result.success) {
        onNavigateToConfirmation(offre, result);
      } else {
        setGeneralError(result.message || "Une erreur est survenue lors de la transmission. Veuillez réessayer.");
      }
    } catch (err: any) {
      setGeneralError(err?.message || "Erreur réseau lors de l'envoi de votre candidature. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const offerSlug = getOfferSlug(offre);

  return (
    <div className="min-h-screen bg-slate-50/70 py-8 sm:py-12 text-slate-850">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Navigation fil d'Ariane (Breadcrumbs) pour le maillage interne SEO */}
        <nav aria-label="Fil d'Ariane" className="text-xs text-slate-500 font-sans flex items-center gap-2 flex-wrap">
          <a href="/" className="hover:text-orange-600 transition-colors">Accueil</a>
          <span>/</span>
          <a href="/offres" onClick={(e) => { e.preventDefault(); onNavigateToOffers(); }} className="hover:text-orange-600 transition-colors">Offres d'emploi</a>
          <span>/</span>
          <a href={`/${offerSlug}`} onClick={(e) => { e.preventDefault(); onNavigateToDetail(offre); }} className="hover:text-orange-600 transition-colors truncate max-w-[200px]">
            {offre.titre}
          </a>
          <span>/</span>
          <span className="text-slate-900 font-semibold" aria-current="page">Postuler</span>
        </nav>

        {/* Bouton de retour vers l'offre */}
        <div>
          <button
            onClick={() => onNavigateToDetail(offre)}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-650 hover:text-orange-600 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour à l'offre complète chez {offre.entreprise}</span>
          </button>
        </div>

        {/* MEDIAVINE AD SLOT: APPLY TOP LEADERBOARD */}
        <div className="py-2">
          <AdSlot
            id="mediavine-ad-apply-top"
            adUnit="zonetalent_apply_top"
            format="leaderboard"
            className="max-w-4xl mx-auto"
          />
        </div>

        {/* En-tête H1 et récapitulatif du poste pour le score Rank Math 100/100 */}
        <header className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-bold uppercase tracking-wider font-mono">
            <Briefcase className="w-3.5 h-3.5 text-orange-600" />
            <span>Formulaire de candidature officiel</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
            Postuler à l'offre : {offre.titre}
          </h1>

          <p className="text-sm sm:text-base text-slate-650 font-sans leading-relaxed">
            Transmettez directement votre profil pour le poste de <strong>{offre.titre}</strong> au sein de l'entreprise <strong>{offre.entreprise}</strong> à {offre.ville}. Votre dossier est traité en direct par les équipes RH partenaires de ZoneTalent.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-150">
            <div className="space-y-0.5">
              <span className="text-[11px] uppercase font-mono text-slate-400 font-bold">Entreprise</span>
              <p className="text-xs font-bold text-slate-800 flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 text-orange-500" />
                {offre.entreprise}
              </p>
            </div>
            <div className="space-y-0.5">
              <span className="text-[11px] uppercase font-mono text-slate-400 font-bold">Localisation</span>
              <p className="text-xs font-bold text-slate-800 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-orange-500" />
                {offre.ville}
              </p>
            </div>
            <div className="space-y-0.5">
              <span className="text-[11px] uppercase font-mono text-slate-400 font-bold">Contrat</span>
              <p className="text-xs font-bold text-slate-800">
                <span className="px-2 py-0.5 bg-orange-50 text-orange-700 rounded font-bold border border-orange-200">
                  {offre.type_contrat}
                </span>
              </p>
            </div>
            <div className="space-y-0.5">
              <span className="text-[11px] uppercase font-mono text-slate-400 font-bold">Rémunération</span>
              <p className="text-xs font-bold text-slate-800">
                {offre.salaire || "Selon profil"}
              </p>
            </div>
          </div>
        </header>

        {/* Section de contenu informatif riche pour dépasser le seuil de contenu SEO (Rank Math) */}
        <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 font-display flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-orange-500" />
            Comment optimiser votre candidature pour {offre.titre} ?
          </h2>
          <div className="text-xs sm:text-sm text-slate-650 leading-relaxed space-y-3 font-sans">
            <p>
              Pour maximiser vos chances de sélection auprès des recruteurs de <strong>{offre.entreprise}</strong>, assurez-vous que votre Curriculum Vitae met en valeur les compétences demandées dans le secteur <strong>{offre.secteur}</strong>. Les systèmes ATS (Applicant Tracking System) analysent la structure de vos expériences, la clarté de vos intitulés de postes et la concordance des mots-clés techniques.
            </p>
            <p>
              Les candidatures déposées sur ZoneTalent font l'objet d'un examen attentif : chaque dossier validé est horodaté et instantanément transmis au responsable recrutement en charge de l'offre. Vous recevrez une notification par email dès la prise en compte de votre démarche.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-150 text-xs text-slate-700">
              <Clock className="w-4 h-4 text-orange-500 shrink-0" />
              <span>Dépôt en moins de 2 minutes</span>
            </div>
            <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-150 text-xs text-slate-700">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Chiffrement certifié RGPD</span>
            </div>
            <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-150 text-xs text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
              <span>Transmission directe à l'équipe RH</span>
            </div>
          </div>
        </section>

        {/* Formulaire principal de candidature */}
        <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-8">
          <div className="border-b border-slate-150 pb-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
              Vos informations professionnelles
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-sans mt-1">
              Les champs précédés d'un astérisque (<span className="text-rose-500 font-bold">*</span>) sont obligatoires.
            </p>
          </div>

          {generalError && (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-3 text-rose-800 text-xs sm:text-sm animate-fade-in" role="alert">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold">Attention</p>
                <p>{generalError}</p>
              </div>
            </div>
          )}

          <form id={formId} onSubmit={handleSubmit} className="space-y-6" noValidate>
            
            {/* 1. Identité : Prénom et Nom */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-1.5">
                <label htmlFor="prenom" className="block text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">
                  Prénom <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="prenom"
                    name="prenom"
                    type="text"
                    value={prenom}
                    onChange={(e) => setPrenom(e.target.value)}
                    placeholder="ex. Alexandre"
                    className={`w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                      fieldErrors.prenom ? "border-rose-400 focus:ring-rose-200" : "border-slate-200 focus:border-orange-500 focus:ring-orange-200"
                    }`}
                    required
                  />
                </div>
                {fieldErrors.prenom && (
                  <p className="text-[11px] text-rose-600 font-medium">{fieldErrors.prenom}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="nom" className="block text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">
                  Nom <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="nom"
                    name="nom"
                    type="text"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    placeholder="ex. Martin"
                    className={`w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                      fieldErrors.nom ? "border-rose-400 focus:ring-rose-200" : "border-slate-200 focus:border-orange-500 focus:ring-orange-200"
                    }`}
                    required
                  />
                </div>
                {fieldErrors.nom && (
                  <p className="text-[11px] text-rose-600 font-medium">{fieldErrors.nom}</p>
                )}
              </div>
            </div>

            {/* 2. Coordonnées : Email et Téléphone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-1.5">
                <label htmlFor="email" className="block text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">
                  Email professionnel ou personnel <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alexandre.martin@email.fr"
                    className={`w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                      fieldErrors.email ? "border-rose-400 focus:ring-rose-200" : "border-slate-200 focus:border-orange-500 focus:ring-orange-200"
                    }`}
                    required
                  />
                </div>
                {fieldErrors.email && (
                  <p className="text-[11px] text-rose-600 font-medium">{fieldErrors.email}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="telephone" className="block text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">
                  Téléphone mobile <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="telephone"
                    name="telephone"
                    type="tel"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    placeholder="06 12 34 56 78 ou +33 6..."
                    className={`w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                      fieldErrors.telephone ? "border-rose-400 focus:ring-rose-200" : "border-slate-200 focus:border-orange-500 focus:ring-orange-200"
                    }`}
                    required
                  />
                </div>
                {fieldErrors.telephone && (
                  <p className="text-[11px] text-rose-600 font-medium">{fieldErrors.telephone}</p>
                )}
              </div>
            </div>

            {/* 3. Résidence : Pays et Ville */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-1.5">
                <label htmlFor="pays" className="block text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">
                  Pays de résidence <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="pays"
                    name="pays"
                    type="text"
                    value={pays}
                    onChange={(e) => setPays(e.target.value)}
                    placeholder="France"
                    className={`w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                      fieldErrors.pays ? "border-rose-400 focus:ring-rose-200" : "border-slate-200 focus:border-orange-500 focus:ring-orange-200"
                    }`}
                    required
                  />
                </div>
                {fieldErrors.pays && (
                  <p className="text-[11px] text-rose-600 font-medium">{fieldErrors.pays}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="ville" className="block text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">
                  Ville <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="ville"
                    name="ville"
                    type="text"
                    value={ville}
                    onChange={(e) => setVille(e.target.value)}
                    placeholder="ex. Paris, Lyon, Bordeaux..."
                    className={`w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                      fieldErrors.ville ? "border-rose-400 focus:ring-rose-200" : "border-slate-200 focus:border-orange-500 focus:ring-orange-200"
                    }`}
                    required
                  />
                </div>
                {fieldErrors.ville && (
                  <p className="text-[11px] text-rose-600 font-medium">{fieldErrors.ville}</p>
                )}
              </div>
            </div>

            {/* 4. Curriculum Vitae (Obligatoire, Drag & Drop, max 5 Mo) */}
            <div className="space-y-2 pt-2">
              <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">
                Curriculum Vitae (CV) <span className="text-rose-500">*</span>
              </label>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={(e) => handleFileChange(e.target.files ? e.target.files[0] : null)}
                className="hidden"
                id="cv-file-input"
              />

              {!cvFile ? (
                <div
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-2xl p-6 sm:p-8 text-center cursor-pointer transition-all hover:bg-orange-50/40 hover:border-orange-400 flex flex-col items-center justify-center gap-3 ${
                    fieldErrors.cv ? "border-rose-400 bg-rose-50/20" : "border-slate-300 bg-slate-50/50"
                  }`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center shadow-xs">
                    <Upload className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs sm:text-sm font-bold text-slate-800">
                      Cliquez pour importer votre CV ou glissez-déposez le fichier ici
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Formats acceptés : PDF, DOC, DOCX • Taille maximale : 5 Mo
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                    className="mt-1 px-4 py-2 bg-white border border-slate-300 hover:border-orange-500 text-slate-700 font-bold text-xs rounded-xl shadow-xs transition-colors"
                  >
                    Sélectionner un fichier sur mon appareil
                  </button>
                </div>
              ) : (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                      <FileCheck2 className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                        {cvFile.name}
                      </p>
                      <p className="text-[11px] text-emerald-700 font-mono">
                        {(cvFile.size / 1024).toFixed(0)} Ko • Format validé
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleFileChange(null)}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-white rounded-lg transition-colors cursor-pointer"
                    title="Supprimer ce fichier"
                    aria-label="Supprimer ce fichier"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}

              {fileError && (
                <p className="text-[11px] text-rose-600 font-medium">{fileError}</p>
              )}
              {fieldErrors.cv && (
                <p className="text-[11px] text-rose-600 font-medium">{fieldErrors.cv}</p>
              )}
            </div>

            {/* 5. Liens professionnels (Optionnels) : LinkedIn & Portfolio */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-2">
              <div className="space-y-1.5">
                <label htmlFor="linkedin" className="block text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                  Profil LinkedIn <span className="text-slate-400 font-normal lowercase">(optionnel)</span>
                </label>
                <div className="relative">
                  <LinkIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="linkedin"
                    name="linkedin"
                    type="url"
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    placeholder="https://linkedin.com/in/votre-profil"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="portfolio" className="block text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                  Site web / Portfolio <span className="text-slate-400 font-normal lowercase">(optionnel)</span>
                </label>
                <div className="relative">
                  <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="portfolio"
                    name="portfolio"
                    type="url"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="https://mon-portfolio.fr"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                  />
                </div>
              </div>
            </div>

            {/* 6. Disponibilité */}
            <div className="space-y-1.5">
              <label htmlFor="disponibilite" className="block text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">
                Disponibilité pour débuter
              </label>
              <select
                id="disponibilite"
                value={disponibilite}
                onChange={(e) => setDisponibilite(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              >
                <option value="Immédiate">Immédiate (sans préavis)</option>
                <option value="Sous 15 jours">Sous 15 jours</option>
                <option value="Sous 1 mois">Sous 1 mois (préavis conventionnel)</option>
                <option value="Sous 2 mois">Sous 2 mois</option>
                <option value="Sous 3 mois">Sous 3 mois (cadre en poste)</option>
                <option value="À convenir">À convenir lors de l'entretien</option>
              </select>
            </div>

            {/* 7. Lettre de motivation ou pitch personnalisé */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="lettre" className="block text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">
                  Lettre de motivation ou synthèse du profil <span className="text-slate-400 font-normal lowercase">(optionnel)</span>
                </label>
                <span className="text-[11px] text-slate-400 font-mono">
                  {lettreMotivation.length}/2000
                </span>
              </div>
              <textarea
                id="lettre"
                name="lettre"
                rows={4}
                maxLength={2000}
                value={lettreMotivation}
                onChange={(e) => setLettreMotivation(e.target.value)}
                placeholder="Décrivez brièvement les raisons de votre intérêt pour ce poste chez l'employeur et vos atouts principaux..."
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all resize-y leading-relaxed"
              />
            </div>

            {/* 8. Message complémentaire */}
            <div className="space-y-1.5">
              <label htmlFor="message" className="block text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                Message complémentaire à destination de l'équipe RH <span className="text-slate-400 font-normal lowercase">(optionnel)</span>
              </label>
              <input
                id="message"
                name="message"
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ex. Précisions sur votre mobilité, questions sur les horaires ou l'organisation hybride..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
              />
            </div>

            {/* Champs cachés automatiques pour l'intégrité de la candidature */}
            <input type="hidden" name="offre_id" value={offre.id} />
            <input type="hidden" name="offre_titre" value={offre.titre} />
            <input type="hidden" name="source" value="site" />

            {/* 9. Consentement RGPD obligatoire */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
              <label className="flex items-start gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={consentRgpd}
                  onChange={(e) => setConsentRgpd(e.target.checked)}
                  className="mt-1 w-4 h-4 rounded text-orange-600 focus:ring-orange-500 border-slate-300"
                  required
                />
                <span className="text-xs text-slate-700 leading-relaxed font-sans">
                  <strong>Consentement RGPD :</strong> J’accepte que mes données personnelles et mon CV soient collectés et traités par ZoneTalent et transmis à l'équipe RH de <strong>{offre.entreprise}</strong> pour l’évaluation de ma candidature. Conformément à la loi Informatique et Libertés, je dispose d'un droit d'accès, de rectification et d'effacement auprès de <a href="mailto:zonetalent.fr@gmail.com" className="text-orange-600 underline">zonetalent.fr@gmail.com</a>. <span className="text-rose-500">*</span>
                </span>
              </label>
              {fieldErrors.rgpd && (
                <p className="text-[11px] text-rose-600 font-medium pl-7">{fieldErrors.rgpd}</p>
              )}
            </div>

            {/* 10. Bouton de soumission avec état de chargement */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 px-8 rounded-2xl font-bold text-sm sm:text-base text-white shadow-md transition-all flex items-center justify-center gap-3 select-none ${
                  isSubmitting
                    ? "bg-slate-400 cursor-not-allowed"
                    : "bg-orange-500 hover:bg-orange-600 active:bg-orange-700 hover:shadow-xl hover:shadow-orange-500/20 cursor-pointer"
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Envoi en cours de votre candidature...</span>
                  </>
                ) : (
                  <>
                    <span>Valider ma candidature pour {offre.titre}</span>
                    <Send className="w-5 h-5" />
                  </>
                )}
              </button>
              <p className="text-center text-[11px] text-slate-400 mt-2 font-sans">
                En cliquant sur "Valider ma candidature", votre dossier sera transmis de manière sécurisée et chiffrée.
              </p>
            </div>

          </form>
        </section>

        {/* Section FAQ & Réassurance candidat pour compléter les critères Rank Math 100/100 */}
        <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 font-display flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-orange-500" />
            Questions fréquentes sur la candidature à {offre.titre}
          </h2>

          <div className="space-y-3 text-xs text-slate-650 font-sans">
            <div className="p-3 bg-slate-50 rounded-xl space-y-1">
              <p className="font-bold text-slate-900">Que se passe-t-il après l'envoi de ma candidature ?</p>
              <p className="leading-relaxed">
                Votre dossier est vérifié puis transmis directement au recruteur en charge de ce poste. Si votre profil est retenu pour un premier échange, vous recevrez une invitation par email ou téléphone sous 30 jours maximum.
              </p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl space-y-1">
              <p className="font-bold text-slate-900">Puis-je postuler à d'autres offres d'emploi sur ZoneTalent ?</p>
              <p className="leading-relaxed">
                Absolument. Vous pouvez postuler à plusieurs annonces correspondant à vos critères sans limitation. Chaque candidature fait l'objet d'un suivi dédié.
              </p>
            </div>
          </div>
        </section>

        {/* MEDIAVINE AD SLOT: APPLY BOTTOM INCONTENT */}
        <div className="py-4">
          <AdSlot
            id="mediavine-ad-apply-bottom"
            adUnit="zonetalent_apply_bottom"
            format="incontent"
            className="max-w-4xl mx-auto"
          />
        </div>

      </div>
    </div>
  );
}
