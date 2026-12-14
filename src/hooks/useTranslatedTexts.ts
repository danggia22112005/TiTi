"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  getCachedTranslation,
  requestTranslations,
  shouldSkipClientTranslation,
} from "@/lib/client-translate";

export function useTranslatedTexts(
  texts: readonly (string | null | undefined)[]
) {
  const { locale } = useLanguage();

  // Stable deduplicated list of non-empty translatable texts
  const uniqueTexts = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const item of texts) {
      if (typeof item === "string" && item.trim().length > 0 && !seen.has(item)) {
        seen.add(item);
        list.push(item);
      }
    }
    return list;
  }, [texts]);

  // Stable dependency key so callers don't need to memoize arrays strictly
  const textsKey = uniqueTexts.join("\u0001");

  const [translatedMap, setTranslatedMap] = useState<Record<string, string>>(
    {}
  );
  const [isTranslating, setIsTranslating] = useState(false);

  useEffect(() => {
    let cancelled = false;

    if (uniqueTexts.length === 0) {
      setTranslatedMap({});
      setIsTranslating(false);
      return;
    }

    // Hydrate immediately from localStorage / memory cache if present
    const immediate: Record<string, string> = {};
    let needsFetch = false;

    for (const text of uniqueTexts) {
      if (shouldSkipClientTranslation(text)) {
        immediate[text] = text;
        continue;
      }
      const cached = getCachedTranslation(locale, text);
      if (cached !== undefined) {
        immediate[text] = cached;
      } else {
        needsFetch = true;
      }
    }

    setTranslatedMap(immediate);

    if (!needsFetch) {
      setIsTranslating(false);
      return;
    }

    setIsTranslating(true);
    requestTranslations(locale, uniqueTexts)
      .then((resolved) => {
        if (!cancelled) {
          setTranslatedMap(resolved);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsTranslating(false);
        }
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale, textsKey]);

  const tr = useCallback(
    (text: string | null | undefined): string => {
      if (!text) return "";
      return translatedMap[text] ?? text;
    },
    [translatedMap]
  );

  return { tr, isTranslating };
}
