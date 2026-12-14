"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Play } from "lucide-react";
import { BookCallButton } from "@/components/ui/BookCallButton";

const TRUST_BRANDS = [
  "AlphaTrade Academy",
  "FinPulse Coaching",
  "QuantEdge Labs",
  "Velox Capital",
  "Apex Trading Hub",
  "Lumina Quant",
];

const HERO_BULLETS = [
  "Built for mentors & coaches already selling",
  "1–2 hours of filming a month",
  "Every result tracked to the source",
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] bg-[#050505] pt-20 pb-20 sm:pt-28 sm:pb-24">
      {/* Warm golden radial ambient glow behind badge & hero title */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-1/2 z-0 h-[380px] w-[680px] -translate-x-1/2 rounded-full bg-amber-500/20 blur-[120px] sm:top-8"
      />

      {/* Subtle 64x64 square grid masked radially to fade softly into #050505 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 65% 55% at 50% 26%, rgba(0, 0, 0, 1) 15%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 65% 55% at 50% 26%, rgba(0, 0, 0, 1) 15%, transparent 78%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        {/* Eyebrow pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/[0.07] px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-amber-400"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
          <span>For Verified Trading Mentors &amp; Creators</span>
        </motion.div>

        {/* Centered Bold Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.55,
            delay: 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mx-auto mt-7 max-w-4xl font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[64px]"
        >
          Become the{" "}
          <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
            #1 trading mentor
          </span>{" "}
          in your niche and scale your business
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.55,
            delay: 0.16,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
        >
          The real traders do the boring work and don&apos;t get the eyeballs.
          TiTi Studio installs the content engine and conversion system that
          make sure you&apos;re the mentor students find, trust, and pay.
        </motion.p>

        {/* 3 Checkmark Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 text-xs text-zinc-400 sm:text-sm"
        >
          {HERO_BULLETS.map((item) => (
            <span key={item} className="inline-flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-amber-400" />
              <span>{item}</span>
            </span>
          ))}
        </motion.div>

        {/* Primary Glowing CTA + Secondary Watch Results Link */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28 }}
          className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <BookCallButton
            href="/#book-call"
            label="Book your free strategy call"
            size="lg"
          />
          <Link
            href="/#system-results"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-zinc-200 transition hover:border-amber-400/40 hover:bg-white/[0.07] hover:text-white"
          >
            <Play className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>Watch client results</span>
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.36 }}
          className="mt-4 text-xs text-zinc-500"
        >
          30-minute strategy audit with TiTi Studio. Short application below.
        </motion.p>

        {/* Subtle Client / Mentors Trust Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.42 }}
          className="mt-14 border-t border-white/[0.06] pt-8"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm">
            <span className="text-zinc-500">Mentors &amp; teams we&apos;ve scaled:</span>
            {TRUST_BRANDS.map((brand) => (
              <span
                key={brand}
                className="font-display font-semibold tracking-tight text-zinc-300 transition hover:text-amber-300"
              >
                {brand}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
