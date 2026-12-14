"use client";

import { ArrowRight } from "lucide-react";
import {
  FadeIn,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { useLanguage } from "@/contexts/LanguageContext";

export function FixSection() {
  const { t } = useLanguage();

  return (
    <section
      id="process"
      className="border-b border-white/[0.06] bg-[#050505] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/[0.07] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-amber-400">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span>{t.fix.badge}</span>
          </div>

          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px]">
            {t.fix.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            {t.fix.subtitle}
          </p>
        </FadeIn>

        <StaggerGrid className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
          {t.fix.steps.map((step, idx) => (
            <StaggerItem key={step.tag} className="relative flex">
              <div className="flex w-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0C0C0E] p-7 transition hover:border-amber-400/35">
                <div>
                  <p className="font-mono text-xs font-semibold tracking-wider text-amber-400">
                    {step.tag}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {step.description}
                  </p>
                </div>
              </div>

              {idx < t.fix.steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 -right-4 z-10 hidden -translate-y-1/2 text-amber-400/80 lg:block"
                >
                  <ArrowRight className="h-4 w-4" />
                </div>
              )}
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
