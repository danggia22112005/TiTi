import type { CaseStudyMetric } from "@/types";

export function parseStringArray(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === "string");
    }
    return [];
  } catch {
    return [];
  }
}

export function parseMetricsArray(raw: string | null | undefined): CaseStudyMetric[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is CaseStudyMetric =>
          typeof item === "object" &&
          item !== null &&
          typeof (item as Record<string, unknown>).label === "string" &&
          typeof (item as Record<string, unknown>).value === "string"
      )
      .map((item) => ({
        label: item.label,
        value: item.value,
        ...(typeof item.delta === "string" && item.delta.length > 0
          ? { delta: item.delta }
          : {}),
      }));
  } catch {
    return [];
  }
}

export function serializeJson(value: unknown): string {
  return JSON.stringify(value ?? []);
}
