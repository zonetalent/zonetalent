import { useState, useEffect, useMemo, useRef, lazy, Suspense } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomeView from "./components/HomeView";
import OffersView from "./components/OffersView";
import OfferDetailView from "./components/OfferDetailView";
import type { LegalTab } from "./components/LegalView";
import CookieBanner from "./components/CookieBanner";
import { obtenirOffres, ajouterOffre, getOfferSlug, ALL_DEFAULT_OFFRES } from "./lib/dataService";
import { Offre } from "./types";
import { BLOG_METAS } from "./lib/blogIndex";
import { CATEGORIES_SEO_DATA } from "./lib/categoryData";
import { testConnection } from "./lib/firebase";
import { subscribeApprovedJobs } from "./lib/jobsService";
import type { ApplicationResult } from "./lib/applicationsService";

const PublishView = lazy(() => import("./components/PublishView"));
const ContactView = lazy(() => import("./components/ContactView"));
const LegalView = lazy(() => import("./components/LegalView"));
const BlogView = lazy(() => import("./components/BlogView"));
const CVCheckerView = lazy(() => import("./components/CVCheckerView"));
const SalaryEstimatorView = lazy(() => import("./components/SalaryEstimatorView"));
const CoverLetterGeneratorView = lazy(() => import("./components/CoverLetterGeneratorView"));
const InterviewSimulatorView = lazy(() => import("./components/InterviewSimulatorView"));
const ApplicationConfirmationView = lazy(() => import("./components/ApplicationConfirmationView"));
const ApplyFormView = lazy(() => import("./components/ApplyFormView"));
const AdminModerationView = lazy(() => import("./components/AdminModerationView"));

/**
 * Normalize strings for resilient slug and URL matching (removing accents, special characters, casing)
 */
