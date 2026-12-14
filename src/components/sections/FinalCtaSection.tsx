"use client";

import { FadeIn } from "@/components/motion/MotionPrimitives";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { useLanguage } from "@/contexts/LanguageContext";

export function FinalCtaSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#050505] py-20 sm:py-24">
      {/* Subtle warm ambient gold glow at bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 z-0 h-[300px] w-[min(90vw,640px)] -translate-x-1/2 rounded-full bg-amber-500/20 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <FadeIn>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/[0.07] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-amber-400">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span>{t.finalCta.badge}</span>
          </div>

          <h2 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
            {t.finalCta.titlePrefix}{" "}
            <span className="text-amber-400">{t.finalCta.titleHighlight}</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            {t.finalCta.subtitle}
          </p>

          <div className="mt-8">
            <BookCallButton
              href="/#book-call"
              label={t.finalCta.cta}
              size="lg"
            />
          </div>

          <p className="mt-4 text-xs text-zinc-500">{t.finalCta.note}</p>
        </FadeIn>
      </div>
    </section>
  );
}
