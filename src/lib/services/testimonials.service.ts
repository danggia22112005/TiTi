import type { Prisma, Testimonial } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { AppError } from "@/lib/api-response";
import type { ReviewStatus, TestimonialDTO } from "@/types";
import type {
  CreateTestimonialInput,
  PublicReviewInput,
  UpdateTestimonialInput,
} from "@/lib/validators/testimonial";

export function toTestimonialDTO(row: Testimonial): TestimonialDTO {
  return {
    id: row.id,
    authorName: row.authorName,
    authorRole: row.authorRole,
    companyName: row.companyName,
    avatarUrl: row.avatarUrl,
    quote: row.quote,
    highlightMetric: row.highlightMetric,
    rating: row.rating,
    videoUrl: row.videoUrl,
    caseStudyId: row.caseStudyId,
    status: (row.status === "approved" ? "approved" : "pending") as ReviewStatus,
    isFeatured: row.isFeatured,
    isPublished: row.isPublished,
    displayOrder: row.displayOrder,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export async function listTestimonials(options?: {
  featured?: boolean;
  caseStudyId?: string;
  status?: ReviewStatus;
  includeUnpublished?: boolean;
}): Promise<TestimonialDTO[]> {
  const where: Prisma.TestimonialWhereInput = {};

  if (!options?.includeUnpublished) {
    where.isPublished = true;
    where.status = "approved";
  } else if (options?.status) {
    where.status = options.status;
  }

  if (typeof options?.featured === "boolean") {
    where.isFeatured = options.featured;
  }
  if (options?.caseStudyId) {
    where.caseStudyId = options.caseStudyId;
  }

  const rows = await prisma.testimonial.findMany({
    where,
    orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
  });

  return rows.map(toTestimonialDTO);
}

export async function getTestimonialById(
  id: string,
  includeUnpublished = false
): Promise<TestimonialDTO> {
  const row = await prisma.testimonial.findFirst({
    where: {
      id,
      ...(includeUnpublished ? {} : { isPublished: true, status: "approved" }),
    },
  });

  if (!row) {
    throw new AppError(404, "NOT_FOUND", "Testimonial not found");
  }

  return toTestimonialDTO(row);
}

export async function createPublicReview(
  input: PublicReviewInput
): Promise<{ id: string; status: ReviewStatus; createdAt: string }> {
  if (input.websiteHp && input.websiteHp.trim().length > 0) {
    throw new AppError(400, "VALIDATION_ERROR", "Spam submission detected");
  }

  const row = await prisma.testimonial.create({
    data: {
      authorName: input.authorName,
      authorRole: input.authorRole || "Khách hàng",
      companyName: input.companyName || "Verified Client",
      quote: input.quote,
      rating: input.rating,
      status: "pending",
      isFeatured: false,
      isPublished: false,
      displayOrder: 100,
    },
  });

  return {
    id: row.id,
    status: "pending",
    createdAt: row.createdAt.toISOString(),
  };
}

export async function createTestimonial(
  input: CreateTestimonialInput
): Promise<TestimonialDTO> {
  const row = await prisma.testimonial.create({
    data: {
      authorName: input.authorName,
      authorRole: input.authorRole,
      companyName: input.companyName,
      avatarUrl: input.avatarUrl ?? null,
      quote: input.quote,
      highlightMetric: input.highlightMetric ?? null,
      rating: input.rating,
      videoUrl: input.videoUrl ?? null,
      caseStudyId: input.caseStudyId ?? null,
      status: input.status ?? "approved",
      isFeatured: input.isFeatured,
      isPublished: input.isPublished,
      displayOrder: input.displayOrder,
    },
  });

  return toTestimonialDTO(row);
}

export async function updateTestimonial(
  id: string,
  input: UpdateTestimonialInput
): Promise<TestimonialDTO> {
  const existing = await prisma.testimonial.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError(404, "NOT_FOUND", "Testimonial not found");
  }

  const data: Prisma.TestimonialUncheckedUpdateInput = {};
  if (input.authorName !== undefined) data.authorName = input.authorName;
  if (input.authorRole !== undefined) data.authorRole = input.authorRole;
  if (input.companyName !== undefined) data.companyName = input.companyName;
  if (input.avatarUrl !== undefined) data.avatarUrl = input.avatarUrl;
  if (input.quote !== undefined) data.quote = input.quote;
  if (input.highlightMetric !== undefined)
    data.highlightMetric = input.highlightMetric;
  if (input.rating !== undefined) data.rating = input.rating;
  if (input.videoUrl !== undefined) data.videoUrl = input.videoUrl;
  if (input.caseStudyId !== undefined) data.caseStudyId = input.caseStudyId;
  if (input.status !== undefined) data.status = input.status;
  if (input.isFeatured !== undefined) data.isFeatured = input.isFeatured;
  if (input.isPublished !== undefined) data.isPublished = input.isPublished;
  if (input.displayOrder !== undefined) data.displayOrder = input.displayOrder;

  const updated = await prisma.testimonial.update({
    where: { id },
    data,
  });

  return toTestimonialDTO(updated);
}

export async function deleteTestimonial(
  id: string
): Promise<{ id: string; deleted: true }> {
  const existing = await prisma.testimonial.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError(404, "NOT_FOUND", "Testimonial not found");
  }

  await prisma.testimonial.delete({ where: { id } });
  return { id, deleted: true };
}
