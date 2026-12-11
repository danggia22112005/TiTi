import { z } from "zod";
import { slugSchema } from "./common";

export const createServiceSchema = z.object({
  title: z.string().trim().min(2, "Tên dịch vụ tối thiểu 2 ký tự").max(120),
  slug: slugSchema,
  shortDescription: z
    .string()
    .trim()
    .min(10, "Mô tả ngắn tối thiểu 10 ký tự")
    .max(300),
  description: z.string().trim().min(20, "Mô tả chi tiết tối thiểu 20 ký tự"),
  icon: z.string().trim().min(1).max(50).default("Sparkles"),
  deliverables: z.array(z.string().trim().min(1)).default([]),
  startingPrice: z
    .union([z.string().trim().max(80), z.null()])
    .optional()
    .transform((v) => (v === "" ? null : v)),
  badge: z
    .union([z.string().trim().max(40), z.null()])
    .optional()
    .transform((v) => (v === "" ? null : v)),
  displayOrder: z.coerce.number().int().min(0).default(0),
  isFeatured: z.boolean().default(true),
  isPublished: z.boolean().default(true),
});

export const updateServiceSchema = createServiceSchema.partial();

export type CreateServiceInput = z.infer<typeof createServiceSchema>;
export type UpdateServiceInput = z.infer<typeof updateServiceSchema>;
