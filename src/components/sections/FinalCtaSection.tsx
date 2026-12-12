"use client";

import { FadeIn } from "@/components/motion/MotionPrimitives";
import { BookCallButton } from "@/components/ui/BookCallButton";

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#050505] py-20 sm:py-24">
      {/* Subtle warm ambient gold glow at bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 -z-10 h-[300px] w-[min(90vw,640px)] -translate-x-1/2 rounded-full opacity-70 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(245, 158, 11, 0.28) 0%, rgba(251, 191, 36, 0.10) 50%, rgba(0, 0, 0, 0) 80%)",
        }}
      />

      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <FadeIn>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/[0.07] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-amber-400">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span>Your Next Step</span>
          </div>

          <h2 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
            Be the mentor students{" "}
            <span className="text-amber-400">actually find.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Answer a few quick questions below, pick a time, and we&apos;ll map
            out your content and conversion system together.
          </p>

          <div className="mt-8">
            <BookCallButton
              href="/#book-call"
              label="Book your free strategy call"
              size="lg"
            />
          </div>

          <p className="mt-4 text-xs text-zinc-500">
            Takes about 2 minutes. We personally read every application.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
