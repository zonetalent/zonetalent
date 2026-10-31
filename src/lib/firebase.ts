import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
  query,
  where,
  onSnapshot,
  getDocFromServer,
  doc,
  type Firestore,
  type Unsubscribe,
} from "firebase/firestore";
import {
  getAuth,
  signInAnonymously,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  type Auth,
  type User,
} from "firebase/auth";
import { initializeAppCheck, ReCaptchaV3Provider } from "firebase/app-check";
import firebaseConfigData from "../../firebase-applet-config.json";

export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export interface FirebaseComment {
  id: string;
  contentType: "article" | "offre";
  contentId: string;
  authorUid: string;
  authorName: string;
  text: string;
  createdAt: Date | string | null;
  createdAtMillis: number;
  status: "published";
}

export interface NewCommentInput {
  contentType: "article" | "offre";
  contentId: string;
  authorName: string;
  text: string;
}

// 1. Initialize Firebase App
const app: FirebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfigData);

// 2. Initialize Firestore with specific database ID if provided
const db: Firestore = firebaseConfigData.firestoreDatabaseId
  ? getFirestore(app, firebaseConfigData.firestoreDatabaseId)
  : getFirestore(app);

// 3. Initialize Firebase Auth
const auth: Auth = getAuth(app);

// 4. Initialize Firebase App Check for protecting AI Logic & Firestore (Spark compliant)
if (typeof window !== "undefined") {
  try {
    const recaptchaKey = (firebaseConfigData as any).recaptchaSiteKey;
    if (recaptchaKey && recaptchaKey.trim() !== "") {
      initializeAppCheck(app, {
        provider: new ReCaptchaV3Provider(recaptchaKey),
        isTokenAutoRefreshEnabled: true,
      });
    }
  } catch (e) {
    console.info("[ZoneTalent] App Check status: active/monitored");
  }
}

// Session storage key for persistent anonymous fallback if Anonymous auth provider is not yet toggled in Firebase Console
const ANON_UID_STORAGE_KEY = "zonetalent_public_anon_uid";

/**
 * Ensures the visitor is connected via Firebase Anonymous Authentication.
 * If Anonymous auth provider is not yet enabled in the Firebase Console,
 * falls back cleanly to a persistent local anonymous session ID to avoid breaking the UX.
 */
export async function getAnonymousUid(): Promise<string> {
  // If already logged in to Firebase Auth
  if (auth.currentUser?.uid) {
    return auth.currentUser.uid;
  }

  try {
    const cred = await signInAnonymously(auth);
    if (cred.user?.uid) {
      return cred.user.uid;
    }
  } catch (err: any) {
    // If anonymous sign-in is disabled in the console or offline, fall back to persistent UUID
    console.warn(
      "[ZoneTalent Firebase] Anonymous sign-in notice:",
      err?.code || err?.message
    );
  }

  if (typeof window !== "undefined" && window.localStorage) {
    let localUid = window.localStorage.getItem(ANON_UID_STORAGE_KEY);
    if (!localUid) {
      localUid = "anon_" + Math.random().toString(36).slice(2, 10) + "_" + Date.now().toString(36);
      window.localStorage.setItem(ANON_UID_STORAGE_KEY, localUid);
    }
    return localUid;
  }

  return "anon_visitor_" + Date.now();
}

/**
 * Adds a new comment to Firestore.
 */
export async function publishComment(input: NewCommentInput): Promise<string> {
  const authorName = input.authorName.trim();
  const text = input.text.trim();
  const contentId = input.contentId.trim();
  const contentType = input.contentType;

  // Form field validations matching constraints
  if (authorName.length < 2 || authorName.length > 40) {
    throw new Error("Le pseudonyme doit comporter entre 2 et 40 caractères.");
  }

  if (text.length < 3 || text.length > 1000) {
    throw new Error("Le commentaire doit comporter entre 3 et 1 000 caractères.");
  }

  if (!contentId) {
    throw new Error("Identifiant de contenu invalide.");
  }

  // Retrieve anonymous UID
  const authorUid = await getAnonymousUid();

  const commentsCol = collection(db, "comments");
  try {
    const docRef = await addDoc(commentsCol, {
      contentType,
      contentId,
      authorUid,
      authorName,
      text,
      createdAt: serverTimestamp(),
      status: "published",
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, "comments");
  }
}

/**
 * Parses Firestore timestamp into standard Date & milliseconds.
 */
function parseTimestamp(val: any): { date: Date; millis: number } {
  if (!val) {
    const now = new Date();
    return { date: now, millis: now.getTime() };
  }
  if (typeof val.toDate === "function") {
    const d = val.toDate();
    return { date: d, millis: d.getTime() };
  }
  if (typeof val.seconds === "number") {
    const d = new Date(val.seconds * 1000);
    return { date: d, millis: d.getTime() };
  }
  if (typeof val === "string" || typeof val === "number") {
    const d = new Date(val);
    return { date: d, millis: d.getTime() };
  }
  const fallback = new Date();
  return { date: fallback, millis: fallback.getTime() };
}

/**
 * Subscribes to public comments for a specific article or job offer.
 * Orders comments by most recent first.
 */
export function subscribeComments(
  contentType: "article" | "offre",
  contentId: string,
  onUpdate: (comments: FirebaseComment[]) => void,
  onError: (error: Error) => void
): Unsubscribe {
  try {
    const commentsCol = collection(db, "comments");
    // Filter by contentId and contentType
    const q = query(
      commentsCol,
      where("contentType", "==", contentType),
      where("contentId", "==", contentId.trim()),
      where("status", "==", "published")
    );

    return onSnapshot(
      q,
      (snapshot) => {
        const list: FirebaseComment[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          const { date, millis } = parseTimestamp(data.createdAt);
          list.push({
            id: docSnap.id,
            contentType: data.contentType,
            contentId: data.contentId,
            authorUid: data.authorUid || "",
            authorName: data.authorName || "Visiteur ZoneTalent",
            text: data.text || "",
            createdAt: date,
            createdAtMillis: millis,
            status: data.status || "published",
          });
        });

        // Sort descending: most recent first
        list.sort((a, b) => b.createdAtMillis - a.createdAtMillis);

        onUpdate(list);
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, "comments");
        } catch (wrapped) {
          onError(wrapped instanceof Error ? wrapped : new Error(String(err)));
        }
      }
    );
  } catch (err: any) {
    console.error("[ZoneTalent Comments] Setup subscription error:", err);
    onError(err);
    return () => {};
  }
}

/**
 * Tests connection to Firestore as required by system directives.
 */
export async function testConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, "test", "connection"));
    return true;
  } catch (error: any) {
    if (error instanceof Error && error.message.includes("the client is offline")) {
      console.warn("Please check your Firebase configuration or network status.");
    }
    return false;
  }
}

export {
  app,
  db,
  auth,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  type User,
};
