"use client";

import { Suspense } from "react";
import { CheckCircle2, Mail, MapPin, Star } from "lucide-react";
import { ContactBookingWrapper } from "@/components/forms/ContactBookingWrapper";
import { PublicReviewForm } from "@/components/forms/PublicReviewForm";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { useLanguage } from "@/contexts/LanguageContext";
import type { ServiceSummaryDTO } from "@/types";

export function ContactPageContent({
  services,
}: {
  services: ServiceSummaryDTO[];
}) {
  const { t } = useLanguage();

  return (
    <div className="bg-[#070709] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section 1: Discovery Call & Contact */}
        <div className="grid gap-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
              {t.contactPage.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white">
              {t.contactPage.title}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {t.contactPage.subtitle}
            </p>

            <div className="mt-8 space-y-3 text-sm text-zinc-300">
              {t.contactPage.highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 space-y-4 rounded-2xl border border-white/[0.08] bg-[#111114] p-6 text-sm">
              <div className="flex items-center gap-3 text-zinc-300">
                <Mail className="h-4 w-4 text-amber-400" />
                <span>hello@titistudio.com</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-300">
                <MapPin className="h-4 w-4 text-amber-400" />
                <span>{t.contactPage.location}</span>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-[520px] animate-pulse rounded-2xl border border-white/[0.08] bg-[#111114]" />
              }
            >
              <ContactBookingWrapper services={services} />
            </Suspense>
          </FadeIn>
        </div>

        {/* Section 2: Public Customer Review Submission */}
        <section
          id="submit-review"
          className="mt-24 border-t border-white/[0.08] pt-20"
        >
          <div className="grid gap-12 lg:grid-cols-12">
            <FadeIn className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
                {t.contactPage.reviews.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white">
                {t.contactPage.reviews.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                {t.contactPage.reviews.subtitle}
              </p>

              <div className="mt-8 rounded-2xl border border-amber-400/25 bg-amber-400/[0.05] p-5 text-xs leading-relaxed text-zinc-300">
                <div className="flex items-center gap-2 font-semibold text-amber-300">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span>{t.contactPage.reviews.transparencyTitle}</span>
                </div>
                <p className="mt-2 text-zinc-400">
                  {t.contactPage.reviews.transparencyBeforeStatus}{" "}
                  <span className="font-mono text-amber-300">pending</span>{" "}
                  {t.contactPage.reviews.transparencyAfterStatus}
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-7">
              <PublicReviewForm />
            </FadeIn>
          </div>
        </section>
      </div>
    </div>
  );
}
