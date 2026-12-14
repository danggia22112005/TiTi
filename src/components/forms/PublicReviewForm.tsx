"use client";

import { FormEvent, useMemo, useState } from "react";
import { CheckCircle2, Loader2, Send, Star } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTranslatedTexts } from "@/hooks/useTranslatedTexts";
import { cn } from "@/lib/cn";

export function PublicReviewForm() {
  const { t } = useLanguage();
  const [authorName, setAuthorName] = useState("");
  const [authorRole, setAuthorRole] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [quote, setQuote] = useState("");
  const [websiteHp, setWebsiteHp] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submitted, setSubmitted] = useState(false);

  const dynamicErrors = useMemo(
    () => [errorMessage, ...Object.values(fieldErrors).flat()],
    [errorMessage, fieldErrors]
  );
  const { tr } = useTranslatedTexts(dynamicErrors);

  const activeRating = hoverRating ?? rating;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    setFieldErrors({});

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          authorName,
          authorRole: authorRole || undefined,
          companyName: companyName || undefined,
          rating,
          quote,
          websiteHp,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        setErrorMessage(json?.error?.message || t.reviewForm.errors.failed);
        if (json?.error?.details) {
          setFieldErrors(json.error.details);
        }
        return;
      }

      setSubmitted(true);
      setAuthorName("");
      setAuthorRole("");
      setCompanyName("");
      setRating(5);
      setQuote("");
    } catch {
      setErrorMessage(t.reviewForm.errors.network);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-amber-400/30 bg-amber-400/[0.06] p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-400/20 text-amber-400">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-display text-xl font-bold text-white">
          {t.reviewForm.success.title}
        </h3>
        <p className="mt-2 text-sm text-zinc-300">
          {t.reviewForm.success.descBeforeStatus}{" "}
          <span className="font-mono text-amber-300">
            {t.reviewForm.success.statusWord}
          </span>{" "}
          {t.reviewForm.success.descAfterStatus}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-5 rounded-full border border-white/15 px-5 py-2 text-xs font-semibold text-zinc-200 transition hover:bg-white/10"
        >
          {t.reviewForm.success.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8"
      noValidate
    >
      {/* Hidden Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="review-websiteHp">Website HP</label>
        <input
          id="review-websiteHp"
          tabIndex={-1}
          autoComplete="off"
          value={websiteHp}
          onChange={(e) => setWebsiteHp(e.target.value)}
        />
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-sm text-red-300"
        >
          {tr(errorMessage)}
        </div>
      )}

      {/* Star Rating Selector */}
      <div className="mb-5">
        <label className="mb-2 block text-xs font-medium text-zinc-300">
          {t.reviewForm.ratingLabel} <span className="text-amber-400">*</span>
        </label>
        <div
          className="flex items-center gap-2"
          onMouseLeave={() => setHoverRating(null)}
        >
          {[1, 2, 3, 4, 5].map((starValue) => (
            <button
              key={starValue}
              type="button"
              onClick={() => setRating(starValue)}
              onMouseEnter={() => setHoverRating(starValue)}
              aria-label={`${t.reviewForm.ratingAriaPrefix} ${starValue} ${t.reviewForm.ratingAriaSuffix}`.trim()}
              className="rounded-lg p-1 transition hover:scale-110 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
            >
              <Star
                className={cn(
                  "h-7 w-7 transition-colors",
                  starValue <= activeRating
                    ? "fill-amber-400 text-amber-400"
                    : "text-zinc-700"
                )}
              />
            </button>
          ))}
          <span className="ml-2 font-mono text-xs text-zinc-400">
            {activeRating}
            {t.reviewForm.ratingCountSuffix}
          </span>
        </div>
        {fieldErrors.rating && (
          <p className="mt-1 text-xs text-red-400">{tr(fieldErrors.rating[0])}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="review-authorName"
            className="mb-1.5 block text-xs font-medium text-zinc-300"
          >
            {t.reviewForm.nameLabel} <span className="text-amber-400">*</span>
          </label>
          <input
            id="review-authorName"
            required
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder={t.reviewForm.namePlaceholder}
            className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-amber-400 focus:outline-none"
          />
          {fieldErrors.authorName && (
            <p className="mt-1 text-xs text-red-400">
              {tr(fieldErrors.authorName[0])}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="review-authorRole"
            className="mb-1.5 block text-xs font-medium text-zinc-300"
          >
            {t.reviewForm.roleLabel}
          </label>
          <input
            id="review-authorRole"
            value={authorRole}
            onChange={(e) => setAuthorRole(e.target.value)}
            placeholder={t.reviewForm.rolePlaceholder}
            className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-amber-400 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="review-companyName"
            className="mb-1.5 block text-xs font-medium text-zinc-300"
          >
            {t.reviewForm.companyLabel}
          </label>
          <input
            id="review-companyName"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder={t.reviewForm.companyPlaceholder}
            className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-amber-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="review-quote"
          className="mb-1.5 block text-xs font-medium text-zinc-300"
        >
          {t.reviewForm.quoteLabel} <span className="text-amber-400">*</span>
        </label>
        <textarea
          id="review-quote"
          rows={4}
          required
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          placeholder={t.reviewForm.quotePlaceholder}
          className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-amber-400 focus:outline-none"
        />
        {fieldErrors.quote && (
          <p className="mt-1 text-xs text-red-400">{tr(fieldErrors.quote[0])}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/15 px-6 py-3 text-sm font-semibold text-amber-300 transition hover:bg-amber-400 hover:text-zinc-950 disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>{t.reviewForm.submitting}</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>{t.reviewForm.submitButton}</span>
          </>
        )}
      </button>
    </form>
  );
}
