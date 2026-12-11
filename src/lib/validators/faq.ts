import { z } from "zod";
import { FAQ_CATEGORIES } from "@/types";

export const createFaqSchema = z.object({
  question: z.string().trim().min(5, "Câu hỏi tối thiểu 5 ký tự").max(300),
  answer: z.string().trim().min(10, "Câu trả lời tối thiểu 10 ký tự").max(3000),
  category: z.enum(FAQ_CATEGORIES).default("GENERAL"),
  displayOrder: z.coerce.number().int().min(0).default(0),
  isPublished: z.boolean().default(true),
});

export const updateFaqSchema = createFaqSchema.partial();

export type CreateFaqInput = z.infer<typeof createFaqSchema>;
export type UpdateFaqInput = z.infer<typeof updateFaqSchema>;
