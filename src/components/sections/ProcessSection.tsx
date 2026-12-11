"use client";

import {
  FadeIn,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Channel Audit",
    timeline: "Ngày 1 – 5",
    description:
      "Phân tích sâu offer hiện tại, điểm nghẽn giữ chân người xem, đối thủ cạnh tranh và phễu chuyển đổi lịch hẹn.",
  },
  {
    step: "02",
    title: "Strategy & Scripting",
    timeline: "Tuần 2",
    description:
      "Xây dựng lịch sản xuất 30 ngày, bộ công thức Hook mở đầu và kịch bản chi tiết giúp bạn chỉ cần 2 giờ quay mỗi tháng.",
  },
  {
    step: "03",
    title: "Production & Packaging",
    timeline: "Liên tục 48h",
    description:
      "Biên tập nhịp độ cao, motion graphics trực quan hóa số liệu và thiết kế A/B thumbnail tối ưu tỷ lệ click (CTR).",
  },
  {
    step: "04",
    title: "Funnels & Scaling",
    timeline: "Tháng 2+",
    description:
      "Kết nối lưu lượng organic vào VSL Landing Page và hệ thống đặt lịch sàng lọc tự động, tối ưu liên tục theo dữ liệu thật.",
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="bg-[#070709] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
            HOW IT WORKS
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Quy trình 4 bước tinh gọn, tối ưu thời gian cho Founder
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Bạn tập trung vào chuyên môn cốt lõi và khách hàng. Đội ngũ TiTi
            Studio đảm nhận trọn vẹn từ chiến lược, sản xuất cho tới phễu chuyển
            đổi.
          </p>
        </FadeIn>

        <StaggerGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <StaggerItem key={item.step}>
              <div className="relative flex h-full flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#111114] p-6 transition hover:border-amber-400/35">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-bold text-amber-400">
                      {item.step}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-400">
                      {item.timeline}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6 h-1 w-10 rounded-full bg-amber-400/50" />
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
