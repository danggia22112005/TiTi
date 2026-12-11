"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Loader2, Search } from "lucide-react";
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
  const [items, setItems] = useState<CaseStudyDTO[]>(initialCaseStudies);
  const [selectedIndustry, setSelectedIndustry] = useState<string>("");
  const [selectedServiceId, setSelectedServiceId] = useState<string>("");
  const [search, setSearch] = useState<string>("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const isInitial =
      selectedIndustry === "" && selectedServiceId === "" && search.trim() === "";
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
      {/* Filter Controls */}
      <div className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedIndustry("")}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-xs font-semibold transition",
              selectedIndustry === ""
                ? "bg-zinc-950 text-white"
                : "border border-zinc-300 bg-white text-zinc-700 hover:border-zinc-950 hover:text-zinc-950"
            )}
          >
            Tất cả ngành
          </button>
          {industries.map((ind) => (
            <button
              key={ind}
              type="button"
              onClick={() => setSelectedIndustry(ind)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-semibold transition",
                selectedIndustry === ind
                  ? "bg-zinc-950 text-white"
                  : "border border-zinc-300 bg-white text-zinc-700 hover:border-zinc-950 hover:text-zinc-950"
              )}
            >
              {ind}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <select
            aria-label="Lọc theo dịch vụ"
            value={selectedServiceId}
            onChange={(e) => setSelectedServiceId(e.target.value)}
            className="rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-xs text-zinc-900 focus:border-zinc-950 focus:outline-none"
          >
            <option value="">Tất cả dịch vụ</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>

          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm dự án, khách hàng..."
              className="w-full rounded-xl border border-zinc-300 bg-white py-2 pr-3.5 pl-9 text-xs text-zinc-950 placeholder-zinc-400 focus:border-zinc-950 focus:outline-none sm:w-56"
            />
          </div>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="flex items-center justify-center py-20 text-zinc-500">
          <Loader2 className="mr-2 h-5 w-5 animate-spin text-zinc-950" />
          <span className="text-sm">Đang lọc dự án...</span>
        </div>
      ) : items.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-zinc-200 bg-zinc-50 p-12 text-center">
          <p className="font-display text-lg font-semibold text-zinc-950">
            Không tìm thấy Case Study phù hợp
          </p>
          <p className="mt-2 text-sm text-zinc-600">
            Hãy thử thay đổi bộ lọc ngành hàng, dịch vụ hoặc từ khóa tìm kiếm.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedIndustry("");
              setSelectedServiceId("");
              setSearch("");
            }}
            className="mt-5 rounded-full border border-zinc-300 bg-white px-5 py-2 text-xs font-semibold text-zinc-900 transition hover:border-zinc-950"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {items.map((cs) => (
            <Link key={cs.id} href={`/case-studies/${cs.slug}`} className="group block">
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="flex h-full flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition-colors hover:border-zinc-950"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-zinc-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cs.coverImageUrl}
                    alt={cs.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="rounded-full bg-white/95 px-3 py-1 font-mono text-[11px] font-semibold text-zinc-950 shadow-sm">
                      {cs.industry}
                    </span>
                    {cs.projectDuration && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-zinc-950/85 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md">
                        <Clock className="h-3 w-3" />
                        {cs.projectDuration}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      {cs.clientName}
                    </p>
                    <h2 className="mt-2 font-display text-xl font-bold text-zinc-950 group-hover:underline">
                      {cs.title}
                    </h2>
                    <p className="mt-2 text-sm text-zinc-600">{cs.summary}</p>
                  </div>

                  {cs.metrics.length > 0 && (
                    <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-zinc-200 bg-zinc-50 p-3.5">
                      {cs.metrics.slice(0, 3).map((m) => (
                        <div key={m.label}>
                          <div className="font-display text-lg font-bold text-zinc-950">
                            {m.value}
                          </div>
                          {m.delta && (
                            <div className="font-mono text-[11px] font-semibold text-zinc-700">
                              {m.delta}
                            </div>
                          )}
                          <div className="truncate text-[11px] text-zinc-500">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4 text-xs">
                    <span className="text-zinc-500">
                      {cs.services.map((s) => s.title).join(" • ")}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-zinc-950">
                      Đọc chi tiết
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
