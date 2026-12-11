import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Star } from "lucide-react";
import { getCachedCaseStudyBySlug } from "@/lib/cache";
import { AppError } from "@/lib/api-response";

export const revalidate = 300;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const cs = await getCachedCaseStudyBySlug(slug);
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
    cs = await getCachedCaseStudyBySlug(slug);
  } catch (err) {
    if (err instanceof AppError && err.statusCode === 404) {
      notFound();
    }
    throw err;
  }

  return (
    <article className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 transition hover:text-zinc-950"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Quay lại danh sách Case Studies</span>
        </Link>

        {/* Header */}
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-zinc-950 px-3 py-1 font-mono text-xs font-semibold text-white">
              {cs.clientName}
            </span>
            <span className="rounded-full border border-zinc-300 bg-zinc-100 px-3 py-1 font-mono text-xs text-zinc-700">
              {cs.industry}
            </span>
            {cs.projectDuration && (
              <span className="inline-flex items-center gap-1 rounded-full border border-zinc-300 bg-white px-3 py-1 font-mono text-xs text-zinc-700">
                <Clock className="h-3 w-3 text-zinc-950" />
                {cs.projectDuration}
              </span>
            )}
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-zinc-950 sm:text-5xl">
            {cs.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg">
            {cs.summary}
          </p>

          {cs.services.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {cs.services.map((srv) => (
                <Link
                  key={srv.id}
                  href={`/contact?service=${srv.id}`}
                  className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-950 hover:text-zinc-950"
                >
                  {srv.title}
                </Link>
              ))}
            </div>
          )}
        </header>

        {/* Cover Image */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100">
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
                className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  {metric.label}
                </p>
                <div className="mt-2 flex items-baseline gap-2.5">
                  <span className="font-display text-3xl font-bold text-zinc-950">
                    {metric.value}
                  </span>
                  {metric.delta && (
                    <span className="font-mono text-sm font-semibold text-zinc-700">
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
          <section className="rounded-3xl border border-zinc-200 bg-white p-7 sm:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
              01 / THE CHALLENGE
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-zinc-950">
              Bài toán &amp; Điểm nghẽn ban đầu
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-700 sm:text-base">
              {cs.challenge}
            </p>
          </section>

          <section className="rounded-3xl border border-zinc-200 bg-white p-7 sm:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
              02 / THE SOLUTION
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-zinc-950">
              Chiến lược &amp; Triển khai từ TiTi Studio
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-700 sm:text-base">
              {cs.solution}
            </p>
          </section>

          <section className="rounded-3xl border border-zinc-950 bg-zinc-950 p-7 text-white sm:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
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
                className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100"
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
            <h2 className="font-display text-xl font-bold text-zinc-950">
              Đánh giá từ khách hàng
            </h2>
            {cs.testimonials.map((t) => (
              <div
                key={t.id}
                className="rounded-3xl border border-zinc-200 bg-zinc-50 p-7"
              >
                <div className="flex items-center gap-1 text-zinc-950">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 text-base leading-relaxed text-zinc-800">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="mt-5 text-sm">
                  <span className="font-semibold text-zinc-950">
                    {t.authorName}
                  </span>{" "}
                  <span className="text-zinc-500">
                    — {t.authorRole}, {t.companyName}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-14 rounded-3xl border border-zinc-200 bg-zinc-50 p-8 text-center sm:p-10">
          <h2 className="font-display text-2xl font-bold text-zinc-950 sm:text-3xl">
            Muốn xây dựng kết quả tương tự cho thương hiệu của bạn?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-600">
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
              className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800"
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
