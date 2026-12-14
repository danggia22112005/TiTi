"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Loader2, Search } from "lucide-react";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTranslatedTexts } from "@/hooks/useTranslatedTexts";
import { cn } from "@/lib/cn";
import type { CaseStudyDTO, ServiceSummaryDTO } from "@/types";

export function CaseStudiesExplorer({
  initialCaseStudies,
  industries,
  services,
}: {
  initialCaseStudies: CaseStudyDTO[];
  industries: string[];
  services: ServiceSummaryDTO[];
}) {
  const { t } = useLanguage();
  const [items, setItems] = useState<CaseStudyDTO[]>(initialCaseStudies);
  const [selectedIndustry, setSelectedIndustry] = useState<string>("");
  const [selectedServiceId, setSelectedServiceId] = useState<string>("");
  const [search, setSearch] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const dynamicTexts = useMemo(
    () => [
      ...industries,
      ...services.map((s) => s.title),
      ...items.flatMap((cs) => [
        cs.industry,
        cs.projectDuration,
        cs.title,
        cs.summary,
        ...cs.metrics.slice(0, 3).map((m) => m.label),
        ...cs.services.map((s) => s.title),
      ]),
    ],
    [industries, services, items]
  );

  const { tr } = useTranslatedTexts(dynamicTexts);

  useEffect(() => {
    const isInitial =
      selectedIndustry === "" &&
      selectedServiceId === "" &&
      search.trim() === "";
    if (isInitial) {
      setItems(initialCaseStudies);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (selectedIndustry) params.set("industry", selectedIndustry);
        if (selectedServiceId) params.set("serviceId", selectedServiceId);
        if (search.trim()) params.set("search", search.trim());
        params.set("limit", "24");

        const res = await fetch(`/api/case-studies?${params.toString()}`, {
          signal: controller.signal,
        });
        if (res.ok) {
          const json = await res.json();
          setItems(json.data ?? []);
        }
      } catch {
        // ignore abort errors
      } finally {
        setLoading(false);
      }
    }, 220);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [selectedIndustry, selectedServiceId, search, initialCaseStudies]);

  return (
    <div>
      {/* Header */}
      <FadeIn className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
          {t.caseStudiesPage.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {t.caseStudiesPage.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-400">
          {t.caseStudiesPage.subtitle}
        </p>
      </FadeIn>

      {/* Filter Controls */}
      <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-[#111114] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedIndustry("")}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-xs font-semibold transition",
              selectedIndustry === ""
                ? "bg-amber-400 text-zinc-950"
                : "border border-white/10 text-zinc-400 hover:text-white"
            )}
          >
            {t.caseStudiesPage.allIndustries}
          </button>
          {industries.map((ind) => (
            <button
              key={ind}
              type="button"
              onClick={() => setSelectedIndustry(ind)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-semibold transition",
                selectedIndustry === ind
                  ? "bg-amber-400 text-zinc-950"
                  : "border border-white/10 text-zinc-400 hover:text-white"
              )}
            >
              {tr(ind)}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <select
            aria-label={t.caseStudiesPage.filterByService}
            value={selectedServiceId}
            onChange={(e) => setSelectedServiceId(e.target.value)}
            className="rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-xs text-zinc-200 focus:border-amber-400 focus:outline-none"
          >
            <option value="">{t.caseStudiesPage.allServices}</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {tr(s.title)}
              </option>
            ))}
          </select>

          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.caseStudiesPage.searchPlaceholder}
              className="w-full rounded-xl border border-white/10 bg-zinc-950 py-2 pr-3.5 pl-9 text-xs text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none sm:w-56"
            />
          </div>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="flex items-center justify-center py-20 text-zinc-400">
          <Loader2 className="mr-2 h-5 w-5 animate-spin text-amber-400" />
          <span className="text-sm">{t.caseStudiesPage.filtering}</span>
        </div>
      ) : items.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-white/[0.08] bg-[#111114] p-12 text-center">
          <p className="font-display text-lg font-semibold text-white">
            {t.caseStudiesPage.emptyTitle}
          </p>
          <p className="mt-2 text-sm text-zinc-400">
            {t.caseStudiesPage.emptySubtitle}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedIndustry("");
              setSelectedServiceId("");
              setSearch("");
            }}
            className="mt-5 rounded-full border border-white/15 px-5 py-2 text-xs font-semibold text-zinc-200 transition hover:bg-white/10"
          >
            {t.caseStudiesPage.resetFilters}
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {items.map((cs) => (
            <Link
              key={cs.id}
              href={`/case-studies/${cs.slug}`}
              className="group block"
            >
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111114] transition-colors hover:border-amber-400/40"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-zinc-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cs.coverImageUrl}
                    alt={tr(cs.title)}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111114] via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="rounded-full border border-white/15 bg-black/75 px-3 py-1 font-mono text-[11px] text-zinc-200 backdrop-blur-md">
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

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-400">
                      {cs.clientName}
                    </p>
                    <h2 className="mt-2 font-display text-xl font-bold text-white group-hover:text-amber-300">
                      {tr(cs.title)}
                    </h2>
                    <p className="mt-2 text-sm text-zinc-400">
                      {tr(cs.summary)}
                    </p>
                  </div>

                  {cs.metrics.length > 0 && (
                    <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-white/[0.06] bg-zinc-950/80 p-3.5">
                      {cs.metrics.slice(0, 3).map((m) => (
                        <div key={m.label}>
                          <div className="font-display text-lg font-bold text-white">
                            {m.value}
                          </div>
                          {m.delta && (
                            <div className="font-mono text-[11px] font-semibold text-amber-400">
                              {m.delta}
                            </div>
                          )}
                          <div className="truncate text-[11px] text-zinc-500">
                            {tr(m.label)}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs">
                    <span className="text-zinc-500">
                      {cs.services.map((s) => tr(s.title)).join(" • ")}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-amber-400">
                      {t.caseStudiesPage.readDetails}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
