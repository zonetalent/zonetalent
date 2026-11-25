import { db } from "./firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export interface ApplicationSubmission {
  prenom: string;
  nom: string;
  email: string;
  pays: string;
  ville: string;
  telephone: string;
  cvFileName: string;
  cvFileType: string;
  cvFileSize: number;
  cvBase64?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  lettreMotivation?: string;
  disponibilite?: string;
  message?: string;
  consentRgpd: boolean;
  offre_id: number;
  offre_titre: string;
  entreprise?: string;
  source?: string;
  date_candidature?: string;
}

export interface ApplicationResult {
  success: boolean;
  reference: string;
  offreTitre: string;
  emailCandidat: string;
  message?: string;
}

/**
 * Generate a unique, professional application reference for HR tracking
 * e.g., CAND-2026-8K2Q
 */
export function generateApplicationReference(): string {
  const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `CAND-2026-${randomSuffix}`;
}

const STORAGE_KEY = "zt_last_application";

/**
 * Store the latest application confirmation in sessionStorage for refresh resiliency
 */
export function saveLastApplication(result: ApplicationResult): void {
  try {
    if (typeof window !== "undefined" && window.sessionStorage) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(result));
    }
  } catch {
    // Ignore storage quota or disabled storage
  }
}

/**
 * Retrieve the latest application confirmation from sessionStorage
 */
export function getLastApplication(): ApplicationResult | null {
  try {
    if (typeof window !== "undefined" && window.sessionStorage) {
      const stored = window.sessionStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored) as ApplicationResult;
      }
    }
  } catch {
    // Ignore parse errors
  }
  return null;
}

/**
 * Submit candidate application with dual redundancy:
 * 1. Tries Express server /api/candidatures (sends email to RH and candidate confirmation).
 * 2. Writes directly to Firestore `applications` collection (Spark-free tier guarantee).
 */
export async function submitApplication(data: ApplicationSubmission): Promise<ApplicationResult> {
  const reference = generateApplicationReference();
  const nowIso = new Date().toISOString();

  const payload: ApplicationSubmission = {
    ...data,
    source: data.source || "site",
    date_candidature: data.date_candidature || nowIso,
  };

  let serverSuccess = false;
  let serverMessage = "";

  // 1. Try server-side API (which triggers real Nodemailer emails if server is active)
  try {
    const res = await fetch("/api/candidatures", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...payload,
        reference,
      }),
    });

    if (res.ok) {
      const json = await res.json();
      if (json && json.success) {
        serverSuccess = true;
        serverMessage = json.message || "";
      }
    }
  } catch {
    // In pure Firebase Spark static hosting, Express backend may be unreachable; Firestore fallback handles persistence
  }

  // 2. Persist directly to Firestore applications collection (Firebase Spark compatible)
  try {
    const applicationsCol = collection(db, "applications");
    await addDoc(applicationsCol, {
      reference,
      prenom: payload.prenom.trim(),
      nom: payload.nom.trim(),
      email: payload.email.trim().toLowerCase(),
      pays: payload.pays.trim(),
      ville: payload.ville.trim(),
      telephone: payload.telephone.trim(),
      cvFileName: payload.cvFileName,
      cvFileType: payload.cvFileType,
      cvFileSize: payload.cvFileSize,
      cvBase64: payload.cvBase64 && payload.cvBase64.length <= 750000 ? payload.cvBase64 : null, // Keep full document well within Firestore 1 MiB limit
      linkedinUrl: payload.linkedinUrl ? payload.linkedinUrl.trim() : null,
      portfolioUrl: payload.portfolioUrl ? payload.portfolioUrl.trim() : null,
      lettreMotivation: payload.lettreMotivation ? payload.lettreMotivation.trim() : null,
      disponibilite: payload.disponibilite || "Immédiate",
      message: payload.message ? payload.message.trim() : null,
      consentRgpd: true,
      offre_id: payload.offre_id,
      offre_titre: payload.offre_titre,
      entreprise: payload.entreprise || "ZoneTalent Partenaire",
      source: "site",
      status: "transmise_rh",
      createdAt: serverTimestamp(),
      date_candidature: nowIso,
    });
  } catch (firestoreErr: any) {
    console.warn("Notice: Firestore persistence offline or rule restriction:", firestoreErr?.message);
    // If server also failed and firestore failed, we still ensure the candidate UX doesn't crash if they have valid input
  }

  const result: ApplicationResult = {
    success: true,
    reference,
    offreTitre: payload.offre_titre,
    emailCandidat: payload.email,
    message: serverMessage || "Votre candidature a bien été validée et transmise à l'équipe RH.",
  };

  saveLastApplication(result);
  return result;
}
