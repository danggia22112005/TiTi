"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import {
  FadeIn,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTranslatedTexts } from "@/hooks/useTranslatedTexts";
import type { CaseStudyDTO } from "@/types";

export function CaseStudiesSection({
  caseStudies,
}: {
  caseStudies: CaseStudyDTO[];
}) {
  const { t } = useLanguage();

  const dynamicTexts = useMemo(
    () =>
      caseStudies.flatMap((cs) => [
        cs.industry,
        cs.projectDuration,
        cs.title,
        cs.summary,
        ...cs.metrics.slice(0, 3).map((m) => m.label),
        ...cs.services.slice(0, 2).map((srv) => srv.title),
      ]),
    [caseStudies]
  );

  const { tr } = useTranslatedTexts(dynamicTexts);

  return (
    <section
      id="case-studies"
      className="border-y border-white/[0.06] bg-[#0B0B0E] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
              {t.caseStudies.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.caseStudies.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              {t.caseStudies.subtitle}
            </p>
          </div>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-300 transition hover:text-amber-400"
          >
            <span>{t.caseStudies.exploreAll}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </FadeIn>

        <StaggerGrid className="mt-12 grid gap-8 lg:grid-cols-2">
          {caseStudies.map((cs) => (
            <StaggerItem key={cs.id}>
              <Link
                href={`/case-studies/${cs.slug}`}
                className="group block h-full"
              >
                <motion.article
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25 }}
                  className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111114] transition-colors hover:border-amber-400/40"
                >
                  {/* Cover Image */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-900">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cs.coverImageUrl}
                      alt={tr(cs.title)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111114] via-[#111114]/25 to-transparent" />
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span className="rounded-full border border-white/15 bg-black/75 px-3 py-1 font-mono text-[11px] font-medium text-zinc-200 backdrop-blur-md">
                        {tr(cs.industry)}
                      </span>
                      {cs.projectDuration && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/75 px-3 py-1 font-mono text-[11px] text-zinc-300 backdrop-blur-md">
                          <Clock className="h-3 w-3 text-amber-400" />
                          {tr(cs.projectDuration)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-400">
                        {cs.clientName}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-bold leading-snug text-white transition-colors group-hover:text-amber-300">
                        {tr(cs.title)}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {tr(cs.summary)}
                      </p>
                    </div>

                    {/* Metrics Strip */}
                    {cs.metrics.length > 0 && (
                      <div className="mt-6 grid grid-cols-3 gap-2.5 rounded-2xl border border-white/[0.06] bg-zinc-950/80 p-3.5">
                        {cs.metrics.slice(0, 3).map((m) => (
                          <div key={m.label}>
                            <div className="font-display text-lg font-bold text-white sm:text-xl">
                              {m.value}
                            </div>
                            {m.delta && (
                              <div className="font-mono text-[11px] font-semibold text-amber-400">
                                {m.delta}
                              </div>
                            )}
                            <div className="mt-0.5 truncate text-[11px] text-zinc-500">
                              {tr(m.label)}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Services & Link */}
                    <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/[0.06] pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {cs.services.slice(0, 2).map((srv) => (
                          <span
                            key={srv.id}
                            className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-zinc-400"
                          >
                            {tr(srv.title)}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-amber-400">
                        {t.caseStudies.details}
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </motion.article>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
