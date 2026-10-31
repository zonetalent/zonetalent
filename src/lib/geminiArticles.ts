import { getAI, getGenerativeModel, GoogleAIBackend } from "firebase/ai";
import { app } from "./firebase";
import { BlogArticle, BLOG_ARTICLES } from "./blogData";

/**
 * Service client de génération et d'enrichissement d'articles SEO par Firebase AI Logic
 * Utilisant le Gemini Developer API (niveau gratuit compatible Spark) et protégé par App Check.
 * Aucune clé secrète GEMINI_API_KEY n'est exposée dans le navigateur.
 */

// Stable free model available in Gemini Developer API (Spark-compatible)
const SPARK_FREE_MODEL = "gemini-2.5-flash";

/**
 * Récupère le contenu SEO complet d'un article :
 * 1. Vérifie si l'article possède déjà son contenu SEO complet (0 quota, instantané).
 * 2. Vérifie le cache statique pré-généré (/data/seo-cache/:slug.json).
 * 3. Si absent, sollicite Firebase AI Logic côté client (Gemini Developer API).
 * 4. Si l'IA est indisponible ou limitée, bascule de manière transparente sur le générateur de secours local.
 */
export async function getSeoArticleWithAI(slug: string): Promise<BlogArticle | null> {
  const baseArticle = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!baseArticle) {
    return null;
  }

  // 1. Si l'article possède déjà un contenu SEO intégral rédigé, le renvoyer directement
  if (baseArticle.isSeoOptimized && baseArticle.seoContent) {
    return baseArticle;
  }

  // 2. Vérifier si un cache statique pré-rendu existe dans le dossier public
  try {
    const cacheRes = await fetch(`/data/seo-cache/${slug}.json`);
    if (cacheRes.ok) {
      const cachedData = await cacheRes.json();
      if (cachedData && cachedData.seoContent) {
        return {
          ...baseArticle,
          ...cachedData,
          isSeoOptimized: true,
        };
      }
    }
  } catch {
    // Poursuivre vers l'IA si pas de cache statique
  }

  // 3. Appel à Firebase AI Logic via le SDK Firebase Web officiel
  try {
    const ai = getAI(app, { backend: new GoogleAIBackend() });
    const model = getGenerativeModel(ai, {
      model: SPARK_FREE_MODEL,
      generationConfig: {
        responseMimeType: "application/json",
      },
      systemInstruction: `Tu es un expert en rédaction SEO francophone spécialisé dans le domaine de la formation et de l'emploi en France.
Tu dois rédiger un article de blog complet, optimisé 100% SEO, destiné à un site web ciblant les étudiants et jeunes diplômés vivant en France.
Conformité 2026 : utilise uniquement des dispositifs et lois réelles en vigueur en France (France Travail, CPF, alternance, service-public.fr).`,
    });

    const userPrompt = `
Sujet de l'article : "${baseArticle.title}"
Catégorie : "${baseArticle.category}"
Résumé original : "${baseArticle.excerpt}"
Inspiration : ${JSON.stringify(baseArticle.paragraphs)}

Génère la structure JSON complète et rigoureuse suivante pour cet article SEO :
{
  "seoMetadata": {
    "baliseTitle": "Titre SEO percutant < 65 caractères",
    "metaDescription": "Méta description incitative 140-155 caractères",
    "urlSlug": "${slug}",
    "motClePrincipal": "Mot-clé principal",
    "motsClesSecondaires": ["mot-clé 1", "mot-clé 2", "mot-clé 3", "mot-clé 4", "mot-clé 5"]
  },
  "seoContent": {
    "h1": "Titre H1 riche avec mot-clé principal",
    "introduction": "Introduction détaillée de 120 mots posant les enjeux.",
    "sections": [
      {
        "title": "Titre H2 Section 1",
        "level": "H2",
        "paragraphs": ["Paragraphe 1 riche...", "Paragraphe 2 pratique...", "Paragraphe 3..."]
      },
      {
        "title": "Titre H2 Section 2",
        "level": "H2",
        "paragraphs": ["Paragraphe 1...", "Paragraphe 2..."]
      },
      {
        "title": "Titre H2 Section 3",
        "level": "H2",
        "paragraphs": ["Paragraphe 1...", "Paragraphe 2..."]
      },
      {
        "title": "Titre H2 Section 4",
        "level": "H2",
        "paragraphs": ["Paragraphe 1...", "Paragraphe 2..."]
      },
      {
        "title": "Titre H2 Section 5",
        "level": "H2",
        "paragraphs": ["Paragraphe 1...", "Paragraphe 2..."]
      }
    ],
    "bonusTip": {
      "title": "L'astuce pro ZoneTalent",
      "content": "Conseil d'expert immédiatement applicable pour maximiser ses chances."
    },
    "conclusion": "Conclusion synthétique de 90 mots avec appel à l'action clair."
  },
  "faq": [
    { "question": "Question 1 ?", "answer": "Réponse précise de 3 phrases." },
    { "question": "Question 2 ?", "answer": "Réponse précise de 3 phrases." },
    { "question": "Question 3 ?", "answer": "Réponse précise de 3 phrases." },
    { "question": "Question 4 ?", "answer": "Réponse précise de 3 phrases." },
    { "question": "Question 5 ?", "answer": "Réponse précise de 3 phrases." }
  ],
  "links": {
    "external": [
      { "label": "Portail officiel service-public.fr", "url": "https://www.service-public.fr/" },
      { "label": "France Travail", "url": "https://www.francetravail.fr/" }
    ],
    "internal": [
      { "label": "Consulter toutes les offres d'emploi", "url": "/offres" },
      { "label": "Simulateur de salaire en ligne", "url": "/estimateur-salaire" },
      { "label": "Testeur de CV ATS gratuit", "url": "/verificateur-cv-ats-gratuit" }
    ]
  },
  "images": [
    { "placement": "En-tête", "description": "Illustration professionnelle", "filename": "illustration-principale.webp", "alt": "Illustration représentative du sujet" }
  ],
  "schemaMarkup": "<script type=\\"application/ld+json\\">{\\"@context\\":\\"https://schema.org\\",\\"@type\\":\\"FAQPage\\",\\"mainEntity\\":[]}</script>"
}
`;

    const result = await model.generateContent(userPrompt);
    const text = result.response.text();
    if (text) {
      const parsed = JSON.parse(text.trim());
      if (parsed.seoContent && parsed.seoMetadata) {
        return {
          ...baseArticle,
          ...parsed,
          isSeoOptimized: true,
        };
      }
    }
  } catch (error) {
    console.info(
      "[ZoneTalent AI] Bascule automatique vers le moteur d'enrichissement local :",
      error instanceof Error ? error.message : String(error)
    );
  }

  // 4. Si Gemini n'est pas configuré dans la console ou quota atteint, renvoyer l'article de base
  // Le composant BlogView applique enrichArticleWithFallback pour garantir un rendu parfait.
  return baseArticle;
}
