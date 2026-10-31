import { getAI, getGenerativeModel, GoogleAIBackend } from "firebase/ai";
import { app } from "./firebase";
import { generateHeuristicSalaryResponse, SalaryResult } from "./salaryAnalytics";

/**
 * Service client d'estimation de salaire par Firebase AI Logic (Spark-compatible)
 * avec bascule automatique sur le moteur analytique local français si l'IA est indisponible.
 */
export async function estimateSalaryWithAI(
  metier: string,
  experience: string,
  niveauEtudes: string,
  domaine: string,
  localisation: string
): Promise<SalaryResult> {
  // 1. Essai avec Firebase AI Logic côté client (Gemini Developer API, gratuit sur Spark)
  try {
    const ai = getAI(app, { backend: new GoogleAIBackend() });
    const model = getGenerativeModel(ai, {
      model: "gemini-2.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
      },
      systemInstruction: `Tu es un expert reconnu en rémunération globale et ressources humaines en France (baromètres Hays, Michael Page, Apec 2026).
Fournis une analyse de rémunération brute annuelle pour le profil transmis en respectant strictement le format JSON demandé. Arrondis toujours aux centaines ou milliers d'euros les plus proches.`,
    });

    const userPrompt = `
Profil à évaluer en France en 2026 :
- Métier : ${metier}
- Expérience : ${experience}
- Niveau d'études : ${niveauEtudes}
- Domaine d'activité : ${domaine}
- Localisation : ${localisation || "France générale"}

Remplis et renvoie exactement la structure JSON suivante :
{
  "fourchette": {
    "titre": "💰 FOURCHETTE DE SALAIRE BRUT ANNUEL",
    "description": "Analyse personnalisée du profil...",
    "junior": { "salaireMin": 30000, "salaireMax": 34000, "commentaire": "Début de carrière...", "niveauConfiance": "Élevé" },
    "mediane": { "salaireMin": 40000, "salaireMax": 45000, "commentaire": "Profil type intermédiaire...", "niveauConfiance": "Élevé" },
    "senior": { "salaireMin": 52000, "salaireMax": 60000, "commentaire": "Expertise confirmée...", "niveauConfiance": "Moyen" }
  },
  "facteurs": {
    "titre": "📊 FACTEURS EXPLICATIFS",
    "elements": [
      { "categorie": "Années d'expérience", "explication": "Impact de l'expérience..." },
      { "categorie": "Niveau de diplôme", "explication": "Valorisation du diplôme..." },
      { "categorie": "Impact Géographique", "explication": "Ajustement régional..." },
      { "categorie": "Tension du marché", "explication": "Dynamique de recrutement..." }
    ],
    "analyseSyntaxe": "Synthèse globale..."
  },
  "conseils": {
    "titre": "🚀 CONSEILS POUR ÉVOLUER",
    "liste": [
      { "sujet": "Certifications", "action": "Action concrète..." },
      { "sujet": "Mobilité", "action": "Action concrète..." },
      { "sujet": "Négociation", "action": "Action concrète..." }
    ]
  },
  "comparaisons": {
    "titre": "🔄 COMPARAISON AVEC DES MÉTIERS PROCHES",
    "liste": [
      { "metier": "Poste voisin 1", "differenceRole": "Différence...", "salaireMedien": 45000 },
      { "metier": "Poste voisin 2", "differenceRole": "Différence...", "salaireMedien": 48000 }
    ]
  },
  "fiabilite": {
    "titre": "⚠️ FIABILITÉ DE L'ESTIMATION",
    "phrase": "Recommandation de recoupement avec l'Apec et les conventions de branche.",
    "niveauGlobal": "Élevé"
  }
}
`;

    const result = await model.generateContent(userPrompt);
    const text = result.response.text();
    if (text) {
      const parsed = JSON.parse(text.trim());
      if (parsed.fourchette && parsed.facteurs) {
        return parsed as SalaryResult;
      }
    }
  } catch (err) {
    console.info(
      "[ZoneTalent Salary] Utilisation du moteur analytique local autonome de ZoneTalent :",
      err instanceof Error ? err.message : String(err)
    );
  }

  // 2. Moteur analytique de secours local de haute précision
  return generateHeuristicSalaryResponse(metier, experience, niveauEtudes, domaine, localisation);
}
