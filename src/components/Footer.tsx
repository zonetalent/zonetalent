import { useState, useEffect } from "react";
import { Briefcase, Mail, MapPin, Shield, HelpCircle, FileText, PlusCircle, Info, Linkedin, Twitter, BookOpen, Rss, Coins, Sparkles, Building2, MapPinHouse } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [lastUpdated, setLastUpdated] = useState({
    iso: "2026-10-21",
    label: "21 octobre 2026"
  });

  useEffect(() => {
    try {
      const now = new Date();
      const label = new Intl.DateTimeFormat("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric"
      }).format(now);
      const iso = now.toISOString().slice(0, 10);
      setLastUpdated({ iso, label });
    } catch {
      // Fallback preserves initial state
    }
  }, []);

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4 pr-0 lg:pr-4">
            <a href="/" className="flex items-center group/logo transition-all duration-300">
              <img 
                src="/images/logo.svg" 
                alt="ZoneTalent" 
                width="200"
                height="48"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  const fallback = document.getElementById("footer-logo-fallback");
                  if (fallback) fallback.classList.remove("hidden");
                }}
                className="h-12 sm:h-14 w-auto object-contain group-hover/logo:scale-103 transition-transform duration-300"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div id="footer-logo-fallback" className="hidden flex items-center space-x-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-500 flex items-center justify-center font-bold text-white text-lg shadow-md group-hover/logo:scale-105 transition-transform duration-200">
                  ZT
                </div>
                <span className="text-xl font-extrabold tracking-tight text-white font-sans">
                  Zone<span className="text-orange-500 font-semibold">Talent</span>
                </span>
              </div>
            </a>
            
            <p className="text-sm text-slate-400 leading-relaxed font-sans mt-2">
              Le portail de référence pour les offres d'emploi, de stage et d'alternance en France. Accédez gratuitement aux opportunités vérifiées dans les entreprises qui recrutent et préparez votre candidature avec nos outils interactifs.
            </p>
            
            <div className="space-y-3 pt-2">
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-xs">
                  <MapPin className="w-4 h-4 text-orange-500 shrink-0" />
                  <span>Paris, Lyon, Marseille, Bordeaux, Lille, Nantes & Télétravail</span>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                  <a href="mailto:zonetalent.fr@gmail.com" className="hover:text-white transition-colors duration-200">
                    zonetalent.fr@gmail.com
                  </a>
                </div>
              </div>

              {/* Social Channels Row */}
              <div className="pt-2 border-t border-slate-800/80 space-y-2">
                <span className="text-white text-[11px] font-bold uppercase tracking-wider font-display block font-sans">Réseaux Sociaux</span>
                <div className="flex items-center space-x-2.5 pt-1">
                  <a href="https://www.linkedin.com/company/zonetalent/" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 hover:bg-orange-500 hover:text-white rounded-xl transition-all duration-200 text-slate-400" aria-label="ZoneTalent sur LinkedIn">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href="https://x.com/zonetalentfr" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 hover:bg-orange-500 hover:text-white rounded-xl transition-all duration-200 text-slate-400" aria-label="ZoneTalent sur X">
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Col 2: Rechercher par Contrat & Outils Candidats */}
          <div className="space-y-6">
            <div>
              <h3 className="text-white text-xs font-bold uppercase tracking-wider mb-3 font-display">
                Types de Contrats
              </h3>
              <ul className="space-y-1 text-xs" id="footer-contract-links">
                <li>
                  <a href="/offres/cdi/" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                    <span className="mr-1.5 text-orange-500">⚡</span> Offres en CDI
                  </a>
                </li>
                <li>
                  <a href="/offres/cdd/" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                    <span className="mr-1.5 text-orange-500">⚡</span> Offres en CDD
                  </a>
                </li>
                <li>
                  <a href="/offres/stage/" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                    <span className="mr-1.5 text-orange-500">⚡</span> Offres de Stage
                  </a>
                </li>
                <li>
                  <a href="/offres/alternance/" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                    <span className="mr-1.5 text-orange-500">⚡</span> Offres en Alternance
                  </a>
                </li>
                <li>
                  <a href="/offres/freelance/" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                    <span className="mr-1.5 text-orange-500">⚡</span> Missions Freelance
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white text-xs font-bold uppercase tracking-wider mb-3 font-display">
                Outils Candidats
              </h3>
              <ul className="space-y-1 text-xs" id="footer-tools-links">
                <li>
                  <a href="/verificateur-cv-ats-gratuit/" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                    <FileText className="w-3.5 h-3.5 mr-1.5 text-orange-500 shrink-0" />
                    Testeur de CV ATS
                  </a>
                </li>
                <li>
                  <a href="/simulateur-salaire/" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                    <Coins className="w-3.5 h-3.5 mr-1.5 text-orange-500 shrink-0" />
                    Simulateur Brut / Net
                  </a>
                </li>
                <li>
                  <a href="/simulateur-entretien/" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                    <span className="mr-1.5 text-orange-500">🤝</span>
                    Simulateur Entretien
                  </a>
                </li>
                <li>
                  <a href="/generateur-lettre-motivation/" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                    <Sparkles className="w-3.5 h-3.5 mr-1.5 text-orange-500 shrink-0" />
                    Lettre de Motivation
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Col 3: Emploi par Grande Ville */}
          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-wider mb-3 font-display flex items-center gap-1.5">
              <MapPinHouse className="w-3.5 h-3.5 text-orange-500" />
              Par Ville
            </h3>
            <ul className="space-y-1 text-xs" id="footer-city-links">
              <li>
                <a href="/offres?ville=Paris" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                  Emploi à Paris
                </a>
              </li>
              <li>
                <a href="/offres?ville=Lyon" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                  Emploi à Lyon
                </a>
              </li>
              <li>
                <a href="/offres?ville=Marseille" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                  Emploi à Marseille
                </a>
              </li>
              <li>
                <a href="/offres?ville=Toulouse" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                  Emploi à Toulouse
                </a>
              </li>
              <li>
                <a href="/offres?ville=Bordeaux" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                  Emploi à Bordeaux
                </a>
              </li>
              <li>
                <a href="/offres?ville=Lille" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                  Emploi à Lille
                </a>
              </li>
              <li>
                <a href="/offres?ville=Nantes" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                  Emploi à Nantes
                </a>
              </li>
              <li>
                <a href="/offres?ville=Strasbourg" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                  Emploi à Strasbourg
                </a>
              </li>
              <li>
                <a href="/offres?ville=Montpellier" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                  Emploi à Montpellier
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Secteurs & Navigation */}
          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-wider mb-3 font-display flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-orange-500" />
              Secteurs & Support
            </h3>
            <ul className="space-y-1 text-xs" id="footer-sector-links">
              <li>
                <a href="/offres?secteur=Santé" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                  Santé & Soins Hospitaliers
                </a>
              </li>
              <li>
                <a href="/offres?secteur=Notariat" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                  Notariat & Professions Juridiques
                </a>
              </li>
              <li>
                <a href="/offres?secteur=Informatique" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                  Informatique & Ingénierie IT
                </a>
              </li>
              <li>
                <a href="/offres?secteur=BTP" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                  BTP & Travaux Publics
                </a>
              </li>
              <li>
                <a href="/offres?secteur=Finance" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center">
                  Finance, Audit & Comptabilité
                </a>
              </li>
              <li className="pt-2 border-t border-slate-800">
                <a href="/publier/" className="text-orange-400 font-semibold hover:text-orange-300 transition-colors py-1.5 min-h-[44px] flex items-center gap-1">
                  <PlusCircle className="w-3.5 h-3.5" /> Publier une annonce
                </a>
              </li>
              <li>
                <a href="/blog/" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5 text-orange-500" /> Conseils Carrière
                </a>
              </li>
              <li>
                <a href="/a-propos/" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 text-orange-500" /> À propos
                </a>
              </li>
              <li>
                <a href="/contact/" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-orange-500" /> Contact &amp; Aide
                </a>
              </li>
              <li>
                <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400 transition-colors duration-200 py-1.5 min-h-[44px] flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5 text-orange-500" /> Plan du site (XML)
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Legal Mentions, Authority Links and Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-300">
            <div className="flex items-center space-x-4">
              <span className="text-slate-300 font-semibold">Partenaires &amp; Ressources :</span>
              <a href="https://www.francetravail.fr" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400 transition-colors">
                France Travail
              </a>
              <span>•</span>
              <a href="https://www.service-public.fr" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400 transition-colors">
                Service-Public.fr
              </a>
              <span>•</span>
              <a href="https://travail-emploi.gouv.fr" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400 transition-colors">
                Ministère du Travail
              </a>
              <span>•</span>
              <a href="https://www.bourse-emplois.notaires.fr" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400 transition-colors">
                Notaires de France
              </a>
            </div>

            <div className="inline-flex items-center space-x-2 text-slate-200 text-xs bg-slate-800/90 px-3.5 py-1.5 rounded-full border border-slate-700 shadow-sm" aria-label={`Dernière mise à jour du site le ${lastUpdated.label}`}>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block" aria-hidden="true"></span>
              <span className="font-medium text-slate-200">Dernière mise à jour du site :</span>
              <time dateTime={lastUpdated.iso} className="text-white font-mono font-semibold">{lastUpdated.label}</time>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-800/60">
            <p className="text-xs text-slate-400 text-center sm:text-left">
              &copy; {currentYear} ZoneTalent.net. Tous droits réservés. Hébergé en France. Plateforme de recrutement innovante.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-xs text-slate-400">
              <a href="/mentions-legales/" className="hover:text-slate-300 transition-colors duration-150 flex items-center gap-1">
                <Shield className="w-3.5 h-3.5" /> Mentions Légales
              </a>
              <a href="/politique-de-confidentialite/" className="hover:text-slate-300 transition-colors duration-150 flex items-center gap-1">
                <FileText className="w-3.5 h-3.5" /> Politique de Confidentialité
              </a>
              <a href="/cgu/" className="hover:text-slate-300 transition-colors duration-150 flex items-center gap-1">
                <Shield className="w-3.5 h-3.5" /> CGU &amp; CGV
              </a>
              <a href="/admin" className="hover:text-slate-300 transition-colors duration-150 flex items-center gap-1 opacity-70 hover:opacity-100">
                <Shield className="w-3.5 h-3.5 text-orange-500" /> Espace Modération
              </a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
