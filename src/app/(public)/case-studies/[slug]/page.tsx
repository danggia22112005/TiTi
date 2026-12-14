import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCachedCaseStudyBySlug } from "@/lib/cache";
import { AppError } from "@/lib/api-response";
import { CaseStudyDetailContent } from "@/components/case-studies/CaseStudyDetailContent";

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

  return <CaseStudyDetailContent cs={cs} />;
}
