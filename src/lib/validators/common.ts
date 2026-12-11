import { z } from "zod";

export const slugSchema = z
  .string()
  .trim()
  .min(2, "Slug phải có ít nhất 2 ký tự")
  .max(120, "Slug tối đa 120 ký tự")
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Slug chỉ chứa chữ thường, số và dấu gạch ngang"
  );

export const urlOrPathSchema = z
  .string()
  .trim()
  .refine(
    (val) =>
      val.startsWith("/") ||
      val.startsWith("http://") ||
      val.startsWith("https://"),
    "Đường dẫn phải bắt đầu bằng '/', 'http://' hoặc 'https://'"
  );

export const optionalUrlOrPathSchema = z
  .union([urlOrPathSchema, z.literal(""), z.null()])
  .optional()
  .transform((val) => (val === "" ? null : val));
