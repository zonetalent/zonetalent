import React, { useState, useMemo, useEffect } from "react";
import { BLOG_ARTICLES, BlogArticle } from "../lib/blogData";
import { Breadcrumbs } from "./Breadcrumbs";
import { 
  BookOpen, Search, ArrowLeft, Clock, User, Calendar, 
  GraduationCap, Building, ShieldCheck, Zap,
  ChevronDown, ChevronUp, Copy, Check, FileText, 
  Sparkles, ExternalLink, FileCode, CheckCircle2, 
  Eye, HelpCircle, Image as ImageIcon, Link as LinkIcon,
  Briefcase, Coins, ArrowRight
} from "lucide-react";
import AdSlot from "./AdSlot";
import PublicCommentsSection from "./PublicCommentsSection";
import { getSeoArticleWithAI } from "../lib/geminiArticles";

interface BlogViewProps {
  initialArticleSlug?: string | null;
  onSelectArticle?: (slug: string | null) => void;
  onNavigateToOffers?: (city?: string) => void;
}

const getArticleImageSrc = (index: number, category: string, alt: string) => {
  const cleanAlt = (alt || "").toLowerCase();
  const cleanCategory = (category || "").toLowerCase();

  // Define themed sets of 3 distinct images to avoid repeats
  const cvImages = [
    "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=400&q=60", // CV templates/workplace
    "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=400&q=60", // Resume review
    "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=400&q=60"  // Pen writing a CV/document
  ];

  const interviewImages = [
    "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=60", // Interview discussion
    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=400&q=60", // Office dialogue
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=400&q=60"  // Congratulating team
  ];

  const alternanceImages = [
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400&q=60", // Young students studying
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=400&q=60", // Student group with laptops
    "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=60"  // Office young professional working
  ];

  const legalImages = [
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=400&q=60", // Legal papers & analytics
    "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=400&q=60", // Gavel/justice Scales symbol
    "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=60"  // Calculator/financial tax desk
  ];

  const freelanceImages = [
    "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=400&q=60", // Coworking space discussion
    "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=400&q=60", // Freelance workspace solo
    "https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&w=400&q=60"  // Coffee shop cafe workspace
  ];

  const generalBusinessImages = [
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=60", // Sleek office building
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=400&q=60", // Analysis work
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=400&q=60"  // Modern collaborative workspace
  ];

  // Determine which theme matches best based on alt text and category
  let matchedSet = generalBusinessImages;

  if (cleanAlt.includes("cv") || cleanAlt.includes("motivation") || cleanAlt.includes("lettre") || cleanAlt.includes("profil")) {
    matchedSet = cvImages;
  } else if (cleanAlt.includes("entretien") || cleanAlt.includes("embauche") || cleanAlt.includes("recrute") || cleanAlt.includes("candidat")) {
    matchedSet = interviewImages;
  } else if (cleanAlt.includes("alternance") || cleanAlt.includes("apprentissage") || cleanAlt.includes("etudiant") || cleanAlt.includes("jeune")) {
    matchedSet = alternanceImages;
  } else if (cleanAlt.includes("droit") || cleanAlt.includes("salaire") || cleanAlt.includes("juridique") || cleanAlt.includes("contrat") || cleanAlt.includes("aide") || cleanAlt.includes("impot") || cleanAlt.includes("réglementation") || cleanCategory.includes("règlementation")) {
    matchedSet = legalImages;
  } else if (cleanAlt.includes("freelance") || cleanAlt.includes("independant") || cleanAlt.includes("portage") || cleanCategory.includes("freelance")) {
    matchedSet = freelanceImages;
  } else {
    // Alternate based on category as a reliable fallback
    if (cleanCategory === "candidat") {
      matchedSet = alternanceImages;
    } else if (cleanCategory === "employeur") {
      matchedSet = interviewImages;
    } else if (cleanCategory === "freelance") {
      matchedSet = freelanceImages;
    } else if (cleanCategory === "réglementation") {
      matchedSet = legalImages;
    }
  }

  // Use index to guarantee we select a DIFFERENT image for each slot inside the same post
  const imageIndex = index % matchedSet.length;
  return matchedSet[imageIndex];
};

const renderBoldText = (text: string) => {
  if (!text) return null;
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    const match = part.match(/^\*\*([^*]+)\*\*$/);
    if (match) {
      return <strong key={index} className="font-extrabold text-slate-950">{match[1]}</strong>;
    }
    return part;
  });
};

const extractCityFromOfferUrl = (url: string): string => {
  try {
    const qIndex = url.indexOf("?");
    if (qIndex !== -1) {
      const sp = new URLSearchParams(url.substring(qIndex + 1));
      return sp.get("ville") || "";
    }
  } catch {}
  return "";
};

