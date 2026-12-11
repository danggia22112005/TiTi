"use client";

import { FadeIn, MarqueeStrip } from "@/components/motion/MotionPrimitives";

const CLIENT_BRANDS = [
  "ALPHATRADE ACADEMY",
  "FINPULSE COACHING",
  "QUANTEDGE LABS",
  "VELOX CAPITAL",
  "APEX TRADING HUB",
  "LUMINA QUANT",
  "STRATOS DIGITAL",
];

const IMPACT_METRICS = [
  { value: "50M+", label: "Organic Views Generated" },
  { value: "$12M+", label: "Attributed Client Pipeline" },
  { value: "9.6%", label: "Avg. Packaging CTR" },
  { value: "94%", label: "Long-term Client Retention" },
];

export function TrustMetricsSection() {
  return (
    <section className="border-b border-white/[0.06] bg-[#0B0B0E] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
          Được tin tưởng bởi các thương hiệu giáo dục tài chính, SaaS &amp; Founders
        </p>

        <div className="mt-5">
          <MarqueeStrip items={CLIENT_BRANDS} />
        </div>

        <FadeIn className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {IMPACT_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-6 text-center transition hover:border-white/[0.15]"
            >
              <div className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {metric.value}
              </div>
              <div className="mt-1.5 text-xs font-medium text-zinc-400 sm:text-sm">
                {metric.label}
              </div>
            </div>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