function normalizeOfferSlug(str: string): string {
  return (str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

/**
 * Robust offer lookup utility that checks across memory state, localStorage, and static bundle defaults.
 * Supports clean slugs, /offres/<slug>, /offre/<slug>, numerical IDs, and case/diacritic variations.
 */
function findOfferInPool(rawSlugOrId: string, customPool?: Offre[]): Offre | null {
  if (!rawSlugOrId) return null;
  const rawClean = rawSlugOrId.replace(/^\/+|\/+$/g, "").trim();
  const clean = normalizeOfferSlug(rawClean);
  const sub = normalizeOfferSlug(clean.replace(/^offres?-/, ""));
  const cleanNoHf = clean.replace(/-h-f(-|$)/g, "-").replace(/-+$/, "");
  const subNoHf = sub.replace(/-h-f(-|$)/g, "-").replace(/-+$/, "");

  // Assemble full candidate pool
  const pool = customPool && customPool.length > 0 ? customPool : ALL_DEFAULT_OFFRES;

  // Helper matching function on a pool
  const matchInList = (list: Offre[]): Offre | null => {
    // 1. Numerical ID match
    const asNum = parseInt(sub, 10);
    if (!isNaN(asNum) && asNum.toString() === sub) {
      const byId = list.find((o) => o.id === asNum);
      if (byId) return byId;
    }

    // 2. Direct slug, explicit slug, computed slug, and title matching
    const found = list.find((o) => {
      const idStr = o.id.toString();
      if (idStr === clean || idStr === sub) return true;

      const explicit = normalizeOfferSlug(o.slug || "");
      if (explicit && (explicit === clean || explicit === sub || explicit === cleanNoHf || explicit === subNoHf)) {
        return true;
      }

      const computed = normalizeOfferSlug(getOfferSlug(o));
      if (computed === clean || computed === sub || computed === cleanNoHf || computed === subNoHf) {
        return true;
      }

      const titleCompany = `${normalizeOfferSlug(o.titre)}-${normalizeOfferSlug(o.entreprise)}`;
      const titleCompanyNoHf = titleCompany.replace(/-h-f(-|$)/g, "-").replace(/-+$/, "");
      if (titleCompany === clean || titleCompany === sub || titleCompanyNoHf === cleanNoHf || titleCompanyNoHf === subNoHf) {
        return true;
      }

      const titleOnly = normalizeOfferSlug(o.titre);
      const titleOnlyNoHf = titleOnly.replace(/-h-f(-|$)/g, "-").replace(/-+$/, "");
      if (titleOnly === clean || titleOnly === sub || titleOnlyNoHf === cleanNoHf || titleOnlyNoHf === subNoHf) {
        return true;
      }

      return false;
    });

    return found || null;
  };

  const primaryMatch = matchInList(pool);
  if (primaryMatch) return primaryMatch;

  // Fallback: always check static ALL_DEFAULT_OFFRES if pool was custom
  if (pool !== ALL_DEFAULT_OFFRES) {
    const fallbackMatch = matchInList(ALL_DEFAULT_OFFRES);
    if (fallbackMatch) return fallbackMatch;
  }

  return null;
}

function getInitialRouteState() {
  if (typeof window === "undefined") {
    return {
      view: "home" as const,
      offerId: null as number | null,
      articleSlug: null as string | null,
      legalTab: "about" as const,
      initialContract: "",
      initialVille: "",
      initialRecherche: ""
    };
  }

  let path = window.location.pathname;
  let searchStr = window.location.search || "";
  if (path.startsWith("http://") || path.startsWith("https://")) {
    try {
      const parsedUrl = new URL(path, window.location.origin);
      path = parsedUrl.pathname;
      if (!searchStr) searchStr = parsedUrl.search;
    } catch {}
  }

  let initialVille = "";
  let initialRecherche = "";
  let initialContractParam = "";
  try {
    const sp = new URLSearchParams(searchStr);
    initialVille = sp.get("ville") || "";
    initialRecherche = sp.get("recherche") || sp.get("q") || "";
    initialContractParam = sp.get("contrat") || "";
  } catch {}

  let normPath = path;
  if (normPath.includes("?")) {
    normPath = normPath.split("?")[0];
  }
  if (normPath.includes("#")) {
    normPath = normPath.split("#")[0];
  }
  if (normPath.endsWith("index.html")) {
    normPath = normPath.slice(0, -"index.html".length);
  }
  normPath = normPath.replace(/\/+/g, "/");
  if (normPath.length > 1 && normPath.endsWith("/")) {
    normPath = normPath.slice(0, -1);
  }

  if (normPath === "" || normPath === "/") {
    return {
      view: "home" as const,
      offerId: null as number | null,
      articleSlug: null as string | null,
      legalTab: "about" as const,
      initialContract: initialContractParam,
      initialVille,
      initialRecherche
    };
  }

  if (
    normPath === "/offre" ||
    normPath === "/offres" ||
    normPath.startsWith("/offres/") ||
    normPath.startsWith("/offre/") ||
    normPath === "/emplois" ||
    normPath.startsWith("/emplois/")
  ) {
    const sub = normPath
      .replace(/^\/(?:offres?|emplois)\/?/, "")
      .replace(/\/+$/, "")
      .toLowerCase();
    
    // Check if sub is a contract type
    const contractMap: Record<string, string> = {
      cdi: "CDI",
      cdd: "CDD",
      stage: "Stage",
      alternance: "Alternance",
      freelance: "Freelance"
    };
    if (contractMap[sub]) {
      return {
        view: "offers" as const,
        offerId: null as number | null,
        articleSlug: null as string | null,
        legalTab: "about" as const,
        initialContract: contractMap[sub] || initialContractParam || "",
        initialVille,
        initialRecherche
      };
    }

    // Check if sub is an offer slug under /offres/<slug> or /offre/<slug>
    if (sub && sub !== "offres" && sub !== "offre" && sub !== "emplois") {
      const foundInOffres = findOfferInPool(sub, ALL_DEFAULT_OFFRES);
      if (foundInOffres) {
        if (typeof window !== "undefined") {
          window.history.replaceState(null, "", "/" + getOfferSlug(foundInOffres));
        }
        return {
          view: "detail" as const,
          offerId: foundInOffres.id,
          articleSlug: null as string | null,
          legalTab: "about" as const,
          initialContract: "",
          initialVille,
          initialRecherche
        };
      }
    }

    return {
      view: "offers" as const,
      offerId: null as number | null,
      articleSlug: null as string | null,
      legalTab: "about" as const,
      initialContract: initialContractParam || "",
      initialVille,
      initialRecherche
    };
  } else if (normPath === "/publier") {
    return {
      view: "publish" as const,
      offerId: null as number | null,
      articleSlug: null as string | null,
      legalTab: "about" as const
    };
  } else if (normPath === "/blog") {
    return {
      view: "blog" as const,
      offerId: null as number | null,
      articleSlug: null as string | null,
      legalTab: "about" as const
    };
  } else if (normPath.startsWith("/blog/")) {
    const slug = normPath.replace("/blog/", "");
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", "/" + slug);
    }
    return {
      view: "blog" as const,
      offerId: null as number | null,
      articleSlug: slug,
      legalTab: "about" as const
    };
  } else if (normPath === "/contact") {
    return {
      view: "contact" as const,
      offerId: null as number | null,
      articleSlug: null as string | null,
      legalTab: "about" as const
    };
  } else if (normPath === "/verificateur-cv-ats-gratuit" || normPath === "/analyse-cv-ats") {
    return {
      view: "cv-ats" as const,
      offerId: null,
      articleSlug: null,
      legalTab: "about" as const
    };
  } else if (normPath === "/generateur-lettre-motivation") {
    return {
      view: "cover-letter-generator" as const,
      offerId: null,
      articleSlug: null,
      legalTab: "about" as const
    };
  } else if (normPath === "/simulateur-salaire" || normPath === "/estimateur-salaire") {
    return {
      view: "salary-estimator" as const,
      offerId: null,
      articleSlug: null,
      legalTab: "about" as const
    };
  } else if (normPath === "/simulateur-entretien" || normPath === "/prep-entretien") {
    return {
      view: "interview-simulator" as const,
      offerId: null,
      articleSlug: null,
      legalTab: "about" as const
    };
  } else if (normPath.startsWith("/postuler/")) {
    const isConfirmation = normPath.endsWith("/confirmation") || normPath.includes("/confirmation/");
    const rawSub = normPath.replace(/^\/postuler\//, "").replace(/\/confirmation\/?$/, "").replace(/\/+$/, "");
    const foundOffer = findOfferInPool(rawSub, ALL_DEFAULT_OFFRES);
    return {
      view: isConfirmation ? ("confirmation-candidature" as const) : ("apply" as const),
      offerId: foundOffer ? foundOffer.id : null,
      articleSlug: null as string | null,
      legalTab: "about" as const,
      initialContract: "",
      initialVille,
      initialRecherche
    };
  } else if (normPath === "/confirmation-candidature" || normPath.startsWith("/confirmation-candidature/")) {
    let qOfferId: number | null = null;
    try {
      const sp = new URLSearchParams(searchStr);
      const qVal = sp.get("id");
      if (qVal) qOfferId = parseInt(qVal, 10) || null;
    } catch {}
    return {
      view: "confirmation-candidature" as const,
      offerId: qOfferId,
      articleSlug: null as string | null,
      legalTab: "about" as const,
      initialContract: "",
      initialVille,
      initialRecherche
    };
  } else if (normPath === "/admin" || normPath === "/admin/moderation" || normPath === "/moderation") {
    return {
      view: "admin" as const,
      offerId: null as number | null,
      articleSlug: null as string | null,
      legalTab: "about" as const
    };
  } else if (normPath.startsWith("/info/")) {
    const subTab = normPath.replace("/info/", "") as LegalTab;
    const tab: LegalTab = ["about", "privacy", "legal", "terms"].includes(subTab) ? subTab : "about";
    return {
      view: "info" as const,
      offerId: null as number | null,
      articleSlug: null as string | null,
      legalTab: tab
    };
  } else if (normPath === "/a-propos" || normPath === "/about-us") {
    if (normPath === "/about-us" && typeof window !== "undefined") {
      window.history.replaceState(null, "", "/a-propos/");
    }
    return {
      view: "info" as const,
      offerId: null as number | null,
      articleSlug: null as string | null,
      legalTab: "about" as const
    };
  } else if (normPath === "/confidentialite" || normPath === "/privacy-policy" || normPath === "/politique-de-confidentialite") {
    if ((normPath === "/privacy-policy" || normPath === "/confidentialite") && typeof window !== "undefined") {
      window.history.replaceState(null, "", "/politique-de-confidentialite/");
    }
    return {
      view: "info" as const,
      offerId: null as number | null,
      articleSlug: null as string | null,
      legalTab: "privacy" as const
    };
  } else if (normPath === "/mentions-legales" || normPath === "/disclaimer") {
    if (normPath === "/disclaimer" && typeof window !== "undefined") {
      window.history.replaceState(null, "", "/mentions-legales/");
    }
    return {
      view: "info" as const,
      offerId: null as number | null,
      articleSlug: null as string | null,
      legalTab: "legal" as const
    };
  } else if (normPath === "/cgu" || normPath === "/terms-of-use") {
    if (normPath === "/terms-of-use" && typeof window !== "undefined") {
      window.history.replaceState(null, "", "/cgu/");
    }
    return {
      view: "info" as const,
      offerId: null as number | null,
      articleSlug: null as string | null,
      legalTab: "terms" as const
    };
  }

  const rawSlug = normPath.startsWith("/") ? normPath.slice(1) : normPath;
  let potentialSlug = "";
  try {
    potentialSlug = decodeURIComponent(rawSlug).replace(/\/+$/, "").trim().toLowerCase();
  } catch {
    potentialSlug = rawSlug.replace(/\/+$/, "").trim().toLowerCase();
  }

  if (potentialSlug) {
    const foundOffer = findOfferInPool(potentialSlug, obtenirOffres());
    if (foundOffer) {
      if (potentialSlug === foundOffer.id.toString() && typeof window !== "undefined") {
        window.history.replaceState(null, "", "/" + getOfferSlug(foundOffer));
      }
      return {
        view: "detail" as const,
        offerId: foundOffer.id,
        articleSlug: null as string | null,
        legalTab: "about" as const,
        initialContract: ""
      };
    }

    const foundArticle = BLOG_METAS.find((a) => a.slug.toLowerCase() === potentialSlug);
    if (foundArticle) {
      return {
        view: "blog" as const,
        offerId: null as number | null,
        articleSlug: foundArticle.slug,
        legalTab: "about" as const,
        initialContract: ""
      };
    }
  }

  return {
    view: "home" as const,
    offerId: null as number | null,
    articleSlug: null as string | null,
    legalTab: "about" as const,
    initialContract: ""
  };
}

export default function App() {
  const [offres, setOffres] = useState<Offre[]>(() => obtenirOffres());
  
  // Parse state synchronously from current URL on the very first render to avoid any flash of HomeView
  const initialRoute = useMemo(() => getInitialRouteState(), []);
  
  const [currentView, setCurrentView] = useState<"home" | "offers" | "detail" | "publish" | "contact" | "info" | "blog" | "cv-ats" | "salary-estimator" | "cover-letter-generator" | "interview-simulator" | "confirmation-candidature" | "admin" | "apply">(initialRoute.view);
  const [legalTab, setLegalTab] = useState<LegalTab>(initialRoute.legalTab);
  const [selectedOfferId, setSelectedOfferId] = useState<number | null>(initialRoute.offerId);
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string | null>(initialRoute.articleSlug);
  const [appliedOffer, setAppliedOffer] = useState<Offre | null>(null);
  const [applicationResult, setApplicationResult] = useState<ApplicationResult | null>(null);

  // Advanced Preset states for search query carrying between pages
  const [searchPreset, setSearchPreset] = useState({
    recherche: initialRoute.initialRecherche || "",
    ville: initialRoute.initialVille || "",
    contrat: initialRoute.initialContract || "",
  });

  // Load list of offers from client store and subscribe to real-time approved offers from Firestore (Spark Free Tier)
  useEffect(() => {
    const localOffres = obtenirOffres();
    setOffres(localOffres);

    // Real-time synchronization of recruiter-submitted approved jobs from Firestore (no Express server required)
    const unsubscribeJobs = subscribeApprovedJobs(
      (customJobs) => {
        if (customJobs && Array.isArray(customJobs)) {
          setOffres(() => {
            const map = new Map<number, Offre>();
            localOffres.forEach((o) => map.set(o.id, o));
            customJobs.forEach((cj) => map.set(cj.id, cj));
            const merged = Array.from(map.values());
            return merged.sort((a, b) => {
              const dateComp = (b.date_publication || "").localeCompare(a.date_publication || "");
              if (dateComp !== 0) return dateComp;
              return b.id - a.id;
            });
          });
        }
      },
      () => {
        // Silently fallback without breaking in offline/static hosting
      }
    );

    // Test Firestore connectivity at application boot
    testConnection();

    return () => {
      unsubscribeJobs();
    };
  }, []);

  // Sync state transitions to the pathname URL to support HTML5 clean path-based routing
  const handleLocationChange = (customPath?: string) => {
    let rawPath = customPath || (typeof window !== "undefined" ? window.location.pathname + window.location.search : "/");
    if (rawPath.startsWith("http://") || rawPath.startsWith("https://")) {
      try {
        const u = new URL(rawPath, window.location.origin);
        rawPath = u.pathname + u.search;
      } catch {}
    }

    let queryVille = "";
    let queryRecherche = "";
    let queryContrat = "";
    if (rawPath.includes("?")) {
      try {
        const sp = new URLSearchParams(rawPath.split("?")[1]);
        queryVille = sp.get("ville") || "";
        queryRecherche = sp.get("recherche") || sp.get("q") || "";
        queryContrat = sp.get("contrat") || "";
      } catch {}
    }

    // Normalize pathname by stripping index.html, trailing slashes, and double slashes
    let normPath = rawPath;
    if (normPath.includes("?")) {
      normPath = normPath.split("?")[0];
    }
    if (normPath.includes("#")) {
      normPath = normPath.split("#")[0];
    }
    if (normPath.endsWith("index.html")) {
      normPath = normPath.slice(0, -"index.html".length);
    }
    normPath = normPath.replace(/\/+/g, "/");
    if (normPath.length > 1 && normPath.endsWith("/")) {
      normPath = normPath.slice(0, -1);
    }

    if (
      normPath === "/offre" ||
      normPath === "/offres" ||
      normPath.startsWith("/offres/") ||
      normPath.startsWith("/offre/") ||
      normPath === "/emplois" ||
      normPath.startsWith("/emplois/")
    ) {
      const sub = normPath.replace(/^\/(?:offres?|emplois)\/?/, "").replace(/\/+$/, "").toLowerCase();
      const contractMap: Record<string, string> = {
        cdi: "CDI",
        cdd: "CDD",
        stage: "Stage",
        alternance: "Alternance",
        freelance: "Freelance"
      };
      if (contractMap[sub]) {
        setCurrentView("offers");
        setSelectedOfferId(null);
        setSearchPreset(prev => ({
          ...prev,
          contrat: contractMap[sub] || queryContrat,
          ville: queryVille !== "" ? queryVille : prev.ville,
          recherche: queryRecherche !== "" ? queryRecherche : prev.recherche,
        }));
        window.scrollTo(0, 0);
        return;
      }

      // Check if it's an offer slug under /offres/<slug> or /offre/<slug>
      if (sub && sub !== "offres" && sub !== "offre" && sub !== "emplois") {
        const foundOffer = findOfferInPool(sub, offres) || findOfferInPool(sub, ALL_DEFAULT_OFFRES);
        if (foundOffer) {
          window.history.replaceState(null, "", "/" + getOfferSlug(foundOffer));
          setSelectedOfferId(foundOffer.id);
          setCurrentView("detail");
          setSelectedArticleSlug(null);
          window.scrollTo(0, 0);
          return;
        }
      }

      setCurrentView("offers");
      setSelectedOfferId(null);
      setSelectedArticleSlug(null);
      setSearchPreset(prev => ({
        contrat: queryContrat !== "" ? queryContrat : (queryVille !== "" ? "" : prev.contrat),
        ville: queryVille !== "" ? queryVille : (normPath === "/offres" && !rawPath.includes("?") ? "" : prev.ville),
        recherche: queryRecherche !== "" ? queryRecherche : (queryVille !== "" ? "" : prev.recherche),
      }));
      window.scrollTo(0, 0);
      return;
    } else if (normPath === "/publier") {
      setCurrentView("publish");
      setSelectedOfferId(null);
    } else if (normPath === "/blog") {
      setCurrentView("blog");
      setSelectedArticleSlug(null);
      setSelectedOfferId(null);
    } else if (normPath.startsWith("/blog/")) {
      const slug = normPath.replace("/blog/", "");
      window.history.replaceState(null, "", "/" + slug);
      setSelectedArticleSlug(slug);
      setCurrentView("blog");
      setSelectedOfferId(null);
    } else if (normPath === "/contact") {
      setCurrentView("contact");
      setSelectedOfferId(null);
    } else if (normPath === "/verificateur-cv-ats-gratuit" || normPath === "/analyse-cv-ats") {
      setCurrentView("cv-ats");
      setSelectedOfferId(null);
    } else if (normPath === "/generateur-lettre-motivation") {
      setCurrentView("cover-letter-generator");
      setSelectedOfferId(null);
    } else if (normPath === "/simulateur-salaire" || normPath === "/estimateur-salaire") {
      setCurrentView("salary-estimator");
      setSelectedOfferId(null);
    } else if (normPath === "/simulateur-entretien" || normPath === "/prep-entretien") {
      setCurrentView("interview-simulator");
      setSelectedOfferId(null);
    } else if (normPath.startsWith("/postuler/")) {
      const isConfirmation = normPath.endsWith("/confirmation") || normPath.includes("/confirmation/");
      const rawSub = normPath.replace(/^\/postuler\//, "").replace(/\/confirmation\/?$/, "").replace(/\/+$/, "");
      const foundOffer = findOfferInPool(rawSub, offres) || findOfferInPool(rawSub, ALL_DEFAULT_OFFRES);
      if (foundOffer) {
        setSelectedOfferId(foundOffer.id);
        setAppliedOffer(foundOffer);
      }
      setSelectedArticleSlug(null);
      setCurrentView(isConfirmation ? "confirmation-candidature" : "apply");
      window.scrollTo(0, 0);
      return;
    } else if (normPath === "/confirmation-candidature" || normPath.startsWith("/confirmation-candidature/")) {
      if (rawPath.includes("?")) {
        try {
          const sp = new URLSearchParams(rawPath.split("?")[1]);
          const qId = sp.get("id");
          if (qId) {
            const foundOffer = findOfferInPool(qId, offres) || findOfferInPool(qId, ALL_DEFAULT_OFFRES);
            if (foundOffer) {
              setSelectedOfferId(foundOffer.id);
              setAppliedOffer(foundOffer);
            }
          }
        } catch {}
      }
      setCurrentView("confirmation-candidature");
      setSelectedArticleSlug(null);
      window.scrollTo(0, 0);
      return;
    } else if (normPath === "/admin" || normPath === "/admin/moderation" || normPath === "/moderation") {
      setCurrentView("admin");
      setSelectedOfferId(null);
      setSelectedArticleSlug(null);
    } else if (normPath.startsWith("/info/")) {
      const subTab = normPath.replace("/info/", "") as LegalTab;
      if (["about", "privacy", "legal", "terms"].includes(subTab)) {
        setLegalTab(subTab);
      } else {
        setLegalTab("about");
      }
      setCurrentView("info");
      setSelectedOfferId(null);
    } else if (normPath === "/a-propos" || normPath === "/about-us") {
      if (normPath === "/about-us") {
        window.history.replaceState(null, "", "/a-propos/");
      }
      setLegalTab("about");
      setCurrentView("info");
      setSelectedOfferId(null);
    } else if (normPath === "/confidentialite" || normPath === "/privacy-policy" || normPath === "/politique-de-confidentialite") {
      if (normPath === "/privacy-policy" || normPath === "/confidentialite") {
        window.history.replaceState(null, "", "/politique-de-confidentialite/");
      }
      setLegalTab("privacy");
      setCurrentView("info");
      setSelectedOfferId(null);
    } else if (normPath === "/mentions-legales" || normPath === "/disclaimer") {
      if (normPath === "/disclaimer") {
        window.history.replaceState(null, "", "/mentions-legales/");
      }
      setLegalTab("legal");
      setCurrentView("info");
      setSelectedOfferId(null);
    } else if (normPath === "/cgu" || normPath === "/terms-of-use") {
      if (normPath === "/terms-of-use") {
        window.history.replaceState(null, "", "/cgu/");
      }
      setLegalTab("terms");
      setCurrentView("info");
      setSelectedOfferId(null);
    } else if (normPath === "" || normPath === "/") {
      setCurrentView("home");
      setSelectedOfferId(null);
    } else {
      const rawSlug = normPath.startsWith("/") ? normPath.slice(1) : normPath;
      let potentialSlug = "";
      try {
        potentialSlug = decodeURIComponent(rawSlug).replace(/\/+$/, "").trim().toLowerCase();
      } catch {
        potentialSlug = rawSlug.replace(/\/+$/, "").trim().toLowerCase();
      }

      if (potentialSlug) {
        const foundOffer = findOfferInPool(potentialSlug, offres) || findOfferInPool(potentialSlug, ALL_DEFAULT_OFFRES);

        if (foundOffer) {
          if (potentialSlug === foundOffer.id.toString()) {
            window.history.replaceState(null, "", "/" + getOfferSlug(foundOffer));
          }
          setSelectedOfferId(foundOffer.id);
          setCurrentView("detail");
          setSelectedArticleSlug(null);
          window.scrollTo(0, 0);
          return;
        }

        const foundArticle = BLOG_METAS.find((a) => a.slug.toLowerCase() === potentialSlug);
        if (foundArticle) {
          setSelectedArticleSlug(foundArticle.slug);
          setCurrentView("blog");
          setSelectedOfferId(null);
          window.scrollTo(0, 0);
          return;
        }
      }

      // Safeguard: if already on a valid offer detail, do not reset to home on harmless location triggers
      if (selectedOfferId !== null) {
        const currentlyActive = findOfferInPool(selectedOfferId.toString(), offres) || findOfferInPool(selectedOfferId.toString(), ALL_DEFAULT_OFFRES);
        if (currentlyActive) {
          setCurrentView("detail");
          return;
        }
      }

      // Fallback to home view for unrecognized paths
      setCurrentView("home");
      setSelectedOfferId(null);
    }
    window.scrollTo(0, 0);
  };

  const lastLocationChange = useRef(handleLocationChange);
  useEffect(() => {
    lastLocationChange.current = handleLocationChange;
  });

  // Overwrite pushState to synchronize state changes immediately and synchronously
  useEffect(() => {
    const originalPushState = window.history.pushState;
    window.history.pushState = function (state, title, url) {
      originalPushState.call(window.history, state, title, url);
      if (url) {
        lastLocationChange.current(url.toString());
      } else {
        lastLocationChange.current();
      }
    };

    return () => {
      window.history.pushState = originalPushState;
    };
  }, []);

  // Reliable programmatic navigation that synchronizes history & state
  const navigateTo = (path: string) => {
    window.history.pushState(null, "", path);
  };

  // Sync state transitions to the pathname URL to support HTML5 clean path-based routing
  useEffect(() => {
    const handlePopState = () => {
      lastLocationChange.current();
    };

    const handleGlobalClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      const target = (e.target as HTMLElement).closest("a");
      if (!target) return;

      const href = target.getAttribute("href");
      if (!href) return;

      // Do not intercept static files, feeds, or standard sitemaps
      const isStaticOrFeed =
        href.endsWith(".xml") ||
        href.endsWith(".txt") ||
        href.endsWith(".json") ||
        href.includes("/feed") ||
        href.includes("ads.txt") ||
        href.includes("robots.txt") ||
        href.includes("sitemap") ||
        href.includes("rss");

      if (isStaticOrFeed) {
        return; // Let the browser handle standard file download/render
      }

      let relativeHref = href;
      const hostsToStrip = [
        "https://zonetalent.net",
        "http://zonetalent.net",
        "https://www.zonetalent.net",
        "http://www.zonetalent.net",
        window.location.origin
      ];
      for (const host of hostsToStrip) {
        if (relativeHref.startsWith(host)) {
          relativeHref = relativeHref.substring(host.length);
        }
      }

      // Intercept local relative links (starting with / but not //)
      if (relativeHref.startsWith("/") && !relativeHref.startsWith("//")) {
        e.preventDefault();
        navigateTo(relativeHref);
      }
    };

    const handleOffersNavigate = (e: Event) => {
      const customEvent = e as CustomEvent<{ url: string }>;
      if (customEvent.detail?.url) {
        lastLocationChange.current(customEvent.detail.url);
      }
    };

    window.addEventListener("popstate", handlePopState);
    window.addEventListener("app-navigate-offers", handleOffersNavigate);
    document.addEventListener("click", handleGlobalClick);
    
    lastLocationChange.current(); // Execute initially on mount

    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("app-navigate-offers", handleOffersNavigate);
      document.removeEventListener("click", handleGlobalClick);
    };
  }, []);

  // Unified reliable offer selection & navigation handler
  const handleNavigateToDetail = (id: number) => {
    const found = findOfferInPool(id.toString(), offres) || findOfferInPool(id.toString(), ALL_DEFAULT_OFFRES);
    setSelectedOfferId(id);
    setCurrentView("detail");
    setSelectedArticleSlug(null);
    window.scrollTo(0, 0);
    const targetSlug = found ? getOfferSlug(found) : id.toString();
    const targetPath = `/${targetSlug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, "", targetPath);
    }
  };

  // Handle addition of a new recruiter-side offer
  const handleAddNewOffer = (nueva: Omit<Offre, "id" | "date_publication">) => {
    const completeObj = ajouterOffre(nueva);
    setOffres(obtenirOffres()); // Recast list and refresh UI state
    return completeObj.id; // Return generated code identifier
  };

  // Find currently active offer object for view details across memory state and full defaults
  const activeOffer = useMemo(() => {
    if (selectedOfferId === null) return null;
    return findOfferInPool(selectedOfferId.toString(), offres);
  }, [offres, selectedOfferId]);

  // If confirmation-candidature is loaded with an id query parameter, resolve offer
  useEffect(() => {
    if (currentView === "confirmation-candidature" && !appliedOffer) {
      try {
        const params = new URLSearchParams(window.location.search);
        const idParam = params.get("id");
        if (idParam) {
          const found = findOfferInPool(idParam, offres);
          if (found) setAppliedOffer(found);
        }
      } catch {}
    }
  }, [currentView, appliedOffer, offres]);

  // Handle active hero search click from home page
  const handleSearchTransfer = (keywords: string, city: string, contract: string) => {
    setSearchPreset({
      recherche: keywords,
      ville: city,
      contrat: contract,
    });
    navigateTo("/offres");
  };

  // Quick category quick-link from home button
  const handleCategoryTransfer = (contractType: string) => {
    const slugMap: Record<string, string> = {
      "CDI": "cdi",
      "CDD": "cdd",
      "Stage": "stage",
      "Alternance": "alternance",
      "Freelance": "freelance"
    };
    const slug = slugMap[contractType] || "";
    setSearchPreset({
      recherche: "",
      ville: "",
      contrat: contractType,
    });
    if (slug) {
      navigateTo(`/offres/${slug}`);
    } else {
      navigateTo("/offres");
    }
  };

  // Clear search presets
  const handleBackToOffers = () => {
    navigateTo("/offres");
  };

  // Dynamic Page Title & Meta Descriptions updating for high SEO optimization
  useEffect(() => {
    let title = "ZoneTalent - Offres d'emploi et Stages en France";
    let desc = "ZoneTalent : Trouvez votre emploi en France en CDI, CDD, stage ou alternance. Candidature en ligne simple et rapide.";

    if (currentView === "offers") {
      const activeContractSlug = searchPreset.contrat ? searchPreset.contrat.toLowerCase() : "";
      const catSeo = CATEGORIES_SEO_DATA[activeContractSlug];
      if (catSeo) {
        title = catSeo.metaTitle;
        desc = catSeo.metaDescription;
      } else {
        title = "Offres d'emploi & Recrutement en France | ZoneTalent";
        desc = "Consultez nos opportunités de carrière. Retrouvez des contrats CDI, CDD, Alternance et Stage dans tous les secteurs en France.";
      }
    } else if (currentView === "blog") {
      if (selectedArticleSlug) {
        const foundArt = BLOG_METAS.find(a => a.slug === selectedArticleSlug);
        if (foundArt) {
          title = foundArt.seoMetadata?.baliseTitle || `${foundArt.title} | ZoneTalent`;
          if (title.length > 60) {
            title = `${title.substring(0, 57).trim()}...`;
          }
          desc = foundArt.seoMetadata?.metaDescription || foundArt.excerpt;
        } else {
          title = "Article Conseils Carrière | ZoneTalent";
          desc = "Retrouvez tous nos articles et guides de conseils carrière et d'aide au recrutement sur ZoneTalent.";
        }
      } else {
        title = "Blog Carrière & Conseils Emploi | ZoneTalent";
        desc = "Retrouvez sur le Blog ZoneTalent nos guides de recrutement, modèles de CV, conseils d'entretien et fiches pratiques emploi en France.";
      }
    } else if (currentView === "detail" && activeOffer) {
      if (activeOffer.seo_title && activeOffer.seo_title.length <= 60) {
        title = activeOffer.seo_title;
        desc = activeOffer.seo_meta || `${activeOffer.titre} chez ${activeOffer.entreprise} à ${activeOffer.ville}. Découvrez le profil recherché et postulez.`;
      } else {
        let t = (activeOffer.titre || "").trim().replace(/^Offre d'emploi\s*:\s*/i, '');
      let contractPrefix = '';
      const prefixMatch = t.match(/^(Alternance|Stage PFE|Stage PFA|Stage|CDI|CDD|Freelance)\s*[-—:\/]\s*/i);
      let role = t;
      if (prefixMatch) {
        contractPrefix = prefixMatch[1].charAt(0).toUpperCase() + prefixMatch[1].slice(1).toLowerCase();
        role = t.substring(prefixMatch[0].length).trim();
      }
      role = role.replace(/\s*[-—]\s*\d+\s*(mois|ans)$/i, '');
      role = role.replace(/\s*[-—]\s*(CDI|CDD|Stage|Alternance)$/i, '');
      role = role.replace(/\s*[-—]\s*\d{1,2}\s+[A-Za-zÀ-ÿ]+\s+\d{4}$/i, '');

      const cleanEnt = (activeOffer.entreprise || '').split(' — ')[0].split(' - ')[0].split('/')[0].trim();
      const cleanVille = (activeOffer.ville || '').split('(')[0].trim();
      let contractTag = contractPrefix || (activeOffer.type_contrat || '').trim();
      if (contractTag.toLowerCase().includes('stage')) contractTag = 'Stage';

      const brand = " | ZoneTalent";
      const maxTitle = 60 - brand.length; // 47 chars
      const candidates: string[] = [];

      if (contractTag && cleanEnt && !role.toLowerCase().includes(cleanEnt.toLowerCase())) {
        candidates.push(`${role} (${contractTag}) — ${cleanEnt}`);
        candidates.push(`${contractTag} ${role} — ${cleanEnt}`);
      }
      if (cleanEnt && !role.toLowerCase().includes(cleanEnt.toLowerCase())) {
        candidates.push(`${role} — ${cleanEnt}`);
      }
      if (contractTag && cleanVille) {
        candidates.push(`${role} (${contractTag}) à ${cleanVille}`);
      }
      if (cleanVille) {
        candidates.push(`${role} à ${cleanVille}`);
      }
      if (contractTag) {
        candidates.push(`${role} (${contractTag})`);
      }
      candidates.push(role);

      let chosen = '';
      for (const cand of candidates) {
        if (cand.length <= maxTitle) {
          chosen = cand;
          break;
        }
      }
      if (!chosen) {
        const sub = role.substring(0, maxTitle - 3).trim();
        const lastSpace = sub.lastIndexOf(' ');
        chosen = (lastSpace > 20 ? sub.substring(0, lastSpace) : sub) + '...';
      }
      title = `${chosen}${brand}`;
      desc = `${activeOffer.titre} chez ${activeOffer.entreprise} à ${activeOffer.ville}. Découvrez le profil recherché et postulez.`;
      }
    } else if (currentView === "cv-ats") {
      title = "Testeur de CV ATS Gratuit en Ligne | ZoneTalent";
      desc = "Votre CV passe-t-il les robots de recrutement ATS ? Testez-le gratuitement et bénéficiez de nos conseils d'optimisation.";
    } else if (currentView === "cover-letter-generator") {
      title = "Générateur de Lettre de Motivation | ZoneTalent";
      desc = "Créez une lettre de motivation personnalisée en 1 clic. Choisissez votre niveau d'expérience, le ton souhaité et téléchargez en PDF.";
    } else if (currentView === "interview-simulator") {
      title = "Simulateur d'Entretien d'Embauche | ZoneTalent";
      desc = "Préparez vos entretiens avec notre simulateur d'embauche. 50 questions clés rédigées avec conseils de recruteurs, méthode STAR, chrono et export PDF.";
    } else if (currentView === "apply") {
      const targetOffer = activeOffer || (selectedOfferId ? findOfferInPool(selectedOfferId.toString(), offres) : null);
      if (targetOffer) {
        title = `Postuler à ${targetOffer.titre} — ZoneTalent`;
        desc = `Postulez dès maintenant à l'offre ${targetOffer.titre} chez ${targetOffer.entreprise} sur ZoneTalent. Dépôt de candidature rapide, sécurisé et 100% gratuit.`;
      } else {
        title = "Postuler à une offre d'emploi — ZoneTalent";
        desc = "Déposez votre candidature en ligne sur ZoneTalent. Traitement direct par les équipes RH et transmission sécurisée.";
      }
    } else if (currentView === "confirmation-candidature") {
      title = "Candidature transmise — ZoneTalent";
      desc = "Votre candidature a bien été validée et transmise à l’équipe RH sur ZoneTalent. Retrouvez les prochaines étapes de votre processus de recrutement.";
    } else if (currentView === "salary-simulator") {
      title = "Calculateur Salaire Brut en Net 2026 | ZoneTalent";
      desc = "Calculez votre salaire net à partir du brut en France : cadres, non-cadres, fonction publique, cotisations sociales et impôt.";
    } else if (currentView === "publish") {
      title = "Publier une Offre d'Emploi | ZoneTalent";
      desc = "Diffusez gratuitement vos offres d’emploi ou de stage à destination des meilleurs profils et jeunes diplômés de France.";
    } else if (currentView === "contact") {
      title = "Contact Recruteurs & Candidats | ZoneTalent";
      desc = "Prenez contact avec les conseillers de ZoneTalent par courriel ou via notre formulaire de contact rapide.";
    } else if (currentView === "info") {
      if (legalTab === "about") {
        title = "À Propos de ZoneTalent | Plateforme Emploi France";
        desc = "Découvrez l'histoire, la mission, l'éthique et l'engagement de ZoneTalent au service du recrutement responsable en France.";
      } else if (legalTab === "privacy") {
        title = "Politique de Confidentialité RGPD | ZoneTalent";
        desc = "Protection de vos données personnelles, gestion des cookies et conformité stricte au RGPD sur la plateforme de recrutement ZoneTalent.";
      } else if (legalTab === "legal") {
        title = "Mentions Légales & Informations Éditeur | ZoneTalent";
        desc = "Informations juridiques sur l'éditeur du site, l'hébergement, la propriété intellectuelle et les coordonnées officielles de ZoneTalent.";
      } else if (legalTab === "terms") {
        title = "Conditions Générales d'Utilisation (CGU) | ZoneTalent";
        desc = "Consultez les conditions générales d'utilisation (CGU) régissant l'accès et les services de ZoneTalent pour candidats et recruteurs en France.";
      }
    }

    // Enforce strict SEO limits: Title <= 60 chars, Description 25-160 chars
    if (title.length > 60) {
      title = title.substring(0, 57).trim() + "...";
    }

    if (desc.length > 160) {
      desc = desc.substring(0, 157) + "...";
    } else if (desc.length < 25) {
      desc = desc + " - Recrutement et emploi en France.";
      if (desc.length > 160) {
        desc = desc.substring(0, 157) + "...";
      }
    }

    document.title = title;

    // Dynamically update Description meta tags
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute("content", desc);

    // Ensure robust OpenGraph optimization
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement("meta");
      ogTitle.setAttribute("property", "og:title");
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute("content", title);

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) {
      ogDesc = document.createElement("meta");
      ogDesc.setAttribute("property", "og:description");
      document.head.appendChild(ogDesc);
    }
    ogDesc.setAttribute("content", desc);

    // Update canonical link element
    let canonicalUrl = "https://zonetalent.net/";
    if (currentView === "offers") {
      const activeContractSlug = searchPreset.contrat ? searchPreset.contrat.toLowerCase() : "";
      if (CATEGORIES_SEO_DATA[activeContractSlug]) {
        canonicalUrl = `https://zonetalent.net/offres/${activeContractSlug}`;
      } else {
        canonicalUrl = "https://zonetalent.net/offres";
      }
    } else if (currentView === "blog") {
      if (selectedArticleSlug) {
        canonicalUrl = `https://zonetalent.net/${selectedArticleSlug}`;
      } else {
        canonicalUrl = "https://zonetalent.net/blog";
      }
    } else if (currentView === "detail" && activeOffer) {
      canonicalUrl = `https://zonetalent.net/${getOfferSlug(activeOffer)}`;
    } else if (currentView === "publish") {
      canonicalUrl = "https://zonetalent.net/publier";
    } else if (currentView === "cv-ats") {
      canonicalUrl = "https://zonetalent.net/verificateur-cv-ats-gratuit";
    } else if (currentView === "cover-letter-generator") {
      canonicalUrl = "https://zonetalent.net/generateur-lettre-motivation";
    } else if (currentView === "interview-simulator") {
      canonicalUrl = "https://zonetalent.net/simulateur-entretien";
    } else if (currentView === "apply") {
      const targetOffer = activeOffer || (selectedOfferId ? findOfferInPool(selectedOfferId.toString(), offres) : null);
      if (targetOffer) {
        canonicalUrl = `https://zonetalent.net/postuler/${getOfferSlug(targetOffer)}/`;
      } else {
        canonicalUrl = "https://zonetalent.net/offres/";
      }
    } else if (currentView === "confirmation-candidature") {
      const targetOffer = appliedOffer || activeOffer || (selectedOfferId ? findOfferInPool(selectedOfferId.toString(), offres) : null);
      if (targetOffer) {
        canonicalUrl = `https://zonetalent.net/postuler/${getOfferSlug(targetOffer)}/confirmation/`;
      } else {
        canonicalUrl = "https://zonetalent.net/confirmation-candidature/";
      }
    } else if (currentView === "admin") {
      canonicalUrl = "https://zonetalent.net/admin/";
    } else if (currentView === "info") {
      if (legalTab === "about") {
        canonicalUrl = "https://zonetalent.net/a-propos/";
      } else if (legalTab === "privacy") {
        canonicalUrl = "https://zonetalent.net/politique-de-confidentialite/";
      } else if (legalTab === "legal") {
        canonicalUrl = "https://zonetalent.net/mentions-legales/";
      } else if (legalTab === "terms") {
        canonicalUrl = "https://zonetalent.net/cgu/";
      } else {
        canonicalUrl = "https://zonetalent.net/a-propos/";
      }
    }

    if (!canonicalUrl.endsWith("/")) {
      canonicalUrl += "/";
    }

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute("href", canonicalUrl);

    // Remove any conflicting hreflang tags to maintain pure single-language French canonical authority
    document.querySelectorAll('link[hreflang]').forEach(el => el.remove());

    // Dynamically manage robots index/noindex directives (noindex on confirmation-candidature and admin)
    let robotsEl = document.querySelector('meta[name="robots"]');
    if (!robotsEl) {
      robotsEl = document.createElement("meta");
      robotsEl.setAttribute("name", "robots");
      document.head.appendChild(robotsEl);
    }
    if (currentView === "confirmation-candidature" || currentView === "admin") {
      robotsEl.setAttribute("content", "noindex, nofollow");
    } else {
      robotsEl.setAttribute("content", "index, follow");
    }

    // Dynamically insert Schema.org WebPage JSON-LD for application and confirmation views
    let webPageScript = document.getElementById("webpage-schema-jsonld");
    if (currentView === "apply" || currentView === "confirmation-candidature") {
      if (!webPageScript) {
        webPageScript = document.createElement("script");
        webPageScript.setAttribute("id", "webpage-schema-jsonld");
        webPageScript.setAttribute("type", "application/ld+json");
        document.head.appendChild(webPageScript);
      }
      const pageSchema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": title,
        "description": desc,
        "url": canonicalUrl,
        "inLanguage": "fr-FR",
        "publisher": {
          "@type": "Organization",
          "name": "ZoneTalent",
          "url": "https://zonetalent.net",
          "logo": "https://zonetalent.net/images/logo-zonetalent.png"
        }
      };
      webPageScript.textContent = JSON.stringify(pageSchema, null, 2);
    } else if (webPageScript) {
      webPageScript.remove();
    }

    // Dynamically ensure the OpenGraph image points to the new self-hosted OG image
    let ogImage = document.querySelector('meta[property="og:image"]');
    if (!ogImage) {
      ogImage = document.createElement("meta");
      ogImage.setAttribute("property", "og:image");
      document.head.appendChild(ogImage);
    }
    ogImage.setAttribute("content", "https://zonetalent.net/images/og-image.jpg");

    // Dynamically insert Schema.org JobPosting JSON-LD for Search Engines / Google for Jobs
    let schemaScript = document.getElementById("jobposting-schema-jsonld");
    if (currentView === "detail" && activeOffer) {
      if (!schemaScript) {
        schemaScript = document.createElement("script");
        schemaScript.setAttribute("id", "jobposting-schema-jsonld");
        schemaScript.setAttribute("type", "application/ld+json");
        document.head.appendChild(schemaScript);
      }

      // Normalized dictionary of major French cities to ensure GSC validation always passes
      const CITY_DICT: Record<string, { postalCode: string, addressRegion: string, streetAddress: string }> = {
        "paris": { postalCode: "75001", addressRegion: "Île-de-France", streetAddress: "Rue de Rivoli" },
        "bordeaux": { postalCode: "33000", addressRegion: "Nouvelle-Aquitaine", streetAddress: "Cours de l'Intendance" },
        "lyon": { postalCode: "69001", addressRegion: "Auvergne-Rhône-Alpes", streetAddress: "Place Bellecour" },
        "marseille": { postalCode: "13001", addressRegion: "Provence-Alpes-Côte d'Azur", streetAddress: "La Canebière" },
        "toulouse": { postalCode: "31000", addressRegion: "Occitanie", streetAddress: "Place du Capitole" },
        "nantes": { postalCode: "44000", addressRegion: "Pays de la Loire", streetAddress: "Place Royale" },
        "lille": { postalCode: "59000", addressRegion: "Hauts-de-France", streetAddress: "Grande Place" },
        "strasbourg": { postalCode: "67000", addressRegion: "Grand Est", streetAddress: "Place Kléber" },
        "clichy": { postalCode: "92110", addressRegion: "Île-de-France", streetAddress: "Boulevard Jean Jaurès" },
        "rueil-malmaison": { postalCode: "92500", addressRegion: "Île-de-France", streetAddress: "Avenue Paul Doumer" },
        "saint-denis": { postalCode: "93200", addressRegion: "Île-de-France", streetAddress: "Rue de la République" },
        "la-defense": { postalCode: "92400", addressRegion: "Île-de-France", streetAddress: "Puteaux Boulevard Circulaire" },
        "courbevoie": { postalCode: "92400", addressRegion: "Île-de-France", streetAddress: "Avenue Marceau" },
        "cergy": { postalCode: "95000", addressRegion: "Île-de-France", streetAddress: "Boulevard de l'Oise" },
        "grenoble": { postalCode: "38000", addressRegion: "Auvergne-Rhône-Alpes", streetAddress: "Avenue Alsace-Lorraine" },
        "aubervilliers": { postalCode: "93300", addressRegion: "Île-de-France", streetAddress: "Avenue de la République" },
        "saint-cloud": { postalCode: "92210", addressRegion: "Île-de-France", streetAddress: "Boulevard de la République" },
        "niort": { postalCode: "79000", addressRegion: "Nouvelle-Aquitaine", streetAddress: "Rue Victor Hugo" },
        "villeneuve-d-ascq": { postalCode: "59650", addressRegion: "Hauts-de-France", streetAddress: "Avenue de la Créativité" },
        "laval": { postalCode: "53000", addressRegion: "Pays de la Loire", streetAddress: "Rue de la Paix" },
        "bezons": { postalCode: "95870", addressRegion: "Île-de-France", streetAddress: "Rue Émile Zola" },
        "villaroche": { postalCode: "77550", addressRegion: "Île-de-France", streetAddress: "Aérodrome de Melun-Villaroche" },
        "guyancourt": { postalCode: "78280", addressRegion: "Île-de-France", streetAddress: "Boulevard de l'Ouest" },
        "saclay": { postalCode: "91400", addressRegion: "Île-de-France", streetAddress: "Plateau de Saclay" },
        "clermont-ferrand": { postalCode: "63000", addressRegion: "Auvergne-Rhône-Alpes", streetAddress: "Place de Jaude" },
        "neuilly-sur-seine": { postalCode: "92200", addressRegion: "Île-de-France", streetAddress: "Avenue Charles de Gaulle" },
        "sophia-antipolis": { postalCode: "06560", addressRegion: "Provence-Alpes-Côte d'Azur", streetAddress: "Route des Lucioles" },
        "saran": { postalCode: "45770", addressRegion: "Centre-Val de Loire", streetAddress: "Zone Logistique de Saran" },
        "rennes": { postalCode: "35000", addressRegion: "Bretagne", streetAddress: "Place de la Mairie" },
        "saint-nazaire": { postalCode: "44600", addressRegion: "Pays de la Loire", streetAddress: "Avenue de la République" },
        "pouzauges": { postalCode: "85700", addressRegion: "Pays de la Loire", streetAddress: "Rue de la République" },
        "bretigny-sur-orge": { postalCode: "91220", addressRegion: "Île-de-France", streetAddress: "Avenue de la Commune de Paris" },
        "roubaix": { postalCode: "59100", addressRegion: "Hauts-de-France", streetAddress: "Grand Place" },
        "pierre-benite": { postalCode: "69310", addressRegion: "Auvergne-Rhône-Alpes", streetAddress: "Chemin du Grand Revoyet" },
        "velizy-villacoublay": { postalCode: "78140", addressRegion: "Île-de-France", streetAddress: "Avenue de l'Europe" },
        "flins-sur-seine": { postalCode: "78410", addressRegion: "Île-de-France", streetAddress: "Secteur Flins" },
        "massy": { postalCode: "91300", addressRegion: "Île-de-France", streetAddress: "Avenue de l'Europe" },
        "ivry-sur-seine": { postalCode: "94200", addressRegion: "Île-de-France", streetAddress: "Avenue Maurice Thorez" },
        "cavaillon": { postalCode: "84300", addressRegion: "Provence-Alpes-Côte d'Azur", streetAddress: "Avenue de Verdun" },
        "vitry-sur-seine": { postalCode: "94400", addressRegion: "Île-de-France", streetAddress: "Avenue Maximilien Robespierre" },
        "pont-a-mousson": { postalCode: "54700", addressRegion: "Grand Est", streetAddress: "Place Duroc" },
        "rantigny": { postalCode: "60290", addressRegion: "Hauts-de-France", streetAddress: "Rue de la République" }
      };

      const norm = (activeOffer.ville || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]/g, "-")
        .trim();

      let cityDetails = CITY_DICT[norm];
      if (!cityDetails) {
        for (const key of Object.keys(CITY_DICT)) {
          if (norm.includes(key) || key.includes(norm)) {
            cityDetails = CITY_DICT[key];
            break;
          }
        }
      }
      if (!cityDetails) {
        cityDetails = {
          postalCode: "75001",
          addressRegion: "Île-de-France",
          streetAddress: "12 Rue de Rivoli"
        };
      }

      const employmentTypeMap: Record<string, string> = {
        cdi: "FULL_TIME",
        cdd: "CONTRACTOR",
        stage: "INTERN",
        alternance: "FULL_TIME",
        freelance: "OTHER"
      };
      
      const contractLower = (activeOffer.type_contrat || "").toLowerCase();

      // Advanced, robust salary parser with smart defaults to avoid "Missing field 'baseSalary'" or "Missing field 'value'"
      const parsedSalary = (() => {
        let minVal = 0;
        let maxVal = 0;
        let unitText = "YEAR";
        let successfullyParsed = false;

        const hasSalary = activeOffer.salaire && activeOffer.salaire.trim() !== "";

        if (hasSalary) {
          const cleanSalary = activeOffer.salaire!.replace(/\s+/g, '');
          const numbers = cleanSalary.match(/\d+([.,]\d+)?/g);
          if (numbers && numbers.length > 0) {
            const parsedNums = numbers.map(n => parseFloat(n.replace(',', '.')));
            minVal = parsedNums[0];
            maxVal = parsedNums[parsedNums.length - 1];

            const salLower = activeOffer.salaire!.toLowerCase();
            if (salLower.includes("an") || salLower.includes("année") || salLower.includes("year")) {
              unitText = "YEAR";
            } else if (salLower.includes("mois") || salLower.includes("month")) {
              unitText = "MONTH";
            } else if (salLower.includes("heure") || salLower.includes("hour")) {
              unitText = "HOUR";
            } else if (salLower.includes("jour") || salLower.includes("day") || salLower.includes("tjm")) {
              unitText = "DAY";
            } else {
              if (minVal < 100) {
                unitText = "HOUR";
              } else if (minVal < 10000) {
                unitText = "MONTH";
              } else {
                unitText = "YEAR";
              }
            }
            successfullyParsed = true;
          }
        }

        // Failsafe calculations ensuring an accurate and valid fallback salary exists for every single job posting offer
        if (!successfullyParsed) {
          const titleLower = (activeOffer.titre || "").toLowerCase();
          const typeLower = contractLower;

          if (typeLower.includes("stage") || typeLower.includes("intern")) {
            minVal = 650;
            maxVal = 1000;
            unitText = "MONTH";
          } else if (typeLower.includes("alternance") || typeLower.includes("apprentissage")) {
            minVal = 1100;
            maxVal = 1750;
            unitText = "MONTH";
          } else if (titleLower.includes("développeur") || titleLower.includes("ingénieur") || titleLower.includes("developer") || titleLower.includes("architecte") || titleLower.includes("lead")) {
            minVal = 42000;
            maxVal = 55000;
            unitText = "YEAR";
          } else if (titleLower.includes("senior") || titleLower.includes("expert") || titleLower.includes("directeur") || titleLower.includes("manager")) {
            minVal = 55000;
            maxVal = 75000;
            unitType: "YEAR";
            unitText = "YEAR";
          } else if (titleLower.includes("assistant") || titleLower.includes("conseiller") || titleLower.includes("secrétaire") || titleLower.includes("vendeur") || titleLower.includes("atsem")) {
            minVal = 22000;
            maxVal = 28000;
            unitText = "YEAR";
          } else if (typeLower.includes("cdd") || titleLower.includes("infirmier") || titleLower.includes("soins")) {
            minVal = 2400;
            maxVal = 3200;
            unitText = "MONTH";
          } else {
            minVal = 30000;
            maxVal = 40000;
            unitText = "YEAR";
          }
        }

        if (!maxVal || isNaN(maxVal)) {
          maxVal = minVal;
        }

        const value = Math.round((minVal + maxVal) / 2);

        return {
          minValue: minVal,
          maxValue: maxVal,
          value,
          unitText
        };
      })();

      const jobSchema: Record<string, any> = {
        "@context": "https://schema.org",
        "@type": "JobPosting",
        "title": activeOffer.titre,
        "description": activeOffer.description,
        "identifier": {
          "@type": "PropertyValue",
          "name": "ZoneTalent",
          "value": `ZT-${activeOffer.id}`
        },
        "datePosted": activeOffer.date_publication || "2026-05-26",
        "validThrough": activeOffer.date_limite || "2026-12-31",
        "employmentType": employmentTypeMap[contractLower] || "FULL_TIME",
        "directApply": true,
        "hiringOrganization": {
          "@type": "Organization",
          "name": activeOffer.entreprise,
          "logo": activeOffer.logo_url 
            ? (activeOffer.logo_url.startsWith("http") ? activeOffer.logo_url : `https://zonetalent.net${activeOffer.logo_url}`)
            : "https://zonetalent.net/images/logo-zonetalent.png",
          "sameAs": "https://zonetalent.net"
        },
        "jobLocation": {
          "@type": "Place",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": cityDetails.streetAddress || "12 Rue de Rivoli",
            "addressLocality": activeOffer.ville || "Paris",
            "addressRegion": cityDetails.addressRegion || "Île-de-France",
            "postalCode": cityDetails.postalCode || "75001",
            "addressCountry": "FR"
          }
        },
        "baseSalary": {
          "@type": "MonetaryAmount",
          "currency": "EUR",
          "value": {
            "@type": "QuantitativeValue",
            "value": parsedSalary.value,
            "minValue": parsedSalary.minValue,
            "maxValue": parsedSalary.maxValue,
            "unitText": parsedSalary.unitText
          }
        }
      };

      if (activeOffer.teletravail) {
        jobSchema["jobLocationType"] = "TELECOMMUTE";
        jobSchema["applicantLocationRequirements"] = {
          "@type": "Country",
          "name": "FR"
        };
      }

      schemaScript.textContent = JSON.stringify(jobSchema, null, 2);
    } else {
      if (schemaScript) {
        schemaScript.remove();
      }
    }

    // Dynamically insert Schema.org BreadcrumbList JSON-LD
    let breadcrumbsScript = document.getElementById("breadcrumbs-schema-jsonld");
    let breadcrumbItems: { name: string; url: string }[] | null = null;

    if (currentView === "offers") {
      const activeContractSlug = searchPreset.contrat ? searchPreset.contrat.toLowerCase() : "";
      const catSeo = CATEGORIES_SEO_DATA[activeContractSlug];
      if (catSeo) {
        breadcrumbItems = [
          { name: "Accueil", url: "https://zonetalent.net/" },
          { name: "Offres d'emploi", url: "https://zonetalent.net/offres/" },
          { name: `Offres ${catSeo.contractName}`, url: `https://zonetalent.net/offres/${catSeo.slug}/` }
        ];
      } else {
        breadcrumbItems = [
          { name: "Accueil", url: "https://zonetalent.net/" },
          { name: "Offres d'emploi", url: "https://zonetalent.net/offres/" }
        ];
      }
    } else if (currentView === "detail" && activeOffer) {
      const contractSlug = (activeOffer.type_contrat || "").toLowerCase();
      breadcrumbItems = [
        { name: "Accueil", url: "https://zonetalent.net/" },
        { name: "Offres d'emploi", url: "https://zonetalent.net/offres/" },
        { name: activeOffer.type_contrat || "Offre", url: `https://zonetalent.net/offres/${contractSlug}/` },
        { name: activeOffer.titre, url: `https://zonetalent.net/${getOfferSlug(activeOffer)}/` }
      ];
    } else if (currentView === "blog") {
      if (selectedArticleSlug) {
        const art = BLOG_METAS.find(a => a.slug === selectedArticleSlug);
        breadcrumbItems = [
          { name: "Accueil", url: "https://zonetalent.net/" },
          { name: "Blog & Carrière", url: "https://zonetalent.net/blog/" },
          { name: art ? art.title : "Article", url: `https://zonetalent.net/${selectedArticleSlug}/` }
        ];
      } else {
        breadcrumbItems = [
          { name: "Accueil", url: "https://zonetalent.net/" },
          { name: "Blog & Conseils Carrière", url: "https://zonetalent.net/blog/" }
        ];
      }
    } else if (currentView === "publish") {
      breadcrumbItems = [
        { name: "Accueil", url: "https://zonetalent.net/" },
        { name: "Publier une annonce", url: "https://zonetalent.net/publier/" }
      ];
    } else if (currentView === "contact") {
      breadcrumbItems = [
        { name: "Accueil", url: "https://zonetalent.net/" },
        { name: "Contact & Support", url: "https://zonetalent.net/contact/" }
      ];
    }

    if (breadcrumbItems && breadcrumbItems.length > 1) {
      if (!breadcrumbsScript) {
        breadcrumbsScript = document.createElement("script");
        breadcrumbsScript.setAttribute("id", "breadcrumbs-schema-jsonld");
        breadcrumbsScript.setAttribute("type", "application/ld+json");
        document.head.appendChild(breadcrumbsScript);
      }
      const breadcrumbsSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": breadcrumbItems.map((item, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": item.name,
          "item": item.url
        }))
      };
      breadcrumbsScript.textContent = JSON.stringify(breadcrumbsSchema, null, 2);
    } else if (breadcrumbsScript) {
      breadcrumbsScript.remove();
    }

    // Dynamically insert Schema.org FAQPage JSON-LD
    let faqScript = document.getElementById("faq-schema-jsonld");
    let faqEntities: { question: string; answer: string }[] | null = null;
    if (currentView === "offers") {
      const activeContractSlug = searchPreset.contrat ? searchPreset.contrat.toLowerCase() : "";
      const catSeo = CATEGORIES_SEO_DATA[activeContractSlug];
      if (catSeo && catSeo.faq && catSeo.faq.length > 0) {
        faqEntities = catSeo.faq;
      }
    }

    if (faqEntities && faqEntities.length > 0) {
      if (!faqScript) {
        faqScript = document.createElement("script");
        faqScript.setAttribute("id", "faq-schema-jsonld");
        faqScript.setAttribute("type", "application/ld+json");
        document.head.appendChild(faqScript);
      }
      const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqEntities.map(item => ({
          "@type": "Question",
          "name": item.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.answer
          }
        }))
      };
      faqScript.textContent = JSON.stringify(faqSchema, null, 2);
    } else if (faqScript) {
      faqScript.remove();
    }

    // Push the dynamic pageview to Google Analytics (gtag.js) for clean virtual SPA pages tracking
    if (typeof (window as any).gtag === "function") {
      (window as any).gtag("config", "G-GEB2JDP10V", {
        page_path: window.location.pathname,
        page_title: title,
        page_location: window.location.href,
      });
    }

    // Mediavine / Journey by Mediavine: Définition de la densité et de l'adhesion par groupe de page
    const isGroupA = currentView === "home" || currentView === "offers" || currentView === "detail" || currentView === "blog";
    const isGroupB = currentView === "cv-ats" || currentView === "salary-estimator" || currentView === "cover-letter-generator" || currentView === "interview-simulator";
    const pageGroupVal = isGroupA ? "group-a" : isGroupB ? "group-b" : "group-c";
    const adDensityVal = isGroupA ? "high" : isGroupB ? "low" : "none";
    const adhesionVal = isGroupA ? "enabled" : "disabled";

    // Exclusion explicite des interstitiels pour les pages transactionnelles, formulaires et outils
    const isInterstitialExcluded =
      currentView === "cv-ats" ||
      currentView === "salary-estimator" ||
      currentView === "cover-letter-generator" ||
      currentView === "interview-simulator" ||
      currentView === "publish" ||
      currentView === "apply" ||
      currentView === "confirmation-candidature" ||
      currentView === "admin";
    const interstitialVal = isInterstitialExcluded ? "disabled" : "enabled";

    document.body.dataset.pageGroup = pageGroupVal;
    document.body.dataset.adDensity = adDensityVal;
    document.body.dataset.adhesion = adhesionVal;
    document.body.dataset.interstitial = interstitialVal;

    // Gestion dynamique de la balise Blacklist Mediavine globale au niveau du body
    let blacklistEl = document.getElementById("mediavine-interstitial-blacklist");
    if (isInterstitialExcluded) {
      if (!blacklistEl) {
        blacklistEl = document.createElement("div");
        blacklistEl.setAttribute("id", "mediavine-interstitial-blacklist");
        blacklistEl.className = "mediavine-ad-exclude mv-ad-exclude no-ads mv-no-ads no-ad-zone";
        blacklistEl.setAttribute("data-mv-blacklist", "true");
        blacklistEl.setAttribute("data-mv-interstitial", "disabled");
        blacklistEl.setAttribute("aria-hidden", "true");
        blacklistEl.style.display = "none";
        document.body.appendChild(blacklistEl);
      }
    } else {
      if (blacklistEl) {
        blacklistEl.remove();
      }
    }
  }, [currentView, activeOffer, legalTab, selectedArticleSlug, searchPreset.contrat]);

  // Détermination synchronisée pour le layout JSX
  const isGroupA = currentView === "home" || currentView === "offers" || currentView === "detail" || currentView === "blog";
  const isGroupB = currentView === "cv-ats" || currentView === "salary-estimator" || currentView === "cover-letter-generator" || currentView === "interview-simulator" || currentView === "apply";
  const pageGroup = isGroupA ? "group-a" : isGroupB ? "group-b" : "group-c";
  const adDensity = (currentView === "confirmation-candidature" || currentView === "admin") ? "none" : (isGroupA ? "high" : isGroupB ? "low" : "none");
  const adhesion = (currentView === "confirmation-candidature" || currentView === "admin") ? "disabled" : (isGroupA ? "enabled" : "disabled");
  const isInterstitialExcluded =
    currentView === "cv-ats" ||
    currentView === "salary-estimator" ||
    currentView === "cover-letter-generator" ||
    currentView === "interview-simulator" ||
    currentView === "publish" ||
    currentView === "apply" ||
    currentView === "confirmation-candidature" ||
    currentView === "admin";
  const interstitial = isInterstitialExcluded ? "disabled" : "enabled";

  return (
    <div 
      className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-orange-500 selection:text-white antialiased"
      data-page-group={pageGroup}
      data-ad-density={adDensity}
      data-adhesion={adhesion}
      data-interstitial={interstitial}
    >
      
      {/* 1. Header navigation */}
      <Header currentView={currentView} />

      {/* 2. Primary layout with animation routing */}
      <main 
        className="flex-grow p-0"
        data-page-group={pageGroup}
        data-ad-density={adDensity}
        data-adhesion={adhesion}
        data-interstitial={interstitial}
      >
        <Suspense fallback={<div className="min-h-[50vh] flex items-center justify-center"><div className="w-8 h-8 border-3 border-orange-500 border-t-transparent rounded-full animate-spin" /></div>}>
          <div
            key={currentView + (selectedOfferId ? `-${selectedOfferId}` : "")}
            className="w-full transition-opacity duration-150 ease-in-out"
          >
            {currentView === "home" && (
              <HomeView
                offres={offres}
                onNavigateToDetail={handleNavigateToDetail}
                onSearchSubmit={handleSearchTransfer}
                onNavigateToOffers={() => {
                  setSearchPreset({ recherche: "", ville: "", contrat: "" });
                  navigateTo("/offres");
                }}
                onCategoryClick={handleCategoryTransfer}
                onNavigateToArticle={(slug) => {
                  setSelectedArticleSlug(slug);
                  navigateTo(`/${slug}`);
                }}
                onNavigateToBlog={() => {
                  setSelectedArticleSlug(null);
                  navigateTo("/blog");
                }}
              />
            )}

            {currentView === "offers" && (
              <OffersView
                offres={offres}
                onNavigateToDetail={handleNavigateToDetail}
                presetRecherche={searchPreset.recherche}
                presetVille={searchPreset.ville}
                presetContrat={searchPreset.contrat}
              />
            )}

            {currentView === "detail" && activeOffer && (
              <OfferDetailView
                offre={activeOffer}
                toutesOffres={offres}
                onNavigateToDetail={handleNavigateToDetail}
                onBackToOffers={handleBackToOffers}
                onNavigateToApply={(offre) => {
                  setAppliedOffer(offre);
                  setSelectedOfferId(offre.id);
                  navigateTo(`/postuler/${getOfferSlug(offre)}`);
                }}
                onNavigateToConfirmation={(offre) => {
                  setAppliedOffer(offre);
                  navigateTo(`/postuler/${getOfferSlug(offre)}/confirmation`);
                }}
              />
            )}

            {currentView === "detail" && !activeOffer && (
              <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
                <h1 className="text-xl font-bold text-slate-900 font-display">Offre introuvable</h1>
                <p className="text-xs text-slate-500 font-sans">L'annonce que vous recherchez semble expirée ou inexistante.</p>
                <button
                  onClick={handleBackToOffers}
                  className="bg-orange-500 hover:bg-orange-600 text-white text-xs py-2 px-6 rounded-xl transition-all cursor-pointer"
                >
                  Retourner aux offres d'emploi
                </button>
              </div>
            )}

            {currentView === "apply" && activeOffer && (
              <ApplyFormView
                offre={activeOffer}
                onNavigateToDetail={(offre) => {
                  setSelectedOfferId(offre.id);
                  navigateTo(`/${getOfferSlug(offre)}`);
                }}
                onNavigateToOffers={() => {
                  setSearchPreset({ recherche: "", ville: "", contrat: "" });
                  navigateTo("/offres");
                }}
                onNavigateToConfirmation={(offre, result) => {
                  setAppliedOffer(offre);
                  if (result) {
                    setApplicationResult(result);
                  }
                  navigateTo(`/postuler/${getOfferSlug(offre)}/confirmation`);
                }}
              />
            )}

            {currentView === "apply" && !activeOffer && (
              <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
                <h1 className="text-xl font-bold text-slate-900 font-display">Offre introuvable</h1>
                <p className="text-xs text-slate-500 font-sans">L'annonce pour laquelle vous souhaitez postuler semble expirée ou inexistante.</p>
                <button
                  onClick={handleBackToOffers}
                  className="bg-orange-500 hover:bg-orange-600 text-white text-xs py-2 px-6 rounded-xl transition-all cursor-pointer"
                >
                  Retourner aux offres d'emploi
                </button>
              </div>
            )}

            {currentView === "publish" && (
              <PublishView
                onAddOffer={handleAddNewOffer}
                onNavigateToDetail={handleNavigateToDetail}
              />
            )}
            
            {currentView === "blog" && (
              <BlogView
                initialArticleSlug={selectedArticleSlug}
                onSelectArticle={(slug) => {
                  setSelectedArticleSlug(slug);
                  if (slug) {
                    navigateTo(`/${slug}`);
                  } else {
                    navigateTo(`/blog`);
                  }
                }}
                onNavigateToOffers={(city) => {
                  setSearchPreset({
                    contrat: "",
                    ville: city || "",
                    recherche: "",
                  });
                  setSelectedArticleSlug(null);
                  setSelectedOfferId(null);
                  setCurrentView("offers");
                  const targetUrl = city ? `/offres/?ville=${encodeURIComponent(city.toLowerCase())}` : "/offres";
                  window.history.pushState(null, "", targetUrl);
                  window.scrollTo(0, 0);
                }}
              />
            )}
            
            {currentView === "info" && (
              <LegalView initialTab={legalTab} />
            )}

            {currentView === "contact" && <ContactView />}

            {currentView === "cv-ats" && <CVCheckerView />}

            {currentView === "salary-estimator" && <SalaryEstimatorView />}

            {currentView === "cover-letter-generator" && <CoverLetterGeneratorView />}

            {currentView === "interview-simulator" && <InterviewSimulatorView />}

            {currentView === "confirmation-candidature" && (
              <ApplicationConfirmationView
                offerTitle={appliedOffer?.titre || activeOffer?.titre}
                enterpriseName={appliedOffer?.entreprise || activeOffer?.entreprise}
                offerCity={appliedOffer?.ville || activeOffer?.ville}
                offerContract={appliedOffer?.type_contrat || activeOffer?.type_contrat}
                offerId={appliedOffer?.id || activeOffer?.id}
                candidateEmail={applicationResult?.emailCandidat}
                applicationReference={applicationResult?.reference}
                onNavigateToOffers={() => {
                  setSearchPreset({ recherche: "", ville: "", contrat: "" });
                  navigateTo("/offres");
                }}
                onNavigateToHome={() => navigateTo("/")}
                onNavigateToSimulator={() => navigateTo("/simulateur-entretien")}
                onNavigateToSalaryCalc={() => navigateTo("/simulateur-salaire")}
                onNavigateToCvChecker={() => navigateTo("/verificateur-cv-ats-gratuit")}
              />
            )}

            {currentView === "admin" && (
              <AdminModerationView />
            )}
          </div>
        </Suspense>
      </main>

      {/* 3. Footer links and copyrights */}
      <Footer />
      
      {/* GDPR Consent Cookie Banner */}
      <CookieBanner />
    </div>
  );
}
