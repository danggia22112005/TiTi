import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { parseMetricsArray, parseStringArray, serializeJson } from "@/lib/json";
import { AppError } from "@/lib/api-response";
import { toTestimonialDTO } from "@/lib/services/testimonials.service";
import type {
  CaseStudyDTO,
  CaseStudyStatus,
  PaginationMeta,
} from "@/types";
import type {
  CreateCaseStudyInput,
  UpdateCaseStudyInput,
} from "@/lib/validators/case-study";

const caseStudyInclude = {
  services: {
    include: {
      service: {
        select: { id: true, slug: true, title: true },
      },
    },
  },
} satisfies Prisma.CaseStudyInclude;

const caseStudyDetailInclude = {
  ...caseStudyInclude,
  testimonials: {
    where: { isPublished: true, status: "approved" },
    orderBy: [{ displayOrder: "asc" as const }, { createdAt: "desc" as const }],
  },
} satisfies Prisma.CaseStudyInclude;

type CaseStudyWithRelations = Prisma.CaseStudyGetPayload<{
  include: typeof caseStudyInclude;
}> & {
  testimonials?: Prisma.TestimonialGetPayload<Record<string, never>>[];
};

export function toCaseStudyDTO(row: CaseStudyWithRelations): CaseStudyDTO {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    clientName: row.clientName,
    clientLogoUrl: row.clientLogoUrl,
    industry: row.industry,
    summary: row.summary,
    challenge: row.challenge,
    solution: row.solution,
    results: row.results,
    metrics: parseMetricsArray(row.metrics),
    coverImageUrl: row.coverImageUrl,
    videoUrl: row.videoUrl,
    galleryUrls: parseStringArray(row.galleryUrls),
    projectDuration: row.projectDuration,
    status: row.status as CaseStudyStatus,
    isFeatured: row.isFeatured,
    displayOrder: row.displayOrder,
    publishedAt: row.publishedAt ? row.publishedAt.toISOString() : null,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
    services: row.services.map((link) => ({
      id: link.service.id,
      slug: link.service.slug,
      title: link.service.title,
    })),
    ...(row.testimonials
      ? { testimonials: row.testimonials.map(toTestimonialDTO) }
      : {}),
  };
}

export async function listCaseStudies(options?: {
  industry?: string;
  serviceId?: string;
  featured?: boolean;
  status?: CaseStudyStatus;
  includeAllStatuses?: boolean;
  search?: string;
  page?: number;
  limit?: number;
}): Promise<{ data: CaseStudyDTO[]; meta: PaginationMeta }> {
  const page = Math.max(1, options?.page ?? 1);
  const limit = Math.min(50, Math.max(1, options?.limit ?? 10));
  const skip = (page - 1) * limit;

  const where: Prisma.CaseStudyWhereInput = {};

  if (options?.status) {
    where.status = options.status;
  } else if (!options?.includeAllStatuses) {
    where.status = "PUBLISHED";
  }

  if (options?.industry) {
    where.industry = options.industry;
  }

  if (typeof options?.featured === "boolean") {
    where.isFeatured = options.featured;
  }

  if (options?.serviceId) {
    where.services = {
      some: { serviceId: options.serviceId },
    };
  }

  if (options?.search && options.search.trim().length > 0) {
    const q = options.search.trim();
    where.OR = [
      { title: { contains: q } },
      { clientName: { contains: q } },
      { summary: { contains: q } },
      { industry: { contains: q } },
    ];
  }

  const [rows, total] = await Promise.all([
    prisma.caseStudy.findMany({
      where,
      include: caseStudyInclude,
      orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
      skip,
      take: limit,
    }),
    prisma.caseStudy.count({ where }),
  ]);

  return {
    data: rows.map(toCaseStudyDTO),
    meta: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  };
}

export async function getCaseStudyByIdOrSlug(
  idOrSlug: string,
  includeAllStatuses = false
): Promise<CaseStudyDTO> {
  const row = await prisma.caseStudy.findFirst({
    where: {
      OR: [{ id: idOrSlug }, { slug: idOrSlug }],
      ...(includeAllStatuses ? {} : { status: "PUBLISHED" }),
    },
    include: caseStudyDetailInclude,
  });

  if (!row) {
    throw new AppError(404, "NOT_FOUND", "Case study not found");
  }

  return toCaseStudyDTO(row);
}

