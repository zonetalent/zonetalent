import React, { useState, useEffect } from "react";
import { MessageSquare, Send, User, AlertCircle, CheckCircle2, Clock, ShieldCheck, ChevronDown, RefreshCw } from "lucide-react";
import {
  subscribeComments,
  publishComment,
  type FirebaseComment,
} from "../lib/firebase";

interface PublicCommentsSectionProps {
  contentType: "article" | "offre";
  contentId: string;
  contentTitle?: string;
}

const NICKNAME_STORAGE_KEY = "zonetalent_saved_nickname";
const PAGE_SIZE = 5;

export const PublicCommentsSection: React.FC<PublicCommentsSectionProps> = ({
  contentType,
  contentId,
  contentTitle,
}) => {
  const [comments, setComments] = useState<FirebaseComment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  // Form states
  const [authorName, setAuthorName] = useState<string>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem(NICKNAME_STORAGE_KEY) || "";
    }
    return "";
  });
  const [text, setText] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  // Pagination: visible count
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  // Subscribe to real-time comments from Firestore
  useEffect(() => {
    setLoading(true);
    setFetchError(null);

    const unsubscribe = subscribeComments(
      contentType,
      contentId,
      (newComments) => {
        setComments(newComments);
        setLoading(false);
        setFetchError(null);
      },
      (err) => {
        setLoading(false);
        setFetchError(
          "Impossible de charger les commentaires en temps réel. Veuillez vérifier votre connexion."
        );
      }
    );

    return () => {
      unsubscribe();
    };
  }, [contentType, contentId]);

  // Format date in French format: "12 octobre 2026 à 18:30"
  const formatFrenchDate = (date: Date | string | null): string => {
    if (!date) return "À l'instant";
    try {
      const d = typeof date === "string" ? new Date(date) : date;
      return new Intl.DateTimeFormat("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(d);
    } catch {
      return "Récemment";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);

    const trimmedName = authorName.trim();
    const trimmedText = text.trim();

    if (trimmedName.length < 2 || trimmedName.length > 40) {
      setSubmitError("Votre pseudonyme doit comporter entre 2 et 40 caractères.");
      return;
    }

    if (trimmedText.length < 3) {
      setSubmitError("Votre commentaire est trop court (minimum 3 caractères).");
      return;
    }

    if (trimmedText.length > 1000) {
      setSubmitError("Votre commentaire dépasse la limite autorisée de 1 000 caractères.");
      return;
    }

    setSubmitting(true);

    try {
      await publishComment({
        contentType,
        contentId,
        authorName: trimmedName,
        text: trimmedText,
      });

      // Save nickname in localStorage for next time
      try {
        localStorage.setItem(NICKNAME_STORAGE_KEY, trimmedName);
      } catch {
        // Ignore storage errors in private browsing
      }

      // Reset form
      setText("");
      setSubmitSuccess("Votre commentaire a été publié avec succès et est visible par tous.");

      // Hide success message after 6 seconds
      setTimeout(() => {
        setSubmitSuccess(null);
      }, 6000);
    } catch (err: any) {
      console.error("Comment submission error:", err);
      setSubmitError(
        err?.message || "Une erreur est survenue lors de l'enregistrement de votre commentaire."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const visibleComments = comments.slice(0, visibleCount);
  const hasMore = comments.length > visibleCount;

  return (
    <section
      id="comments-readers-section"
      className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-150 shadow-sm space-y-8 my-10 scroll-mt-20"
      aria-labelledby="comments-heading"
    >
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center space-x-2 text-orange-600 font-mono text-[11px] font-bold uppercase tracking-wider">
            <MessageSquare className="w-4 h-4" />
            <span>Espace d'échange public</span>
          </div>
          <h2
            id="comments-heading"
            className="text-xl sm:text-2xl font-extrabold text-slate-900 font-display tracking-tight flex items-center gap-3"
          >
            <span>Commentaires et avis des lecteurs</span>
            <span className="bg-orange-100 text-orange-700 text-xs sm:text-sm font-bold font-mono px-2.5 py-0.5 rounded-full">
              {comments.length}
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-sans">
            Partagez vos impressions, posez vos questions ou laissez votre retour d'expérience sur {contentType === "article" ? "cet article" : "cette offre"}.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200/60 rounded-xl px-3 py-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Accès 100% libre et gratuit &bull; Sans inscription</span>
        </div>
      </div>

      {/* 2. Form to publish a comment */}
      <div className="bg-slate-50/80 rounded-2xl p-5 sm:p-7 border border-slate-200/80 space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-slate-900 font-display">
            Laisser un commentaire public
          </h3>
          <span className="text-[11px] text-slate-400 font-sans">
            Tous les champs sont requis
          </span>
        </div>

        {submitSuccess && (
          <div
            className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm rounded-xl p-4 flex items-start gap-3 animate-fadeIn"
            role="alert"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Commentaire validé !</p>
              <p className="text-emerald-700 mt-0.5">{submitSuccess}</p>
            </div>
          </div>
        )}

        {submitError && (
          <div
            className="bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm rounded-xl p-4 flex items-start gap-3 animate-fadeIn"
            role="alert"
          >
            <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Erreur d'envoi</p>
              <p className="text-rose-700 mt-0.5">{submitError}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Champ 1: Pseudonyme (2 à 40 caractères) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor={`comment-author-${contentId}`}
                className="text-xs font-bold text-slate-800 flex items-center gap-1.5"
              >
                <User className="w-3.5 h-3.5 text-orange-500" />
                <span>Votre pseudonyme <span className="text-rose-500">*</span></span>
              </label>
              <span className="text-[10px] text-slate-400 font-mono">
                {authorName.length} / 40 caractères (min. 2)
              </span>
            </div>
            <input
              type="text"
              id={`comment-author-${contentId}`}
              name="authorName"
              placeholder="Ex : Sarah M., Recruteur75, Alex..."
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              minLength={2}
              maxLength={40}
              required
              disabled={submitting}
              className="w-full bg-white border border-slate-250 focus:border-orange-500 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-orange-500/20 transition-all font-sans"
            />
          </div>

          {/* Champ 2: Commentaire (3 à 1000 caractères avec compteur) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor={`comment-text-${contentId}`}
                className="text-xs font-bold text-slate-800 flex items-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5 text-orange-500" />
                <span>Votre commentaire <span className="text-rose-500">*</span></span>
              </label>
              <span
                className={`text-[10px] font-mono ${
                  text.length > 950
                    ? "text-rose-600 font-bold"
                    : text.length > 0
                    ? "text-slate-600 font-medium"
                    : "text-slate-400"
                }`}
              >
                {text.length} / 1 000 caractères
              </span>
            </div>
            <textarea
              id={`comment-text-${contentId}`}
              name="text"
              rows={4}
              placeholder="Écrivez votre message, votre question ou votre avis ici..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              minLength={3}
              maxLength={1000}
              required
              disabled={submitting}
              className="w-full bg-white border border-slate-250 focus:border-orange-500 rounded-xl p-4 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-orange-500/20 transition-all font-sans resize-y min-h-[90px]"
            />
          </div>

          {/* Avertissement de sécurité et de confidentialité */}
          <p className="text-[11px] text-slate-500 leading-relaxed font-sans bg-amber-50/70 border border-amber-200/50 rounded-xl p-3">
            <strong className="text-amber-800">Avertissement :</strong> Votre pseudonyme et votre commentaire seront visibles publiquement. Ne partagez pas d'informations personnelles (ni e-mail privé, ni mot de passe, ni numéro de téléphone).
          </p>

          {/* Bouton de soumission */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
            <span className="text-[11px] text-slate-400 font-sans order-2 sm:order-1">
              Validation immédiate et gratuite
            </span>
            <button
              type="submit"
              disabled={
                submitting ||
                authorName.trim().length < 2 ||
                text.trim().length < 3 ||
                text.length > 1000
              }
              className="order-1 sm:order-2 inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-bold py-2.5 px-6 rounded-xl transition-all shadow-sm hover:shadow cursor-pointer"
            >
              {submitting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Publication en cours...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Publier mon commentaire</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* 3. Comments List */}
      <div className="space-y-4 pt-2">
        <h3 className="text-base font-extrabold text-slate-900 font-display">
          Commentaires des visiteurs ({comments.length})
        </h3>

        {/* Loading state */}
        {loading && (
          <div className="py-12 text-center space-y-3">
            <div className="w-8 h-8 border-3 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs text-slate-500 font-sans">
              Chargement des commentaires des lecteurs...
            </p>
          </div>
        )}

        {/* Fetch error state */}
        {!loading && fetchError && (
          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6 text-center space-y-3">
            <AlertCircle className="w-8 h-8 text-rose-500 mx-auto" />
            <p className="text-xs sm:text-sm text-rose-700 font-medium">
              {fetchError}
            </p>
            <button
              onClick={() => {
                setLoading(true);
                setFetchError(null);
              }}
              className="text-xs font-bold text-orange-600 hover:text-orange-700 underline"
            >
              Réessayer le chargement
            </button>
          </div>
        )}

        {/* Empty state */}
        {!loading && !fetchError && comments.length === 0 && (
          <div className="bg-slate-50 rounded-2xl p-8 sm:p-12 text-center border border-dashed border-slate-200 space-y-3">
            <div className="w-12 h-12 bg-orange-100 text-orange-500 rounded-2xl flex items-center justify-center mx-auto">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h4 className="text-sm sm:text-base font-bold text-slate-800 font-display">
              Aucun commentaire pour le moment
            </h4>
            <p className="text-xs sm:text-sm text-slate-500 font-sans max-w-md mx-auto">
              Soyez le premier à donner votre avis ou à poser une question ci-dessus ! Votre contribution sera utile aux autres visiteurs.
            </p>
          </div>
        )}

        {/* List of comments */}
        {!loading && !fetchError && comments.length > 0 && (
          <div className="space-y-3" role="list">
            {visibleComments.map((comment) => {
              const initial = comment.authorName.charAt(0).toUpperCase() || "V";
              return (
                <article
                  key={comment.id}
                  className="bg-white border border-slate-150 rounded-2xl p-4 sm:p-5 hover:border-slate-300 transition-colors space-y-2.5 shadow-2xs"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-amber-500 text-white font-bold text-xs flex items-center justify-center uppercase shadow-2xs shrink-0 font-display">
                        {initial}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs sm:text-sm font-bold text-slate-900">
                          {comment.authorName}
                        </span>
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <time dateTime={comment.createdAt?.toString() || ""}>
                            {formatFrenchDate(comment.createdAt)}
                          </time>
                        </div>
                      </div>
                    </div>

                    <span className="text-[10px] bg-slate-100 text-slate-600 font-mono px-2 py-0.5 rounded font-medium">
                      Avis vérifié
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans whitespace-pre-line pl-10.5">
                    {comment.text}
                  </p>
                </article>
              );
            })}

            {/* Pagination / Afficher plus */}
            {hasMore && (
              <div className="pt-4 text-center">
                <button
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold py-2.5 px-5 rounded-xl transition-all cursor-pointer shadow-2xs"
                >
                  <span>Afficher plus de commentaires ({comments.length - visibleCount} restants)</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
export default PublicCommentsSection;
