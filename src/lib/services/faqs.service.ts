import type { FaqItem, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { AppError } from "@/lib/api-response";
import type { FaqCategory, FaqItemDTO } from "@/types";
import type { CreateFaqInput, UpdateFaqInput } from "@/lib/validators/faq";

export function toFaqDTO(row: FaqItem): FaqItemDTO {
  return {
    id: row.id,
    question: row.question,
    answer: row.answer,
    category: row.category as FaqCategory,
    displayOrder: row.displayOrder,
    isPublished: row.isPublished,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export async function listFaqs(options?: {
  category?: FaqCategory;
  includeUnpublished?: boolean;
}): Promise<FaqItemDTO[]> {
  const where: Prisma.FaqItemWhereInput = {};
  if (!options?.includeUnpublished) {
    where.isPublished = true;
  }
  if (options?.category) {
    where.category = options.category;
  }

  const rows = await prisma.faqItem.findMany({
    where,
    orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
  });

  return rows.map(toFaqDTO);
}

export async function createFaq(input: CreateFaqInput): Promise<FaqItemDTO> {
  const row = await prisma.faqItem.create({
    data: {
      question: input.question,
      answer: input.answer,
      category: input.category,
      displayOrder: input.displayOrder,
      isPublished: input.isPublished,
    },
  });

  return toFaqDTO(row);
}

export async function updateFaq(
  id: string,
  input: UpdateFaqInput
): Promise<FaqItemDTO> {
  const existing = await prisma.faqItem.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError(404, "NOT_FOUND", "FAQ item not found");
  }

  const data: Prisma.FaqItemUpdateInput = {};
  if (input.question !== undefined) data.question = input.question;
  if (input.answer !== undefined) data.answer = input.answer;
  if (input.category !== undefined) data.category = input.category;
  if (input.displayOrder !== undefined) data.displayOrder = input.displayOrder;
  if (input.isPublished !== undefined) data.isPublished = input.isPublished;

  const updated = await prisma.faqItem.update({
    where: { id },
    data,
  });

  return toFaqDTO(updated);
}

export async function deleteFaq(id: string): Promise<{ id: string; deleted: true }> {
  const existing = await prisma.faqItem.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError(404, "NOT_FOUND", "FAQ item not found");
  }

  await prisma.faqItem.delete({ where: { id } });
  return { id, deleted: true };
}
