"use client";

import { CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { BookingContactForm } from "@/components/forms/BookingContactForm";
import type { ServiceSummaryDTO } from "@/types";

export function BookingCtaSection({
  services,
}: {
  services: ServiceSummaryDTO[];
}) {
  return (
    <section
      id="book-call"
      className="relative overflow-hidden border-t border-zinc-200 bg-zinc-50 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Pitch */}
          <FadeIn className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
              BOOK A DISCOVERY CALL
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              Sẵn sàng biến kênh nội dung thành hệ thống tăng trưởng tự động?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base">
              Điền thông tin ngắn gọn bên cạnh để đặt lịch trao đổi 1-1 dài 30
              phút hoặc gửi yêu cầu hợp tác. Chúng tôi sẽ chuẩn bị trước bản
              audit sơ bộ cho kênh của bạn.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-2xl border border-zinc-200 bg-white p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-zinc-950" />
                <div>
                  <p className="text-sm font-semibold text-zinc-950">
                    Phản hồi nhanh trong 24 giờ
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-600">
                    Xác nhận lịch hẹn và gửi link Google Meet trực tiếp qua
                    email.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-zinc-200 bg-white p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-zinc-950" />
                <div>
                  <p className="text-sm font-semibold text-zinc-950">
                    Audit kênh &amp; lộ trình 90 ngày miễn phí
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-600">
                    Chỉ rõ các điểm rơi CTR, giữ chân người xem và phễu chuyển
                    đổi hiện tại.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-zinc-200 bg-white p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-zinc-950" />
                <div>
                  <p className="text-sm font-semibold text-zinc-950">
                    Không ràng buộc &amp; bảo mật tuyệt đối
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-600">
                    Mọi số liệu kinh doanh và kênh của bạn được giữ kín hoàn
                    toàn.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Right Form */}
          <FadeIn delay={0.1} className="lg:col-span-7">
            <BookingContactForm services={services} source="LANDING_CTA" />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
