import type { Prisma, Service } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { parseStringArray, serializeJson } from "@/lib/json";
import { AppError } from "@/lib/api-response";
import type { ServiceDTO } from "@/types";
import type {
  CreateServiceInput,
  UpdateServiceInput,
} from "@/lib/validators/service";

export function toServiceDTO(row: Service): ServiceDTO {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    shortDescription: row.shortDescription,
    description: row.description,
    icon: row.icon,
    deliverables: parseStringArray(row.deliverables),
    startingPrice: row.startingPrice,
    badge: row.badge,
    displayOrder: row.displayOrder,
    isFeatured: row.isFeatured,
    isPublished: row.isPublished,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export async function listServices(options?: {
  featured?: boolean;
  includeUnpublished?: boolean;
}): Promise<ServiceDTO[]> {
  const where: Prisma.ServiceWhereInput = {};
  if (!options?.includeUnpublished) {
    where.isPublished = true;
  }
  if (typeof options?.featured === "boolean") {
    where.isFeatured = options.featured;
  }

  const rows = await prisma.service.findMany({
    where,
    orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
  });

  return rows.map(toServiceDTO);
}

export async function getServiceByIdOrSlug(
  idOrSlug: string,
  includeUnpublished = false
): Promise<ServiceDTO> {
  const row = await prisma.service.findFirst({
    where: {
      OR: [{ id: idOrSlug }, { slug: idOrSlug }],
      ...(includeUnpublished ? {} : { isPublished: true }),
    },
  });

  if (!row) {
    throw new AppError(404, "NOT_FOUND", "Service not found");
  }

  return toServiceDTO(row);
}

export async function createService(
  input: CreateServiceInput
): Promise<ServiceDTO> {
  const row = await prisma.service.create({
    data: {
      title: input.title,
      slug: input.slug,
      shortDescription: input.shortDescription,
      description: input.description,
      icon: input.icon,
      deliverables: serializeJson(input.deliverables),
      startingPrice: input.startingPrice ?? null,
      badge: input.badge ?? null,
      displayOrder: input.displayOrder,
      isFeatured: input.isFeatured,
      isPublished: input.isPublished,
    },
  });
  return toServiceDTO(row);
}

export async function updateService(
  id: string,
  input: UpdateServiceInput
): Promise<ServiceDTO> {
  const existing = await prisma.service.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError(404, "NOT_FOUND", "Service not found");
  }

  const data: Prisma.ServiceUpdateInput = {};
  if (input.title !== undefined) data.title = input.title;
  if (input.slug !== undefined) data.slug = input.slug;
  if (input.shortDescription !== undefined)
    data.shortDescription = input.shortDescription;
  if (input.description !== undefined) data.description = input.description;
  if (input.icon !== undefined) data.icon = input.icon;
  if (input.deliverables !== undefined)
    data.deliverables = serializeJson(input.deliverables);
  if (input.startingPrice !== undefined)
    data.startingPrice = input.startingPrice;
  if (input.badge !== undefined) data.badge = input.badge;
  if (input.displayOrder !== undefined) data.displayOrder = input.displayOrder;
  if (input.isFeatured !== undefined) data.isFeatured = input.isFeatured;
  if (input.isPublished !== undefined) data.isPublished = input.isPublished;

  const updated = await prisma.service.update({
    where: { id },
    data,
  });

  return toServiceDTO(updated);
}

export async function deleteService(id: string): Promise<{ id: string; deleted: true }> {
  const existing = await prisma.service.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError(404, "NOT_FOUND", "Service not found");
  }

  await prisma.service.delete({ where: { id } });
  return { id, deleted: true };
}
