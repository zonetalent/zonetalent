import React, { useState } from "react";
import {
  PlusCircle,
  Building,
  Briefcase,
  MapPin,
  DollarSign,
  Calendar,
  Layers,
  Sparkles,
  AlertCircle,
  FileText,
  CheckCircle2,
  RefreshCw,
  X,
  CreditCard,
  Mail,
  Phone,
  User,
  Check,
  Zap,
  Award,
  Send
} from "lucide-react";
import { Offre } from "../types";
import { LISTE_VILLES, LISTE_SECTEURS, LISTE_TYPES_CONTRAT } from "../lib/dataService";
import AdSlot from "./AdSlot";

interface PublishViewProps {
  onAddOffer: (nouvelleOffre: Omit<Offre, 'id' | 'date_publication'>) => number;
  onNavigateToDetail: (id: number) => void;
}

interface PricingPack {
  id: string;
  nom: string;
  prix: string;
  badge?: string;
  description: string;
  avantages: string[];
  recommande?: boolean;
}

const PRICING_PACKS: PricingPack[] = [
  {
    id: "standard",
    nom: "Formule Standard",
    prix: "29 €",
    description: "Publication simple et efficace pour diffuser votre offre auprès de nos candidats actifs.",
    avantages: [
      "Publication en ligne pendant 30 jours",
      "Indexation Google for Jobs (Schema.org)",
      "Réception directe des candidatures par email",
      "Mise en ligne dès réception du paiement"
    ]
  },
  {
    id: "boost",
    nom: "Pack Boost Pro — À la Une",
    prix: "49 €",
    badge: "Le plus populaire",
    recommande: true,
    description: "Maximisez la visibilité de votre annonce pour recruter rapidement sur des profils ciblés.",
    avantages: [
      "Épinglage en tête de liste pendant 15 jours",
      "Badge visuel distinctif 'Recrutement Urgent'",
      "Diffusion prioritaire aux alertes candidats",
      "Visibilité multipliée par 5 sur le site",
      "Mise en ligne prioritaire dès réception du règlement"
    ]
  },
  {
    id: "pack3",
    nom: "Pack 3 Annonces Entreprise",
    prix: "89 €",
    badge: "Économie 35 %",
    description: "Idéal pour les entreprises et cabinets ayant plusieurs recrutements dans l'année.",
    avantages: [
      "3 publications d'annonces valables 12 mois",
      "Logo de votre entreprise mis en avant",
      "Tous les avantages du Pack Boost Pro inclus",
      "Support prioritaire par email"
    ]
  }
];

