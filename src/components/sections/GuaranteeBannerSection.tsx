"use client";

import { ShieldCheck } from "lucide-react";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { BookCallButton } from "@/components/ui/BookCallButton";

export function GuaranteeBannerSection() {
  return (
    <section className="bg-[#050505] py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/[0.1] bg-[#0C0C0E] p-7 sm:flex-row sm:items-center sm:p-9">
            <div className="flex items-start gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-400/10 text-amber-400">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                  Worst case, you leave with the plan.
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400">
                  We won&apos;t promise you a magic number. On the call we map
                  exactly where your business is losing students and what to fix
                  first — and you keep that roadmap whether we work together or
                  not.
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <BookCallButton
                href="/#book-call"
                label="Book the call"
                size="md"
                showArrow={false}
              />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
