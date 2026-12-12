"use client";

import { FadeIn } from "@/components/motion/MotionPrimitives";

const PAIN_POINTS = [
  "Videos get 10,000 or 50,000 views and bring in zero qualified applications, and nobody can explain why.",
  "You paid an editor or agency, got clips back on time, and still saw no measurable lift in sales.",
  "Leads sit in your DMs for hours with no setter or automated follow-up sequence for no-shows.",
  "You're trading, teaching, filming, and answering DMs all at once — leaving no room to scale.",
];

export function ProblemSection() {
  return (
    <section className="border-b border-white/[0.06] bg-[#050505] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Problem Statement & Pain Cards */}
          <FadeIn className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/[0.07] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-amber-400">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span>The Problem</span>
            </div>

            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Your audience keeps watching. Your revenue stopped moving.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              You have the results, the students, and years of market
              experience. Yet monthly revenue stays flat while louder accounts
              with weaker track records grow past you.
            </p>

            <div className="mt-7 space-y-3">
              {PAIN_POINTS.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-3.5 rounded-xl border border-white/[0.07] bg-[#0C0C0E] px-4 py-3.5 text-sm leading-relaxed text-zinc-300 transition hover:border-white/[0.14]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Right: Flat Revenue Graphic Card (matching reference aesthetic) */}
          <FadeIn delay={0.12} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0C0C0E] p-6 sm:p-8">
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span className="font-mono uppercase tracking-wider">
                  Views vs. Monthly Revenue
                </span>
                <span className="font-mono text-zinc-400">Last 12 months</span>
              </div>

              {/* Crisp SVG Chart: rising views (gray), flat revenue (red dashed) */}
              <div className="relative mt-6 h-56 w-full overflow-hidden rounded-2xl border border-white/[0.05] bg-[#070709] p-4">
                <svg
                  viewBox="0 0 420 180"
                  className="h-full w-full"
                  role="img"
                  aria-label="Views rising while revenue remains flat"
                >
                  <defs>
                    <linearGradient id="viewsFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>

                  {/* Subtle horizontal grid lines */}
                  {[35, 75, 115, 155].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="420"
                      y2={y}
                      stroke="rgba(255,255,255,0.05)"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Views area & line (climbing up) */}
                  <path
                    d="M 0 148 L 45 128 L 85 134 L 135 92 L 180 104 L 240 52 L 295 78 L 355 24 L 420 55 L 420 180 L 0 180 Z"
                    fill="url(#viewsFill)"
                  />
                  <path
                    d="M 0 148 L 45 128 L 85 134 L 135 92 L 180 104 L 240 52 L 295 78 L 355 24 L 420 55"
                    fill="none"
                    stroke="rgba(255,255,255,0.55)"
                    strokeWidth="2"
                  />

                  {/* Flat revenue red dotted line */}
                  <line
                    x1="0"
                    y1="145"
                    x2="420"
                    y2="142"
                    stroke="#ef4444"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                  />
                </svg>

                <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-lg border border-red-500/30 bg-black/85 px-3 py-1.5 font-mono text-xs text-red-400 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                  <span>revenue: flat for 12+ months</span>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
