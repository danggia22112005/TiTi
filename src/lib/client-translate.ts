"use client";

import type { Locale } from "@/contexts/LanguageContext";

const STORAGE_KEY = "titi_studio_tr_cache_v1";
const MAX_STORED_ENTRIES = 1500;
const BATCH_DELAY_MS = 25;
const MAX_BATCH_SIZE = 60;

const memoryCache = new Map<string, string>();
let storageHydrated = false;

function hydrateFromStorage() {
  if (storageHydrated || typeof window === "undefined") return;
  storageHydrated = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object") return;
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === "string") {
        memoryCache.set(k, v);
      }
    }
  } catch {
    // Ignore corrupted storage
  }
}

function persistToStorage() {
  if (typeof window === "undefined") return;
  try {
    // Prune oldest keys if cache grows too large
    while (memoryCache.size > MAX_STORED_ENTRIES) {
      const oldest = memoryCache.keys().next().value;
      if (oldest === undefined) break;
      memoryCache.delete(oldest);
    }
    const obj: Record<string, string> = {};
    memoryCache.forEach((value, key) => {
      obj[key] = value;
    });
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
  } catch {
    // Ignore quota / private browsing errors
  }
}

export function shouldSkipClientTranslation(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  if (/^[\d\s.,+\-–—$€£¥%:/()→•|xX]+$/.test(trimmed)) return true;
  if (/^(https?:\/\/|\/|mailto:|[^\s@]+@[^\s@]+\.[^\s@]+$)/i.test(trimmed)) {
    return true;
  }
  return false;
}

export function getCachedTranslation(
  locale: Locale,
  text: string
): string | undefined {
  if (shouldSkipClientTranslation(text)) return text;
  hydrateFromStorage();
  return memoryCache.get(`${locale}::${text}`);
}

interface PendingBatch {
  texts: Set<string>;
  resolvers: Array<(map: Record<string, string>) => void>;
  timer: number | null;
}

const pendingBatches = new Map<Locale, PendingBatch>();
const inflightByKey = new Map<string, Promise<string>>();

async function flushLocaleBatch(locale: Locale) {
  const batch = pendingBatches.get(locale);
  if (!batch) return;
  pendingBatches.delete(locale);

  const uniqueTexts = Array.from(batch.texts);
  const aggregated: Record<string, string> = {};

  // Split into chunks of MAX_BATCH_SIZE to stay within API limits
  for (let i = 0; i < uniqueTexts.length; i += MAX_BATCH_SIZE) {
    const chunk = uniqueTexts.slice(i, i + MAX_BATCH_SIZE);
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetLang: locale,
          texts: chunk,
        }),
      });

      if (res.ok) {
        const json = (await res.json()) as {
          data?: { translations?: Record<string, string> };
        };
        const translations = json?.data?.translations ?? {};
        for (const [original, translated] of Object.entries(translations)) {
          if (typeof translated === "string" && translated.length > 0) {
            memoryCache.set(`${locale}::${original}`, translated);
            aggregated[original] = translated;
          }
        }
      }
    } catch {
      // Network error: fall back gracefully without poisoning cache
    }
  }

  if (Object.keys(aggregated).length > 0) {
    persistToStorage();
  }

  for (const resolve of batch.resolvers) {
    resolve(aggregated);
  }
}

function enqueueSingleTranslation(
  locale: Locale,
  text: string
): Promise<string> {
  const cacheKey = `${locale}::${text}`;
  const cached = getCachedTranslation(locale, text);
  if (cached !== undefined) {
    return Promise.resolve(cached);
  }

  const inflight = inflightByKey.get(cacheKey);
  if (inflight) {
    return inflight;
  }

  const promise = new Promise<string>((resolve) => {
    let batch = pendingBatches.get(locale);
    if (!batch) {
      batch = { texts: new Set(), resolvers: [], timer: null };
      pendingBatches.set(locale, batch);
    }

    batch.texts.add(text);
    batch.resolvers.push((map) => {
      resolve(map[text] ?? memoryCache.get(cacheKey) ?? text);
    });

    if (batch.timer === null && typeof window !== "undefined") {
      batch.timer = window.setTimeout(() => {
        void flushLocaleBatch(locale);
      }, BATCH_DELAY_MS);
    }
  }).finally(() => {
    inflightByKey.delete(cacheKey);
  });

  inflightByKey.set(cacheKey, promise);
  return promise;
}

export async function requestTranslations(
  locale: Locale,
  texts: string[]
): Promise<Record<string, string>> {
  hydrateFromStorage();

  const result: Record<string, string> = {};
  const toFetch: string[] = [];

  for (const text of texts) {
    if (!text) continue;
    if (shouldSkipClientTranslation(text)) {
      result[text] = text;
      continue;
    }
    const cached = memoryCache.get(`${locale}::${text}`);
    if (cached !== undefined) {
      result[text] = cached;
    } else {
      toFetch.push(text);
    }
  }

  if (toFetch.length === 0) {
    return result;
  }

  const uniqueToFetch = Array.from(new Set(toFetch));
  const resolvedValues = await Promise.all(
    uniqueToFetch.map((text) => enqueueSingleTranslation(locale, text))
  );

  uniqueToFetch.forEach((text, index) => {
    result[text] = resolvedValues[index];
  });

  return result;
}
