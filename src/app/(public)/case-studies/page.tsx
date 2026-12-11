import type { Metadata } from "next";
import {
  getCachedPublishedCaseStudies,
  getCachedPublishedServices,
} from "@/lib/cache";
import { CaseStudiesExplorer } from "@/components/case-studies/CaseStudiesExplorer";
import { FadeIn } from "@/components/motion/MotionPrimitives";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Case Studies — TiTi Studio",
  description:
    "Khám phá các dự án tăng trưởng thực chiến cùng số liệu doanh thu, CTR và lượt xem tự nhiên từ khách hàng của TiTi Studio.",
};

export default async function CaseStudiesPage() {
  const [caseStudiesResult, services] = await Promise.all([
    getCachedPublishedCaseStudies(),
    getCachedPublishedServices(),
  ]);

  const industries = Array.from(
    new Set(caseStudiesResult.data.map((cs) => cs.industry))
  );

  const serviceSummaries = services.map((s) => ({
    id: s.id,
    slug: s.slug,
    title: s.title,
  }));

  return (
    <div className="bg-[#070709] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
            PORTFOLIO &amp; PROOF
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Case Studies &amp; Kết Quả Tăng Trưởng Thực Tế
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            Lọc theo ngành hàng hoặc dịch vụ để xem cách chúng tôi xây dựng hệ
            thống nội dung và phễu chuyển đổi cho từng mô hình kinh doanh.
          </p>
        </FadeIn>

        <div className="mt-10">
          <CaseStudiesExplorer
            initialCaseStudies={caseStudiesResult.data}
            industries={industries}
            services={serviceSummaries}
          />
        </div>
      </div>
    </div>
  );
}
