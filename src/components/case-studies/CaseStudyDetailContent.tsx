"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, Star } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTranslatedTexts } from "@/hooks/useTranslatedTexts";
import type { CaseStudyDTO } from "@/types";

export function CaseStudyDetailContent({ cs }: { cs: CaseStudyDTO }) {
  const { t } = useLanguage();

  const dynamicTexts = useMemo(
    () => [
      cs.industry,
      cs.projectDuration,
      cs.title,
      cs.summary,
      cs.challenge,
      cs.solution,
      cs.results,
      ...cs.metrics.map((m) => m.label),
      ...cs.services.map((s) => s.title),
      ...(cs.testimonials ?? []).flatMap((item) => [
        item.quote,
        item.authorRole,
      ]),
    ],
    [cs]
  );

  const { tr } = useTranslatedTexts(dynamicTexts);

  return (
    <article className="bg-[#070709] py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 transition hover:text-amber-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{t.caseStudyDetail.backToList}</span>
        </Link>

        {/* Header */}
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 font-mono text-xs font-semibold text-amber-300">
              {cs.clientName}
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-300">
              {tr(cs.industry)}
            </span>
            {cs.projectDuration && (
              <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-300">
                <Clock className="h-3 w-3 text-amber-400" />
                {tr(cs.projectDuration)}
              </span>
            )}
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            {tr(cs.title)}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
            {tr(cs.summary)}
          </p>

          {cs.services.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {cs.services.map((srv) => (
                <Link
                  key={srv.id}
                  href={`/contact?service=${srv.id}`}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-amber-400/40 hover:text-amber-300"
                >
                  {tr(srv.title)}
                </Link>
              ))}
            </div>
          )}
        </header>

        {/* Cover Image */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-white/[0.08] bg-zinc-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cs.coverImageUrl}
            alt={tr(cs.title)}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        {/* KPI Metrics Grid */}
        {cs.metrics.length > 0 && (
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {cs.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  {tr(metric.label)}
                </p>
                <div className="mt-2 flex items-baseline gap-2.5">
                  <span className="font-display text-3xl font-bold text-white">
                    {metric.value}
                  </span>
                  {metric.delta && (
                    <span className="font-mono text-sm font-semibold text-amber-400">
                      {metric.delta}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Narrative Sections */}
        <div className="mt-12 space-y-8">
          <section className="rounded-3xl border border-white/[0.08] bg-[#111114] p-7 sm:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
              {t.caseStudyDetail.challengeEyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white">
              {t.caseStudyDetail.challengeHeading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {tr(cs.challenge)}
            </p>
          </section>

          <section className="rounded-3xl border border-white/[0.08] bg-[#111114] p-7 sm:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
              {t.caseStudyDetail.solutionEyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white">
              {t.caseStudyDetail.solutionHeading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {tr(cs.solution)}
            </p>
          </section>

          <section className="rounded-3xl border border-amber-400/30 bg-amber-400/[0.05] p-7 sm:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
              {t.caseStudyDetail.resultsEyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white">
              {t.caseStudyDetail.resultsHeading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-200 sm:text-base">
              {tr(cs.results)}
            </p>
          </section>
        </div>

        {/* Gallery */}
        {cs.galleryUrls.length > 0 && (
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {cs.galleryUrls.map((url, idx) => (
              <div
                key={`${url}-${idx}`}
                className="overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={url}
                  alt={`${cs.clientName} showcase ${idx + 1}`}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            ))}
          </div>
        )}

        {/* Linked Testimonials */}
        {cs.testimonials && cs.testimonials.length > 0 && (
          <div className="mt-12 space-y-4">
            <h2 className="font-display text-xl font-bold text-white">
              {t.caseStudyDetail.testimonialsHeading}
            </h2>
            {cs.testimonials.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl border border-white/[0.08] bg-[#111114] p-7"
              >
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 text-base leading-relaxed text-zinc-200">
                  &ldquo;{tr(item.quote)}&rdquo;
                </blockquote>
                <div className="mt-5 text-sm">
                  <span className="font-semibold text-white">
                    {item.authorName}
                  </span>{" "}
                  <span className="text-zinc-400">
                    — {tr(item.authorRole)}, {item.companyName}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-14 rounded-3xl border border-amber-400/25 bg-[#111114] p-8 text-center sm:p-10">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            {t.caseStudyDetail.bottomCtaTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400">
            {t.caseStudyDetail.bottomCtaSubtitle}
          </p>
          <div className="mt-6">
            <Link
              href={
                cs.services[0]
                  ? `/contact?service=${cs.services[0].id}`
                  : "/contact"
              }
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300"
            >
              <span>{t.caseStudyDetail.bottomCtaButton}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