export async function createCaseStudy(
  input: CreateCaseStudyInput
): Promise<CaseStudyDTO> {
  const uniqueServiceIds = Array.from(new Set(input.serviceIds ?? []));
  const publishedAt =
    input.publishedAt !== undefined
      ? input.publishedAt
      : input.status === "PUBLISHED"
        ? new Date()
        : null;

  const created = await prisma.caseStudy.create({
    data: {
      title: input.title,
      slug: input.slug,
      clientName: input.clientName,
      clientLogoUrl: input.clientLogoUrl ?? null,
      industry: input.industry,
      summary: input.summary,
      challenge: input.challenge,
      solution: input.solution,
      results: input.results,
      metrics: serializeJson(input.metrics),
      coverImageUrl: input.coverImageUrl,
      videoUrl: input.videoUrl ?? null,
      galleryUrls: serializeJson(input.galleryUrls),
      projectDuration: input.projectDuration ?? null,
      status: input.status,
      isFeatured: input.isFeatured,
      displayOrder: input.displayOrder,
      publishedAt,
      ...(uniqueServiceIds.length > 0
        ? {
            services: {
              create: uniqueServiceIds.map((serviceId) => ({ serviceId })),
            },
          }
        : {}),
    },
    include: caseStudyDetailInclude,
  });

  return toCaseStudyDTO(created);
}

export async function updateCaseStudy(
  id: string,
  input: UpdateCaseStudyInput
): Promise<CaseStudyDTO> {
  const existing = await prisma.caseStudy.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError(404, "NOT_FOUND", "Case study not found");
  }

  const data: Prisma.CaseStudyUpdateInput = {};
  if (input.title !== undefined) data.title = input.title;
  if (input.slug !== undefined) data.slug = input.slug;
  if (input.clientName !== undefined) data.clientName = input.clientName;
  if (input.clientLogoUrl !== undefined) data.clientLogoUrl = input.clientLogoUrl;
  if (input.industry !== undefined) data.industry = input.industry;
  if (input.summary !== undefined) data.summary = input.summary;
  if (input.challenge !== undefined) data.challenge = input.challenge;
  if (input.solution !== undefined) data.solution = input.solution;
  if (input.results !== undefined) data.results = input.results;
  if (input.metrics !== undefined) data.metrics = serializeJson(input.metrics);
  if (input.coverImageUrl !== undefined) data.coverImageUrl = input.coverImageUrl;
  if (input.videoUrl !== undefined) data.videoUrl = input.videoUrl;
  if (input.galleryUrls !== undefined)
    data.galleryUrls = serializeJson(input.galleryUrls);
  if (input.projectDuration !== undefined)
    data.projectDuration = input.projectDuration;
  if (input.status !== undefined) {
    data.status = input.status;
    if (input.status === "PUBLISHED" && !existing.publishedAt && input.publishedAt === undefined) {
      data.publishedAt = new Date();
    }
  }
  if (input.isFeatured !== undefined) data.isFeatured = input.isFeatured;
  if (input.displayOrder !== undefined) data.displayOrder = input.displayOrder;
  if (input.publishedAt !== undefined) data.publishedAt = input.publishedAt;

  const updated = await prisma.$transaction(async (tx) => {
    if (input.serviceIds !== undefined) {
      const uniqueServiceIds = Array.from(new Set(input.serviceIds));
      await tx.caseStudyService.deleteMany({ where: { caseStudyId: id } });
      if (uniqueServiceIds.length > 0) {
        await tx.caseStudyService.createMany({
          data: uniqueServiceIds.map((serviceId) => ({
            caseStudyId: id,
            serviceId,
          })),
        });
      }
    }

    return tx.caseStudy.update({
      where: { id },
      data,
      include: caseStudyDetailInclude,
    });
  });

  return toCaseStudyDTO(updated);
}

export async function deleteCaseStudy(
  id: string
): Promise<{ id: string; deleted: true }> {
  const existing = await prisma.caseStudy.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError(404, "NOT_FOUND", "Case study not found");
  }

  await prisma.caseStudy.delete({ where: { id } });
  return { id, deleted: true };
}
