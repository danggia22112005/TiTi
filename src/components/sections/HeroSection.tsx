"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, TrendingUp, Users } from "lucide-react";

const GROWTH_BARS = [32, 44, 39, 58, 66, 79, 92, 100];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] bg-[#070709] pt-20 pb-24 sm:pt-28 sm:pb-32">
      {/* Subtle Warm Gold Radial Glow + Dark Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute top-[-140px] left-1/2 h-[460px] w-[760px] -translate-x-1/2 rounded-full bg-amber-400/[0.09] blur-[130px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_55%,transparent_100%)]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/[0.08] px-3.5 py-1.5 font-mono text-xs font-medium tracking-wider text-amber-300"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span>CONTENT &amp; GROWTH PARTNER FOR MODERN BRANDS</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Biến Lượt Xem Thành{" "}
              <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-300 bg-clip-text text-transparent">
                Doanh Thu Tăng Trưởng
              </span>{" "}
              Đo Lường Được.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
            >
              TiTi Studio xây dựng hệ thống chiến lược nội dung, dựng video giữ
              chân cao và phễu chuyển đổi toàn diện giúp Founders, Coaches và
              đội ngũ FinTech thu hút lịch hẹn chất lượng mỗi ngày.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <Link
                href="/#book-call"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_0_32px_rgba(250,204,21,0.28)] transition-all hover:bg-amber-300"
              >
                <span>Đặt lịch Discovery Call</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/case-studies"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-amber-400/40 hover:bg-white/[0.07]"
              >
                <Play className="h-3.5 w-3.5 fill-current text-amber-400" />
                <span>Xem Case Studies</span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-500"
            >
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                Audit kênh 1-1 miễn phí
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                Bàn giao hậu kỳ trong 48 giờ
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                Minh bạch KPI từ ngày đầu
              </span>
            </motion.div>
          </div>

          {/* Right Bento Growth Preview Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl border border-white/[0.1] bg-[#111114]/95 p-6 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Client Growth Snapshot
                  </p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-white">
                    Organic Video → Qualified Calls
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 px-2.5 py-1 font-mono text-xs font-semibold text-amber-300 ring-1 ring-amber-400/30">
                  <TrendingUp className="h-3.5 w-3.5" />
                  +240% ROI
                </span>
              </div>

              {/* Animated Bar Visual */}
              <div className="mt-6 flex h-36 items-end gap-2.5 rounded-2xl border border-white/[0.06] bg-zinc-950/90 p-4">
                {GROWTH_BARS.map((height, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{
                      duration: 0.65,
                      delay: 0.35 + i * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={
                      i >= GROWTH_BARS.length - 2
                        ? "flex-1 rounded-t-md bg-gradient-to-t from-amber-500/40 via-amber-400/80 to-amber-300"
                        : "flex-1 rounded-t-md bg-gradient-to-t from-white/10 via-white/30 to-white/60"
                    }
                  />
                ))}
              </div>

              {/* Mini KPI Row */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <p className="font-mono text-[11px] text-zinc-500">
                    MONTHLY REVENUE
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-white">
                    $120K
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-amber-400">
                    90-day organic scale
                  </p>
                </div>
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <p className="font-mono text-[11px] text-zinc-500">
                    AVG. YOUTUBE CTR
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-white">
                    9.4%
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-amber-400">
                    +3.8% vs baseline
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-2xl border border-amber-400/25 bg-amber-400/[0.07] px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <Users className="h-4 w-4 text-amber-400" />
                  <span className="text-xs font-medium text-zinc-200">
                    Chỉ nhận thêm 2 đối tác mới trong tháng này
                  </span>
                </div>
                <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
