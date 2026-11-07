import React, { useState, useEffect } from "react";
import { Shield, FileText, Info, HelpCircle, Mail, MapPin, Building, BookOpen, ChevronRight, UserCheck } from "lucide-react";
import AdSlot from "./AdSlot";

export type LegalTab = "about" | "privacy" | "legal" | "terms";

interface LegalViewProps {
  initialTab?: LegalTab;
}

export default function LegalView({ initialTab = "about" }: LegalViewProps) {
  const [activeTab, setActiveTab] = useState<LegalTab>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const tabs = [
    {
      id: "about" as LegalTab,
      label: "À Propos de Nous",
      icon: Info,
      description: "Notre histoire, notre mission et notre engagement.",
    },
    {
      id: "legal" as LegalTab,
      label: "Mentions Légales",
      icon: Building,
      description: "Éditeur du site, hébergement et informations juridiques.",
    },
    {
      id: "privacy" as LegalTab,
      label: "Politique de Confidentialité",
      icon: Shield,
      description: "Protection de vos données personnelles et conformité RGPD.",
    },
    {
      id: "terms" as LegalTab,
      label: "Conditions Générales d'Utilisation",
      icon: FileText,
      description: "Règles d'utilisation de nos services de recrutement.",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="legal-view-container">
      
      {/* Upper Descriptive Header Banner */}
      <div className="text-center md:text-left mb-10 pb-8 border-b border-slate-200">
        <span className="text-[10px] text-orange-500 font-extrabold uppercase tracking-widest font-mono">
          Espace Réglementaire &amp; Informations
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-display mt-2">
          Cadre Légal &amp; Qui Sommes-Nous ?
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-3xl mt-2 leading-relaxed">
          Bienvenue sur le portail d'information de ZoneTalent.net. Retrouvez ici nos engagements en matière de transparence, de respect de la vie privée (RGPD), d'éthique et de rigueur réglementaire.
        </p>
      </div>

      {/* MEDIAVINE AD SLOT: LEGAL TOP LEADERBOARD */}
      <div className="py-2 mb-6">
        <AdSlot
          id="mediavine-ad-legal-top"
          adUnit="zonetalent_legal_top"
          format="leaderboard"
          className="max-w-4xl mx-auto"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
        
        {/* Left Interactive Tab Sidebar Selector */}
        <aside className="md:col-span-4 space-y-3 sidebar-content" id="legal-sidebar">
          <div className="bg-white border border-slate-150 p-4 rounded-2xl shadow-sm space-y-1.5 md:sticky md:top-24">
            <span className="block text-[10px] text-slate-400 font-extrabold tracking-wider uppercase font-mono px-3 mb-2">
              Sommaire
            </span>
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    // Update path nicely to allow clean copy-pastable URLs
                    const urlMap: Record<LegalTab, string> = {
                      about: "/a-propos",
                      privacy: "/politique-de-confidentialite",
                      legal: "/mentions-legales",
                      terms: "/cgu"
                    };
                    window.history.pushState(null, "", urlMap[tab.id]);
                  }}
                  className={`w-full flex items-center p-3 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-orange-500 text-white shadow-md shadow-orange-500/10 font-medium scale-[1.02]"
                      : "bg-slate-55/40 hover:bg-slate-50 text-slate-700 hover:text-slate-900"
                  }`}
                  id={`legal-tab-btn-${tab.id}`}
                >
                  <div className={`p-1.5 rounded-lg mr-3 ${isActive ? "bg-orange-600 text-white" : "bg-slate-100 text-slate-600"}`}>
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div className="flex-grow min-w-0">
                    <span className="block text-xs font-bold leading-tight truncate">{tab.label}</span>
                    <span className={`block text-[10px] truncate ${isActive ? "text-orange-100" : "text-slate-400"}`}>
                      {tab.description}
                    </span>
                  </div>
                  <ChevronRight className={`w-4 h-4 ml-1 flex-shrink-0 ${isActive ? "text-white opacity-80" : "text-slate-350"}`} />
                </button>
              );
            })}

            <div className="pt-4 mt-4 border-t border-slate-100 px-3">
              <span className="block text-[10px] text-slate-400 font-bold uppercase font-mono">
                Besoin d'aide ?
              </span>
              <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                Notre assistance est à votre disposition pour toute demande de retrait de données ou question de conformité.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs text-orange-500 hover:text-orange-600 font-bold mt-2.5 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" /> Érire au support
              </a>
            </div>
          </div>
        </aside>

        {/* Right Active View Sheet */}
        <article className="md:col-span-8 entry-content main-content" id="legal-article">
          <div className="bg-white border border-slate-150 p-6 sm:p-10 rounded-3xl shadow-sm min-h-[450px]">
            
            {/* TAB 1: ABOUT US */}
            {activeTab === "about" && (
              <div className="space-y-6 animate-fadeIn" id="about-tab-content">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center font-bold">
                    <Info className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 font-display">
                      À Propos de ZoneTalent.net
                    </h2>
                    <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase font-bold">
                      Qui sommes-nous • Notre Vision du Recrutement
                    </p>
                  </div>
                </div>

                <div className="text-slate-650 text-xs sm:text-sm space-y-4 font-sans leading-relaxed">
                  <p>
                    Fondée en France, <strong>ZoneTalent.net</strong> est née d'un constat simple : la recherche d'emploi et le recrutement de talents peuvent être grandement simplifiés grâce à une interface épurée, performante et dénuée de fioritures publicitaires ou de processus interminables.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
                    <div className="p-4 bg-orange-50/60 rounded-2xl border border-orange-100 space-y-1.5 home-perks-card">
                      <span className="text-lg">🎯</span>
                      <h4 className="font-bold text-xs text-slate-800">Mission Candidats</h4>
                      <p className="text-[11px] text-slate-500">
                        Proposer un accès instantané et structuré aux d'opportunités d'emploi d'avenir en France (CDI, CDD, Stages et Contrats d'Alternance), sans inscription obligatoire.
                      </p>
                    </div>
                    <div className="p-4 bg-orange-50/60 rounded-2xl border border-orange-100 space-y-1.5 home-perks-card">
                      <span className="text-lg">👩‍💻</span>
                      <h4 className="font-bold text-xs text-slate-800">Mission Recruteurs</h4>
                      <p className="text-[11px] text-slate-500">
                        Permettre aux employeurs, des grands groupes du CAC 40 aux startups innovantes, de diffuser des opportunités qualifiées et de cibler les candidats idéaux.
                      </p>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-slate-800 font-display pt-2">Nos valeurs fondamentales</h3>
                  <ul className="space-y-3 pl-1">
                    <li className="flex items-start gap-2.5">
                      <span className="p-0.5 mt-1 bg-orange-100 text-orange-600 rounded-full text-xs">✓</span>
                      <div>
                        <strong>Neutralité et Transparence:</strong> Aucune offre sponsorisée abusivement ou message trompeur. Toutes les informations contractuelles et salariales sont affichées dans la plus grande clarté.
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="p-0.5 mt-1 bg-orange-100 text-orange-600 rounded-full text-xs">✓</span>
                      <div>
                        <strong>Confidentialité des Données:</strong> En adéquation avec le RGPD européen, nous ne revendons aucune donnée. Vos CVs, messages de support et coordonnées restent confidentiels.
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="p-0.5 mt-1 bg-orange-100 text-orange-600 rounded-full text-xs">✓</span>
                      <div>
                        <strong>Excellence Technique:</strong> Notre plateforme s'appuie sur un code optimisé, un chargement ultra-rapide et l'optimisation Schema.org pour une indexation d'annonces de classe mondiale.
                      </div>
                    </li>
                  </ul>

                  <div className="bg-slate-50 border border-slate-100 p-4.5 rounded-2xl space-y-2 mt-6">
                    <h4 className="font-bold text-slate-800 text-xs flex items-center gap-1">
                      <UserCheck className="w-4 h-4 text-orange-500" /> Une plateforme humaine ancrée en France
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      L'équipe de ZoneTalent.net collabore quotidiennement avec les directions des ressources humaines régionales afin de maintenir une base d'opportunités d'embauche d'une pertinence constante. Pour toute idée de partenariat, notre équipe commerciale est joignable directement au standard de support.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: LEGAL NOTICE */}
            {activeTab === "legal" && (
              <div className="space-y-6 animate-fadeIn" id="legal-tab-content">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center font-bold">
                    <Building className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 font-display">
                      Mentions Légales
                    </h2>
                    <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase font-bold">
                      Conformément à la Loi pour la Confiance dans l'Économie Numérique (LCEN) n° 2004-575 du 21 juin 2004
                    </p>
                  </div>
                </div>

                <div className="text-slate-650 text-xs sm:text-sm space-y-4 font-sans leading-relaxed">
                  <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600">1. Éditeur de la plateforme</h3>
                  <p>
                    Le site internet <strong>ZoneTalent.net</strong> est édité par la société : <br />
                    <strong>ZoneTalent France</strong> <br />
                    <strong>Adresse postale :</strong> 45 Rue de Courcelles, 75008 Paris, France <br />
                    <strong>Numéro de téléphone :</strong> +33 (0)1 84 60 56 50 <br />
                    <strong>Adresse Email :</strong> zonetalent.fr@gmail.com <br />
                    <strong>Numéro SIRET / SIREN :</strong> 847 902 110 R.C.S. Paris <br />
                    <strong>Directeur de la publication :</strong> Le Directeur de ZoneTalent France
                  </p>

                  <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600 pt-2">2. Hébergeur du site</h3>
                  <p>
                    Ce site internet est hébergé en conformité avec la réglementation par : <br />
                    <strong>Nom de l'hébergeur :</strong> Google Cloud Platform / Firebase Hosting <br />
                    <strong>Adresse postale :</strong> Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irlande <br />
                    <strong>Numéro de téléphone :</strong> +353 1 436 1000
                  </p>

                  <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600 pt-2">3. Propriété intellectuelle</h3>
                  <p>
                    L'intégralité du contenu présent ou rendu disponible à travers la plateforme ZoneTalent (notamment les marques, chartes graphiques, logos, textes, structures, scripts, codes sources et designs d'interfaces) est protégée au titre de la législation française et internationale sur la propriété intellectuelle. Toute reproduction, représentation, diffusion, distribution, copie ou exploitation totale ou partielle du site sans l'autorisation expresse et écrite préalable de l'éditeur est strictement interdite et peut constituer un délit de contrefaçon.
                  </p>

                  <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600 pt-2">4. Limitation de responsabilité sur les offres</h3>
                  <p>
                    La plateforme <strong>ZoneTalent</strong> est un espace d'annonces de recrutement mettant en relation des employeurs et des candidats en France. Bien que l'éditeur fournisse ses meilleurs efforts pour vérifier la pertinence et la qualité des annonces d'emploi, de stages et d'alternances publiées sur la plateforme, il ne peut être tenu responsable du contenu rédactionnel des offres, de l'exactitude des informations transmises par les recruteurs (salaire, descriptif de poste, compétences, etc.), des curriculum vitae fournis par les candidats, ni de l'issue du processus d'embauche. Chaque partie est responsable de la vérification de son contractant et de l'authenticité des opportunités d'emploi présentées.
                  </p>

                  <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600 pt-2">5. Contact Juridique</h3>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-[11px] leading-relaxed space-y-1">
                    <p><strong>Liaison réglementaire :</strong> zonetalent.fr@gmail.com ou via le formulaire de contact standard</p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: PRIVACY POLICY */}
            {activeTab === "privacy" && (
              <div className="space-y-6 animate-fadeIn" id="privacy-tab-content">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center font-bold">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 font-display">
                      Politique de Confidentialité (RGPD)
                    </h2>
                    <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase font-bold">
                      Mise en conformité RGPD &amp; Journey by Mediavine • En vigueur en France et EEE
                    </p>
                  </div>
                </div>

                <div className="text-slate-650 text-xs sm:text-sm space-y-4 font-sans leading-relaxed">
                  <p>
                    Chez <strong>ZoneTalent.net</strong>, nous accordons une importance primordiale à la protection de la vie privée et à la sécurité des données personnelles conformément au Règlement Général sur la Protection des Données (RGPD n° 2016/679).
                  </p>

                  <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600 pt-2">1. Responsable du traitement des données</h3>
                  <p>
                    Le traitement des informations nominatives collectées sur la plateforme est placé sous la responsabilité de : <br />
                    <strong>Responsable du Traitement :</strong> Le Délégué à la Protection des Données (DPO), ZoneTalent France, contact: zonetalent.fr@gmail.com
                  </p>

                  <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600 pt-2">2. Données collectées, Finalités et Bases Légales</h3>
                  <p>
                    Nous collectons et traitons les catégories de données personnelles suivantes pour des finalités bien distinctes :
                  </p>
                  <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-bold font-mono text-[10px]">
                          <th className="p-3 border-r border-slate-200">Données collectées</th>
                          <th className="p-3 border-r border-slate-200">Finalité de traitement</th>
                          <th className="p-3">Base Légale</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-slate-150">
                          <td className="p-3 border-r border-slate-200 font-medium"><strong>Données de candidature</strong> (Nom, prénom, email, CV, lettre de motivation facultative)</td>
                          <td className="p-3 border-r border-slate-200">Transmission directe aux employeurs recruteurs pour postuler aux offres disponibles en ligne.</td>
                          <td className="p-3 font-mono text-[10px]">Consentement explicite du candidat (soumission volontaire) / Mesures précontractuelles.</td>
                        </tr>
                        <tr className="border-b border-slate-150">
                          <td className="p-3 border-r border-slate-200 font-medium"><strong>Données de création de compte utilisateur</strong> (Email, mot de passe hashé)</td>
                          <td className="p-3 border-r border-slate-200">Identification, sécurisation de l'accès au compte et gestion administrative de la publication des offres.</td>
                          <td className="p-3 font-mono text-[10px]">Exécution d'un contrat de service (CGU).</td>
                        </tr>
                        <tr className="border-b border-slate-150">
                          <td className="p-3 border-r border-slate-200 font-medium"><strong>Données de navigation</strong> (Adresse IP, cookies de mesure d'audience, pages visitées)</td>
                          <td className="p-3 border-r border-slate-200">Statistiques techniques anonymisées, optimisation de l'affichage de notre catalogue d'emploi et de la vitesse de visite.</td>
                          <td className="p-3 font-mono text-[10px]">Intérêt légitime de l'éditeur (sécurité) / Consentement pour les statistiques.</td>
                        </tr>
                        <tr>
                          <td className="p-3 border-r border-slate-200 font-medium"><strong>Cookies Journey by Mediavine</strong> (Cookies et traceurs publicitaires tiers)</td>
                          <td className="p-3 border-r border-slate-200">Diffusion d'annonces publicitaires adaptées aux technologies et intérêts de l'utilisateur via la régie Mediavine et ses partenaires programmatiques.</td>
                          <td className="p-3 font-mono text-[10px]">Consentement explicite requis via la bannière de cookie conforme au cadre IAB TCF v2.2.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600 pt-2">3. Durée de conservation des données</h3>
                  <p>
                    Les données de candidature et de profil de contact sont conservées pour une durée de 2 ans maximum après le dernier échange ou démarche active de l'utilisateur. Les comptes inactifs sont quant à eux purgés automatiquement après 3 ans d'inactivité. Les cookies techniques et les cookies publicitaires tiers (Journey by Mediavine) ont une durée d'expiration maximale conforme aux directives de la CNIL (13 mois maximum).
                  </p>

                  <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600 pt-2">4. Droits des utilisateurs</h3>
                  <p>
                    Conformément aux directives de la loi Informatique et Libertés et du RGPD, vous disposez des droits suivants concernant l'usage de vos données personnelles :
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-slate-550 text-xs">
                    <li><strong>Droit d'accès :</strong> Obtenir confirmation que vos données font l'objet d'un traitement ainsi qu'une copie gratuite de ces informations.</li>
                    <li><strong>Droit de rectification :</strong> Corriger vos données erronées, obsolètes ou incomplètes sous de courts délais.</li>
                    <li><strong>Droit d'effacement ("droit à l'oubli") :</strong> Supprimer l'intégralité de vos comptes ou dépôts de candidatures.</li>
                    <li><strong>Droit à la limitation du traitement :</strong> Geler temporairement l'exploitation de vos informations d'identification.</li>
                    <li><strong>Droit à la portabilité :</strong> Recevoir vos données de candidatures dans un format structuré et standard (ex: JSON ou CSV).</li>
                    <li><strong>Droit d'opposition :</strong> Refuser le traitement d'une information nominative pour un motif légitime ou pour la publicité ciblée.</li>
                  </ul>

                  <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600 pt-2">5. Comment exercer ses droits ?</h3>
                  <p>
                    Pour toute question relative à l'usage de vos données personnelles ou pour initier le retrait de vos curriculums vitae, vous pouvez joindre à tout moment notre Délégué à la Protection des Données par email à cette adresse de liaison : <br />
                    <strong>Email DPO réglementaire :</strong> zonetalent.fr@gmail.com
                  </p>

                  <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600 pt-2">6. Utilisation des cookies et de la régie publicitaire Journey by Mediavine</h3>
                  <p>
                    ZoneTalent fait appel à la solution publicitaire <strong>Journey by Mediavine</strong> (Mediavine Inc.) pour financer le maintien d'un catalogue d'emploi souverain et gratuit en France. À ce titre, Mediavine et ses partenaires publicitaires certifiés utilisent des cookies et traceurs tiers pour diffuser des annonces publicitaires optimisées et pertinentes selon votre navigation. Vous pouvez révoquer ou exprimer vos préférences publicitaires à tout moment à l'aide de notre bannière de choix de cookies. Si les cookies sont refusés, aucun ciblage publicitaire intrusif ne sera initié.
                  </p>

                  <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-605 pt-2">7. Transferts de données hors Union Européenne</h3>
                  <p>
                    Pour l'exploitation des métriques analytiques anonymisées et la diffusion d'annonces par Journey by Mediavine, certaines requêtes de routage réseau peuvent être transférées vers des hébergements gérés par Mediavine Inc. aux États-Unis. Ces transferts de données bénéficient de clauses contractuelles types et de garanties de protection robustes validées dans le cadre du Data Privacy Framework UE-États-Unis.
                  </p>

                  <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600 pt-2">8. Réclamation auprès de la CNIL</h3>
                  <p>
                    Si vous estimez, après nous avoir contactés, que vos droits RGPD ne sont pas pleinement respectés par nos services ou notre infrastructure, vous disposez du droit d'introduire une réclamation en ligne auprès de l'autorité réglementaire française compétente : <br />
                    <strong>Commission Nationale de l’Informatique et des Libertés (CNIL)</strong>, adresse postale : 3 Place de Fontenoy, TSA 80715, 75334 Paris Cedex 07 (site officiel : <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-orange-700 hover:underline">www.cnil.fr</a>).
                  </p>
                </div>
              </div>
            )}

            {/* TAB 4: TERMS OF USE (CGU) */}
            {activeTab === "terms" && (
              <div className="space-y-6 animate-fadeIn" id="terms-tab-content">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center font-bold">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 font-display">
                      Conditions Générales d'Utilisation (CGU / CGV)
                    </h2>
                    <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase font-bold">
                      Applicables de plein droit à tout internaute navigant sur ZoneTalent.net
                    </p>
                  </div>
                </div>

                <div className="text-slate-650 text-xs sm:text-sm space-y-4 font-sans leading-relaxed">
                  <p>
                    Les présentes Conditions Générales d’Utilisation déterminent les règles d’accès au portail ZoneTalent.net et d’utilisation de l'intégralité du catalogue d'offres de recrutement.
                  </p>

                  <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600 pt-2">1. Acceptation des CGU</h3>
                  <p>
                    La simple navigation sur le site internet présuppose l'acceptation sans réserve aucune de nos présentes conditions. En cas de désaccord, nous invitons le visiteur à quitter le service.
                  </p>

                  <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600 pt-2">2. Publication d'offre d'emploi</h3>
                  <p>
                    Les recruteurs s'engagent formellement à ne publier que des opportunités réelles de recrutement rédigées avec rigueur et conformes au droit de travail en vigueur en France :
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-[11px] sm:text-xs text-slate-550">
                    <li>Pas de discrimination de genre, d'origine géographique, religieuse, d'âge ou d'état de santé.</li>
                    <li>Renseigner un tarif brut indicatif (mensuel ou annuel) en devises Euro correct.</li>
                    <li>Ne pas lister de liens malveillants ou de redirections vers des services payants tiers de revente de bases de contacts.</li>
                  </ul>
                  <p>
                    Le non-respect de ces critères donnera lieu à une suppression unilatérale et immédiate de l’annonce publiée sans indemnisation possible.
                  </p>

                  <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600 pt-2">3. Processus de mise en relation</h3>
                  <p>
                    ZoneTalent.net met à disposition un catalogue d'annonces de recrutement et n'intervient pas en tant que partie contractante dans le cadre des signatures de contrats d'embauche conclus à la suite des entretiens. Nous ne pouvons en conséquence être tenus responsables quant à l'exactitude des affirmations posées par l'employeur dans l'annonce ou par le candidat dans son curriculum vitae.
                  </p>

                  <h3 className="text-sm font-bold text-slate-850 uppercase tracking-wide font-mono text-orange-600 pt-2">4. Droit applicable</h3>
                  <p>
                    Les présentes conditions de services sont régies de plein droit par la législation française. En cas de contestation ou de litige persistant ne pouvant trouver de dénouement amiable, les tribunaux compétents de la ville de Paris seront seuls habilités à y statuer.
                  </p>
                </div>
              </div>
            )}

          </div>
        </article>

      </div>

      {/* MEDIAVINE AD SLOT: LEGAL BOTTOM LEADERBOARD */}
      <div className="max-w-4xl mx-auto pt-8">
        <AdSlot
          id="mediavine-ad-legal-bottom"
          adUnit="zonetalent_legal_bottom"
          format="leaderboard"
          className="w-full"
        />
      </div>

    </div>
  );
}
