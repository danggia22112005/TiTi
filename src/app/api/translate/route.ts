import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { apiError, formatZodErrors, handleRouteError } from "@/lib/api-response";

const translateRequestSchema = z.object({
  targetLang: z.enum(["en", "vi", "es", "ja", "ko"]),
  texts: z.array(z.string().max(4000)).min(1).max(80),
});

type SupportedLang = z.infer<typeof translateRequestSchema>["targetLang"];

const MAX_CACHE_ENTRIES = 3000;
const serverTranslationCache = new Map<string, string>();

function setServerCache(key: string, value: string) {
  if (serverTranslationCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = serverTranslationCache.keys().next().value;
    if (oldestKey !== undefined) {
      serverTranslationCache.delete(oldestKey);
    }
  }
  serverTranslationCache.set(key, value);
}

function shouldSkipTranslation(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  // Pure numbers, currency, percentages, KPIs, or symbols (e.g. "+140%", "$48K", "4.8x")
  if (/^[\d\s.,+\-–—$€£¥%:/()→•|xX]+$/.test(trimmed)) return true;
  // URLs or emails
  if (/^(https?:\/\/|\/|mailto:|[^\s@]+@[^\s@]+\.[^\s@]+$)/i.test(trimmed)) {
    return true;
  }
  return false;
}

async function translateSingleText(
  text: string,
  targetLang: SupportedLang
): Promise<{ value: string; ok: boolean }> {
  if (shouldSkipTranslation(text)) {
    return { value: text, ok: true };
  }

  const cacheKey = `${targetLang}::${text}`;
  const cached = serverTranslationCache.get(cacheKey);
  if (cached !== undefined) {
    return { value: cached, ok: true };
  }

  try {
    const url =
      `https://translate.googleapis.com/translate_a/single` +
      `?client=gtx&sl=auto&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(text)}`;

    const res = await fetch(url, {
      method: "GET",
      headers: {
        "User-Agent": "Mozilla/5.0",
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });

    if (!res.ok) {
      return { value: text, ok: false };
    }

    const data = (await res.json()) as unknown;
    if (!Array.isArray(data) || !Array.isArray(data[0])) {
      return { value: text, ok: false };
    }

    const translated = (data[0] as unknown[])
      .map((segment) =>
        Array.isArray(segment) && typeof segment[0] === "string"
          ? segment[0]
          : ""
      )
      .join("")
      .trim();

    if (!translated) {
      return { value: text, ok: false };
    }

    setServerCache(cacheKey, translated);
    return { value: translated, ok: true };
  } catch {
    return { value: text, ok: false };
  }
}

async function mapWithConcurrency<T, R>(
  items: T[],
  limit: number,
  worker: (item: T) => Promise<R>
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let nextIndex = 0;

  async function runWorker() {
    while (nextIndex < items.length) {
      const current = nextIndex++;
      results[current] = await worker(items[current]);
    }
  }

  const workerCount = Math.min(limit, items.length);
  await Promise.all(Array.from({ length: workerCount }, () => runWorker()));
  return results;
}

export async function POST(request: NextRequest) {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return apiError(400, "BAD_REQUEST", "Invalid JSON payload");
    }

    const parsed = translateRequestSchema.safeParse(body);
    if (!parsed.success) {
      return apiError(
        400,
        "VALIDATION_ERROR",
        "Invalid translation request",
        formatZodErrors(parsed.error)
      );
    }

    const { targetLang, texts } = parsed.data;
    const uniqueTexts = Array.from(new Set(texts));

    const translatedPairs = await mapWithConcurrency(
      uniqueTexts,
      8,
      async (text) => {
        const result = await translateSingleText(text, targetLang);
        return { text, ...result };
      }
    );

    const translations: Record<string, string> = {};
    for (const pair of translatedPairs) {
      if (pair.ok) {
        translations[pair.text] = pair.value;
      }
    }

    return NextResponse.json(
      {
        data: {
          targetLang,
          translations,
        },
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "private, max-age=3600",
        },
      }
    );
  } catch (err) {
    return handleRouteError(err);
  }
}
