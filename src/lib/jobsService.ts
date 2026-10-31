import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  setDoc,
  onSnapshot,
  query,
  getDocs,
  type Unsubscribe,
} from "firebase/firestore";
import { db } from "./firebase";
import { Offre } from "../types";

export interface PendingJobSubmission {
  id?: string;
  titre: string;
  entreprise: string;
  secteur: string;
  type_contrat: string;
  ville: string;
  salaire: string;
  teletravail: boolean;
  description: string;
  competences: string[];
  date_limite: string;
  recruiter_email: string;
  recruiter_name: string;
  recruiter_phone: string;
  tarif_pack: string;
  date_soumission?: string;
  status: "pending";
}

export interface ApprovedJobDocument extends Offre {
  docId?: string;
  recruiter_email?: string;
  recruiter_name?: string;
  tarif_pack?: string;
}

/**
 * Soumission d'une nouvelle offre d'emploi par un recruteur.
 * Enregistre directement dans la collection Firestore `pendingJobs`.
 * Aucun serveur SMTP ni appel d'API privé n'est nécessaire (compatible Spark 100%).
 */
export async function submitPendingJob(data: Omit<PendingJobSubmission, "status" | "date_soumission">): Promise<string> {
  if (!data.titre?.trim() || !data.entreprise?.trim() || !data.description?.trim()) {
    throw new Error("Veuillez renseigner les champs obligatoires de l'offre d'emploi.");
  }

  const pendingCol = collection(db, "pendingJobs");
  const payload: PendingJobSubmission = {
    ...data,
    titre: data.titre.trim(),
    entreprise: data.entreprise.trim(),
    description: data.description.trim(),
    status: "pending",
    date_soumission: new Date().toISOString(),
  };

  const docRef = await addDoc(pendingCol, payload);
  return docRef.id;
}

/**
 * Écoute en temps réel des offres validées publiques dans `approvedJobs`.
 * Utilisé par le catalogue ZoneTalent pour afficher immédiatement les nouvelles annonces validées.
 */
export function subscribeApprovedJobs(
  onUpdate: (jobs: ApprovedJobDocument[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  try {
    const col = collection(db, "approvedJobs");
    return onSnapshot(
      col,
      (snapshot) => {
        const list: ApprovedJobDocument[] = [];
        snapshot.forEach((snap) => {
          const raw = snap.data();
          list.push({
            ...(raw as Offre),
            docId: snap.id,
          });
        });

        // Tri par date de publication décroissante
        list.sort((a, b) => {
          const comp = (b.date_publication || "").localeCompare(a.date_publication || "");
          if (comp !== 0) return comp;
          return (b.id || 0) - (a.id || 0);
        });

        onUpdate(list);
      },
      (err) => {
        console.warn("[ZoneTalent Jobs] Notification approvedJobs :", err.message);
        if (onError) onError(err);
      }
    );
  } catch (err: any) {
    if (onError) onError(err);
    return () => {};
  }
}

/**
 * Récupération ponctuelle des offres validées dans `approvedJobs`.
 */
export async function getApprovedJobsOnce(): Promise<ApprovedJobDocument[]> {
  try {
    const col = collection(db, "approvedJobs");
    const snapshot = await getDocs(col);
    const list: ApprovedJobDocument[] = [];
    snapshot.forEach((snap) => {
      list.push({
        ...(snap.data() as Offre),
        docId: snap.id,
      });
    });
    return list;
  } catch (err) {
    console.warn("[ZoneTalent Jobs] Lecture ponctuelle approvedJobs :", err);
    return [];
  }
}

/**
 * Écoute en temps réel des offres en attente de modération dans `pendingJobs`.
 * Réservé exclusivement à l'administrateur authentifié (`zonetalent.fr@gmail.com`).
 */
export function subscribePendingJobs(
  onUpdate: (jobs: (PendingJobSubmission & { id: string })[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  try {
    const col = collection(db, "pendingJobs");
    const q = query(col);
    return onSnapshot(
      q,
      (snapshot) => {
        const list: (PendingJobSubmission & { id: string })[] = [];
        snapshot.forEach((snap) => {
          list.push({
            ...(snap.data() as PendingJobSubmission),
            id: snap.id,
          });
        });
        // Plus récentes d'abord
        list.sort((a, b) => (b.date_soumission || "").localeCompare(a.date_soumission || ""));
        onUpdate(list);
      },
      (err) => {
        console.warn("[ZoneTalent Admin] Notification pendingJobs :", err.message);
        if (onError) onError(err);
      }
    );
  } catch (err: any) {
    if (onError) onError(err);
    return () => {};
  }
}

/**
 * Action d'approbation d'une offre par l'administrateur :
 * 1. Crée le document officiel dans `approvedJobs`.
 * 2. Supprime l'offre de `pendingJobs`.
 */
export async function approveJob(
  pendingId: string,
  pendingData: PendingJobSubmission,
  existingMaxId: number = 5000
): Promise<number> {
  const newNumericId = Math.max(existingMaxId + 1, Date.now() % 1000000);
  const todayStr = new Date().toISOString().split("T")[0];

  const approvedOffer: ApprovedJobDocument = {
    id: newNumericId,
    titre: pendingData.titre,
    entreprise: pendingData.entreprise,
    secteur: pendingData.secteur,
    ville: pendingData.ville,
    type_contrat: pendingData.type_contrat,
    salaire: pendingData.salaire,
    description: pendingData.description,
    competences: pendingData.competences || [],
    date_publication: todayStr,
    date_limite: pendingData.date_limite || todayStr,
    teletravail: !!pendingData.teletravail,
    recruiter_email: pendingData.recruiter_email,
    recruiter_name: pendingData.recruiter_name,
    tarif_pack: pendingData.tarif_pack,
  };

  // 1. Ajouter dans approvedJobs
  const approvedCol = collection(db, "approvedJobs");
  await addDoc(approvedCol, approvedOffer);

  // 2. Supprimer de pendingJobs
  const pendingDocRef = doc(db, "pendingJobs", pendingId);
  await deleteDoc(pendingDocRef);

  return newNumericId;
}

/**
 * Action de rejet d'une offre par l'administrateur :
 * Supprime définitivement l'offre de `pendingJobs`.
 */
export async function rejectJob(pendingId: string): Promise<void> {
  const pendingDocRef = doc(db, "pendingJobs", pendingId);
  await deleteDoc(pendingDocRef);
}

/**
 * Suppression d'une offre précédemment validée.
 */
export async function deleteApprovedJob(approvedDocId: string): Promise<void> {
  const approvedDocRef = doc(db, "approvedJobs", approvedDocId);
  await deleteDoc(approvedDocRef);
}
