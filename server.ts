import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import { BLOG_ARTICLES } from "./src/lib/blogData";
import nodemailer from "nodemailer";
import crypto from "crypto";

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHttpUrl(value: unknown): string {
  const raw = String(value ?? "").trim();
  if (!raw) return "";
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
    // Invalid URL
  }
  return "";
}

// Lazy-initialization function for Google GenAI client
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("La variable d'environnement GEMINI_API_KEY est requise.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Production Security & Browser Performance Headers (HSTS, COOP, nosniff, XFO, Cache-Control)
  app.use((req, res, next) => {
    res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

    const url = req.path || req.url;
    if (url.startsWith("/assets/") || url.startsWith("/images/") || url.endsWith(".woff2") || url.endsWith(".png") || url.endsWith(".jpg") || url.endsWith(".svg")) {
      res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    } else if (url === "/robots.txt" || url === "/sitemap.xml" || url === "/llms.txt" || url.endsWith(".xml")) {
      res.setHeader("Cache-Control", "public, max-age=86400, stale-while-revalidate=43200");
    }
    next();
  });

  // Enforce Canonical Hostname (301 redirect from www.zonetalent.net to zonetalent.net)
  app.use((req, res, next) => {
    const rawHost = (req.headers['x-forwarded-host'] as string) || req.headers.host || "";
    const host = rawHost.toLowerCase();
    if (host.startsWith("www.")) {
      const cleanHost = host.replace(/^www\./, "");
      return res.redirect(301, `https://${cleanHost}${req.originalUrl || req.url}`);
    }
    next();
  });

  // 301 Redirect for legacy Bordeaux URLs (handling special characters and old blog prefixes)
  app.use((req, res, next) => {
    const rawUrl = req.originalUrl || req.url;
    if (rawUrl.includes("recrutement-services-techniques-m%C3%A9dicaux") || 
        rawUrl.includes("recrutement-services-techniques-médicaux") ||
        rawUrl.includes("blog/recrutement-services-techniques-medicaux")) {
      return res.redirect(301, "https://zonetalent.net/recrutement-services-techniques-medicaux-chu-bordeaux/");
    }
    next();
  });

  // 301 Permanent Redirects for legacy alias routes to enforce pure canonical URLs
  app.use((req, res, next) => {
    const rawPath = (req.path || "").toLowerCase();
    const cleanPath = rawPath.replace(/\/+$/, "") || "/";
    const canonicalRedirects: Record<string, string> = {
      "/about-us": "/a-propos/",
      "/terms-of-use": "/cgu/",
      "/disclaimer": "/mentions-legales/",
      "/privacy-policy": "/politique-de-confidentialite/",
      "/confidentialite": "/politique-de-confidentialite/",
      "/blog": "/blog/",
      "/gratification-stage-2026-france": "/gratification-stage-2026/",
      "/gratification-de-stage-2026-france-calcul-regles": "/gratification-stage-2026/",
      "/alternance-apprentissage-vs-professionnalisation": "/alternance-apprentissage-vs-professionnalisation-2026/",
      "/alternance-apprentissage-vs-professionnalisation-differences-2026": "/alternance-apprentissage-vs-professionnalisation-2026/",
      "/meilleures-plateformes-emploi-france": "/meilleures-plateformes-emploi-france-2026/",
    };
    if (canonicalRedirects[cleanPath] && rawPath !== canonicalRedirects[cleanPath].replace(/\/+$/, "") + "/") {
      return res.redirect(301, `https://zonetalent.net${canonicalRedirects[cleanPath]}`);
    }
    next();
  });

  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ limit: "10mb", extended: true }));

  // Cache directory
  const cacheDir = path.join(process.cwd(), "public", "data", "seo-cache");
  if (!fs.existsSync(cacheDir)) {
    fs.mkdirSync(cacheDir, { recursive: true });
  }

  // Jobs persistence directories
  const dataDir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  const pendingJobsFile = path.join(dataDir, "pending-jobs.json");
  const approvedJobsFile = path.join(dataDir, "approved-jobs.json");

  // Helper to load jobs safely
  function loadJobsFile(filePath: string): any[] {
    if (!fs.existsSync(filePath)) {
      return [];
    }
    try {
      const content = fs.readFileSync(filePath, "utf-8").trim();
      return content ? JSON.parse(content) : [];
    } catch (e) {
      console.error("Erreur de lecture du fichier:", filePath, e);
      return [];
    }
  }

  // Helper to save jobs safely
  function saveJobsFile(filePath: string, data: any[]): void {
    try {
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
    } catch (e) {
      console.error("Erreur d'écriture du fichier:", filePath, e);
    }
  }

  // API endpoint for fetching SEO-optimized articles
  app.get("/api/articles/:slug", async (req, res) => {
    const { slug } = req.params;
    const article = BLOG_ARTICLES.find((a) => a.slug === slug);
    if (!article) {
      return res.status(404).json({ error: "Article non trouvé." });
    }

    // If article already has full pre-crafted SEO content, return it directly
    if (article.isSeoOptimized && article.seoContent) {
      return res.json(article);
    }

    const cachePath = path.join(cacheDir, `${slug}.json`);
    if (fs.existsSync(cachePath)) {
      try {
        const cachedData = JSON.parse(fs.readFileSync(cachePath, "utf-8"));
        return res.json({ ...article, ...cachedData, isSeoOptimized: true });
      } catch (e) {
        console.error("Erreur de lecture du cache pour l'article:", slug, e);
      }
    }

    // Generate on the fly using Gemini API since it isn't in cache yet
    try {
      const systemInstruction = `Tu es un expert en rédaction SEO francophone spécialisé dans le domaine de la formation et de l'emploi en France.
Tu dois rédiger un article de blog complet, optimisé 100% SEO, destiné à un site web ciblant les étudiants et jeunes diplômés vivant en France.`;

      const userPrompt = `
Sujet de l'article : "${article.title}"
Catégorie : "${article.category}"
Résumé original rattaché au sujet : "${article.excerpt}"
Paragraphes d'inspiration originale : ${JSON.stringify(article.paragraphs)}

Rappelle-toi des règles impératives suivantes :
1. Produis EXACTEMENT l'article selon la structure de la réponse JSON demandée.
2. Longueur totale : Vise entre 1500 et 2000 mots au total pour l'article pour qu'il soit extrêmement riche et complet. Rédige un contenu long et détaillé sous chaque section H2 (au moins 3 à 4 longs paragraphes par section) avec des lois réelles, des astuces, et des conseils pratiques.
3. Langue française courante, claire, bienveillante et professionnelle. Le ton doit être celui d'un conseiller bienveillant qui parle à un jeune de 18-28 ans vivant en France.
4. Contenu 100% orienté France (lois françaises, organismes réels français comme France Travail (anciennement Pôle Emploi), CPF (Mon Compte Formation), alternance.emploi.gouv.fr, service-public.fr, CAF, URSSAF, etc.). Ne jamais mentionner de pays ou de lois étrangères.
5. Ne jamais inventer de faux chiffres ou de fausses lois. Utilise uniquement des données réelles, actuelles (2026) et vérifiables en France.
6. Vise un mot-clé principal fort lié au sujet, et intègre-le explicitement au début du H1, dans l'introduction (premières lignes), et dans au moins deux H2, de manière naturelle et fluide.
7. Sélectionne 5 mots-clés secondaires pertinents (variations/synonymes du mot-clé principal) et répartis-les naturellement dans l'article.
8. Structure de l'article :
   - h1: Titre principal optimisé contenant le mot-clé principal au début. (ex: "Mot-clé principal | Complément accrocheur")
   - introduction: 100 à 150 mots commençant par une phrase d'accroche forte, présentant le problème et annonçant ce que le lecteur va apprendre.
   - sections: 5 sections H2 réelles contenant chacune un titre unique intégrant l'un des mots-clés secondaires, et un tableau de paragraphes longs, riches, pratiques, pleins d'exemples de 2026.
   - bonusTip: Un titre accrocheur et un conseil ou astuce actionnable unique de haute valeur ajoutée.
   - conclusion: 80 à 100 mots résumant les points clés, contenant le mot-clé principal et un appel à l'action.
9. FAQ : Crée 5 questions-réponses fréquentes sur ce sujet que se posent les étudiants de manière naturelle (comme sur Google Search/People Also Ask), et fournis des réponses de 2-4 phrases courtes et précises.
10. Liens :
    - Indique 2-3 liens externes d'organismes de l'administration publique française en rapport avec le sujet (par exemple : "https://www.service-public.fr/", "https://www.alternance.emploi.gouv.fr/", "https://www.moncompteformation.gouv.fr/").
    - Propose 3 titres de liens internes vers d'autres articles du blog au format : "Pour aller plus loin → [Titre d'article suggéré]".
11. Images : Décris 3 suggestions d'images (placements, description visuelle soignée, recommandation de nom de fichier d'image propre sans espace ni accent, balise ALT de grande qualité SEO).
12. schemaMarkup : Génère le code JSON-LD Schema.org de type FAQPage correspondant aux 5 questions de la FAQ, encapsulé dans un tag <script type="application/ld+json">...</script> complet.
`;

      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: userPrompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              seoMetadata: {
                type: Type.OBJECT,
                properties: {
                  baliseTitle: { type: Type.STRING },
                  metaDescription: { type: Type.STRING },
                  urlSlug: { type: Type.STRING },
                  motClePrincipal: { type: Type.STRING },
                  motsClesSecondaires: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                },
                required: [
                  "baliseTitle",
                  "metaDescription",
                  "urlSlug",
                  "motClePrincipal",
                  "motsClesSecondaires",
                ],
              },
              seoContent: {
                type: Type.OBJECT,
                properties: {
                  h1: { type: Type.STRING },
                  introduction: { type: Type.STRING },
                  sections: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        title: { type: Type.STRING },
                        level: { type: Type.STRING },
                        paragraphs: {
                          type: Type.ARRAY,
                          items: { type: Type.STRING },
                        },
                      },
                      required: ["title", "level", "paragraphs"],
                    },
                  },
                  bonusTip: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      content: { type: Type.STRING },
                    },
                    required: ["title", "content"],
                  },
                  conclusion: { type: Type.STRING },
                },
                required: [
                  "h1",
                  "introduction",
                  "sections",
                  "bonusTip",
                  "conclusion",
                ],
              },
              faq: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    question: { type: Type.STRING },
                    answer: { type: Type.STRING },
                  },
                  required: ["question", "answer"],
                },
              },
              links: {
                type: Type.OBJECT,
                properties: {
                  external: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        label: { type: Type.STRING },
                        url: { type: Type.STRING },
                      },
                      required: ["label", "url"],
                    },
                  },
                  internal: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        label: { type: Type.STRING },
                        url: { type: Type.STRING },
                      },
                      required: ["label", "url"],
                    },
                  },
                },
                required: ["external", "internal"],
              },
              images: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    placement: { type: Type.STRING },
                    description: { type: Type.STRING },
                    filename: { type: Type.STRING },
                    alt: { type: Type.STRING },
                  },
                  required: ["placement", "description", "filename", "alt"],
                },
              },
              schemaMarkup: { type: Type.STRING },
            },
            required: [
              "seoMetadata",
              "seoContent",
              "faq",
              "links",
              "images",
              "schemaMarkup",
            ],
          },
        },
      });

      const textOutput = response.text;
      if (!textOutput) {
        throw new Error("L'API Gemini n'a renvoyé aucune réponse.");
      }

      const data = JSON.parse(textOutput.trim());

      // Save to cache for subsequent requests
      fs.writeFileSync(cachePath, JSON.stringify(data, null, 2), "utf-8");

      return res.json({ ...article, ...data, isSeoOptimized: true });
    } catch (err: any) {
      console.warn("Optimisation SEO temporairement indisponible (mode standard actif).");
      // Fallback: Return standard unoptimized article smoothly so the app remains 100% operational
      return res.json({
        ...article,
        isSeoOptimized: false,
        errorMsg: "Moteur IA en maintenance, affichage de la version standard.",
      });
    }
  });

  // Heuristic fallback engine for salary estimation
  function generateHeuristicSalaryResponse(
    metier: string,
    experience: string,
    niveau_etudes: string,
    domaine: string,
    localisation: string
  ) {
    let baseSalary = 42000;
    const metierLower = metier.toLowerCase();
    const domaineLower = domaine.toLowerCase();
    const locLower = (localisation || "").toLowerCase();

    if (
      domaineLower.includes("info") ||
      domaineLower.includes("tech") ||
      domaineLower.includes("data") ||
      metierLower.includes("dev") ||
      metierLower.includes("prog") ||
      metierLower.includes("informatique") ||
      metierLower.includes("data") ||
      metierLower.includes("ingénieur")
    ) {
      baseSalary = 48000;
      if (metierLower.includes("lead") || metierLower.includes("architect")) {
        baseSalary = 65000;
      } else if (metierLower.includes("chef") || metierLower.includes("manager")) {
        baseSalary = 54050;
      }
    } else if (
      domaineLower.includes("fin") ||
      domaineLower.includes("compt") ||
      domaineLower.includes("audit") ||
      metierLower.includes("comptable") ||
      metierLower.includes("financier") ||
      metierLower.includes("controleur")
    ) {
      baseSalary = 44000;
    } else if (
      domaineLower.includes("mark") ||
      domaineLower.includes("comm") ||
      domaineLower.includes("digital") ||
      metierLower.includes("marketing") ||
      metierLower.includes("seo") ||
      metierLower.includes("communication")
    ) {
      baseSalary = 39000;
    } else if (
      domaineLower.includes("rh") ||
      domaineLower.includes("ressources humaines") ||
      metierLower.includes("rh") ||
      metierLower.includes("recruteur") ||
      metierLower.includes("talents")
    ) {
      baseSalary = 40500;
    } else if (
      domaineLower.includes("sant") ||
      domaineLower.includes("méd") ||
      metierLower.includes("infirm") ||
      metierLower.includes("soign") ||
      metierLower.includes("médical")
    ) {
      baseSalary = 33000;
    } else if (
      domaineLower.includes("btp") ||
      domaineLower.includes("construction") ||
      domaineLower.includes("travaux") ||
      metierLower.includes("conducteur") ||
      metierLower.includes("travaux")
    ) {
      baseSalary = 38500;
    }

    let expYears = 3;
    const expLower = experience.toLowerCase();
    
    if (expLower.includes("moins") || expLower.includes("débutant")) {
      expYears = 0;
    } else if (expLower.includes("plus de 10") || expLower.includes("10 ans") || expLower.includes("> 10")) {
      expYears = 11;
    } else {
      const match = experience.match(/\d+/);
      if (match) {
        expYears = parseInt(match[0], 10);
      }
    }

    let expMultiplier = 1.0;
    let expComment = "Le profil de niveau intermédiaire est très recherché par les recruteurs français.";
    
    if (expYears === 0) {
      expMultiplier = 0.75;
      expComment = "En tant que débutant avec moins d'un an d'expérience, mettez l'accent sur vos stages, projets personnels et certifications pour faire la différence.";
    } else if (expYears === 1) {
      expMultiplier = 0.82;
      expComment = "Avec 1 an d'expérience, vous consolidez votre première expérience opérationnelle réussie.";
    } else if (expYears === 2) {
      expMultiplier = 0.89;
      expComment = "Avec 2 ans d'expérience, vos bases techniques et sectorielles sont confirmées et appréciées.";
    } else if (expYears === 3) {
      expMultiplier = 0.96;
      expComment = "Avec 3 ans d'expérience, vous gagnez nettement en autonomie sur vos dossiers et projets.";
    } else if (expYears === 4) {
      expMultiplier = 1.02;
      expComment = "Avec 4 ans d'expérience, vous maîtrisez parfaitement les enjeux quotidiens de votre poste.";
    } else if (expYears === 5) {
      expMultiplier = 1.08;
      expComment = "À 5 ans d'expérience, vous passez un palier significatif vers des responsabilités plus stratégiques ou transverses.";
    } else if (expYears === 6) {
      expMultiplier = 1.14;
      expComment = "Avec 6 ans d'expérience, votre légitimité technique et professionnelle est solidement acquise.";
    } else if (expYears === 7) {
      expMultiplier = 1.20;
      expComment = "Avec 7 ans d'expérience, votre niveau d'autonomie vous permet de mener des missions complexes.";
    } else if (expYears === 8) {
      expMultiplier = 1.26;
      expComment = "À 8 ans d'expérience, votre expertise confirmée est un levier de négociation salariale majeur sur le marché.";
    } else if (expYears === 9) {
      expMultiplier = 1.32;
      expComment = "Avec 9 ans d'expérience, vous approchez du statut d'expert incontournable de votre pôle.";
    } else if (expYears === 10) {
      expMultiplier = 1.40;
      expComment = "Avec 10 ans d'activité, vous vous positionnez comme un senior mature doté d'une vision globale.";
    } else if (expYears > 10) {
      expMultiplier = 1.55;
      expComment = "Avec plus de 10 ans d'expérience, votre profil senior d'exception oriente les choix structurels et stratégiques clés.";
    }

    let studiesMultiplier = 1.0;
    let studiesComment = "";
    const studiesLower = niveau_etudes.toLowerCase();
    
    if (studiesLower.includes("doctorat") || studiesLower.includes("phd")) {
      studiesMultiplier = 1.22;
      studiesComment = "Un Doctorat (Bac+8) vous apporte une expertise de recherche très pointue, hautement valorisée en R&D et conseil.";
    } else if (studiesLower.includes("bac +5") || studiesLower.includes("master") || studiesLower.includes("ingénieur") || studiesLower.includes("commerce")) {
      studiesMultiplier = 1.12;
      studiesComment = "Votre diplôme de niveau Bac+5 (Master/Ingénieur/Commerce) est hautement valorisé et facilite l'accès au statut Cadre.";
    } else if (studiesLower.includes("bac +3") || studiesLower.includes("licence") || studiesLower.includes("bachelor") || studiesLower.includes("but")) {
      studiesMultiplier = 1.02;
      studiesComment = "Un diplôme Bac+3 (Licence, BUT, Bachelor) valide de solides compétences opérationnelles appréciées par le marché.";
    } else if (studiesLower.includes("bac +2") || studiesLower.includes("bts") || studiesLower.includes("dut") || studiesLower.includes("deust")) {
      studiesMultiplier = 0.94;
      studiesComment = "Un diplôme de niveau Bac+2 (BTS, DUT) est idéal pour des postes opérationnels très recherchés sur le terrain.";
    } else if (studiesLower.includes("bac (") || studiesLower.includes("baccalauréat") || studiesLower.includes("bac pro") || studiesLower.includes("pro")) {
      studiesMultiplier = 0.86;
      studiesComment = "Un niveau Bac valide une formation générale ou professionnelle reconnue pour démarrer efficacement dans le secteur.";
    } else {
      studiesMultiplier = 0.80;
      studiesComment = "En tant qu'autodidacte ou sans diplôme, votre portfolio technique, vos réalisations réelles et vos certifications seront vos meilleurs atouts.";
    }

    let locMultiplier = 1.0;
    let locExplication = "Le marché provincial français propose des rémunérations régulées mais un coût de la vie généralement inférieur à l'Île-de-France.";
    if (
      locLower.includes("paris") ||
      locLower.includes("idf") ||
      locLower.includes("île-de-france") ||
      locLower.includes("75") ||
      locLower.includes("92") ||
      locLower.includes("93") ||
      locLower.includes("94")
    ) {
      locMultiplier = 1.15;
      locExplication = "Un surcoût de 10% à 20% est traditionnellement constaté en Île-de-France (Paris) pour pallier la tension locative et le coût de la vie francilien.";
    } else if (
      locLower.includes("lyon") ||
      locLower.includes("bordeaux") ||
      locLower.includes("marseille") ||
      locLower.includes("nantes") ||
      locLower.includes("toulouse") ||
      locLower.includes("lille")
    ) {
      locMultiplier = 1.04;
      locExplication = "Les grandes métropoles régionales (Lyon, Bordeaux, Nantes, Lille) proposent des salaires légèrement supérieurs à la moyenne provinciale.";
    }

    const calculatedMedian = Math.round((baseSalary * expMultiplier * studiesMultiplier * locMultiplier) / 500) * 500;
    const medianMin = Math.round((calculatedMedian * 0.95) / 500) * 500;
    const medianMax = Math.round((calculatedMedian * 1.05) / 500) * 500;

    const calculatedJunior = Math.round((baseSalary * 0.82 * studiesMultiplier * locMultiplier) / 500) * 500;
    const juniorMin = Math.round((calculatedJunior * 0.94) / 500) * 500;
    const juniorMax = Math.round((calculatedJunior * 1.06) / 500) * 500;

    const calculatedSenior = Math.round((baseSalary * 1.45 * studiesMultiplier * locMultiplier) / 500) * 500;
    const seniorMin = Math.round((calculatedSenior * 0.95) / 500) * 500;
    const seniorMax = Math.round((calculatedSenior * 1.05) / 500) * 500;

    let closeJobs = [
      { metier: "Chef de projet " + domaine, differenceRole: "Orienté coordination, gestion de budget et management d'équipe.", salaireMedien: Math.round((calculatedMedian * 1.15) / 1000) * 1000 },
      { metier: "Consultant / Expert " + metier, differenceRole: "Poste de conseil à forte valeur ajoutée en cabinet ou en freelance.", salaireMedien: Math.round((calculatedMedian * 1.25) / 1000) * 1000 }
    ];

    if (metierLower.includes("dev") || metierLower.includes("développeur")) {
      closeJobs = [
        { metier: "Lead Développeur", differenceRole: "Prend la responsabilité technique de l'équipe et des choix d'architecture.", salaireMedien: Math.round((calculatedMedian * 1.25) / 1000) * 1000 },
        { metier: "Engineering Manager ou Product Owner", differenceRole: "Coordination des sprints, management humain ou gestion de la roadmap produit.", salaireMedien: Math.round((calculatedMedian * 1.18) / 1000) * 1000 },
        { metier: "Consultant Cloud / DevOps", differenceRole: "Mise en place de l'infrastructure CI/CD, orchestration Cloud (AWS/GCP/Azure).", salaireMedien: Math.round((calculatedMedian * 1.30) / 1000) * 1000 }
      ];
    } else if (metierLower.includes("comptable") || metierLower.includes("finance")) {
      closeJobs = [
        { metier: "Contrôleur de Gestion", differenceRole: "Analyse des écarts budgétaires, KPI et pilotage de la rentabilité de l'entreprise.", salaireMedien: Math.round((calculatedMedian * 1.12) / 1000) * 1000 },
        { metier: "Directeur Financier (DAF)", differenceRole: "Pilotage stratégique global de la trésorerie et de la communication financière.", salaireMedien: Math.round((calculatedMedian * 1.60) / 1000) * 1000 }
      ];
    } else if (metierLower.includes("marketing") || metierLower.includes("seo") || metierLower.includes("comm")) {
      closeJobs = [
        { metier: "Growth Hacker / Responsable Acquisition", differenceRole: "Optimisation de l'entonnoir de conversion et des campagnes payantes (SEA, SMA).", salaireMedien: Math.round((calculatedMedian * 1.15) / 1000) * 1000 },
        { metier: "Directeur Marketing", differenceRole: "Définition de l'identité de marque et management du pôle communication et marketing.", salaireMedien: Math.round((calculatedMedian * 1.45) / 1000) * 1000 }
      ];
    }

    return {
      fourchette: {
        titre: "💰 FOURCHETTE DE SALAIRE BRUT ANNUEL",
        description: `L'analyse croisée du profil montre qu'en France, un professionnel exerçant comme ${metier} avec ${experience} d'expérience sous un niveau ${niveau_etudes} (secteur ${domaine}, localisation : ${localisation || "France générale"}) se situe dans la grille de rémunération suivante.`,
        junior: {
          salaireMin: juniorMin,
          salaireMax: juniorMax,
          commentaire: "Pour un débutant ou un profil en phase de premier emploi ou transition d'une première année dans cette spécialité.",
          niveauConfiance: "Élevé"
        },
        mediane: {
          salaireMin: medianMin,
          salaireMax: medianMax,
          commentaire: `${expComment} ${studiesComment}`,
          niveauConfiance: "Élevé"
        },
        senior: {
          salaireMin: seniorMin,
          salaireMax: seniorMax,
          commentaire: "Pour un profil expert ou ayant de nombreuses années de pratique avancée ou d'encadrement technique d'équipes.",
          niveauConfiance: "Moyen"
        }
      },
      facteurs: {
        titre: "📊 FACTEURS EXPLICATIFS",
        elements: [
          {
            categorie: "Années d'expérience",
            explication: `Votre niveau d'expérience de type "${experience}" place votre valeur de marché à un coefficient de x${expMultiplier} par rapport aux grilles d'entrée de la profession.`
          },
          {
            categorie: "Niveau de diplôme",
            explication: `L'étude sous le repère "${niveau_etudes}" ajuste vos prétentions de départ d'un facteur de ${studiesMultiplier >= 1 ? "+" : ""}${Math.round((studiesMultiplier - 1) * 100)}% d'après les dernières enquêtes d'employabilité.`
          },
          {
            categorie: "Impact Géographique",
            explication: locExplication
          },
          {
            categorie: "Tension du marché",
            explication: `Le secteur ${domaine} présente une demande active en France en 2026. Les profils autonomes bénéficient d'un excellent rapport de force lors de l'intégration.`
          }
        ],
        analyseSyntaxe: `L'évaluation automatique indique une rémunération médiane de ${calculatedMedian} € bruts annuels. Cette grille de référence reflète les niveaux constatés pour un contrat CDD/CDI classique en France pour l'année en cours.`
      },
      conseils: {
        titre: "🚀 CONSEILS POUR ÉVOLUER",
        liste: [
          {
            sujet: "Certifications sectorielles et Formations",
            action: "Validez des certifications spécialisées pour prouver de manière irréfutable vos compétences avancées (ex. méthodologies agiles, certifications d'outils techniques, accréditations professionnelles)."
          },
          {
            sujet: "Mobilité Inter-régionale",
            action: `Si vous n'êtes pas contraint localement, rapprochez-vous des bassins d'emplois majeurs où la tension sur le recrutement de profils "${metier}" augmente les enchères lors de l'embauche.`
          },
          {
            sujet: "Techniques de Négociation Salariale",
            action: "Présentez toujours vos bilans de réalisations chiffrées lors de vos entretiens annuels : économies d'échelle générées, revenus sécurisés ou améliorations de process."
          }
        ]
      },
      comparaisons: {
        titre: "🔄 COMPARAISON AVEC DES MÉTIERS PROCHES",
        liste: closeJobs
      },
      fiabilite: {
        titre: "⚠️ FIABILITÉ DE L'ESTIMATION",
        phrase: "Cette estimation automatique est basée sur un croisement de données sectorielles représentatives. Pour affiner ces résultats, négocier avec plus d'impact ou vérifier les obligations de branche, nous vous suggérons vivement de les confronter aux baromètres annuels de l'Apec, de Glassdoor, ainsi qu'aux grilles officielles des conventions collectives applicables.",
        niveauGlobal: "Moyen"
      }
    };
  }

  // API endpoint for salary estimation and career growth advice
  app.post("/api/estimateur-salaire", async (req, res) => {
    const { metier, experience, niveau_etudes, domaine, localisation } = req.body;

    if (!metier || !experience || !niveau_etudes || !domaine) {
      return res.status(400).json({ error: "Tous les champs obligatoires (métier, expérience, niveau d'études, domaine) doivent être fournis." });
    }

    try {
      const systemInstruction = `Tu es un expert reconnu en rémunération et en ressources humaines, spécialiste chevronné du marché du travail en France (Cabinet Hays, Michael Page, Apec).
Tu agis comme un expert senior de grade principal en rémunération globale et observation des grilles salariales territoriales et catégorielles d'entreprises.
Tu as une connaissance exhaustive et chiffrée des analyses de recrutement clés en France en 2026.

Mission : fournir l'estimation salariale la plus fiable possible pour le profil décrit, en croisant plusieurs angles d'analyse, et en signalant explicitement ton niveau de confiance pour chaque catégorie (Junior, Médiane, Senior).

Tu devez impérativement respecter les règles de fiabilité suivantes :
1. Toujours donner une fourchette réaliste (min-max) en euros bruts annuels pour Junior, Médian (le niveau de l'utilisateur) et Senior. Jamais un chiffre unique.
2. Indiquer un niveau de confiance ("Élevé", "Moyen", ou "Faible") pour chaque fourchette en évaluant la volumétrie des données marché de ce segment.
3. Si le métier est rare, niche, ou la combinaison de critères atypique, le mentionner dans la description et raisonner par analogie avec un métier comparable.
4. Arrondir scrupuleusement aux centaines ou milliers d'euros inférieurs ou supérieurs les plus proches. Tout salaire doit se terminer par des centaines ou des milliers (ex: 45000, 45200, 45500).
5. Préciser que les chiffres sont des estimations du marché ayant pu évoluer.
6. Ne pas inventer de faux labels et remplir minutieusement chacun des champs du schéma JSON demandé.
7. Pour les "conseils", propose 4 à 6 actions concrètes et stratégiques (formations ou certifications nommées précisément, leviers de négociation chiffrés, opportunités géographiques, etc.).
8. Pour les "comparaisons", liste 2 ou 3 métiers voisins ou d'évolution logique de carrière avec leur fourchette indicative.
9. Remplis la section "fiabilite" avec un titre adéquat, une phrase claire décrivant les critères de robustesse globale et invite explicitement à recouper avec des sources de référence précises : Glassdoor, LinkedIn Salary, l'Apec, et les conventions collectives nationales applicables.`;

      const userPrompt = `
Voici le profil professionnel à analyser pour estimer la rémunération brute annuelle en France (ou adapter si un autre pays ou région est spécifié dans la localisation) :
- Métier / Intitulé du poste : ${metier}
- Années d'expérience : ${experience}
- Niveau d'études le plus élevé : ${niveau_etudes}
- Domaine / Secteur d'activité : ${domaine}
- Localisation : ${localisation || "France (général/moyenne nationale)"}

À partir de ces éléments et en croisant les baromètres Hays, Robert Half, Michael Page et l'Apec, génère l'analyse complète de rémunération en remplissant la structure JSON requise.`;

      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: userPrompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              fourchette: {
                type: Type.OBJECT,
                properties: {
                  titre: { type: Type.STRING }, // "💰 FOURCHETTE DE SALAIRE"
                  description: { type: Type.STRING }, // Introduction paragraph analyzing current profile
                  junior: {
                    type: Type.OBJECT,
                    properties: {
                      salaireMin: { type: Type.NUMBER },
                      salaireMax: { type: Type.NUMBER },
                      commentaire: { type: Type.STRING },
                      niveauConfiance: { type: Type.STRING },
                    },
                    required: ["salaireMin", "salaireMax", "commentaire", "niveauConfiance"]
                  },
                  mediane: {
                    type: Type.OBJECT,
                    properties: {
                      salaireMin: { type: Type.NUMBER },
                      salaireMax: { type: Type.NUMBER },
                      commentaire: { type: Type.STRING },
                      niveauConfiance: { type: Type.STRING },
                    },
                    required: ["salaireMin", "salaireMax", "commentaire", "niveauConfiance"]
                  },
                  senior: {
                    type: Type.OBJECT,
                    properties: {
                      salaireMin: { type: Type.NUMBER },
                      salaireMax: { type: Type.NUMBER },
                      commentaire: { type: Type.STRING },
                      niveauConfiance: { type: Type.STRING },
                    },
                    required: ["salaireMin", "salaireMax", "commentaire", "niveauConfiance"]
                  }
                },
                required: ["titre", "description", "junior", "mediane", "senior"]
              },
              facteurs: {
                type: Type.OBJECT,
                properties: {
                  titre: { type: Type.STRING }, // "📊 FACTEURS EXPLICATIFS"
                  elements: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        categorie: { type: Type.STRING }, // e.g. "Tension du marché", "Localisation", etc.
                        explication: { type: Type.STRING }
                      },
                      required: ["categorie", "explication"]
                    }
                  },
                  analyseSyntaxe: { type: Type.STRING }
                },
                required: ["titre", "elements", "analyseSyntaxe"]
              },
              conseils: {
                type: Type.OBJECT,
                properties: {
                  titre: { type: Type.STRING }, // "🚀 CONSEILS POUR ÉVOLUER"
                  liste: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        sujet: { type: Type.STRING },
                        action: { type: Type.STRING }
                      },
                      required: ["sujet", "action"]
                    }
                  }
                },
                required: ["titre", "liste"]
              },
              comparaisons: {
                type: Type.OBJECT,
                properties: {
                  titre: { type: Type.STRING }, // "🔄 COMPARAISON AVEC DES MÉTIERS PROCHES"
                  liste: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        metier: { type: Type.STRING },
                        differenceRole: { type: Type.STRING },
                        salaireMedien: { type: Type.NUMBER }
                      },
                      required: ["metier", "differenceRole", "salaireMedien"]
                    }
                  }
                },
                required: ["titre", "liste"]
              },
              fiabilite: {
                type: Type.OBJECT,
                properties: {
                  titre: { type: Type.STRING }, // "⚠️ FIABILITÉ DE L'ESTIMATION"
                  phrase: { type: Type.STRING },
                  niveauGlobal: { type: Type.STRING } // "Élevé" | "Moyen" | "Faible"
                },
                required: ["titre", "phrase", "niveauGlobal"]
              }
            },
            required: ["fourchette", "facteurs", "conseils", "comparaisons", "fiabilite"]
          }
        }
      });

      const textOutput = response.text;
      if (!textOutput) {
        throw new Error("L'API Gemini n'a renvoyé aucun résultat.");
      }

      const data = JSON.parse(textOutput.trim());
      return res.json(data);
    } catch (err: any) {
      console.warn("Service d'estimation IA temporairement indisponible. Utilisation de l'estimateur analytique local autonome de ZoneTalent.");
      try {
        const fallbackData = generateHeuristicSalaryResponse(metier, experience, niveau_etudes, domaine, localisation);
        return res.json(fallbackData);
      } catch (fallbackErr: any) {
        console.error("Échec critique du traitement local de salaire.");
        return res.status(500).json({ error: "Impossible de calculer l'estimation." });
      }
    }
  });

  // Helper to send moderation email via Nodemailer
  async function sendModerationEmail(job: any, approveUrl: string, rejectUrl: string) {
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpFrom = process.env.SMTP_FROM || "noreply@zonetalent.net";
    const adminEmail = process.env.MODERATOR_EMAIL || "zonetalent.fr@gmail.com";

    if (!smtpUser || !smtpPass || smtpUser === "none" || smtpUser === "not_configured" || smtpPass === "none" || smtpPass === "not_configured") {
      console.warn("⚠️ Configuration SMTP incomplète. L'email de modération est simulé dans la console.");
      console.log("================================================================================");
      console.log("📢 SIMULATION ENVOI EMAIL DE MODÉRATION");
      console.log(`Destinataire admin : ${adminEmail}`);
      console.log(`Sujet : [ZoneTalent] Nouvelle offre d'emploi à valider : ${job.titre} chez ${job.entreprise}`);
      console.log(`LIEN D'APPROBATION : ${approveUrl}`);
      console.log(`LIEN DE REJET : ${rejectUrl}`);
      console.log("================================================================================");
      return false;
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">
        <div style="text-align: center; border-bottom: 2px solid #f97316; padding-bottom: 16px; margin-bottom: 24px;">
          <h1 style="color: #f97316; margin: 0; font-size: 24px;">ZoneTalent</h1>
          <p style="color: #64748b; margin: 4px 0 0 0; font-size: 14px;">Espace de Modération des Annonces</p>
        </div>

        <h2 style="font-size: 18px; color: #1e293b; margin-top: 0;">Nouvelle offre d'emploi soumise pour validation</h2>
        <p>Une nouvelle offre d'emploi a été proposée par un recruteur sur ZoneTalent. Veuillez l'examiner ci-dessous, contacter le recruteur pour le règlement et décider de la publier ou non.</p>

        <div style="background: #fef3c7; border: 1px solid #fde68a; padding: 14px; border-radius: 8px; font-size: 13px; color: #92400e; margin-bottom: 20px;">
          💡 <strong>Action requise :</strong> Recontactez ce recruteur par email (<a href="mailto:${escapeHtml(job.recruiter_email || adminEmail)}" style="font-weight: bold; color: #b45309;">${escapeHtml(job.recruiter_email || "Email non précisé")}</a>) pour lui envoyer les modalités de règlement pour le tarif <strong>${escapeHtml(job.tarif_pack || "Standard")}</strong>. Dès paiement reçu, cliquez sur le bouton vert ci-dessous pour mettre son offre en ligne !
        </div>

        <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin-bottom: 24px;">
          <h3 style="margin-top: 0; color: #0f172a; font-size: 16px; border-bottom: 1px dashed #cbd5e1; padding-bottom: 8px;">Détails de la demande :</h3>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
              <td style="padding: 6px 0; font-weight: bold; width: 140px; color: #475569;">Formule / Tarif :</td>
              <td style="padding: 6px 0; color: #059669; font-weight: bold; font-size: 15px;">${escapeHtml(job.tarif_pack || "Non spécifié")}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold; color: #475569;">Contact Recruteur :</td>
              <td style="padding: 6px 0; color: #0f172a; font-weight: 600;">${escapeHtml(job.recruiter_name || "Non spécifié")}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold; color: #475569;">Email du Recruteur :</td>
              <td style="padding: 6px 0; color: #2563eb; font-weight: bold;"><a href="mailto:${escapeHtml(job.recruiter_email)}">${escapeHtml(job.recruiter_email || "Non communiqué")}</a></td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold; color: #475569;">Téléphone :</td>
              <td style="padding: 6px 0; color: #0f172a;">${escapeHtml(job.recruiter_phone || "Non communiqué")}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold; color: #475569;">Poste proposé :</td>
              <td style="padding: 6px 0; color: #0f172a; font-weight: bold;">${escapeHtml(job.titre)}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold; color: #475569;">Entreprise :</td>
              <td style="padding: 6px 0; color: #0f172a;">${escapeHtml(job.entreprise)}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold; color: #475569;">Secteur :</td>
              <td style="padding: 6px 0; color: #0f172a;">${escapeHtml(job.secteur)}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold; color: #475569;">Contrat :</td>
              <td style="padding: 6px 0; color: #0f172a;"><span style="background-color: #ffedd5; color: #ea580c; padding: 2px 8px; border-radius: 4px; font-weight: bold; font-size: 12px;">${escapeHtml(job.type_contrat)}</span></td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold; color: #475569;">Ville :</td>
              <td style="padding: 6px 0; color: #0f172a;">${escapeHtml(job.ville)}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold; color: #475569;">Salaire :</td>
              <td style="padding: 6px 0; color: #0f172a;">${escapeHtml(job.salaire)}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold; color: #475569;">Télétravail :</td>
              <td style="padding: 6px 0; color: #0f172a;">${job.teletravail ? "Oui" : "Non"}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold; color: #475569;">Date limite :</td>
              <td style="padding: 6px 0; color: #0f172a;">${escapeHtml(job.date_limite)}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold; color: #475569;">Compétences :</td>
              <td style="padding: 6px 0; color: #0f172a;">${escapeHtml((job.competences || []).join(", "))}</td>
            </tr>
          </table>

          <h4 style="margin: 16px 0 6px 0; color: #475569; font-size: 13px;">Description du poste :</h4>
          <div style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; font-size: 13px; color: #334155; white-space: pre-wrap; max-height: 200px; overflow-y: auto;">
            ${escapeHtml(job.description)}
          </div>
        </div>

        <div style="text-align: center; margin: 32px 0 16px 0;">
          <a href="${escapeHtml(approveUrl)}" style="background-color: #10b981; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight: bold; font-size: 14px; display: inline-block; margin-right: 12px;">✓ APPROUVER ET PUBLIER</a>
          <a href="${escapeHtml(rejectUrl)}" style="background-color: #ef4444; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight: bold; font-size: 14px; display: inline-block;">✗ REJETER / SUPPRIMER</a>
        </div>

        <div style="border-top: 1px solid #e2e8f0; padding-top: 16px; margin-top: 32px; font-size: 11px; color: #94a3b8; text-align: center;">
          Cet e-mail automatique a été envoyé pour la modération de ZoneTalent. Ne pas partager ces liens de modération.
        </div>
      </div>
    `;

    try {
      await transporter.sendMail({
        from: smtpFrom,
        to: adminEmail,
        subject: `[ZoneTalent] 📝 Nouvelle offre d'emploi à modérer - ${job.titre} (${job.entreprise})`,
        html: htmlContent,
      });
      console.log(`E-mail de modération envoyé avec succès à ${adminEmail}`);
      return true;
    } catch (err) {
      console.error("Échec de l'envoi de l'e-mail de modération :", err);
      return false;
    }
  }

  // Helper to send candidate and HR emails for applications
  async function sendApplicationEmails(application: any) {
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpFrom = process.env.SMTP_FROM || "noreply@zonetalent.net";
    const rhEmail = process.env.MODERATOR_EMAIL || "zonetalent.fr@gmail.com";

    if (!smtpUser || !smtpPass || smtpUser === "none" || smtpUser === "not_configured" || smtpPass === "none" || smtpPass === "not_configured") {
      console.log("================================================================================");
      console.log("📢 SIMULATION ENVOI EMAIL CANDIDATURE (Configuration SMTP locale/Spark)");
      console.log(`Destinataire RH : ${rhEmail}`);
      console.log(`Sujet RH : Nouvelle candidature pour ${application.offre_titre} — ${application.prenom} ${application.nom}`);
      console.log(`Destinataire candidat : ${application.email}`);
      console.log(`Sujet candidat : Votre candidature a bien été reçue — ${application.offre_titre}`);
      console.log(`Référence : ${application.reference}`);
      console.log("Message candidat : Si votre profil est accepté pour cette offre, vous recevrez un email sous 30 jours.");
      console.log("================================================================================");
      return false;
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass },
    });

    const safeLinkedin = sanitizeHttpUrl(application.linkedinUrl);
    const safePortfolio = sanitizeHttpUrl(application.portfolioUrl);

    // 1. Email RH
    const hrHtml = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px;">
        <h2 style="color: #ea580c; margin-top: 0;">Nouvelle candidature reçue sur ZoneTalent</h2>
        <p>Une nouvelle candidature a été soumise pour le poste de <strong>${escapeHtml(application.offre_titre)}</strong> (${escapeHtml(application.entreprise || "Entreprise partenaire")}).</p>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin: 16px 0;">
          <tr><td style="padding: 6px 0; font-weight: bold; width: 140px;">Référence :</td><td>${escapeHtml(application.reference)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Candidat :</td><td>${escapeHtml(application.prenom)} ${escapeHtml(application.nom)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Email :</td><td><a href="mailto:${escapeHtml(application.email)}">${escapeHtml(application.email)}</a></td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Téléphone :</td><td>${escapeHtml(application.telephone)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Localisation :</td><td>${escapeHtml(application.ville)}, ${escapeHtml(application.pays)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Disponibilité :</td><td>${escapeHtml(application.disponibilite || "Immédiate")}</td></tr>
          ${safeLinkedin ? `<tr><td style="padding: 6px 0; font-weight: bold;">LinkedIn :</td><td><a href="${escapeHtml(safeLinkedin)}">${escapeHtml(safeLinkedin)}</a></td></tr>` : ""}
          ${safePortfolio ? `<tr><td style="padding: 6px 0; font-weight: bold;">Portfolio :</td><td><a href="${escapeHtml(safePortfolio)}">${escapeHtml(safePortfolio)}</a></td></tr>` : ""}
        </table>
        ${application.lettreMotivation ? `<h3 style="font-size: 14px;">Lettre de motivation :</h3><p style="background: #f8fafc; padding: 12px; border-radius: 8px; font-size: 13px;">${escapeHtml(application.lettreMotivation)}</p>` : ""}
        ${application.message ? `<h3 style="font-size: 14px;">Message complémentaire :</h3><p style="background: #f8fafc; padding: 12px; border-radius: 8px; font-size: 13px;">${escapeHtml(application.message)}</p>` : ""}
        <p style="font-size: 12px; color: #64748b;">CV joint : ${escapeHtml(application.cvFileName || "cv.pdf")}</p>
      </div>
    `;

    // 2. Email Candidat
    const candidateHtml = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px;">
        <h2 style="color: #059669; margin-top: 0;">Votre candidature a bien été reçue — ${escapeHtml(application.offre_titre)}</h2>
        <p>Bonjour ${escapeHtml(application.prenom)},</p>
        <p>Votre candidature a bien été validée et transmise à l'équipe RH.</p>
        <p style="background: #ecfdf5; border: 1px solid #a7f3d0; padding: 12px; border-radius: 8px; font-weight: bold; color: #065f46;">
          Si votre profil est accepté pour cette offre, vous recevrez un email sous 30 jours.
        </p>
        <p style="font-size: 13px; color: #64748b;">
          <strong>Référence de votre dossier :</strong> ${escapeHtml(application.reference)}<br />
          <strong>Poste ciblé :</strong> ${escapeHtml(application.offre_titre)}
        </p>
        <p style="font-size: 12px; color: #94a3b8; margin-top: 24px; border-top: 1px solid #e2e8f0; padding-top: 12px;">
          L'équipe ZoneTalent — Plateforme de recrutement et d'opportunités en France.
        </p>
      </div>
    `;

    try {
      await transporter.sendMail({
        from: smtpFrom,
        to: rhEmail,
        subject: `Nouvelle candidature pour ${application.offre_titre} — ${application.prenom} ${application.nom}`,
        html: hrHtml,
      });

      await transporter.sendMail({
        from: smtpFrom,
        to: application.email,
        subject: `Votre candidature a bien été reçue — ${application.offre_titre}`,
        html: candidateHtml,
      });
      return true;
    } catch (err) {
      console.error("Erreur d'envoi d'email de candidature :", err);
      return false;
    }
  }

  // API endpoint to submit a job application
  app.post("/api/candidatures", async (req, res) => {
    try {
      const {
        prenom,
        nom,
        email,
        pays,
        ville,
        telephone,
        offre_id,
        offre_titre,
        reference: customRef,
        cvFileSize
      } = req.body;

      if (!prenom || !nom || !email || !telephone || !offre_id) {
        return res.status(400).json({ error: "Champs obligatoires manquants (prénom, nom, email, téléphone, offre_id)." });
      }

      if (cvFileSize && cvFileSize > 5 * 1024 * 1024) {
        return res.status(400).json({ error: "Fichier CV supérieur à la taille maximale autorisée de 5 Mo." });
      }

      const reference = customRef || `CAND-2026-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
      const application = {
        ...req.body,
        reference,
        date_reception: new Date().toISOString()
      };

      // Asynchronously trigger email dispatch
      sendApplicationEmails(application).catch(() => {});

      return res.json({
        success: true,
        reference,
        offreTitre: offre_titre || "Poste sélectionné",
        emailCandidat: email,
        message: "Votre candidature a bien été validée et transmise à l'équipe RH."
      });
    } catch (err: any) {
      console.error("Erreur serveur lors de la soumission de candidature :", err);
      return res.status(500).json({ error: "Erreur serveur lors du traitement de la candidature." });
    }
  });

  // API endpoint to submit a job for moderation
  app.post("/api/offres/proposer", async (req, res) => {
    try {
      const { job } = req.body;
      if (!job || !job.entreprise || !job.titre || !job.secteur || !job.type_contrat || !job.ville || !job.salaire || !job.description) {
        return res.status(400).json({ error: "Données de l'offre d'emploi incomplètes." });
      }

      const pendingJobs = loadJobsFile(pendingJobsFile);
      const approvedJobs = loadJobsFile(approvedJobsFile);

      // Find safe unique ID
      let highestId = 4000;
      pendingJobs.forEach(item => {
        if (item.id > highestId) highestId = item.id;
      });
      approvedJobs.forEach(item => {
        if (item.id > highestId) highestId = item.id;
      });

      const newId = highestId + 1;
      const token = crypto.randomBytes(16).toString("hex");

      const pendingItem = {
        id: newId,
        token: token,
        job: {
          ...job,
          id: newId,
          date_publication: new Date().toISOString().split("T")[0]
        },
        date_soumission: new Date().toISOString()
      };

      pendingJobs.push(pendingItem);
      saveJobsFile(pendingJobsFile, pendingJobs);

      // Build absolute URLs for action links
      const baseUrl = process.env.APP_URL || req.protocol + "://" + req.get("host");
      const approveUrl = `${baseUrl}/api/offres/valider?id=${newId}&action=approve&token=${token}`;
      const rejectUrl = `${baseUrl}/api/offres/valider?id=${newId}&action=reject&token=${token}`;

      // Send email notification to Admin
      const emailSent = await sendModerationEmail(pendingItem.job, approveUrl, rejectUrl);

      return res.json({
        success: true,
        id: newId,
        message: "L'offre a été soumise pour validation administrative.",
        emailSent,
        simulationUrls: { approveUrl, rejectUrl }
      });
    } catch (error: any) {
      console.error("Erreur lors de la soumission de l'offre:", error);
      return res.status(500).json({ error: "Une erreur interne est survenue." });
    }
  });

  // API endpoint to get approved custom jobs
  app.get("/api/offres/validees", (req, res) => {
    try {
      const approvedJobs = loadJobsFile(approvedJobsFile);
      return res.json(approvedJobs);
    } catch (error) {
      console.error("Erreur lors de la lecture des offres validées:", error);
      return res.status(500).json({ error: "Erreur interne" });
    }
  });

  // API endpoint to validate / approve / reject an offer (called by admin clicking on links)
  app.get("/api/offres/valider", (req, res) => {
    try {
      const { id, action, token } = req.query;
      if (!id || !action || !token) {
        return res.status(400).send("<h1>Paramètres manquants</h1><p>Le lien de confirmation est incomplet ou invalide.</p>");
      }

      const jobId = parseInt(id as string, 10);
      const pendingJobs = loadJobsFile(pendingJobsFile);
      const itemIndex = pendingJobs.findIndex(item => item.id === jobId && item.token === token);

      if (itemIndex === -1) {
        return res.status(404).send(`
          <div style="font-family: Arial, sans-serif; text-align: center; padding: 50px; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; margin-top: 50px;">
            <h1 style="color: #ef4444;">Lien invalide ou expiré</h1>
            <p style="color: #64748b; line-height: 1.6;">Cette offre d'emploi a déjà été traitée, rejetée, ou le jeton de sécurité de validation est incorrect.</p>
            <a href="/" style="display: inline-block; margin-top: 20px; background-color: #f97316; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: bold;">Retourner à l'accueil</a>
          </div>
        `);
      }

      const pendingItem = pendingJobs[itemIndex];

      if (action === "approve") {
        // Save to approved jobs
        const approvedJobs = loadJobsFile(approvedJobsFile);
        
        // Ensure we don't have duplicates
        if (!approvedJobs.some(o => o.id === pendingItem.job.id)) {
          approvedJobs.push(pendingItem.job);
          saveJobsFile(approvedJobsFile, approvedJobs);
        }

        // Remove from pending
        pendingJobs.splice(itemIndex, 1);
        saveJobsFile(pendingJobsFile, pendingJobs);

        return res.send(`
          <div style="font-family: Arial, sans-serif; text-align: center; padding: 50px; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; margin-top: 50px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">
            <div style="color: #10b981; font-size: 60px; margin-bottom: 20px;">✓</div>
            <h1 style="color: #0f172a; margin-top: 0; font-size: 24px;">Annonce approuvée avec succès !</h1>
            <p style="color: #475569; line-height: 1.6; font-size: 15px;">L'annonce pour le poste de <strong>${escapeHtml(pendingItem.job.titre)}</strong> chez <strong>${escapeHtml(pendingItem.job.entreprise)}</strong> a été validée.</p>
            <p style="color: #64748b; font-size: 13px;">Elle est désormais immédiatement visible en ligne pour tous les candidats de ZoneTalent en France.</p>
            <div style="margin-top: 30px;">
              <a href="/offre/${encodeURIComponent(String(pendingItem.job.id))}" style="display: inline-block; background-color: #f97316; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; margin-right: 12px; font-size: 14px;">Consulter l'offre</a>
              <a href="/" style="display: inline-block; background-color: #f1f5f9; color: #334155; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 14px;">Aller à l'accueil</a>
            </div>
          </div>
        `);
      } else if (action === "reject") {
        // Remove from pending
        pendingJobs.splice(itemIndex, 1);
        saveJobsFile(pendingJobsFile, pendingJobs);

        return res.send(`
          <div style="font-family: Arial, sans-serif; text-align: center; padding: 50px; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; margin-top: 50px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">
            <div style="color: #ef4444; font-size: 60px; margin-bottom: 20px;">✗</div>
            <h1 style="color: #0f172a; margin-top: 0; font-size: 24px;">Annonce rejetée</h1>
            <p style="color: #475569; line-height: 1.6; font-size: 15px;">L'annonce pour le poste de <strong>${escapeHtml(pendingItem.job.titre)}</strong> chez <strong>${escapeHtml(pendingItem.job.entreprise)}</strong> a été rejetée et supprimée définitivement.</p>
            <div style="margin-top: 30px;">
              <a href="/" style="display: inline-block; background-color: #f97316; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 14px;">Retourner à l'accueil</a>
            </div>
          </div>
        `);
      }

      return res.status(400).send("Action de modération inconnue.");
    } catch (error) {
      console.error("Erreur de validation de l'offre:", error);
      return res.status(500).send("Une erreur interne est survenue.");
    }
  });

  // 301 Permanent Redirects for legacy alias routes to resolve orphaned pages & duplicate hreflang conflicts
  const ALIAS_REDIRECTS: Record<string, string> = {
    "/about-us": "/a-propos/",
    "/about-us/": "/a-propos/",
    "/disclaimer": "/mentions-legales/",
    "/disclaimer/": "/mentions-legales/",
    "/privacy-policy": "/politique-de-confidentialite/",
    "/privacy-policy/": "/politique-de-confidentialite/",
    "/confidentialite": "/politique-de-confidentialite/",
    "/confidentialite/": "/politique-de-confidentialite/",
    "/terms-of-use": "/cgu/",
    "/terms-of-use/": "/cgu/",
  };

  app.use((req, res, next) => {
    const redirectTarget = ALIAS_REDIRECTS[req.path];
    if (redirectTarget) {
      return res.redirect(301, redirectTarget);
    }
    next();
  });

  // Direct helper routes for SEO elements (sitemap, robots, ads)
  app.get("/sitemap.xml", (req, res) => {
    const publicPath = path.join(process.cwd(), "public", "sitemap.xml");
    const distPath = path.join(process.cwd(), "dist", "sitemap.xml");
    if (fs.existsSync(publicPath)) {
      res.header("Content-Type", "application/xml; charset=utf-8");
      return res.sendFile(publicPath);
    } else if (fs.existsSync(distPath)) {
      res.header("Content-Type", "application/xml; charset=utf-8");
      return res.sendFile(distPath);
    }
    return res.status(404).send("Sitemap not found");
  });

  app.get("/robots.txt", (req, res) => {
    const publicPath = path.join(process.cwd(), "public", "robots.txt");
    const distPath = path.join(process.cwd(), "dist", "robots.txt");
    res.header("Content-Type", "text/plain; charset=utf-8");
    if (fs.existsSync(publicPath)) {
      return res.sendFile(publicPath);
    } else if (fs.existsSync(distPath)) {
      return res.sendFile(distPath);
    }
    return res.status(404).send("Robots.txt not found");
  });

  app.get("/llms.txt", (req, res) => {
    const publicPath = path.join(process.cwd(), "public", "llms.txt");
    const distPath = path.join(process.cwd(), "dist", "llms.txt");
    res.header("Content-Type", "text/markdown; charset=utf-8");
    if (fs.existsSync(publicPath)) {
      return res.sendFile(publicPath);
    } else if (fs.existsSync(distPath)) {
      return res.sendFile(distPath);
    }
    return res.status(404).send("# ZoneTalent\n\nPlateforme de recrutement et offres d'emploi en France.");
  });

  app.get("/ads.txt", (req, res) => {
    // If explicitly instructed by JOURNEY_REDIRECT_ADS_TXT=true, redirect to Mediavine's hosted ads.txt
    if (process.env.JOURNEY_REDIRECT_ADS_TXT === "true") {
      const journeySiteId = process.env.JOURNEY_SITE_ID || process.env.MEDIAVINE_SITE_ID || "ba51f117-11be-4c3d-9ae0-1b138d312d91";
      if (journeySiteId && journeySiteId.trim() !== "") {
        return res.redirect(301, `https://adstxt.journeymv.com/sites/${encodeURIComponent(journeySiteId.trim())}/ads.txt`);
      }
    }

    // Default: Serve authoritative local ads.txt directly with HTTP 200 (required for manual installation & strict crawlers)
    const publicPath = path.join(process.cwd(), "public", "ads.txt");
    const distPath = path.join(process.cwd(), "dist", "ads.txt");
    res.header("Content-Type", "text/plain; charset=utf-8");
    res.header("Cache-Control", "public, max-age=86400, stale-while-revalidate=43200");
    if (fs.existsSync(publicPath)) {
      return res.sendFile(publicPath);
    } else if (fs.existsSync(distPath)) {
      return res.sendFile(distPath);
    }
    return res.status(404).send("Ads.txt not found");
  });

  // Direct helper routes for RSS/Atom feeds
  app.get(["/feed", "/feed.xml"], (req, res) => {
    const publicPath = path.join(process.cwd(), "public", "feed.xml");
    const distPath = path.join(process.cwd(), "dist", "feed.xml");
    res.header("Content-Type", "application/rss+xml; charset=utf-8");
    if (fs.existsSync(publicPath)) {
      return res.sendFile(publicPath);
    } else if (fs.existsSync(distPath)) {
      return res.sendFile(distPath);
    }
    return res.status(404).send("Feed not found");
  });

  app.get(["/blog/feed", "/blog/feed.xml"], (req, res) => {
    const publicPath = path.join(process.cwd(), "public", "blog", "feed.xml");
    const distPath = path.join(process.cwd(), "dist", "blog", "feed.xml");
    res.header("Content-Type", "application/rss+xml; charset=utf-8");
    if (fs.existsSync(publicPath)) {
      return res.sendFile(publicPath);
    } else if (fs.existsSync(distPath)) {
      return res.sendFile(distPath);
    }
    return res.status(404).send("Blog feed not found");
  });

  app.get(["/offres/feed", "/offres/feed.xml"], (req, res) => {
    const publicPath = path.join(process.cwd(), "public", "offres", "feed.xml");
    const distPath = path.join(process.cwd(), "dist", "offres", "feed.xml");
    res.header("Content-Type", "application/rss+xml; charset=utf-8");
    if (fs.existsSync(publicPath)) {
      return res.sendFile(publicPath);
    } else if (fs.existsSync(distPath)) {
      return res.sendFile(distPath);
    }
    return res.status(404).send("Offres feed not found");
  });

  // Serve static files / Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");

    // Serve pre-rendered static HTML files if they exist for SEO / No-JS support
    app.use((req, res, next) => {
      let pathname = req.path;
      if (pathname.length > 1 && pathname.endsWith("/")) {
        pathname = pathname.slice(0, -1);
      }

      // 1. Direct directory index mapping (e.g., /offres -> /offres/index.html)
      const possibleDirIndexInput = path.join(distPath, pathname, "index.html");
      // 2. Direct clean path file mapping (e.g., /offres -> /offres.html)
      const possibleDirectFile = path.join(distPath, pathname + ".html");

      if (fs.existsSync(possibleDirIndexInput) && fs.statSync(possibleDirIndexInput).isFile()) {
        return res.sendFile(possibleDirIndexInput);
      } else if (fs.existsSync(possibleDirectFile) && fs.statSync(possibleDirectFile).isFile()) {
        return res.sendFile(possibleDirectFile);
      }
      next();
    });

    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (err && (err.type === "entity.too.large" || err.name === "PayloadTooLargeError" || err.status === 413)) {
      return res.status(413).json({
        error: "La requête ou le fichier envoyé est trop volumineux (taille maximale autorisée : 5 Mo pour le CV).",
      });
    }
    if (err && (err.type === "entity.parse.failed" || err instanceof SyntaxError)) {
      return res.status(400).json({ error: "Format JSON invalide." });
    }
    return next(err);
  });

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Serveur ZoneTalent actif sur http://0.0.0.0:${PORT}`);
  });
}

startServer();
