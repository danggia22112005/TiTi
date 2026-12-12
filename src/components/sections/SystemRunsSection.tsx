"use client";

import { useState } from "react";
import {
  AlertCircle,
  BarChart3,
  Clock,
  ShieldCheck,
  Target,
  TrendingUp,
} from "lucide-react";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { BookCallButton } from "@/components/ui/BookCallButton";

const KEY_NOTES = [
  {
    icon: Clock,
    title: "Chỉ tốn 1–2 giờ quay mỗi tháng",
    detail:
      "Toàn bộ kịch bản, góc quay, hậu kỳ và thiết kế thumbnail do đội ngũ studio đảm nhiệm trọn gói.",
  },
  {
    icon: Target,
    title: "Không cần triệu view để ra doanh thu",
    detail:
      "Tập trung nội dung đúng nỗi đau của học viên/khách hàng có sẵn nhu cầu và ngân sách mua khóa học.",
  },
  {
    icon: BarChart3,
    title: "Đo lường doanh thu tới từng video",
    detail:
      "Gắn tracking xuyên suốt từ lượt xem → đăng ký → lịch gọi → chốt đơn để tối ưu tháng sau.",
  },
  {
    icon: ShieldCheck,
    title: "Hệ thống thuộc 100% quyền sở hữu của bạn",
    detail:
      "Kênh, phễu VSL, kịch bản và dữ liệu khách hàng được bàn giao minh bạch, không ràng buộc ẩn.",
  },
];

export function SystemRunsSection() {
  const [videoError, setVideoError] = useState(false);

  return (
    <section
      id="system-results"
      className="border-b border-white/[0.06] bg-[#070709] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <FadeIn className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/[0.07] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-amber-400">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span>Real Results. Real Clients.</span>
          </div>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px]">
            What happens when the system runs
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Xem trực tiếp kết quả triển khai thực tế của khách hàng cùng các
            nguyên tắc vận hành giúp doanh thu tăng trưởng đều đặn.
          </p>
        </FadeIn>

        {/* 2-Column Responsive Layout: ~58% Video Left (7/12), ~42% Example & Notes Right (5/12) */}
        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column (~58% on desktop): Customer Video */}
          <FadeIn className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0C0C0E] p-2.5 shadow-2xl">
              <div className="flex items-center justify-center overflow-hidden rounded-xl bg-black">
                {videoError ? (
                  <div className="flex min-h-[320px] w-full flex-col items-center justify-center gap-3 px-6 py-12 text-center">
                    <AlertCircle className="h-8 w-8 text-amber-400" />
                    <p className="text-sm font-medium text-white">
                      Không thể tải video trình diễn lúc này.
                    </p>
                    <p className="max-w-sm text-xs text-zinc-400">
                      Vui lòng tải lại trang hoặc kiểm tra tệp{" "}
                      <code className="text-amber-300">/videos/customer.mp4</code>.
                    </p>
                  </div>
                ) : (
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    onError={() => setVideoError(true)}
                    className="max-h-[620px] w-full rounded-2xl bg-black object-contain"
                  >
                    <source
                      src="/videos/customer.mp4"
                      type="video/mp4"
                      onError={() => setVideoError(true)}
                    />
                    Trình duyệt của bạn không hỗ trợ phát video HTML5.
                  </video>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 pt-3 pb-1 text-xs text-zinc-400">
                <span className="font-mono uppercase tracking-wider text-amber-400">
                  Client Walkthrough • System Proof
                </span>
                <span className="text-zinc-500">
                  Verified dashboard &amp; funnel breakdown
                </span>
              </div>
            </div>
          </FadeIn>

          {/* Right Column (~42% on desktop): Part 1 Example + Part 2 Key Notes */}
          <FadeIn delay={0.1} className="space-y-5 lg:col-span-5">
            {/* Part 1: Real Client Example */}
            <div className="rounded-2xl border border-amber-400/30 bg-gradient-to-b from-amber-400/[0.08] to-[#0C0C0E] p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                  Ví dụ thực tế của khách hàng
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-300">
                  <TrendingUp className="h-3 w-3" />
                  +140% / 60 ngày
                </span>
              </div>

              <h3 className="mt-3 font-display text-xl font-bold text-white">
                AlphaTrade Academy:{" "}
                <span className="text-amber-400">$20K → $48K / tháng</span>
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                Trước khi hợp tác, kênh bị chững quanh mốc $20K/tháng suốt hơn
                1 năm do đăng video rời rạc và không có phễu lọc học viên. Sau
                60 ngày áp dụng kịch bản chuẩn, dựng video giữ chân cao và gắn
                VSL Funnel, doanh thu tăng lên $48K/tháng với 42 lịch hẹn chất
                lượng từ nguồn organic.
              </p>
            </div>

            {/* Part 2: Important Notes with Highlight Icons */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#0C0C0E] p-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Các lưu ý quan trọng
              </p>

              <ul className="mt-4 space-y-3.5">
                {KEY_NOTES.map((note) => {
                  const Icon = note.icon;
                  return (
                    <li
                      key={note.title}
                      className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5 transition hover:border-amber-400/30"
                    >
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-400/25 bg-amber-400/10 text-amber-400">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {note.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                          {note.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </FadeIn>
        </div>

        {/* High-intent CTA right after proof */}
        <FadeIn className="mt-12 text-center">
          <BookCallButton
            href="/#book-call"
            label="Book your free strategy call"
            size="md"
          />
        </FadeIn>
      </div>
    </section>
  );
}