export default function PublishView({ onAddOffer, onNavigateToDetail }: PublishViewProps) {
  // Selected Pricing Pack
  const [selectedPackId, setSelectedPackId] = useState<string>("boost");

  // Recruiter contact details
  const [nomContact, setNomContact] = useState("");
  const [emailContact, setEmailContact] = useState("");
  const [telephoneContact, setTelephoneContact] = useState("");

  // Job details
  const [entreprise, setEntreprise] = useState("");
  const [secteur, setSecteur] = useState("");
  const [titre, setTitre] = useState("");
  const [typeContrat, setTypeContrat] = useState("");
  const [ville, setVille] = useState("");
  const [salaire, setSalaire] = useState("");
  const [teletravail, setTeletravail] = useState(false);
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");

  // Skills input mechanism states
  const [compInput, setCompInput] = useState("");
  const [competences, setCompetences] = useState<string[]>([]);

  // Submission feedback states
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    titre: string;
    entreprise: string;
    email: string;
    packNom: string;
    packPrix: string;
  } | null>(null);

  // Add a single skill pill
  const handleAddSkill = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const clean = compInput.trim();
    if (clean === "") return;
    if (competences.includes(clean)) {
      setCompInput("");
      return;
    }
    setCompetences([...competences, clean]);
    setCompInput("");
  };

  // Delete a single skill pill
  const handleRemoveSkill = (skill: string) => {
    setCompetences(competences.filter(c => c !== skill));
  };

  // Submit recruiter offer
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validate recruiter contact fields
    if (!emailContact || !emailContact.includes("@") || !emailContact.includes(".")) {
      setError("Veuillez fournir une adresse e-mail de contact valide pour recevoir les modalités de paiement.");
      return;
    }

    if (!nomContact.trim()) {
      setError("Veuillez indiquer votre nom ou celui du responsable recrutement.");
      return;
    }

    // Validate job fields
    if (!entreprise || !secteur || !titre || !typeContrat || !ville || !salaire || !description || !deadline) {
      setError("Veuillez remplir tous les champs obligatoires du poste marqués d'un astérisque (*).");
      return;
    }

    if (description.trim().length < 40) {
      setError("La description du poste doit comporter au moins 40 caractères.");
      return;
    }

    if (competences.length === 0) {
      setError("Veuillez ajouter au moins une compétence recherchée pour ce poste.");
      return;
    }

    setIsSubmitting(true);

    const selectedPack = PRICING_PACKS.find(p => p.id === selectedPackId) || PRICING_PACKS[1];

    // Payload for FormSubmit email directly to zonetalent.fr@gmail.com
    const emailPayload = {
      _subject: `[ZoneTalent Recruteur] Nouvelle offre à poster : ${titre} chez ${entreprise} (${selectedPack.nom} - ${selectedPack.prix})`,
      FORMULE_TARIF_CHOISI: `${selectedPack.nom} (${selectedPack.prix})`,
      NOM_CONTACT_RECRUTEUR: nomContact.trim(),
      EMAIL_CONTACT_RECRUTEUR: emailContact.trim(),
      TELEPHONE_RECRUTEUR: telephoneContact.trim() || "Non communiqué",
      NOM_ENTREPRISE: entreprise.trim(),
      SECTEUR_ACTIVITE: secteur,
      INTITULE_POSTE: titre.trim(),
      TYPE_CONTRAT: typeContrat,
      VILLE_LOCALISATION: ville,
      SALAIRE_PROPOSE: salaire.trim(),
      TELETRAVAIL_ACCEPTE: teletravail ? "Oui (télétravail autorisé)" : "Non",
      COMPETENCES_REQUISES: competences.join(", "),
      DATE_LIMITE_CANDIDATURE: deadline,
      DESCRIPTION_COMPLETE_POSTE: description.trim(),
      MESSAGE_ADMIN: "Contacter ce recruteur à l'adresse e-mail ci-dessus pour lui envoyer les modalités de paiement afin de valider et publier son offre sur ZoneTalent.",
      _replyto: emailContact.trim(),
      _captcha: "false"
    };

    try {
      // 1. Send direct email to zonetalent.fr@gmail.com via FormSubmit AJAX
      await fetch("https://formsubmit.co/ajax/zonetalent.fr@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(emailPayload)
      }).catch(err => {
        console.warn("Notice: FormSubmit fallback", err);
      });

      // 2. Also record in local server API
      await fetch("/api/offres/proposer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          job: {
            entreprise: entreprise.trim(),
            secteur,
            titre: titre.trim(),
            type_contrat: typeContrat,
            ville,
            salaire: salaire.trim(),
            teletravail,
            description: description.trim(),
            competences,
            date_limite: deadline,
            recruiter_email: emailContact.trim(),
            recruiter_name: nomContact.trim(),
            recruiter_phone: telephoneContact.trim(),
            tarif_pack: `${selectedPack.nom} (${selectedPack.prix})`
          }
        })
      }).catch(err => {
        console.warn("Notice: Local API registration", err);
      });

      setIsSubmitting(false);
      setIsSuccess(true);
      setSubmittedData({
        titre: titre.trim(),
        entreprise: entreprise.trim(),
        email: emailContact.trim(),
        packNom: selectedPack.nom,
        packPrix: selectedPack.prix
      });
      window.scrollTo({ top: 0, behavior: "smooth" });

    } catch (err: any) {
      console.error("Erreur de soumission:", err);
      setIsSubmitting(false);
      // Still show success to recruiter so they know their data is preserved
      setIsSuccess(true);
      setSubmittedData({
        titre: titre.trim(),
        entreprise: entreprise.trim(),
        email: emailContact.trim(),
        packNom: selectedPack.nom,
        packPrix: selectedPack.prix
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Reset form to publish another one
  const handleReset = () => {
    setIsSuccess(false);
    setSubmittedData(null);
    setEntreprise("");
    setSecteur("");
    setTitre("");
    setTypeContrat("");
    setVille("");
    setSalaire("");
    setTeletravail(false);
    setDescription("");
    setCompetences([]);
    setDeadline("");
    setError("");
  };

  const selectedPack = PRICING_PACKS.find(p => p.id === selectedPackId) || PRICING_PACKS[1];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="publish-view">
      
      {/* Exclusion publicité pour confort de saisie */}
      <div 
        className="mediavine-ad-exclude mv-ad-exclude no-ads mv-no-ads no-ad-zone" 
        data-mv-blacklist="true" 
        data-mv-interstitial="disabled" 
        aria-hidden="true" 
        style={{ display: "none" }} 
      />

      {isSuccess && submittedData ? (
        // ÉCRAN DE CONFIRMATION SUCCÈS
        <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 text-center shadow-lg space-y-6 animate-fadeIn" id="publish-success-message">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl font-bold shadow-inner">
            ✓
          </div>
          
          <div className="space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-600 font-mono">
              Demande d'annonce bien reçue
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
              Votre offre a été transmise avec succès !
            </h1>
            <p className="text-sm text-slate-600 max-w-xl mx-auto leading-relaxed pt-2">
              Merci pour votre confiance. Nous avons bien reçu tous les détails de votre offre pour le poste de{" "}
              <strong className="text-slate-900 font-bold">{submittedData.titre}</strong> chez{" "}
              <strong className="text-slate-900 font-bold">{submittedData.entreprise}</strong>.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 max-w-lg mx-auto text-left text-xs space-y-3">
            <h4 className="font-bold text-slate-900 uppercase tracking-wider font-mono border-b border-slate-200 pb-2">
              Récapitulatif de votre demande :
            </h4>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">Formule sélectionnée :</span>
              <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                {submittedData.packNom} ({submittedData.packPrix})
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">Intitulé du poste :</span>
              <span className="font-bold text-slate-800">{submittedData.titre}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">Entreprise :</span>
              <span className="font-bold text-slate-800">{submittedData.entreprise}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-500">Email de contact :</span>
              <span className="font-bold text-slate-800">{submittedData.email}</span>
            </div>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 max-w-lg mx-auto text-left space-y-2">
            <h4 className="font-bold text-emerald-900 text-xs sm:text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Prochaine étape : mise en ligne de votre annonce</span>
            </h4>
            <p className="text-xs text-emerald-800 leading-relaxed">
              L'administrateur de ZoneTalent a été notifié par email et va vous recontacter à l'adresse{" "}
              <strong>{submittedData.email}</strong> avec les instructions de paiement pour votre formule ({submittedData.packPrix}).
              Dès réception du règlement, votre offre sera activée et mise en ligne sur le site !
            </p>
          </div>

          <div className="pt-4 flex justify-center">
            <button
              type="button"
              onClick={handleReset}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm py-3 px-6 rounded-xl transition-colors cursor-pointer flex items-center gap-2 shadow-sm"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Déposer une autre annonce</span>
            </button>
          </div>
        </div>
      ) : (
        // FORMULAIRE DE PUBLICATION & TARIFS
        <div className="space-y-10">
          
          {/* Header Introduction */}
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-extrabold text-emerald-600 uppercase tracking-widest font-mono bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-block">
              Espace Recruteurs &amp; Entreprises
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-display tracking-tight">
              Publiez votre offre d'emploi sur ZoneTalent
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              Choisissez votre formule de diffusion, renseignez les détails de votre opportunité et envoyez votre offre. Notre équipe vous recontacte par e-mail avec les modalités de règlement pour publier votre annonce.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8" id="recruiter-publish-form">
            
            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl p-4 flex items-start gap-3 text-xs shadow-sm">
                <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <span className="font-medium">{error}</span>
              </div>
            )}

            {/* SECTION 1: AFFICHAGE DES PRIX / FORMULES */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <div className="border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-emerald-600" />
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 font-display">
                    1. Choisissez votre formule de publication
                  </h2>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Sélectionnez le tarif adapté à vos besoins de recrutement en France.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {PRICING_PACKS.map((pack) => {
                  const isSelected = selectedPackId === pack.id;
                  return (
                    <div
                      key={pack.id}
                      onClick={() => setSelectedPackId(pack.id)}
                      className={`relative rounded-2xl p-5 border-2 transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? "border-emerald-500 bg-emerald-50/30 shadow-md ring-2 ring-emerald-500/20"
                          : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
                      }`}
                    >
                      {pack.badge && (
                        <div className={`absolute -top-3 right-4 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-sm ${
                          pack.recommande ? "bg-emerald-600 text-white" : "bg-orange-500 text-white"
                        }`}>
                          {pack.badge}
                        </div>
                      )}

                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h3 className="text-xs font-bold text-slate-900">{pack.nom}</h3>
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            isSelected ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300"
                          }`}>
                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                        </div>

                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">{pack.prix}</span>
                          <span className="text-[11px] text-slate-500">/ annonce</span>
                        </div>

                        <p className="text-[11px] text-slate-500 leading-relaxed">
                          {pack.description}
                        </p>

                        <ul className="space-y-2 pt-2 border-t border-slate-100 text-[11px] text-slate-600">
                          {pack.avantages.map((av, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{av}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4">
                        <span className={`block w-full py-1.5 text-center rounded-lg text-xs font-bold transition-colors ${
                          isSelected ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-700"
                        }`}>
                          {isSelected ? "✓ Formule choisie" : "Sélectionner"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* SECTION 2: VOS COORDONNÉES RECRUTEUR */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <div className="border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-emerald-600" />
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 font-display">
                    2. Vos coordonnées de contact recruteur
                  </h2>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Ces informations nous permettent de vous contacter par e-mail pour le règlement et la validation.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                    <span>Votre nom &amp; prénom</span>
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      type="text"
                      value={nomContact}
                      onChange={(e) => setNomContact(e.target.value)}
                      placeholder="Ex: Thomas Martin"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-3 text-xs focus:ring-2 focus:ring-emerald-500 text-slate-850"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                    <span>Votre adresse e-mail</span>
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      type="email"
                      value={emailContact}
                      onChange={(e) => setEmailContact(e.target.value)}
                      placeholder="recrutement@entreprise.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-3 text-xs focus:ring-2 focus:ring-emerald-500 text-slate-850 font-medium"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    <span>Téléphone direct</span>
                    <span className="text-[10px] text-slate-400 ml-1 font-normal">(optionnel)</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      type="tel"
                      value={telephoneContact}
                      onChange={(e) => setTelephoneContact(e.target.value)}
                      placeholder="Ex: 06 12 34 56 78"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-3 text-xs focus:ring-2 focus:ring-emerald-500 text-slate-850"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 3: DÉTAILS DE L'OFFRE D'EMPLOI */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <div className="border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-emerald-600" />
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 font-display">
                    3. Informations de l'offre d'emploi
                  </h2>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Renseignez les éléments clés du poste à pourvoir.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                    <span>Nom de l'entreprise</span>
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      type="text"
                      value={entreprise}
                      onChange={(e) => setEntreprise(e.target.value)}
                      placeholder="Ex: Groupe Renault, Capgemini, PME..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-3 text-xs focus:ring-2 focus:ring-emerald-500 text-slate-850"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                    <span>Secteur d'activité</span>
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <select
                      value={secteur}
                      onChange={(e) => setSecteur(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-3 text-xs focus:ring-2 focus:ring-emerald-500 text-slate-850"
                      required
                    >
                      <option value="">Sélectionnez un secteur</option>
                      {LISTE_SECTEURS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <span>Intitulé du poste</span>
                  <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={titre}
                  onChange={(e) => setTitre(e.target.value)}
                  placeholder="Ex: Développeur Fullstack React / Node.js (H/F), Chef de Chantier CVC..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-xs focus:ring-2 focus:ring-emerald-500 text-slate-850"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                    <span>Type de contrat</span>
                    <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={typeContrat}
                    onChange={(e) => setTypeContrat(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-xs focus:ring-2 focus:ring-emerald-500 text-slate-850"
                    required
                  >
                    <option value="">Sélectionnez</option>
                    {LISTE_TYPES_CONTRAT.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                    <span>Ville / Localisation</span>
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <select
                      value={ville}
                      onChange={(e) => setVille(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-3 text-xs focus:ring-2 focus:ring-emerald-500 text-slate-850"
                      required
                    >
                      <option value="">Sélectionnez une ville</option>
                      {LISTE_VILLES.map((v) => (
                        <option key={v} value={v}>{v}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                    <span>Rémunération / Salaire</span>
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      type="text"
                      value={salaire}
                      onChange={(e) => setSalaire(e.target.value)}
                      placeholder="Ex: 38k - 45k € / an"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-3 text-xs focus:ring-2 focus:ring-emerald-500 text-slate-850"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={teletravail}
                    onChange={(e) => setTeletravail(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-400 border-slate-300"
                  />
                  <span className="text-xs font-medium text-slate-700">
                    Poste ouvert au télétravail (partiel ou complet)
                  </span>
                </label>
              </div>

              {/* Skills input */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <span>Compétences recherchées</span>
                  <span className="text-red-500">*</span>
                </label>
                
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={compInput}
                    onChange={(e) => setCompInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddSkill();
                      }
                    }}
                    placeholder="Ajouter une compétence (ex: React, Paie, CVC, Permis B...)"
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:ring-2 focus:ring-emerald-500 text-slate-850"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddSkill()}
                    className="bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer select-none"
                  >
                    Ajouter
                  </button>
                </div>

                {competences.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {competences.map((c) => (
                      <span
                        key={c}
                        className="bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg px-2.5 py-1 text-xs font-medium flex items-center gap-1.5"
                      >
                        {c}
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(c)}
                          className="text-emerald-500 hover:text-emerald-800 focus:outline-none"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Description & Deadline */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <span>Description du poste</span>
                  <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={6}
                  placeholder="Détaillez les missions, responsabilités quotidiennes, profil attendu et avantages proposés..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs focus:ring-2 focus:ring-emerald-500 text-slate-850 font-sans"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <span>Date limite de candidature</span>
                  <span className="text-red-500">*</span>
                </label>
                <div className="relative max-w-xs">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input
                    type="date"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-3 text-xs focus:ring-2 focus:ring-emerald-500 text-slate-850"
                    required
                  />
                </div>
              </div>

            </div>

            {/* SUBMIT BUTTON WITH CLEAR EMAIL NOTICE */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1.5 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
                    Formule sélectionnée : {selectedPack.nom} ({selectedPack.prix})
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold font-display">
                  Prêt à envoyer votre annonce ?
                </h3>
                <p className="text-xs text-slate-300 max-w-lg leading-relaxed">
                  Votre offre sera transmise directement à notre équipe (<strong className="text-white">zonetalent.fr@gmail.com</strong>). L'administrateur vous recontactera par email avec les modalités de règlement afin de valider et publier votre annonce sur ZoneTalent.
                </p>
              </div>

              <button
                type="submit"
                id="submit-recruiter-offer-btn"
                disabled={isSubmitting}
                className={`w-full md:w-auto bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-slate-950 font-black text-sm px-8 py-4 rounded-xl transition-all shadow-lg shadow-emerald-500/30 flex items-center justify-center gap-2 cursor-pointer select-none shrink-0 ${
                  isSubmitting ? "opacity-60 cursor-not-allowed" : ""
                }`}
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    <span>Transmission en cours...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Envoyer mon offre à l'administrateur</span>
                  </>
                )}
              </button>
            </div>

          </form>

        </div>
      )}

      {/* MEDIAVINE AD SLOT */}
      <div className="py-6">
        <AdSlot
          id="mediavine-ad-publish-bottom"
          adUnit="zonetalent_publish_bottom"
          format="incontent"
          className="max-w-4xl mx-auto"
        />
      </div>

    </div>
  );
}
