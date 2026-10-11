import { useState, useEffect } from "react";
import { ShieldCheck, X } from "lucide-react";

export default function CookieBanner() {
  const [isRendered, setIsRendered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if the user has already made a selection
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) {
      // Show the banner if no choice found in localStorage after page stabilizes
      const timer = setTimeout(() => {
        setIsRendered(true);
        // Small delay to allow element mounting before applying CSS transition
        requestAnimationFrame(() => {
          setTimeout(() => setIsVisible(true), 50);
        });
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, []);

  const closeWithAnimation = (callback: () => void) => {
    setIsVisible(false);
    setTimeout(() => {
      setIsRendered(false);
      callback();
    }, 350);
  };

  const handleAcceptAll = () => {
    closeWithAnimation(() => {
      localStorage.setItem("cookie_consent", "accepted");
      if (typeof (window as any).gtag === "function") {
        (window as any).gtag("consent", "update", {
          ad_storage: "granted",
          ad_user_data: "granted",
          ad_personalization: "granted",
          analytics_storage: "granted"
        });
      }
      window.dispatchEvent(new CustomEvent("cookie_consent_updated", { detail: { consent: "accepted" } }));
    });
  };

  const handleRefuseAll = () => {
    closeWithAnimation(() => {
      localStorage.setItem("cookie_consent", "refused");
      if (typeof (window as any).gtag === "function") {
        (window as any).gtag("consent", "update", {
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
          analytics_storage: "denied"
        });
      }
      // Fallback publicitaire sans blocage : Journey bascule automatiquement en publicités contextuelles non-personnalisées
      window.dispatchEvent(new CustomEvent("cookie_consent_updated", { detail: { consent: "refused" } }));
    });
  };

  if (!isRendered) {
    return null;
  }

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 p-4 transition-all duration-350 ease-out transform ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0 pointer-events-none"
      }`}
      id="cookie-consent-container"
    >
      <div className="max-w-5xl mx-auto bg-white border border-slate-200 shadow-xl rounded-2xl p-5 md:p-6 flex flex-col md:flex-row items-center justify-between gap-5 relative">
        {/* Visual Icon & Copywriting */}
        <div className="flex items-start gap-4">
          <div className="bg-orange-100 text-orange-600 rounded-xl p-2.5 shrink-0 hidden sm:block">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="space-y-1 text-left">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">
              Respect de votre vie privée &amp; Cookies
            </h4>
            <p className="text-xs text-slate-700 leading-relaxed font-sans">
              ZoneTalent utilise des traceurs techniques indispensables et s'appuie sur la régie publicitaire partenaire <strong>Journey by Mediavine</strong> pour diffuser des annonces de qualité adaptées à votre recherche d'emploi. Notre politique exige votre consentement préalable pour l'activation des cookies publicitaires. Vous pouvez cliquer sur "Tout accepter" pour autoriser l'affichage publicitaire ciblé, ou sur "Refuser" pour continuer sans cookies de marketing. Consultez notre{" "}
              <a
                href="/politique-de-confidentialite"
                className="text-orange-700 hover:text-orange-900 font-bold underline transition-colors"
              >
                Politique de Confidentialité
              </a>{" "}
              et nos{" "}
              <a
                href="/mentions-legales"
                className="text-orange-700 hover:text-orange-900 font-bold underline transition-colors"
              >
                Mentions Légales
              </a>{" "}
              pour en savoir plus.
            </p>
          </div>
        </div>

        {/* Response CTA Action Buttons Row */}
        <div className="flex flex-row sm:flex-nowrap gap-2.5 w-full md:w-auto justify-end shrink-0">
          {/* Refuse button */}
          <button
            type="button"
            onClick={handleRefuseAll}
            className="flex-1 sm:flex-initial bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold py-3 px-5 rounded-xl transition-all cursor-pointer border border-slate-200 hover:border-slate-350 select-none text-center"
            id="cookie-btn-refuse"
          >
            Refuser
          </button>

          {/* Accept All button */}
          <button
            type="button"
            onClick={handleAcceptAll}
            className="flex-1 sm:flex-initial bg-orange-700 hover:bg-orange-800 active:bg-orange-900 text-white text-xs font-bold py-3 px-6 rounded-xl transition-all shadow-md cursor-pointer select-none text-center"
            id="cookie-btn-accept"
          >
            Tout accepter
          </button>
        </div>

        {/* Tiny optional absolute button */}
        <button
          onClick={handleRefuseAll}
          className="absolute top-2.5 right-2.5 text-slate-400 hover:text-slate-600 p-1 rounded-full text-xs transition-colors"
          aria-label="Fermer et refuser"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
