import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Star } from "lucide-react";
import { getCaseStudyByIdOrSlug } from "@/lib/services/case-studies.service";
import { AppError } from "@/lib/api-response";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const cs = await getCaseStudyByIdOrSlug(slug);
    return {
      title: `${cs.clientName} — ${cs.title} | TiTi Studio`,
      description: cs.summary,
    };
  } catch {
    return { title: "Case Study Not Found | TiTi Studio" };
  }
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;

  let cs;
  try {
    cs = await getCaseStudyByIdOrSlug(slug);
  } catch (err) {
    if (err instanceof AppError && err.statusCode === 404) {
      notFound();
    }
    throw err;
  }

  return (
    <article className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 transition hover:text-emerald-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Quay lại danh sách Case Studies</span>
        </Link>

        {/* Header */}
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
              {cs.clientName}
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-300">
              {cs.industry}
            </span>
            {cs.projectDuration && (
              <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-300">
                <Clock className="h-3 w-3 text-emerald-400" />
                {cs.projectDuration}
              </span>
            )}
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            {cs.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
            {cs.summary}
          </p>

          {cs.services.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {cs.services.map((srv) => (
                <Link
                  key={srv.id}
                  href={`/contact?service=${srv.id}`}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-emerald-500/40 hover:text-emerald-300"
                >
                  {srv.title}
                </Link>
              ))}
            </div>
          )}
        </header>

        {/* Cover Image */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-white/[0.08] bg-zinc-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cs.coverImageUrl}
            alt={cs.title}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        {/* KPI Metrics Grid */}
        {cs.metrics.length > 0 && (
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {cs.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  {metric.label}
                </p>
                <div className="mt-2 flex items-baseline gap-2.5">
                  <span className="font-display text-3xl font-bold text-white">
                    {metric.value}
                  </span>
                  {metric.delta && (
                    <span className="font-mono text-sm font-semibold text-emerald-400">
                      {metric.delta}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Narrative Sections */}
        <div className="mt-12 space-y-8">
          <section className="rounded-3xl border border-white/[0.08] bg-[#111114] p-7 sm:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
              01 / THE CHALLENGE
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white">
              Bài toán &amp; Điểm nghẽn ban đầu
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {cs.challenge}
            </p>
          </section>

          <section className="rounded-3xl border border-white/[0.08] bg-[#111114] p-7 sm:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              02 / THE SOLUTION
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white">
              Chiến lược &amp; Triển khai từ TiTi Studio
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {cs.solution}
            </p>
          </section>

          <section className="rounded-3xl border border-emerald-500/25 bg-emerald-500/[0.04] p-7 sm:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              03 / THE RESULTS
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white">
              Kết quả đo lường thực tế
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-200 sm:text-base">
              {cs.results}
            </p>
          </section>
        </div>

        {/* Gallery */}
        {cs.galleryUrls.length > 0 && (
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {cs.galleryUrls.map((url, idx) => (
              <div
                key={`${url}-${idx}`}
                className="overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={url}
                  alt={`${cs.clientName} showcase ${idx + 1}`}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            ))}
          </div>
        )}

        {/* Linked Testimonials */}
        {cs.testimonials && cs.testimonials.length > 0 && (
          <div className="mt-12 space-y-4">
            <h2 className="font-display text-xl font-bold text-white">
              Đánh giá từ khách hàng
            </h2>
            {cs.testimonials.map((t) => (
              <div
                key={t.id}
                className="rounded-3xl border border-white/[0.08] bg-[#111114] p-7"
              >
                <div className="flex items-center gap-1 text-emerald-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 text-base leading-relaxed text-zinc-200">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="mt-5 text-sm">
                  <span className="font-semibold text-white">
                    {t.authorName}
                  </span>{" "}
                  <span className="text-zinc-400">
                    — {t.authorRole}, {t.companyName}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-14 rounded-3xl border border-emerald-500/25 bg-[#111114] p-8 text-center sm:p-10">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Muốn xây dựng kết quả tương tự cho thương hiệu của bạn?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400">
            Đặt lịch Discovery Call 30 phút để đội ngũ chúng tôi phân tích kênh
            và đề xuất lộ trình tăng trưởng phù hợp nhất.
          </p>
          <div className="mt-6">
            <Link
              href={
                cs.services[0]
                  ? `/contact?service=${cs.services[0].id}`
                  : "/contact"
              }
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400"
            >
              <span>Đặt lịch Discovery Call ngay</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
