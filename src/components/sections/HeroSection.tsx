"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, TrendingUp, Users } from "lucide-react";

const GROWTH_BARS = [32, 44, 39, 58, 66, 79, 92, 100];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-zinc-200 bg-white pt-20 pb-24 sm:pt-28 sm:pb-32">
      {/* Subtle Monochrome Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(0,0,0,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.035)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_50%,transparent_100%)]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-zinc-100 px-3.5 py-1.5 font-mono text-xs font-medium tracking-wider text-zinc-800"
            >
              <Sparkles className="h-3.5 w-3.5 text-zinc-900" />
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
              className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl"
            >
              Biến Lượt Xem Thành{" "}
              <span className="underline decoration-zinc-950 decoration-4 underline-offset-8">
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
              className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg"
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
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-zinc-800"
              >
                <span>Đặt lịch Discovery Call</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/case-studies"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3.5 text-sm font-semibold text-zinc-900 transition hover:border-zinc-950 hover:bg-zinc-50"
              >
                <Play className="h-3.5 w-3.5 fill-current text-zinc-950" />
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
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" />
                Audit kênh 1-1 miễn phí
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" />
                Bàn giao hậu kỳ trong 48 giờ
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" />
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
            <div className="relative rounded-3xl border border-zinc-200 bg-white p-6 shadow-xl shadow-zinc-200/60">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Client Growth Snapshot
                  </p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-zinc-950">
                    Organic Video → Qualified Calls
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-zinc-950 px-2.5 py-1 font-mono text-xs font-semibold text-white">
                  <TrendingUp className="h-3.5 w-3.5" />
                  +240% ROI
                </span>
              </div>

              {/* Animated Bar Visual */}
              <div className="mt-6 flex h-36 items-end gap-2.5 rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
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
                    className="flex-1 rounded-t-md bg-gradient-to-t from-zinc-300 via-zinc-700 to-zinc-950"
                  />
                ))}
              </div>

              {/* Mini KPI Row */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                  <p className="font-mono text-[11px] text-zinc-500">
                    MONTHLY REVENUE
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-zinc-950">
                    $120K
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-zinc-600">
                    90-day organic scale
                  </p>
                </div>
                <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                  <p className="font-mono text-[11px] text-zinc-500">
                    AVG. YOUTUBE CTR
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-zinc-950">
                    9.4%
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-zinc-600">
                    +3.8% vs baseline
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-2xl border border-zinc-900 bg-zinc-950 px-4 py-3 text-white">
                <div className="flex items-center gap-2.5">
                  <Users className="h-4 w-4 text-zinc-300" />
                  <span className="text-xs font-medium text-zinc-100">
                    Chỉ nhận thêm 2 đối tác mới trong tháng này
                  </span>
                </div>
                <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
