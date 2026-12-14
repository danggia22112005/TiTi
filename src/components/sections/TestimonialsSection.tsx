"use client";

import { useMemo } from "react";
import { Star } from "lucide-react";
import {
  FadeIn,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTranslatedTexts } from "@/hooks/useTranslatedTexts";
import type { TestimonialDTO } from "@/types";

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: TestimonialDTO[];
}) {
  const { t } = useLanguage();

  const dynamicTexts = useMemo(
    () =>
      testimonials.flatMap((item) => [
        item.highlightMetric,
        item.quote,
        item.authorRole,
      ]),
    [testimonials]
  );

  const { tr } = useTranslatedTexts(dynamicTexts);

  return (
    <section
      id="testimonials"
      className="border-y border-white/[0.06] bg-[#0B0B0E] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
            {t.testimonials.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.testimonials.title}
          </h2>
        </FadeIn>

        <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2">
          {testimonials.map((item) => (
            <StaggerItem key={item.id}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#111114] p-7 transition hover:border-amber-400/35">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-1 text-amber-400">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    {item.highlightMetric && (
                      <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-mono text-xs font-semibold text-amber-300">
                        {tr(item.highlightMetric)}
                      </span>
                    )}
                  </div>

                  <blockquote className="mt-5 text-base leading-relaxed text-zinc-200">
                    &ldquo;{tr(item.quote)}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-7 flex items-center gap-3.5 border-t border-white/[0.06] pt-5">
                  {item.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.avatarUrl}
                      alt={item.authorName}
                      className="h-11 w-11 rounded-full border border-white/15 object-cover"
                    />
                  ) : (
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-400/30 bg-amber-400/10 font-display text-sm font-bold text-amber-300">
                      {item.authorName.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <div className="font-display text-sm font-bold text-white">
                      {item.authorName}
                    </div>
                    <div className="text-xs text-zinc-400">
                      {tr(item.authorRole)} • {item.companyName}
                    </div>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