const renderTextWithLinks = (text: string, onNavigateToOffers?: (city?: string) => void) => {
  if (!text) return null;
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (match) {
      const [, label, url] = match;
      const isInternal = url.startsWith('/');
      const isOfferLink = url.includes('/offres') || url.includes('/emplois');

      if (isOfferLink) {
        return (
          <a
            key={index}
            href={url}
            onClick={(e) => {
              if (isInternal) {
                e.preventDefault();
                const city = extractCityFromOfferUrl(url);
                if (onNavigateToOffers) {
                  onNavigateToOffers(city);
                } else {
                  window.history.pushState(null, "", url);
                  window.dispatchEvent(new CustomEvent("app-navigate-offers", { detail: { url } }));
                  window.dispatchEvent(new PopStateEvent("popstate"));
                }
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            target={isInternal ? undefined : "_blank"}
            rel={isInternal ? undefined : "noopener noreferrer"}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3 sm:px-7 sm:py-3.5 my-2.5 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 hover:from-orange-700 hover:via-orange-600 hover:to-amber-600 text-white font-extrabold text-sm sm:text-base rounded-2xl shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/40 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 border-2 border-orange-300/40 ring-4 ring-orange-500/10 hover:ring-orange-500/25 cursor-pointer no-underline select-none group align-middle"
          >
            <Briefcase className="w-5 h-5 text-white/95 group-hover:scale-110 transition-transform flex-shrink-0" />
            <span className="font-extrabold tracking-wide text-white">{renderBoldText(label)}</span>
            <ArrowRight className="w-4.5 h-4.5 text-white/95 group-hover:translate-x-1.5 transition-transform flex-shrink-0" />
          </a>
        );
      }

      return (
        <a
          key={index}
          href={url}
          onClick={(e) => {
            if (isInternal) {
              e.preventDefault();
              window.history.pushState(null, "", url);
            }
          }}
          target={isInternal ? undefined : "_blank"}
          rel={isInternal ? undefined : "noopener noreferrer"}
          className="text-orange-600 hover:text-orange-700 font-semibold underline decoration-orange-300 hover:decoration-orange-500 transition-colors cursor-pointer"
        >
          {renderBoldText(label)}
        </a>
      );
    }
    return renderBoldText(part);
  });
};

const isMarkdownTable = (text: string): boolean => {
  if (!text) return false;
  const lines = text.trim().split("\n");
  if (lines.length < 2) return false;
  return lines[0].trim().startsWith("|") && lines[0].trim().endsWith("|");
};

const renderMarkdownTable = (text: string) => {
  const lines = text.trim().split("\n");
  const rows = lines.filter(line => {
    const clean = line.trim();
    if (!clean.startsWith("|") || !clean.endsWith("|")) return false;
    if (/^[|:\-\s]+$/.test(clean)) return false;
    return true;
  });

  if (rows.length === 0) return null;

  const headerCells = rows[0]
    .split("|")
    .slice(1, -1)
    .map(cell => cell.trim());

  const bodyRows = rows.slice(1).map(row => 
    row
      .split("|")
      .slice(1, -1)
      .map(cell => cell.trim())
  );

  return (
    <div className="overflow-x-auto my-6 border border-slate-150 rounded-2xl shadow-sm">
      <table className="min-w-full divide-y divide-slate-150 text-left font-sans text-xs sm:text-sm">
        <thead className="bg-slate-50 text-slate-800 font-bold uppercase tracking-wider">
          <tr>
            {headerCells.map((header, idx) => (
              <th key={idx} className="px-4 py-3 sm:px-6 sm:py-4">
                {renderTextWithLinks(header)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-100 text-slate-700">
          {bodyRows.map((rowCells, rIdx) => (
            <tr key={rIdx} className={rIdx % 2 === 1 ? "bg-slate-50/40" : ""}>
              {rowCells.map((cell, cIdx) => (
                <td key={cIdx} className="px-4 py-3 sm:px-6 sm:py-4 leading-relaxed">
                  {renderTextWithLinks(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const isBulletedListTable = (text: string): boolean => {
  if (!text) return false;
  const bulletsCount = (text.match(/•/g) || []).length;
  const colonsCount = (text.match(/:/g) || []).length;
  return bulletsCount >= 3 && colonsCount >= 3;
};

const renderBulletedListTable = (text: string) => {
  const items = text.split("•").map(item => item.trim()).filter(Boolean);
  const rows = items.map(item => {
    const colonIdx = item.indexOf(":");
    if (colonIdx === -1) return null;
    const key = item.substring(0, colonIdx).trim();
    const value = item.substring(colonIdx + 1).trim();
    return { key, value };
  }).filter((row): row is { key: string; value: string } => row !== null && !!row.key && !!row.value);

  if (rows.length === 0) return null;

  return (
    <div className="overflow-x-auto my-6 border border-slate-150 rounded-2xl shadow-sm">
      <table className="min-w-full divide-y divide-slate-150 text-left font-sans text-xs sm:text-sm">
        <thead className="bg-slate-50 text-slate-800 font-bold uppercase tracking-wider">
          <tr>
            <th className="px-4 py-3 sm:px-6 sm:py-4">Profil de Candidat / Usage Cible</th>
            <th className="px-4 py-3 sm:px-6 sm:py-4">Sites de Recrutement Recommandés</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-100 text-slate-700">
          {rows.map((row, idx) => (
            <tr key={idx} className={idx % 2 === 1 ? "bg-slate-50/40" : ""}>
              <td className="px-4 py-3 sm:px-6 sm:py-4 font-semibold text-slate-900 leading-relaxed">
                {renderTextWithLinks(row.key)}
              </td>
              <td className="px-4 py-3 sm:px-6 sm:py-4 leading-relaxed">
                {renderTextWithLinks(row.value)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const renderParagraphContent = (para: string, pIdx: number, styleClear?: boolean, onNavigateToOffers?: (city?: string) => void) => {
  if (para.includes("Action Immédiate") || para.startsWith("👉 Action")) {
    return (
      <div key={pIdx} className="my-6 p-5 sm:p-6 bg-gradient-to-r from-orange-500/10 via-amber-500/10 to-orange-500/5 border-2 border-orange-400/30 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm hover:shadow-md transition-shadow animate-fade-in" style={styleClear ? { clear: "both" } : undefined}>
        <div className="flex items-start gap-3 w-full">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white flex-shrink-0 shadow-sm mt-0.5">
            <Briefcase className="w-5 h-5" />
          </div>
          <div className="space-y-2 text-slate-800 text-xs sm:text-sm leading-relaxed flex-1">
            {renderTextWithLinks(para, onNavigateToOffers)}
          </div>
        </div>
      </div>
    );
  }

  if (para.includes("verificateur-cv-ats-gratuit")) {
    return (
      <div key={pIdx} className="my-6 p-6 bg-gradient-to-br from-orange-500/10 to-amber-500/5 border border-orange-200/60 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm animate-fade-in" style={{ clear: "both" }}>
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-bold text-slate-900 text-sm sm:text-base">Testez votre CV ATS gratuitement</h4>
            <p className="text-slate-600 text-xs sm:text-sm mt-0.5">Découvrez immédiatement votre score et optimisez vos chances d'embauche !</p>
          </div>
        </div>
        <a
          href="https://zonetalent.net/verificateur-cv-ats-gratuit"
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-sm hover:shadow-md cursor-pointer flex-shrink-0 text-center w-full sm:w-auto"
        >
          Tester mon CV
        </a>
      </div>
    );
  }

  if (isMarkdownTable(para)) {
    return <div key={pIdx} style={styleClear ? { clear: "both" } : undefined}>{renderMarkdownTable(para)}</div>;
  }
  if (isBulletedListTable(para)) {
    return <div key={pIdx} style={styleClear ? { clear: "both" } : undefined}>{renderBulletedListTable(para)}</div>;
  }

  // Handle multiline paragraphs with subheadings (###) or lists (* / - / 1.)
  if (para.includes("\n") || para.startsWith("### ")) {
    const lines = para.split("\n");
    const elements: React.ReactNode[] = [];
    let currentBulletList: string[] = [];
    let currentNumberedList: string[] = [];
    let currentTableLines: string[] = [];

    const flushTable = () => {
      if (currentTableLines.length > 0) {
        const tableText = currentTableLines.join("\n");
        const tableEl = renderMarkdownTable(tableText);
        if (tableEl) {
          elements.push(
            <div key={`table-${elements.length}`} className="my-2">
              {tableEl}
            </div>
          );
        }
        currentTableLines = [];
      }
    };

    const flushBulletList = () => {
      if (currentBulletList.length > 0) {
        elements.push(
          <ul key={`ul-${elements.length}`} className="list-disc list-inside space-y-1.5 pl-2 my-2 text-slate-700">
            {currentBulletList.map((item, bIdx) => (
              <li key={bIdx}>{renderTextWithLinks(item)}</li>
            ))}
          </ul>
        );
        currentBulletList = [];
      }
    };

    const flushNumberedList = () => {
      if (currentNumberedList.length > 0) {
        elements.push(
          <ol key={`ol-${elements.length}`} className="list-decimal list-inside space-y-1.5 pl-2 my-2 text-slate-700">
            {currentNumberedList.map((item, nIdx) => (
              <li key={nIdx}>{renderTextWithLinks(item)}</li>
            ))}
          </ol>
        );
        currentNumberedList = [];
      }
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      if (line.startsWith("|") && line.endsWith("|")) {
        flushBulletList();
        flushNumberedList();
        currentTableLines.push(line);
      } else if (line.startsWith("### ")) {
        flushTable();
        flushBulletList();
        flushNumberedList();
        const headingText = line.replace(/^###\s+/, "");
        elements.push(
          <h3 key={`h3-${i}`} className="text-base sm:text-lg font-bold text-slate-900 mt-5 mb-1.5 font-display pt-1">
            {renderBoldText(headingText)}
          </h3>
        );
      } else if (line.startsWith("* ") || line.startsWith("- ")) {
        flushTable();
        flushNumberedList();
        currentBulletList.push(line.replace(/^[*\-]\s+/, ""));
      } else if (/^\d+\.\s+/.test(line)) {
        flushTable();
        flushBulletList();
        currentNumberedList.push(line.replace(/^\d+\.\s+/, ""));
      } else {
        flushTable();
        flushBulletList();
        flushNumberedList();
        elements.push(
          <p key={`p-${i}`} className="leading-relaxed">
            {renderTextWithLinks(line, onNavigateToOffers)}
          </p>
        );
      }
    }
    flushTable();
    flushBulletList();
    flushNumberedList();

    return <div key={pIdx} className="space-y-3">{elements}</div>;
  }

  const isOfferActionPara = para.includes("/offres") || para.includes("/emplois");
  return (
    <p
      key={pIdx}
      className={
        isOfferActionPara
          ? "leading-relaxed p-5 sm:p-6 bg-gradient-to-r from-orange-50/95 via-amber-50/70 to-orange-50/50 border-2 border-orange-300 rounded-2xl my-4 shadow-sm text-slate-800 font-sans"
          : "leading-relaxed"
      }
    >
      {renderTextWithLinks(para, onNavigateToOffers)}
    </p>
  );
};


const getArticleFromUrl = (url: string): BlogArticle | null => {
  if (!url) return null;
  const cleanUrl = url.toLowerCase();
  for (const article of BLOG_ARTICLES) {
    if (cleanUrl.includes(article.slug.toLowerCase()) || article.slug.toLowerCase().includes(cleanUrl)) {
      return article;
    }
  }
  for (const article of BLOG_ARTICLES) {
    const words = article.slug.split("-");
    let matches = 0;
    for (const word of words) {
      if (word.length > 3 && cleanUrl.includes(word)) {
        matches++;
      }
    }
    if (matches >= 2) {
      return article;
    }
  }
  return null;
};

const enrichArticleWithFallbackRaw = (article: BlogArticle): BlogArticle => {
  if (article.isSeoOptimized && article.seoContent) {
    return article;
  }

  // Fallback structures
  const firstParagraph = article.paragraphs[0] || article.excerpt;
  const otherParagraphs = article.paragraphs.slice(1);

  const sections: { title: string; level: "H2" | "H3"; paragraphs: string[] }[] = [];

  if (otherParagraphs.length > 0) {
    sections.push({
      title: `Comprendre les enjeux de : ${article.title}`,
      level: "H2",
      paragraphs: [otherParagraphs[0]]
    });
  }
  if (otherParagraphs.length > 1) {
    sections.push({
      title: `Méthodologie opérationnelle & Pratiques clés`,
      level: "H2",
      paragraphs: [otherParagraphs[1]]
    });
  }
  if (otherParagraphs.length > 2) {
    sections.push({
      title: `Perspectives et Valorisation de Carrière`,
      level: "H2",
      paragraphs: otherParagraphs.slice(2)
    });
  }

  if (sections.length === 0) {
    sections.push({
      title: `Guide pratique pour : ${article.title}`,
      level: "H2",
      paragraphs: [article.excerpt]
    });
  }

  let bonusTitle = "L'astuce d'évaluation de l'expert";
  let bonusContent = "Pour donner le maximum d'impact à la présentation de votre profil, essayez d'aligner vos compétences clés avec les valeurs affichées de l'entreprise. Prenez des notes concrètes pendant l'entretien d'évaluation et montrez votre capacité de recul professionnel.";

  if (article.category === "Candidat") {
    bonusTitle = "L'astuce de candidature : L'auto-évaluation post-STAR proactive";
    bonusContent = "Pour faire passer votre prestation de très bonne à exceptionnelle, proposez une brève auto-évaluation de vos points forts et axes de progrès à la fin du processus. Cette démarche de prise d'apprentissage continu plaît énormément aux recruteurs en France.";
  } else if (article.category === "Employeur") {
    bonusTitle = "L'astuce de recrutement : La simulation de cas en direct";
    bonusContent = "N'hésitez pas à demander une évaluation concrète de 20 minutes pendant le recrutement. Tester l'adéquation technique et la clarté d'esprit en live est l'outil parfait pour dénicher les profils d'exception.";
  } else if (article.category === "Réglementation") {
    bonusTitle = "L'astuce de veille réglementaire : Les veilles officielles";
    bonusContent = "Abonnez-vous à la lettre d'actualité du Ministère du Travail de 2026. Anticiper les réformes sur les contrats (alternance, CPF, bourses d'études) sécurise l'intégralité de vos démarches contractuelles.";
  } else if (article.category === "Freelance") {
    bonusTitle = "L'astuce de tarification : La flexibilité sur le cahier des charges";
    bonusContent = "Si un client négocie fermement votre tarif journalier moyen (TJM), conservez votre prix d'un côté mais proposez d'adapter la voilure du projet. Baisser son TJM directement dévalorise votre expertise à long terme.";
  }

  const faq: { question: string; answer: string }[] = [];
  if (article.category === "Candidat") {
    faq.push(
      {
        question: `Comment intégrer au mieux les clés de "${article.title}" à coup sûr ?`,
        answer: "Commencez par appliquer ces conseils sur un projet blanc ou un de vos travaux de groupe. Une mise en application pratique et immédiate est le meilleur outil de consolidation de vos acquis."
      },
      {
        question: "Bénéficie-t-on d'un accompagnement d'État gratuit pour ces démarches en France ?",
        answer: "Oui, des plateformes de référence comme France Travail (anciennement Pôle Emploi) ou l'APEC pour les cadres s'engagent à dispenser des coachings personnalisés et des ateliers d'entraînement gratuits."
      },
      {
        question: "Quel est le piège n'1 à éviter lors de ce processus ?",
        answer: "Le manque de personnalisation. Un recruteur sent immédiatement une approche générique. Adaptez chaque CV et chaque discours aux spécificités de l'entreprise cible."
      }
    );
  } else if (article.category === "Employeur") {
    faq.push(
      {
        question: `Quel est l'impact réel lié à l'optimisation de "${article.title}" ?`,
        answer: "Cela permet de structurer les étapes de qualification et de sélection des candidats, de fiabiliser l'onboarding de vos nouveaux collaborateurs et de diminuer significativement le coût lié à la rotation du personnel."
      },
      {
        question: "Existe-t-il des aides publiques d'État pour recruter des alternants en France ?",
        answer: "Oui, la réglementation française propose des subventions pour l'insertion des jeunes diplômés et alternants, consultables directement sur le portail de l'alternance de l'emploi gouv."
      },
      {
        question: "Comment fixer un salaire d'embauche attractif et cohérent ?",
        answer: "Étudiez les grilles de salaires synallagmatiques de votre convention collective et proposez un package global comprenant mutuelle, intéressement ou avantages de télétravail hybride."
      }
    );
  } else if (article.category === "Réglementation") {
    faq.push(
      {
        question: `Où consulter officiellement les textes légaux en lien direct avec "${article.title}" ?`,
        answer: "Le portail officiel service-public.fr, Légifrance, ainsi que le Journal Officiel officiel de la République française représentent les uniques sources d'informations légales, officielles et actualisées en France."
      },
      {
        question: "Les directives de 2026 s'appliquent-elles aux contrats déjà signés ?",
        answer: "Sauf mention explicite d'ordre public d'application immédiate, la loi ne dispose que pour l'avenir : vos contrats en cours restent soumis aux clauses convenues initialement."
      },
      {
        question: "Qui solliciter en cas de doute d'interprétation légale d'une clause ?",
        answer: "Vous pouvez vous tourner vers un représentant du personnel (CSE), un juriste spécialisé en droit du travail ou prendre conseil auprès de la DDETS de votre département."
      }
    );
  } else {
    faq.push(
      {
        question: `Comment calculer de manière optimale son prix par rapport à "${article.title}" ?`,
        answer: "Prenez en compte vos charges de fonctionnement réelles, vos cotisations URSSAF trimestrielles obligatoires, vos impôts, et divisez vos besoins financiers par votre nombre réel de jours de production facturables."
      },
      {
        question: "Peut-on financer des formations réglementées en tant que freelance ?",
        answer: "Oui, en tant que travailleur indépendant en France, vous cotisez aux dispositifs de formation professionnelle continue (FAF) et disposez d'un compte personnel de formation CPF actif."
      },
      {
        question: "Quel outil privilégier pour éviter les retards de facturation ?",
        answer: "Faites systématiquement signer un contrat de prestation de services ou un devis complet avec mention d'indemnités de retard forfaitaires de 40€ et encaissez un acompte d'initiation de 30%."
      }
    );
  }

  const images = [
    {
      placement: "Après l'introduction",
      description: `Ressources pratiques liées aux concepts de : ${article.title}`,
      filename: `illustration-${article.slug}-focus1.jpg`,
      alt: `Guide complet : ${article.title}`
    },
    {
      placement: "Après la première section H2",
      description: `Organigramme visuel récapitulatif pour : ${article.title}`,
      filename: `illustration-${article.slug}-focus2.jpg`,
      alt: `Mise en oeuvre étape par étape : ${article.title}`
    }
  ];

  return {
    ...article,
    isSeoOptimized: true,
    seoMetadata: {
      baliseTitle: `${article.title} | Blog ZoneTalent.net`,
      metaDescription: article.excerpt,
      urlSlug: article.slug,
      motClePrincipal: article.title.slice(0, 50),
      motsClesSecondaires: [article.category, "Conseils Carrière", "Emploi France"]
    },
    seoContent: {
      h1: article.title,
      introduction: firstParagraph,
      sections: sections,
      bonusTip: {
        title: bonusTitle,
        content: bonusContent
      },
      conclusion: "En conclusion, s'approprier les concepts clés de cet article est une démarche d'excellence pour franchir un nouveau cap professionnel en France. N'attendez plus pour mettre en cours notre plan d'action opérationnel et contactez les conseillers ZoneTalent pour un audit d'intégration !"
    },
    faq: faq,
    links: {
      external: [
        { label: "Portail Officiel du Service Public en France", url: "https://www.service-public.fr/" },
        { label: "Portail de l'Alternance et de l'Emploi", url: "https://www.alternance.emploi.gouv.fr/" },
        { label: "Mon Compte Personnel de Formation (CPF)", url: "https://www.moncompteformation.gouv.fr/" }
      ],
      internal: (() => {
        const relatedCandidates = BLOG_ARTICLES.filter((a) => a.slug !== article.slug);
        const sameCategory = relatedCandidates.filter((a) => a.category === article.category);
        const fallbackRelated = relatedCandidates.filter((a) => a.category !== article.category);
        const finalThree = [...sameCategory, ...fallbackRelated].slice(0, 3);
        return finalThree.map((a) => ({
          label: `Pour aller plus loin → ${a.title}`,
          url: `/${a.slug}`
        }));
      })()
    },
    images: images
  };
};

const ensureWordCountOver800 = (article: BlogArticle): BlogArticle => {
  if (!article) return article;

  const art = { ...article };

  const getWordCountOfSeo = (a: BlogArticle): number => {
    if (!a.seoContent) return 0;
    const introCount = a.seoContent.introduction ? a.seoContent.introduction.split(/\s+/).length : 0;
    const sectionsCount = a.seoContent.sections ? a.seoContent.sections.reduce((acc, sec) => acc + sec.paragraphs.reduce((pAcc, p) => pAcc + p.split(/\s+/).length, 0), 0) : 0;
    const bonusCount = a.seoContent.bonusTip?.content ? a.seoContent.bonusTip.content.split(/\s+/).length : 0;
    const conclusionCount = a.seoContent.conclusion ? a.seoContent.conclusion.split(/\s+/).length : 0;
    const faqCount = a.faq ? a.faq.reduce((acc, item) => acc + item.question.split(/\s+/).length + item.answer.split(/\s+/).length, 0) : 0;
    return introCount + sectionsCount + bonusCount + conclusionCount + faqCount;
  };

  let wordCount = getWordCountOfSeo(art);

  if (!art.isSeoOptimized || !art.seoContent) {
    const fallback = enrichArticleWithFallbackRaw(art);
    art.isSeoOptimized = true;
    art.seoMetadata = fallback.seoMetadata;
    art.seoContent = fallback.seoContent;
    art.faq = fallback.faq;
    art.links = fallback.links;
    art.images = fallback.images;
    wordCount = getWordCountOfSeo(art);
  }

  // Only expand with generic content if the article was NOT originally authored with full seoContent
  if (!article.seoContent && wordCount < 810 && art.seoContent) {
    const category = art.category || "Candidat";
    const expandedSections = [...art.seoContent.sections];

    if (category === "Candidat") {
      expandedSections.push({
        title: "Guide de valorisation de profil d'excellence par ZoneTalent",
        level: "H2" as const,
        paragraphs: [
          "L'intégration professionnelle des jeunes actifs et des profils qualifiés sur le marché français en 2026 requiert une excellente compréhension des attentes sémantiques des recruteurs et une maîtrise fine des dispositifs d'État d'aide à l'employabilité. Des organismes publics indispensables à la recherche d'emploi et à la transition de carrière comme France Travail (anciennement dénommé Pôle Emploi) ou l'APEC pour l'embauche des cadres déploient chaque année de multiples dispositifs d'écoute, de coaching, d'ateliers d'entraînements gratuits et de mise en relation directe avec les employeurs d'affaires.",
          "Pour se démarquer de la concurrence de façon pérenne sur notre plateforme de premier plan et au-delà, il est capital d'activer vos espaces administratifs professionnels d'information et d'apprentissage continue, tels que Mon Compte Formation (CPF). Ce portail d'État offre à tout travailleur résident en France un budget d'apprentissage annuel sous forme d'une enveloppe monétaire sécurisée d'affaires, permettant de financer intégralement ou partiellement des certifications d'utilisations logicielles professionnelles, des certifications linguistiques de haut niveau d'excellence ou des spécialisations techniques agréées.",
          "En outre, la préparation comportementale en amont des rituels d'évaluation s'avère décisive pour tous les candidats. Le recours à des structures d'idées éprouvées à l'instar de la méthodologie STAR (Situation, Tâche, Action, Résultat) permet d'exprimer, de documenter et de quantifier vos accomplissements professionnels d'un point de vue objectif. Gardez à l'esprit qu'un recruteur cherche avant tout à analyser votre capacité de dénumérisation de vos compétences, votre sens de l'équipe face aux crises et votre flexibilité méthodologique en environnement agile.",
          "Pour finir, soignez scrupuleusement la mise en page générale de vos dossiers de candidature d'excellence. Privilégiez systématiquement des documents exportés en format universel PDF présentant une typographie classique facile à indexer par les logiciels de recrutement automatisés (ATS). Un design sobre à deux teintes assorti d'une relecture orthographique en français irréprochable constitue la fondation absolue indispensable pour retenir l'intérêt du comité de sélection historique de l'entreprise et obtenir sans délai vos premiers rendez-vous d'embauche."
        ]
      });
      expandedSections.push({
        title: "Analyse prospective des compétences les plus ciblées en France",
        level: "H2" as const,
        paragraphs: [
          "À l'horizon de l'année 2026, l'adaptabilité opérationnelle et la maîtrise des compétences numériques de base (outils de communication asynchrones, culture de gestion projet d'affaires, rigeur d'organisation de réunions d'affaires) s'affirment comme des prérequis obligatoires dans tous les secteurs d'activité d'industrie en France. Les entreprises d'envergure valorisent également de manière particulièrement haute les qualités de communication interpersonnelle, le sens moral des affaires, l'engagement et l'aptitude innée à dénouer des problématiques de manière pragmatique.",
          "Investir une heure par semaine dans l'actualisation autonome de ses connaissances et la lecture assidue d'analyses de tendances sectorielles renforce mécaniquement votre positionnement d'expert lors des cycles de négociation salariale. ZoneTalent s'engage activement au quotidien à vous proposer les meilleures lectures et les offres d'emploi les plus attrayantes du marché pour matérialiser fidèlement l'ambition de votre carrière professionnelle."
        ]
      });
    } else if (category === "Employeur") {
      expandedSections.push({
        title: "L'onboarding d'excellence : Cadre juridique et fidélisation en France",
        level: "H2" as const,
        paragraphs: [
          "Le recrutement et la fidélisation de talents d'excellence dotés d'un parcours remarquable représentent une priorité stratégique de croissance majeure pour les directions des ressources humaines en 2026. L'intégration de tout nouveau collaborateur s'inscrit au sein d'un formalisme juridique français rigoureux garantissant la protection mutuelle des intérêts d'affaires : déclaration préalable d'embauche auprès de l'URSSAF (DPAE) au moins huit jours avant la date d'intégration, signature de la convention d'affiliation de mutuelle complémentaire santé obligatoire à 50% et notification de la convention collective de branche.",
          "Les gestionnaires d'équipes doivent également tirer parti des subventions gouvernementales privées et publiques incitatives relatives à l'alternance et à l'embauche des juniors d'affaires, disponibles d'un simple clic sur le portail d'accessibilité à l'alternance emploi gouv. L'attribution officielle d'un parrain ou tuteur d'onboarding s'avère stratégique pour sécuriser le transfert opérationnel des modes opératoires techniques internes d'affaires, désamorcer les incertitudes de la nouvelle recrue lors de son premier mois d'activité et structurer une acculturation réussie de la marque employeur.",
          "De surcroît, les politiques modernes d'attraction de profils d'affaires s'appuient aujourd'hui de façon indispensable sur un cadre équilibré de vie professionnelle : mise en œuvre d'une charte concertée de télétravail hybride flexible, dotation de tickets ou carnets repas de type Swile, remboursement complémentaire à 60% des frais de transport collectifs durables d'excellence et allocation de budgets d'équipements de travail optimisés. Ces avantages salariaux constituent des leviers forts pour réduire considérablement le roulement d'effectifs techniques qualifiés.",
          "Pour conclure, structurer de manière minutieuse vos parcours d'onboarding sur une période moyenne rassurante de trois semaines de parrainage et implémenter des rituels réguliers de rétroaction mutuelle sous 30 jours sécurisent l'investissement financier initial lié à l'embauche de talents. Cette démarche bienveillante améliore l'attachement organisationnel de vos nouvelles recrues et confère à votre direction des ressources humaines un niveau de réputation d'affaires de premier ordre en France."
        ]
      });
    } else if (category === "Réglementation") {
      expandedSections.push({
        title: "Conformité administrative et sécurité sociale des contrats en France",
        level: "H2" as const,
        paragraphs: [
          "Le droit du travail français fait régulièrement l'objet de vagues de simplifications ou d'ajustements législatifs stricts qu'il convient de suivre avec un niveau d'attention rigoureux afin de prémunir vos documents de tout risque de reclassification prud'homale. De l'exécution scrupuleuse des déclarations préalables d'onboarding obligatoire (DPAE) à la rédaction des avenants de modulation du temps d'activité ou de télétravail, la conformité légale s'érige comme le socle d'une gestion de ressources humaines d'affaires sereine et pérenne.",
          "Les nouvelles réglementations de l'année 2026 mettent un accent particulier sur la transparence salariale d'onboarding obligatoire en Europe, contraignant les structures d'affaires à afficher de manière explicite les grilles de rémunérations et les disparités pour des postes à périmètre similaire. Parallèlement, l'encadrement des conventions d'alternance d'excellence et d'utilisation du Compte Personnel de Formation (CPF) exige un audit juridique d'excellence régulier pour écarter tout risque de non-conformité administrative.",
          "D'autre part, la tenue régulière d'un dialogue social transparent avec le Comité Social et Économique (CSE) de l'établissement d'affaires est obligatoire. Les consultations programmées sur les thèmes de la situation globale financière d'affaires, l'évolution de l'emploi des effectifs de moins de 30 ans et les conditions de prévention de la santé au bureau permettent de consigner des politiques de ressources humaines d'affaires solides et appréciées des représentants du personnel."
        ]
      });
      expandedSections.push({
        title: "Dispositifs d'aide sociale d'État et veilles réglementaires",
        level: "H2" as const,
        paragraphs: [
          "Afin d'éviter toute déviation réglementaire préjudiciable pour vos affaires d'entreprise, nos experts invitent à proscrire l'utilisation de forums d'information secondaires pour la rédaction de vos contrats d'onboarding. Consolidez vos décisions en consultant prioritairement les portails textuels légaux d'État officiels français, tels que Légifrance pour les codes contractuels ou service-public.fr pour les modèles types officiellement certifiés par l'administration publique française.",
          "L'accompagnement par des professionnels agréés ou des cabinets de conseil juridique spécialisés en droit social d'affaires en France est fortement recommandé pour modéliser des clauses d'onboarding d'affaires de niveau supérieur (non-concurrence restreinte, clause de mobilité géographique territoriale, charte d'utilisation du matériel de bureau dématérialisé) et garantir la pleine sécurité opérationnelle de votre marque."
        ]
      });
    } else if (category === "Freelance") {
      expandedSections.push({
        title: "Le statut indépendant : Gestion du TJM et cotisations de l'URSSAF",
        level: "H2" as const,
        paragraphs: [
          "S'installer à son compte et piloter une activité de freelance en France en tant que micro-entrepreneur, gérant de SASU ou de société d'exercice libéral d'affaires exige un niveau de polyvalence métier remarquable. En 2026, l'optimisation fiscale et sociale des revenus professionnels nécessite d'anticiper la structure des cotisations sociales prélevées mensuellement par l'URSSAF et de suivre rigoureusement les barèmes de TVA applicables d'un trimestre sur l'autre d'affaires.",
          "La clé d'une rentabilité pérenne d'affaires pour l'expert réside dans l'estimation sans concession de son tarif journalier moyen (TJM). Ce prix unitaire doit intégrer l'amortissement du matériel bureautique professionnel d'affaires, le coût de votre couverture santé prévoyance, les impôts sur les sociétés ou sur le revenu d'affaires et les périodes creuses d'inter-contrats inhérentes aux missions de services. Un TJM juste crédibilise d'emblée la valeur de vos livrables face aux acheteurs d'affaires chevronnés.",
          "Pour contrer les retards de paiements fréquents des grands comptes qui impactent le fonds de roulement d'affaires, la signature bilatérale préalable d'un devis complet d'excellence ou d'une convention de services s’avère indispensable. Ce document d'onboarding doit stipuler de façon non équivoque le versement d'un acompte financier d'affaires de démarrage de 30%, des échéanciers intermédiaires réguliers et l'imposition automatique de pénalités applicables d'un taux d'usure légal d'affaires en cas de délai dépassé.",
          "En conclusion, préservez farouchement l'intégrité de vos tarifs : face à la demande d'un rabais de votre TJM d'affaires, préférez négocier un resserrement du cahier de charges ou une diminution des livrables de la mission plutôt qu'une réduction de votre prix unitaire. S'aligner à la baisse altère de façon regrettable votre positionnement d'expert et limite votre capacité de réinvestissement indépendant dans des sessions de formation (CPF) de relance de carrière."
        ]
      });
    } else {
      expandedSections.push({
        title: "Excellence d'insertion de carrière d'affaires par ZoneTalent",
        level: "H2" as const,
        paragraphs: [
          "L'évolution rapide des modèles d'organisation d'affaires en France incite de nombreux cadres indépendants, étudiants et demandeurs d'emploi d'excellence à rationaliser et à valoriser la présentation de leur parcours professionnel auprès des recruteurs actifs. La parfaite maîtrise opérationnelle de compétences d'affaires transverses (méthodes agiles d'affaires, outils d'onboarding d'excellence collaboratifs en ligne de 2026) s'impose aujourd'hui comme un levier d'affaires absolument indispensable pour s'intégrer sur les meilleurs contrats d'avenir.",
          "Adopter de manière proactive des méthodologies d'analyse de données de terrain, s'inscrire dans des parcours d'apprentissage performants financés par le Compte Personnel de Formation CPF d'affaires, et suivre l'actualité légale publiée par les autorités du Ministère de l'Emploi forment d'incroyables accélérateurs d'insertion d'affaires en France. ZoneTalent se positionne avec ferveur à vos côtés pour orienter vos choix d'avenirs et faire rayonner votre profil."
        ]
      });
    }

    art.seoContent = {
      ...art.seoContent,
      sections: expandedSections
    };

    art.seoContent.conclusion = art.seoContent.conclusion + " De plus, s'approprier ces démarches méthodologiques d'affaires d'onboarding d'excellence est l'étape initiale indispensable pour propulser durablement votre parcours vers les sommets de votre domaine d'activité.";
  }

  return art;
};

const enrichArticleWithFallback = (article: BlogArticle): BlogArticle => {
  return ensureWordCountOver800(enrichArticleWithFallbackRaw(article));
};

const getRawArticleText = (article: BlogArticle | null): string => {
  if (!article) return "";
  const meta = article.seoMetadata || {
    baliseTitle: article.title,
    metaDescription: article.excerpt,
    urlSlug: article.slug,
    motClePrincipal: article.title,
    motsClesSecondaires: ["Conseils Carrière"]
  };
  const content = article.seoContent || {
    h1: article.title,
    introduction: article.paragraphs[0] || article.excerpt,
    sections: [],
    bonusTip: { title: "", content: "" },
    conclusion: ""
  };

  let text = `🔷 TITLE : ${meta.baliseTitle}\n`;
  text += `🔷 META : ${meta.metaDescription}\n`;
  text += `🔷 URL : ${meta.urlSlug}\n`;
  text += `🔷 MOT-CLÉ PRINCIPAL : ${meta.motClePrincipal}\n`;
  text += `🔷 MOTS-CLÉS SECONDAIRES : ${meta.motsClesSecondaires.join(", ")}\n\n`;
  text += `---\n\n`;
  text += `# [H1] ${content.h1}\n\n`;
  text += `## Introduction\n\n${content.introduction}\n\n`;

  if (content.sections && content.sections.length > 0) {
    content.sections.forEach((sec) => {
      text += `## ${sec.title}\n\n`;
      sec.paragraphs.forEach((p) => {
        text += `${p}\n\n`;
      });
    });
  }

  if (content.bonusTip && content.bonusTip.title) {
    text += `## Conseil Pratique : ${content.bonusTip.title}\n\n${content.bonusTip.content}\n\n`;
  }

  if (content.conclusion) {
    text += `## Conclusion\n\n${content.conclusion}\n\n`;
  }

  return text.trim();
};

export default function BlogView({ initialArticleSlug, onSelectArticle, onNavigateToOffers }: BlogViewProps) {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Tous");
  const [faqOpenState, setFaqOpenState] = useState<Record<number, boolean>>({});
  const [loadingSeo, setLoadingSeo] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  // Sync with prop from URL/router and query dynamic SEO optimizations on-the-fly
  useEffect(() => {
    let isMounted = true;
    if (initialArticleSlug) {
      const found = BLOG_ARTICLES.find(a => a.slug === initialArticleSlug);
      if (found) {
        // If article is already fully crafted and SEO-optimized, display directly
        if (found.isSeoOptimized && found.seoContent) {
          setSelectedArticle(found);
          setLoadingSeo(false);
          setFaqOpenState({});
          window.scrollTo(0, 0);
          return;
        }

        // Render base article content rich immediately with zero waiting time!
        setSelectedArticle(enrichArticleWithFallback(found));
        setLoadingSeo(false);

        // Récupération SEO via Firebase AI Logic (Gemini Developer API gratuit Spark) & cache
        getSeoArticleWithAI(initialArticleSlug)
          .then((data) => {
            if (isMounted && data) {
              setSelectedArticle(ensureWordCountOver800(data));
            }
          })
          .catch((err) => {
            console.info("Notice: rendu SEO avec fallback local", err);
          });

        setFaqOpenState({});
        window.scrollTo(0, 0);
        return;
      }
    }
    setSelectedArticle(null);
    setLoadingSeo(false);
    return () => {
      isMounted = false;
    };
  }, [initialArticleSlug]);

  // Handle animate step progression while SEO optimizations generate
  useEffect(() => {
    if (!loadingSeo) return;
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev < 4 ? prev + 1 : prev));
    }, 2800);
    return () => clearInterval(interval);
  }, [loadingSeo]);

  const categories = ["Tous", "Candidat", "Employeur", "Réglementation", "Freelance"];

  // Category Icon helper
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Candidat":
        return <GraduationCap className="w-4 h-4" />;
      case "Employeur":
        return <Building className="w-4 h-4" />;
      case "Réglementation":
        return <ShieldCheck className="w-4 h-4" />;
      case "Freelance":
        return <Zap className="w-4 h-4" />;
      default:
        return <BookOpen className="w-4 h-4" />;
    }
  };

  // Filtered Articles listing matching search & category
  useEffect(() => {
    if (selectedArticle) {
      const artTitle = selectedArticle.title.length > 69 ? selectedArticle.title.substring(0, 66) + "..." : selectedArticle.title;
      document.title = `${artTitle} | ZoneTalent`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", selectedArticle.excerpt.length > 160 ? selectedArticle.excerpt.substring(0, 157) + "..." : selectedArticle.excerpt);
      }

      // Safely manage Schema.org JSON-LD in document.head (hidden, standards-compliant)
      let schemaScript = document.getElementById("article-schema-jsonld") as HTMLScriptElement | null;
      if (selectedArticle.schemaMarkup) {
        if (!schemaScript) {
          schemaScript = document.createElement("script");
          schemaScript.type = "application/ld+json";
          schemaScript.id = "article-schema-jsonld";
          document.head.appendChild(schemaScript);
        }
        const cleanJson = selectedArticle.schemaMarkup.replace(/<\/?script[^>]*>/gi, "").trim();
        schemaScript.textContent = cleanJson;
      } else if (schemaScript) {
        schemaScript.remove();
      }

      // Notifier Mediavine / Journey du changement d'article et rafraîchir les emplacements publicitaires
      try {
        if (typeof window !== "undefined") {
          const w = window as any;
          if (w.journey && typeof w.journey.refresh === "function") {
            w.journey.refresh();
          } else if (w.journey && typeof w.journey.renderAds === "function") {
            w.journey.renderAds();
          }
          if (w.$adManagementConfig && typeof w.$adManagementConfig.refresh === "function") {
            w.$adManagementConfig.refresh();
          }
        }
      } catch (err) {
        // Safe fallback
      }

      return () => {
        const s = document.getElementById("article-schema-jsonld");
        if (s) s.remove();
      };
    }
  }, [selectedArticle]);

  const filteredArticles = useMemo(() => {
    const list = BLOG_ARTICLES.filter((article) => {
      const matchCategory = selectedCategory === "Tous" || article.category === selectedCategory;
      const matchSearch =
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.paragraphs.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchCategory && matchSearch;
    });
    return [...list].sort((a, b) => b.date.localeCompare(a.date));
  }, [selectedCategory, searchQuery]);

  const handleReadArticle = (article: BlogArticle) => {
    if (onSelectArticle) {
      onSelectArticle(article.slug);
    } else {
      setSelectedArticle(article.isSeoOptimized && article.seoContent ? article : enrichArticleWithFallback(article));
      window.history.pushState(null, "", `/${article.slug}`);
      window.scrollTo(0, 0);
    }
  };

  const handleBackToList = () => {
    if (onSelectArticle) {
      onSelectArticle(null);
    } else {
      setSelectedArticle(null);
      window.history.pushState(null, "", `/blog`);
      window.scrollTo(0, 0);
    }
  };

  // Toggle FAQ item open/close
  const toggleFaq = (index: number) => {
    setFaqOpenState(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  if (loadingSeo) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-8" id="ai-seo-loading-screen">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-150 shadow-sm space-y-6 animate-pulse">
          {/* Top Category Badge placeholder */}
          <div className="h-6 bg-slate-200 rounded-full w-24"></div>
          
          {/* Main Title placeholder */}
          <div className="space-y-3">
            <div className="h-8 bg-slate-200 rounded-full w-3/4"></div>
            <div className="h-8 bg-slate-200 rounded-full w-1/2"></div>
          </div>
          
          {/* Authors and metadata placeholders */}
          <div className="flex space-x-4 border-b border-slate-100 pb-6 pt-2">
            <div className="h-4 bg-slate-150 rounded w-20"></div>
            <div className="h-4 bg-slate-150 rounded w-32"></div>
            <div className="h-4 bg-slate-150 rounded w-24"></div>
          </div>
          
          {/* Callout box block item placeholder */}
          <div className="h-16 bg-slate-100 rounded-xl w-full"></div>
          
          {/* Content blocks placeholders */}
          <div className="space-y-4 pt-4">
            <div className="h-4 bg-slate-200 rounded w-full"></div>
            <div className="h-4 bg-slate-200 rounded w-11/12"></div>
            <div className="h-4 bg-slate-200 rounded w-4/5"></div>
            <div className="h-4 bg-slate-200 rounded w-11/12"></div>
          </div>
          
          {/* Visual card placeholder */}
          <div className="h-56 bg-slate-100 rounded-2xl w-full"></div>
          
          {/* Tail end blocks placeholders */}
          <div className="space-y-4 pt-4">
            <div className="h-4 bg-slate-200 rounded w-full"></div>
            <div className="h-4 bg-slate-150 rounded w-3/4"></div>
            <div className="h-4 bg-slate-200 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (selectedArticle) {
    // calculate total words dynamically
    const wordCount = selectedArticle.isSeoOptimized && selectedArticle.seoContent
      ? (
          selectedArticle.seoContent.introduction.split(" ").length +
          selectedArticle.seoContent.sections.reduce((acc, sec) => acc + sec.paragraphs.reduce((pAcc, p) => pAcc + p.split(" ").length, 0), 0) +
          selectedArticle.seoContent.bonusTip.content.split(" ").length +
          selectedArticle.seoContent.conclusion.split(" ").length +
          (selectedArticle.faq?.reduce((acc, item) => acc + item.question.split(" ").length + item.answer.split(" ").length, 0) || 0)
        )
      : selectedArticle.paragraphs.reduce((acc, p) => acc + p.split(" ").length, 0);

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8" id="blog-detail-container">
        {/* Fil d'Ariane SEO (Breadcrumbs) */}
        <Breadcrumbs
          items={[
            { label: "Blog & Carrière", url: "/blog", onClick: handleBackToList },
            { label: selectedArticle.title }
          ]}
        />
        
        {/* Back Link & Navigation row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-100">
          <button
            onClick={handleBackToList}
            id="blog-back-btn"
            className="inline-flex items-center space-x-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-orange-500 transition-colors group cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Retourner au blog carrière</span>
          </button>

          {/* Return button */}
        </div>

        {/* MEDIAVINE AD SLOT: ARTICLE TOP LEADERBOARD */}
        <div className="py-2">
          <AdSlot
            id="mediavine-ad-blog-article-top"
            adUnit="zonetalent_blog_article_top"
            format="leaderboard"
            className="max-w-4xl mx-auto"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Article detail card */}
          <article 
            className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-10 border border-slate-150 shadow-sm space-y-6 entry-content main-content" 
            id="blog-detail-article"
            data-ad-density="high"
            data-page-group="group-a"
          >
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-xs font-bold uppercase tracking-wider font-mono">
                  {getCategoryIcon(selectedArticle.category)}
                  {selectedArticle.category}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4.5xl font-extrabold text-slate-900 tracking-tight leading-tight font-display">
                {selectedArticle.isSeoOptimized && selectedArticle.seoContent ? selectedArticle.seoContent.h1 : selectedArticle.title}
              </h1>

              {/* Author info & Metadata */}
              <div className="flex flex-wrap items-center gap-y-2 gap-x-4 pt-2 pb-6 border-b border-slate-100 text-xs text-slate-500 font-sans">
                <div className="flex items-center space-x-1.5">
                  <User className="w-4 h-4 text-orange-500" />
                  <span className="font-semibold text-slate-700">{selectedArticle.author}</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>Publié le {selectedArticle.date.split("-").reverse().join("/")}</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span>Lecture : {selectedArticle.readTime}</span>
                </div>
              </div>
            </div>

            {/* Excerpt panel */}
            <p className="text-sm sm:text-base text-slate-600 font-sans italic border-l-4 border-orange-500 pl-4 bg-orange-50/40 py-3 rounded-r-xl">
              "{selectedArticle.excerpt}"
            </p>

            {/* Rich SEO Content versus Standard Content Rendering */}
            {selectedArticle.isSeoOptimized && selectedArticle.seoContent ? (
              <div className="space-y-8 pt-4">
                
                {/* Introduction section */}
                <div className="text-slate-700 text-sm sm:text-base leading-relaxed font-sans space-y-4">
                  {selectedArticle.seoContent.introduction.split("\n\n").map((introPara, idx) => (
                    <p
                      key={idx}
                      className={idx === 0 ? "first-letter:text-3.5xl first-letter:font-bold first-letter:text-orange-600 first-letter:mr-2 first-letter:float-left first-letter:leading-none" : ""}
                    >
                      {renderTextWithLinks(introPara.trim())}
                    </p>
                  ))}
                </div>

                {/* Table of Contents / Table des matières */}
                {selectedArticle.isSeoOptimized && selectedArticle.seoContent && (
                  <div className="bg-slate-50 border border-slate-150 rounded-2xl p-5 sm:p-6 space-y-4 my-6 animate-fade-in" id="table-of-contents">
                    <div className="flex items-center space-x-2 text-slate-800 font-bold text-xs sm:text-sm font-sans uppercase tracking-wider">
                      <FileText className="w-4 h-4 text-orange-500" />
                      <span>Table des matières</span>
                    </div>
                    <ol className="space-y-2 text-xs sm:text-sm text-slate-600 font-sans pl-1">
                      {selectedArticle.seoContent.sections.map((section, sIdx) => {
                        const id = `sec-${sIdx}`;
                        return (
                          <li key={sIdx} className="flex items-start space-x-2">
                            <span className="font-mono text-[11px] text-slate-400 mt-0.5 font-bold">{String(sIdx + 1).padStart(2, '0')}.</span>
                            <a 
                              href={`#${id}`} 
                              className="text-slate-700 hover:text-orange-500 hover:underline transition-colors font-semibold font-sans"
                              onClick={(e) => {
                                e.preventDefault();
                                const el = document.getElementById(id);
                                if (el) {
                                  el.scrollIntoView({ behavior: "smooth", block: "start" });
                                }
                              }}
                            >
                              {section.title}
                            </a>
                          </li>
                        );
                      })}
                      {selectedArticle.seoContent.bonusTip && (
                        <li className="flex items-start space-x-2">
                          <span className="font-mono text-[11px] text-slate-400 mt-0.5 font-bold">{String(selectedArticle.seoContent.sections.length + 1).padStart(2, '0')}.</span>
                          <a
                            href="#sec-bonus"
                            className="text-slate-700 hover:text-orange-500 hover:underline transition-colors font-semibold font-sans"
                            onClick={(e) => {
                              e.preventDefault();
                              const el = document.getElementById("sec-bonus");
                              if (el) {
                                el.scrollIntoView({ behavior: "smooth", block: "start" });
                              }
                            }}
                          >
                            Conseil Pratique : {selectedArticle.seoContent.bonusTip.title}
                          </a>
                        </li>
                      )}
                      {selectedArticle.faq && selectedArticle.faq.length > 0 && (
                        <li className="flex items-start space-x-2">
                          <span className="font-mono text-[11px] text-slate-400 mt-0.5 font-bold">{String(selectedArticle.seoContent.sections.length + (selectedArticle.seoContent.bonusTip ? 2 : 1)).padStart(2, '0')}.</span>
                          <a 
                            href="#blog-faq-section" 
                            className="text-slate-700 hover:text-orange-500 hover:underline transition-colors font-semibold font-sans"
                            onClick={(e) => {
                              e.preventDefault();
                              const el = document.getElementById("blog-faq-section");
                              if (el) {
                                el.scrollIntoView({ behavior: "smooth", block: "start" });
                              }
                            }}
                          >
                            Questions Fréquentes (FAQ)
                          </a>
                        </li>
                      )}
                    </ol>
                  </div>
                )}

                {/* Image 1 placed at its correct place in the article */}
                {selectedArticle.images?.[0] && (
                  <div className="space-y-1.5 my-8 animate-fade-in" id="blog-image-1">
                    <img 
                      src={getArticleImageSrc(0, selectedArticle.category, selectedArticle.images[0].alt)} 
                      alt={selectedArticle.images[0].alt} 
                      loading="lazy"
                      width="800"
                      height="450"
                      className="w-full h-auto max-h-[460px] aspect-video object-cover rounded-2xl shadow-sm border border-slate-150"
                      referrerPolicy="no-referrer"
                    />
                    <div className="text-center pt-2 max-w-xl mx-auto">
                      <p className="text-xs sm:text-sm font-semibold text-slate-500 font-sans italic tracking-tight">
                        {selectedArticle.images[0].alt}
                      </p>
                    </div>
                  </div>
                )}

                {/* Article main sections (H2 - H3) */}
                {selectedArticle.seoContent.sections.map((section, sIdx) => (
                  <div key={sIdx} className="space-y-4 scroll-mt-24" id={`sec-${sIdx}`}>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight leading-snug font-display pt-2">
                      {section.title}
                    </h2>
                    <div className="text-slate-700 text-sm sm:text-base leading-relaxed font-sans space-y-4">
                      {section.paragraphs.map((para, pIdx) => {
                        const content = renderParagraphContent(para, pIdx, false, onNavigateToOffers);

                        // Insertion d'un emplacement publicitaire Mediavine régulier et harmonieux
                        const shouldShowInContentAd = 
                          ((pIdx === 1 && section.paragraphs.length >= 2) || 
                           (pIdx === 0 && section.paragraphs.length === 1 && sIdx % 2 === 1)) && 
                          !para.includes("verificateur-cv-ats-gratuit");

                        return (
                          <React.Fragment key={pIdx}>
                            {content}
                            {shouldShowInContentAd && (
                              <AdSlot
                                id={`mediavine-ad-sec-${sIdx}`}
                                adUnit={`zonetalent_article_incontent_${sIdx}`}
                                format="incontent"
                                className="my-8"
                              />
                            )}
                          </React.Fragment>
                        );
                      })}
                    </div>

                    {/* Image 2 placed beautifully after section 1 */}
                    {sIdx === 0 && selectedArticle.images?.[1] && (
                      <div className="space-y-1.5 my-8 animate-fade-in" id="blog-image-2">
                        <img 
                          src={getArticleImageSrc(1, selectedArticle.category, selectedArticle.images[1].alt)} 
                          alt={selectedArticle.images[1].alt} 
                          loading="lazy"
                          width="800"
                          height="450"
                          className="w-full h-auto max-h-[460px] aspect-video object-cover rounded-2xl shadow-sm border border-slate-150"
                          referrerPolicy="no-referrer"
                        />
                        <div className="text-center pt-2 max-w-xl mx-auto">
                          <p className="text-xs sm:text-sm font-semibold text-slate-500 font-sans italic tracking-tight">
                            {selectedArticle.images[1].alt}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Image 3 placed beautifully after section 3 */}
                    {sIdx === 2 && selectedArticle.images?.[2] && (
                      <div className="space-y-1.5 my-8 animate-fade-in" id="blog-image-3">
                        <img 
                          src={getArticleImageSrc(2, selectedArticle.category, selectedArticle.images[2].alt)} 
                          alt={selectedArticle.images[2].alt} 
                          loading="lazy"
                          width="800"
                          height="450"
                          className="w-full h-auto max-h-[460px] aspect-video object-cover rounded-2xl shadow-sm border border-slate-150"
                          referrerPolicy="no-referrer"
                        />
                        <div className="text-center pt-2 max-w-xl mx-auto">
                          <p className="text-xs sm:text-sm font-semibold text-slate-500 font-sans italic tracking-tight">
                            {selectedArticle.images[2].alt}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {/* Practical bonus tip / Astro tip */}
                {selectedArticle.seoContent.bonusTip && (
                  <div className="bg-amber-50/70 border border-amber-250 rounded-2xl p-5 sm:p-6 space-y-3 scroll-mt-24" id="sec-bonus">
                    <div className="flex items-center space-x-2 text-amber-800">
                      <Sparkles className="w-5 h-5 text-amber-600" />
                      <h3 className="text-sm sm:text-base font-extrabold uppercase tracking-wider font-sans">
                        {selectedArticle.seoContent.bonusTip.title}
                      </h3>
                    </div>
                    <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                      {selectedArticle.seoContent.bonusTip.content}
                    </p>
                  </div>
                )}

                {/* Conclusion container */}
                <div className="space-y-3 border-t border-slate-100 pt-6">
                  <h3 className="text-lg font-extrabold text-slate-900 font-display">En Conclusion</h3>
                  <div className="space-y-3 text-slate-700 text-sm sm:text-base leading-relaxed font-sans">
                    {selectedArticle.seoContent.conclusion.split("\n\n").map((cPara, cIdx) => (
                      <p key={cIdx}>{renderTextWithLinks(cPara.trim())}</p>
                    ))}
                  </div>
                </div>

                {/* Collapsible/Interactive FAQ Accordion section */}
                {selectedArticle.faq && selectedArticle.faq.length > 0 && (
                  <div className="space-y-4 border-t border-slate-100 pt-8 scroll-mt-24" id="blog-faq-section">
                    <div className="flex items-center space-x-2">
                      <HelpCircle className="w-5 h-5 text-orange-500" />
                      <h2 className="text-lg sm:text-xl font-bold text-slate-900 font-display">
                        FAQ : {selectedArticle.seoMetadata?.motClePrincipal || selectedArticle.title}
                      </h2>
                    </div>
                    <div className="space-y-3">
                      {selectedArticle.faq.map((faqItem, fIdx) => {
                        const isOpen = !!faqOpenState[fIdx];
                        return (
                          <div key={fIdx} className="border border-slate-100 rounded-xl overflow-hidden bg-slate-50/50 hover:bg-slate-50 transition-colors">
                            <button
                              onClick={() => toggleFaq(fIdx)}
                              className="w-full text-left px-5 py-4 flex items-center justify-between font-semibold font-sans text-slate-800 text-xs sm:text-sm cursor-pointer"
                            >
                              <span>{faqItem.question}</span>
                              {isOpen ? <ChevronUp className="w-4 h-4 text-orange-500" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                            </button>
                            {isOpen && (
                              <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans border-t border-slate-50 bg-white">
                                {faqItem.answer}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Rich External & Internal Link Hub */}
                {selectedArticle.links && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-100 pt-8">
                    
                    {/* External list */}
                    {selectedArticle.links.external && (
                      <div className="space-y-3">
                        <span className="inline-flex items-center space-x-1 text-slate-400 text-xs font-bold uppercase tracking-wider font-mono">
                          <ExternalLink className="w-4.5 h-4.5 text-orange-500" />
                          <span>Ressources Officielles & Liens Utiles</span>
                        </span>
                        <ul className="space-y-2">
                          {selectedArticle.links.external.map((extLink, lIdx) => (
                            <li key={lIdx}>
                              <a
                                href={extLink.url}
                                target="_blank"
                                rel="noreferrer"
                                className="block p-3 rounded-xl border border-orange-100 hover:border-orange-200 bg-orange-50/10 hover:bg-orange-50/30 text-xs sm:text-sm font-semibold text-slate-800 hover:text-orange-600 transition-all font-sans"
                              >
                                {extLink.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Internal list */}
                    {(() => {
                      const list = selectedArticle.links?.internal || [];
                      const finalLinks = [...list];
                      if (finalLinks.length < 3) {
                        const relatedCandidates = BLOG_ARTICLES.filter(
                          (a) => a.slug !== selectedArticle.slug
                        );
                        const sameCategory = relatedCandidates.filter(
                          (a) => a.category === selectedArticle.category
                        );
                        const fallbackRelated = relatedCandidates.filter(
                          (a) => a.category !== selectedArticle.category
                        );
                        const mergedCandidates = [...sameCategory, ...fallbackRelated];
                        
                        for (const cand of mergedCandidates) {
                          if (finalLinks.length >= 3) break;
                          const condSlug = cand.slug.toLowerCase();
                          const isAlreadyLinked = finalLinks.some(
                            (link) =>
                              link.url.toLowerCase().includes(condSlug) ||
                              condSlug.includes(link.url.toLowerCase())
                          );
                          if (!isAlreadyLinked) {
                            finalLinks.push({
                              label: `Pour aller plus loin → ${cand.title}`,
                              url: `/blog/${cand.slug}`,
                            });
                          }
                        }
                      }
                      
                      if (finalLinks.length === 0) return null;
                      
                      return (
                        <div className="space-y-3">
                          <span className="inline-flex items-center space-x-1 text-slate-500 text-xs font-bold uppercase tracking-wider font-mono">
                            <LinkIcon className="w-4 h-4 text-orange-500" />
                            <span>Pour aller plus loin</span>
                          </span>
                          <ul className="space-y-2">
                            {finalLinks.slice(0, 3).map((intLink, lIdx) => {
                              const foundArt = getArticleFromUrl(intLink.url);
                              return (
                                <li key={lIdx}>
                                  <button
                                    onClick={() => {
                                      const isOfferUrl = intLink.url.includes("/offres") || intLink.url.includes("/emplois");
                                      if (isOfferUrl) {
                                        window.history.pushState(null, "", intLink.url);
                                        window.scrollTo(0, 0);
                                        return;
                                      }
                                      if (foundArt) {
                                        handleReadArticle(foundArt);
                                      } else {
                                        const fallbackArt = BLOG_ARTICLES[lIdx % BLOG_ARTICLES.length];
                                        if (fallbackArt) {
                                          handleReadArticle(fallbackArt);
                                        }
                                      }
                                    }}
                                    className="w-full text-left p-3.5 rounded-xl border border-orange-100 hover:border-orange-200 bg-orange-50/10 hover:bg-orange-50/30 text-xs sm:text-sm font-semibold text-slate-800 hover:text-orange-600 transition-all font-sans cursor-pointer flex items-center justify-between group"
                                  >
                                    <div className="flex items-center gap-2">
                                      {(intLink.url.includes("/offres") || intLink.url.includes("/emplois")) && (
                                        <Briefcase className="w-4 h-4 text-orange-500 flex-shrink-0" />
                                      )}
                                      <span>{intLink.label}</span>
                                    </div>
                                    <ArrowLeft className="w-4 h-4 text-orange-400 group-hover:translate-x-1 rotate-180 transition-transform flex-shrink-0" />
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      );
                    })()}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed font-sans pt-2">
                {selectedArticle.paragraphs.map((para, index) => {
                  const content = renderParagraphContent(para, index, true, onNavigateToOffers);

                  // Insertion d'un encart publicitaire Mediavine tous les 3 paragraphes
                  const shouldShowAd = (index === 2 || (index > 2 && index % 4 === 2)) && index < selectedArticle.paragraphs.length - 1;

                  return (
                    <React.Fragment key={index}>
                      {content}
                      {shouldShowAd && (
                        <AdSlot
                          id={`mediavine-ad-p-${index}`}
                          adUnit={`zonetalent_article_p_${index}`}
                          format="incontent"
                          className="my-8"
                        />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            )}

            {/* Bottom sharing & contact information */}
            <div className="mt-12 pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-sans">
              <p>Cet article vous a plu ? Partagez vos impressions avec nous : <a href="mailto:zonetalent.fr@gmail.com" className="text-orange-500 hover:underline font-bold">zonetalent.fr@gmail.com</a></p>
              <div className="flex items-center space-x-2">
                <span className="font-mono font-medium">ZoneTalent Rédaction © 2026</span>
              </div>
            </div>
          </article>

          {/* Blog Sidebar for sticky ad units and high engagement navigation */}
          <aside id="blog-detail-aside" className="lg:col-span-1 space-y-6 sidebar-content">
            {/* 1. Job search CTA Card */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-6 shadow-md space-y-4">
              <div className="flex items-center space-x-2 text-orange-400">
                <Briefcase className="w-5 h-5" />
                <h3 className="font-display font-bold text-sm tracking-tight text-white">Trouver un emploi en France</h3>
              </div>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                Accédez à des centaines d'opportunités actives en CDI, CDD, Alternance et Stage vérifiées sur ZoneTalent.
              </p>
              <div className="pt-1">
                <a
                  href="/offres"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow transition-all duration-200"
                >
                  <span>Explorer toutes les offres</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* 2. Free interactive tools */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/70 shadow-sm space-y-4">
              <h3 className="font-display font-bold text-xs uppercase tracking-wider text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-orange-500" />
                Outils Carrière Gratuits
              </h3>
              <div className="space-y-2.5 text-xs">
                <a
                  href="/verificateur-cv-ats-gratuit"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-orange-50/50 hover:border-orange-200 border border-slate-150 transition-all font-sans text-slate-700 hover:text-orange-600 group"
                >
                  <div className="flex items-center gap-2.5">
                    <FileText className="w-4 h-4 text-orange-500" />
                    <span className="font-semibold">Testeur de CV ATS</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </a>

                <a
                  href="/simulateur-salaire"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-orange-50/50 hover:border-orange-200 border border-slate-150 transition-all font-sans text-slate-700 hover:text-orange-600 group"
                >
                  <div className="flex items-center gap-2.5">
                    <Coins className="w-4 h-4 text-orange-500" />
                    <span className="font-semibold">Simulateur de Salaire</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </a>

                <a
                  href="/generateur-lettre-motivation"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-orange-50/50 hover:border-orange-200 border border-slate-150 transition-all font-sans text-slate-700 hover:text-orange-600 group"
                >
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-orange-500" />
                    <span className="font-semibold">Générateur de Lettre</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </a>

                <a
                  href="/simulateur-entretien"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-orange-50/50 hover:border-orange-200 border border-slate-150 transition-all font-sans text-slate-700 hover:text-orange-600 group"
                >
                  <div className="flex items-center gap-2.5">
                    <User className="w-4 h-4 text-orange-500" />
                    <span className="font-semibold">Simulateur Entretien RH</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </div>

            {/* 3. Related articles */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/70 shadow-sm space-y-4">
              <h3 className="font-display font-bold text-xs uppercase tracking-wider text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-orange-500" />
                Articles Recommandés
              </h3>
              <div className="space-y-3">
                {BLOG_ARTICLES.filter((a) => a.slug !== selectedArticle.slug)
                  .slice(0, 3)
                  .map((relArt) => (
                    <div
                      key={relArt.slug}
                      onClick={() => handleReadArticle(relArt)}
                      className="p-3 rounded-xl bg-slate-50 hover:bg-orange-50/40 border border-slate-100 cursor-pointer transition-all space-y-1.5 group"
                    >
                      <span className="text-[10px] font-bold text-orange-600 uppercase font-mono tracking-wider">
                        {relArt.category}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900 group-hover:text-orange-600 transition-colors line-clamp-2">
                        {relArt.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                        {relArt.excerpt}
                      </p>
                    </div>
                  ))}
              </div>
            </div>

            {/* 4. Emplacement publicitaire Mediavine Sidebar Sticky */}
            <AdSlot
              id="mediavine-ad-blog-sidebar"
              adUnit="zonetalent_blog_sidebar"
              format="rectangle"
              className="sticky top-24"
            />
          </aside>
        </div>

        {/* MEDIAVINE AD SLOT: ARTICLE BOTTOM LEADERBOARD */}
        <div className="max-w-4xl mx-auto pt-6">
          <AdSlot
            id="mediavine-ad-blog-article-bottom"
            adUnit="zonetalent_blog_article_bottom"
            format="leaderboard"
            className="w-full"
          />
        </div>

        {/* SECTION COMMENTAIRES ET AVIS DES LECTEURS */}
        <PublicCommentsSection
          contentType="article"
          contentId={selectedArticle.slug}
          contentTitle={selectedArticle.title}
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10" id="blog-list-container">
      {/* Fil d'Ariane SEO (Breadcrumbs) */}
      <Breadcrumbs
        items={[
          { label: "Blog & Conseils Carrière" }
        ]}
      />
      
      {/* Intro Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center justify-center space-x-2 px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-xs font-bold uppercase tracking-widest font-mono">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Espace Conseils & Carrière</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-display">
          Le Blog Carrière de <span className="text-orange-500">ZoneTalent</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-500 leading-relaxed font-sans font-medium">
          Retrouvez nos analyses pointues, guides réglementaires, astuces de rédaction de curriculum vitae d'impact et de méthodes d'embauche pour dynamiser votre réussite professionnelle en France.
        </p>
      </div>

      {/* Control panel: Search and Categories */}
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-6" id="blog-search-bar-block">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          
          {/* Keyword search field */}
          <div className="md:col-span-2 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              id="blog-keyword-search"
              placeholder="Rechercher des articles, des compétences, des lois..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 hover:bg-slate-100/70 focus:bg-white text-xs sm:text-sm text-slate-900 border border-slate-150 rounded-2xl outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-sans"
            />
          </div>

          {/* Result counter indicator */}
          <div className="text-right text-xs text-slate-400 font-mono pr-2">
            {filteredArticles.length} {filteredArticles.length > 1 ? "articles trouvés" : "article trouvé"}
          </div>
        </div>

        {/* Category Filters Row */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-50" id="blog-categories-group">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? "bg-orange-500 text-white shadow-sm"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {cat !== "Tous" && getCategoryIcon(cat)}
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* MEDIAVINE AD SLOT: CONSEILS CARRIERE LIST LEADERBOARD */}
      <div className="py-2">
        <AdSlot
          id="mediavine-ad-blog-list-top"
          adUnit="zonetalent_blog_list_top"
          format="leaderboard"
          className="max-w-4xl mx-auto"
        />
      </div>

      {/* Articles Grid list */}
      {filteredArticles.length > 0 ? (
        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 entry-content main-content" 
          id="blog-articles-grid"
          data-ad-density="high"
          data-page-group="group-a"
        >
          {filteredArticles.map((article) => {
            const enriched = enrichArticleWithFallback(article);
            const articleWordCount = enriched.isSeoOptimized && enriched.seoContent
              ? (
                  enriched.seoContent.introduction.split(" ").length +
                  enriched.seoContent.sections.reduce((acc, sec) => acc + sec.paragraphs.reduce((pAcc, p) => pAcc + p.split(" ").length, 0), 0) +
                  enriched.seoContent.bonusTip.content.split(" ").length +
                  enriched.seoContent.conclusion.split(" ").length +
                  (enriched.faq?.reduce((acc, item) => acc + item.question.split(" ").length + item.answer.split(" ").length, 0) || 0)
                )
              : enriched.paragraphs.reduce((acc, p) => acc + p.split(" ").length, 0);
            return (
              <article
                key={article.id}
                id={`blog-card-${article.slug}`}
                className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden group"
              >
                {/* Visual Accent */}
                <div className="h-2 bg-gradient-to-r from-orange-500 to-amber-500 w-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-orange-50 text-orange-600 rounded-full text-[10px] font-bold uppercase tracking-wider font-mono">
                        {getCategoryIcon(article.category)}
                        {article.category}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{articleWordCount} mots</span>
                    </div>

                    <h2 className="text-lg font-bold text-slate-900 group-hover:text-orange-500 tracking-tight leading-snug line-clamp-2 transition-colors font-display">
                      <a
                        href={`/${article.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleReadArticle(article);
                        }}
                        className="hover:underline text-inherit"
                      >
                        {article.title}
                      </a>
                    </h2>

                    <p className="text-slate-500 text-xs sm:text-sm line-clamp-3 leading-relaxed font-sans">
                      {article.excerpt}
                    </p>
                  </div>

                  {/* Footer metadata */}
                  <div className="pt-4 border-t border-slate-50 space-y-3">
                    <div className="flex items-center justify-between text-[11px] text-slate-400 font-sans">
                      <span className="font-medium text-slate-600 truncate max-w-[120px]">{article.author.split(",")[0]}</span>
                      <span className="flex items-center gap-1 font-mono">
                        <Clock className="w-3 h-3" />
                        {article.readTime}
                      </span>
                    </div>

                    <a
                      href={`/${article.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleReadArticle(article);
                      }}
                      className="block w-full text-center bg-slate-50 hover:bg-orange-500 hover:text-white text-slate-800 text-xs font-bold py-2.5 px-4 rounded-xl transition-all duration-300 cursor-pointer uppercase tracking-wider no-underline"
                    >
                      Lire l'article complet
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-100" id="blog-empty-state">
          <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-base font-bold text-slate-800">Aucun article ne correspond à votre recherche</h3>
          <p className="text-xs text-slate-400 mt-1">Essayez d'élargir vos filtres ou de vider la barre de recherche.</p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("Tous");
            }}
            className="mt-4 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-semibold cursor-pointer"
          >
            Réinitialiser les filtres
          </button>
        </div>
      )}

      {/* MEDIAVINE AD SLOT: CONSEILS CARRIERE LIST BOTTOM */}
      <div className="py-2">
        <AdSlot
          id="mediavine-ad-blog-list-bottom"
          adUnit="zonetalent_blog_list_bottom"
          format="incontent"
          className="max-w-4xl mx-auto"
        />
      </div>

      {/* SEO Bottom guide section */}
      <article 
        className="bg-orange-50/40 rounded-3xl p-6 sm:p-10 border border-orange-150/40 text-center entry-content main-content" 
        id="blog-bottom-seo-newsletter"
        data-ad-density="high"
        data-page-group="group-a"
      >
        <h3 className="text-base sm:text-lg font-bold text-slate-900 font-display">Besoin d'un accompagnement personnalisé ?</h3>
        <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-2xl mx-auto">
          Nos conseillers en Ressources Humaines de ZoneTalent.net vous répondent sous 24h ouvrées. Prenez directement contact pour revoir gratuitement votre CV ou auditer vos offres d'emploi d'entreprises.
        </p>
        <div className="mt-4">
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all"
          >
            Contacter nos conseillers RH
          </a>
        </div>
      </article>

    </div>
  );
}
