import { z } from "zod";
import { optionalUrlOrPathSchema } from "./common";

export const createTestimonialSchema = z.object({
  authorName: z.string().trim().min(2, "Tên tác giả tối thiểu 2 ký tự").max(100),
  authorRole: z.string().trim().min(2, "Chức vụ tối thiểu 2 ký tự").max(120),
  companyName: z.string().trim().min(2, "Tên công ty tối thiểu 2 ký tự").max(120),
  avatarUrl: optionalUrlOrPathSchema,
  quote: z.string().trim().min(15, "Nội dung đánh giá tối thiểu 15 ký tự").max(1200),
  highlightMetric: z
    .union([z.string().trim().max(80), z.null()])
    .optional()
    .transform((v) => (v === "" ? null : v)),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  videoUrl: optionalUrlOrPathSchema,
  caseStudyId: z
    .union([z.string().trim().min(1), z.literal(""), z.null()])
    .optional()
    .transform((v) => (v === "" ? null : v)),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  displayOrder: z.coerce.number().int().min(0).default(0),
});

export const updateTestimonialSchema = createTestimonialSchema.partial();

export type CreateTestimonialInput = z.infer<typeof createTestimonialSchema>;
export type UpdateTestimonialInput = z.infer<typeof updateTestimonialSchema>;
