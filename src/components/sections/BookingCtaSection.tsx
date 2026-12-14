"use client";

import { CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { BookingContactForm } from "@/components/forms/BookingContactForm";
import { useLanguage } from "@/contexts/LanguageContext";
import type { ServiceSummaryDTO } from "@/types";

const PERK_ICONS = [Clock, CheckCircle2, ShieldCheck];

export function BookingCtaSection({
  services,
}: {
  services: ServiceSummaryDTO[];
}) {
  const { t } = useLanguage();

  return (
    <section
      id="book-call"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0B0B0E] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 z-0 h-[400px] w-[520px] rounded-full bg-amber-400/[0.08] blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Pitch */}
          <FadeIn className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
              {t.bookingCta.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.bookingCta.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {t.bookingCta.subtitle}
            </p>

            <div className="mt-8 space-y-4">
              {t.bookingCta.perks.map((perk, idx) => {
                const Icon = PERK_ICONS[idx % PERK_ICONS.length];
                return (
                  <div
                    key={perk.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4"
                  >
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {perk.title}
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-400">
                        {perk.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </FadeIn>

          {/* Right Form */}
          <FadeIn delay={0.1} className="lg:col-span-7">
            <BookingContactForm services={services} source="LANDING_CTA" />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
