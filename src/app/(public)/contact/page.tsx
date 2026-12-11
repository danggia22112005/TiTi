import { Suspense } from "react";
import type { Metadata } from "next";
import { CheckCircle2, Mail, MapPin, Star } from "lucide-react";
import { getCachedPublishedServices } from "@/lib/cache";
import { ContactBookingWrapper } from "@/components/forms/ContactBookingWrapper";
import { PublicReviewForm } from "@/components/forms/PublicReviewForm";
import { FadeIn } from "@/components/motion/MotionPrimitives";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Book a Discovery Call, Contact & Reviews — TiTi Studio",
  description:
    "Đặt lịch Discovery Call 1-1, gửi yêu cầu liên hệ hoặc chia sẻ đánh giá trải nghiệm cùng TiTi Studio.",
};

export default async function ContactPage() {
  const services = await getCachedPublishedServices();

  const serviceSummaries = services.map((s) => ({
    id: s.id,
    slug: s.slug,
    title: s.title,
  }));

  return (
    <div className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section 1: Discovery Call & Contact */}
        <div className="grid gap-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
              GET IN TOUCH
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-zinc-950">
              Bắt đầu lộ trình tăng trưởng của bạn
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base">
              Đặt lịch Discovery Call 30 phút hoặc gửi tin nhắn cho chúng tôi.
              Đội ngũ chiến lược sẽ phản hồi kèm nhận định sơ bộ cho kênh của
              bạn trong 24 giờ.
            </p>

            <div className="mt-8 space-y-3 text-sm text-zinc-700">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-zinc-950" />
                <span>Đánh giá chi tiết kênh YouTube / Reels / TikTok</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-zinc-950" />
                <span>Phân tích cấu trúc phễu VSL &amp; tỷ lệ chuyển đổi</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-zinc-950" />
                <span>Đề xuất phạm vi &amp; ngân sách minh bạch</span>
              </div>
            </div>

            <div className="mt-10 space-y-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 text-sm">
              <div className="flex items-center gap-3 text-zinc-700">
                <Mail className="h-4 w-4 text-zinc-950" />
                <span>hello@titistudio.com</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-700">
                <MapPin className="h-4 w-4 text-zinc-950" />
                <span>Ho Chi Minh City, Vietnam • Remote Worldwide</span>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-[520px] animate-pulse rounded-2xl border border-zinc-200 bg-zinc-100" />
              }
            >
              <ContactBookingWrapper services={serviceSummaries} />
            </Suspense>
          </FadeIn>
        </div>

        {/* Section 2: Public Customer Review Submission */}
        <section
          id="submit-review"
          className="mt-24 border-t border-zinc-200 pt-20"
        >
          <div className="grid gap-12 lg:grid-cols-12">
            <FadeIn className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
                SHARE YOUR EXPERIENCE
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950">
                Gửi đánh giá của bạn về TiTi Studio
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base">
                Bạn đã từng hợp tác hoặc làm việc cùng đội ngũ TiTi Studio? Hãy
                để lại cảm nhận thật của bạn — không cần đăng nhập tài khoản.
              </p>

              <div className="mt-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 text-xs leading-relaxed text-zinc-700">
                <div className="flex items-center gap-2 font-semibold text-zinc-950">
                  <Star className="h-4 w-4 fill-zinc-950 text-zinc-950" />
                  <span>Quy trình duyệt minh bạch</span>
                </div>
                <p className="mt-2 text-zinc-600">
                  Mọi đánh giá mới sẽ được lưu ở trạng thái{" "}
                  <span className="font-mono font-semibold text-zinc-950">
                    pending
                  </span>{" "}
                  để tránh spam và hiển thị ngay trên trang chủ sau khi Admin
                  phê duyệt.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-7">
              <PublicReviewForm />
            </FadeIn>
          </div>
        </section>
      </div>
    </div>
  );
}
