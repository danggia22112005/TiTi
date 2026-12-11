import type { Metadata } from "next";
import { CheckCircle2, Mail, MapPin } from "lucide-react";
import { listServices } from "@/lib/services/services.service";
import { BookingContactForm } from "@/components/forms/BookingContactForm";
import { FadeIn } from "@/components/motion/MotionPrimitives";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Book a Discovery Call & Contact — TiTi Studio",
  description:
    "Đặt lịch Discovery Call 1-1 hoặc gửi yêu cầu liên hệ trực tiếp với đội ngũ TiTi Studio.",
};

type ContactPageProps = {
  searchParams: Promise<{ service?: string }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const [{ service }, services] = await Promise.all([
    searchParams,
    listServices(),
  ]);

  const serviceSummaries = services.map((s) => ({
    id: s.id,
    slug: s.slug,
    title: s.title,
  }));

  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              GET IN TOUCH
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white">
              Bắt đầu lộ trình tăng trưởng của bạn
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Đặt lịch Discovery Call 30 phút hoặc gửi tin nhắn cho chúng tôi.
              Đội ngũ chiến lược sẽ phản hồi kèm nhận định sơ bộ cho kênh của
              bạn trong 24 giờ.
            </p>

            <div className="mt-8 space-y-3 text-sm text-zinc-300">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Đánh giá chi tiết kênh YouTube / Reels / TikTok</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Phân tích cấu trúc phễu VSL &amp; tỷ lệ chuyển đổi</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Đề xuất phạm vi &amp; ngân sách minh bạch</span>
              </div>
            </div>

            <div className="mt-10 space-y-4 rounded-2xl border border-white/[0.08] bg-[#111114] p-6 text-sm">
              <div className="flex items-center gap-3 text-zinc-300">
                <Mail className="h-4 w-4 text-emerald-400" />
                <span>hello@titistudio.com</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-300">
                <MapPin className="h-4 w-4 text-emerald-400" />
                <span>Ho Chi Minh City, Vietnam • Remote Worldwide</span>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-7">
            <BookingContactForm
              services={serviceSummaries}
              defaultServiceId={service || ""}
              source="CONTACT_PAGE"
            />
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
