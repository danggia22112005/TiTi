import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { ZodError } from "zod";
import type { PaginationMeta } from "@/types";

export class AppError extends Error {
  constructor(
    public statusCode: number,
    public code: string,
    message: string,
    public details?: Record<string, string[]>
  ) {
    super(message);
    this.name = "AppError";
  }
}

export function apiSuccess<T>(data: T, status = 200) {
  return NextResponse.json({ data }, { status });
}

export function apiPaginated<T>(
  data: T[],
  meta: PaginationMeta,
  status = 200
) {
  return NextResponse.json({ data, meta }, { status });
}

export function apiError(
  status: number,
  code: string,
  message: string,
  details?: Record<string, string[]>
) {
  return NextResponse.json(
    {
      error: {
        code,
        message,
        ...(details ? { details } : {}),
      },
    },
    { status }
  );
}

export function formatZodErrors(error: ZodError): Record<string, string[]> {
  const details: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const key = issue.path.length > 0 ? issue.path.join(".") : "_root";
    if (!details[key]) {
      details[key] = [];
    }
    details[key].push(issue.message);
  }
  return details;
}

export function handleRouteError(error: unknown) {
  if (error instanceof AppError) {
    return apiError(error.statusCode, error.code, error.message, error.details);
  }

  if (error instanceof ZodError) {
    return apiError(
      400,
      "VALIDATION_ERROR",
      "Invalid request payload",
      formatZodErrors(error)
    );
  }

  if (error instanceof SyntaxError) {
    return apiError(400, "VALIDATION_ERROR", "Malformed JSON body");
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      return apiError(
        409,
        "CONFLICT",
        "A record with this unique field already exists"
      );
    }
    if (error.code === "P2025") {
      return apiError(404, "NOT_FOUND", "Requested resource was not found");
    }
    if (error.code === "P2003") {
      return apiError(
        400,
        "VALIDATION_ERROR",
        "Referenced related record does not exist"
      );
    }
  }

  console.error("[API_ERROR]", error);
  return apiError(500, "INTERNAL_ERROR", "An unexpected error occurred");
}
