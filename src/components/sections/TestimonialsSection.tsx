"use client";

import { Star } from "lucide-react";
import {
  FadeIn,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import type { TestimonialDTO } from "@/types";

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: TestimonialDTO[];
}) {
  return (
    <section
      id="testimonials"
      className="border-y border-zinc-200 bg-zinc-50 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
            CLIENT TESTIMONIALS
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            Khách hàng nói gì sau khi đồng hành cùng TiTi Studio
          </h2>
        </FadeIn>

        <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <StaggerItem key={t.id}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm transition hover:border-zinc-950">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-1 text-zinc-950">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    {t.highlightMetric && (
                      <span className="rounded-full bg-zinc-950 px-3 py-1 font-mono text-xs font-semibold text-white">
                        {t.highlightMetric}
                      </span>
                    )}
                  </div>

                  <blockquote className="mt-5 text-base leading-relaxed text-zinc-800">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-7 flex items-center gap-3.5 border-t border-zinc-100 pt-5">
                  {t.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={t.avatarUrl}
                      alt={t.authorName}
                      className="h-11 w-11 rounded-full border border-zinc-200 object-cover"
                    />
                  ) : (
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-950 font-display text-sm font-bold text-white">
                      {t.authorName.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <div className="font-display text-sm font-bold text-zinc-950">
                      {t.authorName}
                    </div>
                    <div className="text-xs text-zinc-500">
                      {t.authorRole} • {t.companyName}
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
