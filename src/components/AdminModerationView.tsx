import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Building,
  MapPin,
  Mail,
  Phone,
  User,
  Briefcase,
  DollarSign,
  Layers,
  Lock,
  LogOut,
  RefreshCw,
  ExternalLink,
  Trash2,
  Bell,
  Sparkles
} from "lucide-react";
import {
  auth,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  type User as FirebaseUser
} from "../lib/firebase";
import {
  subscribePendingJobs,
  subscribeApprovedJobs,
  approveJob,
  rejectJob,
  deleteApprovedJob,
  PendingJobSubmission,
  ApprovedJobDocument
} from "../lib/jobsService";

export default function AdminModerationView() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Login form state
  const [email, setEmail] = useState("zonetalent.fr@gmail.com");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isSubmittingAuth, setIsSubmittingAuth] = useState(false);

  // Jobs state
  const [pendingJobs, setPendingJobs] = useState<(PendingJobSubmission & { id: string })[]>([]);
  const [approvedJobs, setApprovedJobs] = useState<ApprovedJobDocument[]>([]);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
  const [actionMessage, setActionMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [activeTab, setActiveTab] = useState<"pending" | "approved" | "status">("pending");

  // Track Firebase Auth state
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  // Subscribe to pending and approved jobs once authenticated
  useEffect(() => {
    if (!user) {
      setPendingJobs([]);
      return;
    }

    const unsubPending = subscribePendingJobs(
      (list) => setPendingJobs(list),
      (err) => console.warn("[Admin] pendingJobs sync notice:", err.message)
    );

    const unsubApproved = subscribeApprovedJobs(
      (list) => setApprovedJobs(list),
      (err) => console.warn("[Admin] approvedJobs sync notice:", err.message)
    );

    return () => {
      unsubPending();
      unsubApproved();
    };
  }, [user]);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setLoginError("Veuillez saisir votre email et votre mot de passe administrateur.");
      return;
    }
    setIsSubmittingAuth(true);
    setLoginError(null);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err: any) {
      console.error("Erreur de connexion :", err);
      if (err.code === "auth/invalid-credential" || err.code === "auth/wrong-password") {
        setLoginError("Identifiants administrateur incorrects.");
      } else if (err.code === "auth/user-not-found") {
        setLoginError("Aucun compte administrateur trouvé avec cet e-mail.");
      } else {
        setLoginError(`Erreur de connexion (${err.code || err.message}). Vous pouvez aussi utiliser la connexion Google ci-dessous.`);
      }
    } finally {
      setIsSubmittingAuth(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsSubmittingAuth(true);
    setLoginError(null);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err: any) {
      console.error("Erreur Google Sign-in :", err);
      setLoginError("Connexion Google annulée ou indisponible dans ce navigateur.");
    } finally {
      setIsSubmittingAuth(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error("Erreur lors de la déconnexion :", err);
    }
  };

  const handleApprove = async (job: PendingJobSubmission & { id: string }) => {
    setActionLoadingId(job.id);
    setActionMessage(null);
    try {
      const newId = await approveJob(job.id, job);
      setActionMessage({
        type: "success",
        text: `Offre "${job.titre}" approuvée avec succès ! Elle est désormais publiée avec l'ID #${newId}.`
      });
    } catch (err: any) {
      console.error("Erreur approbation:", err);
      setActionMessage({
        type: "error",
        text: "Échec de l'approbation : " + (err.message || String(err))
      });
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleReject = async (jobId: string, titre: string) => {
    if (!window.confirm(`Confirmez-vous le rejet et la suppression définitive de l'offre "${titre}" ?`)) {
      return;
    }
    setActionLoadingId(jobId);
    setActionMessage(null);
    try {
      await rejectJob(jobId);
      setActionMessage({
        type: "success",
        text: `Offre "${titre}" rejetée et retirée de la file de modération.`
      });
    } catch (err: any) {
      console.error("Erreur rejet:", err);
      setActionMessage({
        type: "error",
        text: "Échec du rejet : " + (err.message || String(err))
      });
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleDeleteApproved = async (docId: string, titre: string) => {
    if (!window.confirm(`Voulez-vous retirer l'offre "${titre}" du site public ?`)) {
      return;
    }
    try {
      await deleteApprovedJob(docId);
      setActionMessage({
        type: "success",
        text: `Offre "${titre}" retirée du catalogue en ligne.`
      });
    } catch (err: any) {
      console.error("Erreur suppression:", err);
      setActionMessage({
        type: "error",
        text: "Échec de la suppression : " + (err.message || String(err))
      });
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center py-20 px-4">
        <div className="text-center space-y-4">
          <RefreshCw className="w-10 h-10 text-orange-500 animate-spin mx-auto" />
          <p className="text-slate-300 font-medium">Chargement de l'espace administrateur ZoneTalent...</p>
        </div>
      </div>
    );
  }

  // If not logged in, display the Admin Login screen
  if (!user) {
    return (
      <div className="min-h-screen bg-slate-950 py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 bg-gradient-to-tr from-orange-600 to-amber-500 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-orange-500/20">
              <Lock className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight">Espace Administrateur</h1>
            <p className="text-sm text-slate-400">
              Connexion sécurisée par Firebase Authentication pour la modération des annonces de ZoneTalent.
            </p>
          </div>

          {loginError && (
            <div className="p-4 bg-red-950/50 border border-red-800/80 rounded-2xl flex items-start gap-3 text-red-200 text-sm">
              <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Email Administrateur
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="zonetalent.fr@gmail.com"
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Mot de passe
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••••••"
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmittingAuth}
              className="w-full py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold rounded-xl shadow-lg shadow-orange-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmittingAuth ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Vérification...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Se connecter à la modération</span>
                </>
              )}
            </button>
          </form>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-800" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-slate-900 px-3 text-slate-500 font-medium">Ou avec Google</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isSubmittingAuth}
            className="w-full py-3 bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-200 font-semibold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Connexion avec compte Google</span>
          </button>

          <p className="text-center text-xs text-slate-500">
            ZoneTalent.net • Conforme Forfait Firebase Spark (0€/mois)
          </p>
        </div>
      </div>
    );
  }

  // Logged-in Admin Dashboard
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Top Header */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-tr from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-orange-500/20">
              <ShieldCheck className="w-8 h-8 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-white">Espace Modération Administrateur</h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-950/80 text-emerald-400 border border-emerald-800">
                  Spark 100% Gratuit
                </span>
              </div>
              <p className="text-sm text-slate-400 mt-1">
                Connecté en tant que <strong className="text-white">{user.email || "Administrateur"}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={handleLogout}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white rounded-xl text-sm font-semibold border border-slate-700 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Déconnexion</span>
            </button>
            <a
              href="/"
              className="px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-orange-500/20 transition-all flex items-center gap-2"
            >
              <span>Voir le site</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Global Feedback Banner */}
        {actionMessage && (
          <div
            className={`p-4 rounded-2xl border flex items-start justify-between gap-3 ${
              actionMessage.type === "success"
                ? "bg-emerald-950/70 border-emerald-800 text-emerald-200"
                : "bg-red-950/70 border-red-800 text-red-200"
            }`}
          >
            <div className="flex items-center gap-3">
              {actionMessage.type === "success" ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0" />
              )}
              <span className="text-sm font-medium">{actionMessage.text}</span>
            </div>
            <button
              onClick={() => setActionMessage(null)}
              className="text-xs uppercase font-bold tracking-wider opacity-70 hover:opacity-100"
            >
              Fermer
            </button>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-800 pb-4">
          <button
            onClick={() => setActiveTab("pending")}
            className={`px-5 py-3 rounded-2xl font-bold text-sm flex items-center gap-2.5 transition-all cursor-pointer ${
              activeTab === "pending"
                ? "bg-orange-500 text-white shadow-lg shadow-orange-500/25"
                : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <Bell className="w-4 h-4" />
            <span>Offres en attente de validation</span>
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-black ${
                pendingJobs.length > 0
                  ? "bg-white text-orange-600"
                  : "bg-slate-800 text-slate-400"
              }`}
            >
              {pendingJobs.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("approved")}
            className={`px-5 py-3 rounded-2xl font-bold text-sm flex items-center gap-2.5 transition-all cursor-pointer ${
              activeTab === "approved"
                ? "bg-orange-500 text-white shadow-lg shadow-orange-500/25"
                : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Offres validées en ligne</span>
            <span className="px-2 py-0.5 rounded-full text-xs font-black bg-slate-800 text-slate-300">
              {approvedJobs.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("status")}
            className={`px-5 py-3 rounded-2xl font-bold text-sm flex items-center gap-2.5 transition-all cursor-pointer ${
              activeTab === "status"
                ? "bg-orange-500 text-white shadow-lg shadow-orange-500/25"
                : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Architecture Firebase Spark</span>
          </button>
        </div>

        {/* Tab 1: Pending Jobs Moderation */}
        {activeTab === "pending" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">Offres d'emploi soumises par les recruteurs</h2>
                <p className="text-sm text-slate-400">
                  Examinez les détails, vérifiez le règlement du pack avec le recruteur, puis approuvez ou rejetez l'annonce.
                </p>
              </div>
            </div>

            {pendingJobs.length === 0 ? (
              <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-12 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <h3 className="text-lg font-bold text-white">Aucune offre en attente de modération</h3>
                <p className="text-sm text-slate-400 max-w-md mx-auto">
                  Toutes les offres soumises ont été traitées. Lorsque de nouvelles propositions arrivent via le formulaire recruteur, elles s'affichent automatiquement ici en temps réel.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {pendingJobs.map((item) => (
                  <div
                    key={item.id}
                    className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl transition-all"
                  >
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-3 py-1 bg-amber-950/80 text-amber-400 border border-amber-800/80 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            En attente de validation
                          </span>
                          <span className="px-3 py-1 bg-orange-950/80 text-orange-400 border border-orange-800/80 rounded-full text-xs font-bold">
                            {item.tarif_pack || "Standard"}
                          </span>
                          <span className="px-2.5 py-0.5 bg-slate-800 text-slate-300 rounded-lg text-xs font-medium">
                            {item.type_contrat}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-white pt-1">{item.titre}</h3>
                        <p className="text-sm text-slate-400 flex items-center gap-2">
                          <Building className="w-4 h-4 text-orange-400" />
                          <strong className="text-slate-200">{item.entreprise}</strong>
                          <span>•</span>
                          <MapPin className="w-4 h-4 text-slate-500" />
                          <span>{item.ville}</span>
                          <span>•</span>
                          <Briefcase className="w-4 h-4 text-slate-500" />
                          <span>{item.secteur}</span>
                        </p>
                      </div>

                      <div className="text-right flex-shrink-0">
                        <div className="text-xs text-slate-500">Soumise le</div>
                        <div className="text-sm font-semibold text-slate-300">
                          {item.date_soumission
                            ? new Date(item.date_soumission).toLocaleDateString("fr-FR", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit"
                              })
                            : "Récemment"}
                        </div>
                      </div>
                    </div>

                    {/* Recruiter Contact Box */}
                    <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-4 sm:p-5">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                        <User className="w-4 h-4 text-orange-400" />
                        Coordonnées du Recruteur (Contact pour facturation &amp; validation)
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                        <div>
                          <div className="text-xs text-slate-500">Nom du contact :</div>
                          <div className="font-semibold text-white">{item.recruiter_name || "Non renseigné"}</div>
                        </div>
                        <div>
                          <div className="text-xs text-slate-500">Email professionnel :</div>
                          {item.recruiter_email ? (
                            <a
                              href={`mailto:${item.recruiter_email}?subject=Validation de votre offre "${item.titre}" sur ZoneTalent`}
                              className="font-bold text-orange-400 hover:underline flex items-center gap-1.5"
                            >
                              <Mail className="w-3.5 h-3.5" />
                              {item.recruiter_email}
                            </a>
                          ) : (
                            <span className="text-slate-500">Non renseigné</span>
                          )}
                        </div>
                        <div>
                          <div className="text-xs text-slate-500">Téléphone :</div>
                          {item.recruiter_phone ? (
                            <a
                              href={`tel:${item.recruiter_phone}`}
                              className="font-semibold text-slate-200 hover:text-white flex items-center gap-1.5"
                            >
                              <Phone className="w-3.5 h-3.5 text-slate-400" />
                              {item.recruiter_phone}
                            </a>
                          ) : (
                            <span className="text-slate-500">Non renseigné</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Offer details & description */}
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                        <span>
                          Rémunération : <strong className="text-white">{item.salaire}</strong>
                        </span>
                        <span>•</span>
                        <span>
                          Télétravail : <strong className="text-white">{item.teletravail ? "Oui" : "Non"}</strong>
                        </span>
                        <span>•</span>
                        <span>
                          Date limite : <strong className="text-white">{item.date_limite || "Non précisée"}</strong>
                        </span>
                      </div>

                      {item.competences && item.competences.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          {item.competences.map((c, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-0.5 bg-slate-800 text-slate-300 rounded-lg text-xs font-mono"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 text-sm text-slate-300 leading-relaxed max-h-56 overflow-y-auto whitespace-pre-line">
                        {item.description}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-3 border-t border-slate-800">
                      <button
                        type="button"
                        onClick={() => handleReject(item.id, item.titre)}
                        disabled={actionLoadingId === item.id}
                        className="w-full sm:w-auto px-5 py-3 rounded-xl bg-red-950/60 hover:bg-red-900/80 text-red-200 border border-red-800/80 font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        <XCircle className="w-4 h-4 text-red-400" />
                        <span>Rejeter l'annonce</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleApprove(item)}
                        disabled={actionLoadingId === item.id}
                        className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        {actionLoadingId === item.id ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            <span>Publication...</span>
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            <span>✓ Approuver et publier en ligne</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Approved Jobs */}
        {activeTab === "approved" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white">Offres d'emploi validées en ligne (Firestore)</h2>
              <p className="text-sm text-slate-400">
                Ces offres ont été validées par vos soins et sont immédiatement visibles par les candidats sur ZoneTalent en complément des 1 295 offres du catalogue natif.
              </p>
            </div>

            {approvedJobs.length === 0 ? (
              <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-12 text-center space-y-3">
                <Briefcase className="w-12 h-12 text-slate-600 mx-auto" />
                <h3 className="text-lg font-bold text-white">Aucune offre personnalisée en ligne pour le moment</h3>
                <p className="text-sm text-slate-400 max-w-md mx-auto">
                  Dès que vous approuvez une offre soumise par un recruteur dans l'onglet "En attente", elle apparaît ici et est immédiatement consultable par tous les visiteurs.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {approvedJobs.map((job) => (
                  <div
                    key={job.docId || job.id}
                    className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 bg-emerald-950 text-emerald-400 border border-emerald-800 rounded text-xs font-bold">
                          En ligne • #{job.id}
                        </span>
                        <span className="text-xs text-slate-400">{job.type_contrat}</span>
                        <span className="text-xs text-slate-500">•</span>
                        <span className="text-xs text-slate-400">{job.ville}</span>
                      </div>
                      <h4 className="font-bold text-white text-base">{job.titre}</h4>
                      <p className="text-xs text-slate-400">
                        {job.entreprise} — Publiée le {job.date_publication} — Rémunération : {job.salaire}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <a
                        href={`/offre/${job.id}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                      >
                        <span>Consulter</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      {job.docId && (
                        <button
                          onClick={() => handleDeleteApproved(job.docId!, job.titre)}
                          className="px-3 py-1.5 bg-red-950/60 hover:bg-red-900 text-red-300 border border-red-800/80 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Retirer</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: System Status */}
        {activeTab === "status" && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-orange-400" />
                Vérification de Conformité Firebase Spark
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                ZoneTalent fonctionne désormais sans aucun serveur payant Google Cloud (aucun Cloud Run, aucune Cloud Function, forfait Blaze non requis).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-5 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Hébergement Statique (Firebase Hosting)
                </div>
                <div className="text-sm text-slate-300">
                  Site hébergé statiquement dans le dossier <code className="text-orange-400">dist/</code>. 100% gratuit sur Spark, ultra-rapide avec CDN mondial Google.
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-5 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Base Firestore Native
                </div>
                <div className="text-sm text-slate-300">
                  Projet : <code className="text-white">zonetalent-f5a21</code><br />
                  Base de données : <code className="text-orange-400">ai-studio-e4017dc8-61a0-40d4-9326-88673560dff8</code>
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-5 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Sécurité des Collections Firestore
                </div>
                <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                  <li><strong className="text-white">comments</strong> : Commentaires publics (préservés intacts)</li>
                  <li><strong className="text-white">pendingJobs</strong> : Offres en attente (accès admin strict)</li>
                  <li><strong className="text-white">approvedJobs</strong> : Offres validées (lecture publique, écriture admin)</li>
                </ul>
              </div>

              <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-5 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Firebase AI Logic &amp; App Check
                </div>
                <div className="text-sm text-slate-300">
                  Intégration directe de Gemini via le Gemini Developer API (free tier). Protégé par App Check. Aucune clé API exposée dans le navigateur.
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
