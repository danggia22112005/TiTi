"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, X } from "lucide-react";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTranslatedTexts } from "@/hooks/useTranslatedTexts";
import { cn } from "@/lib/cn";
import type { FaqItemDTO } from "@/types";

export function FaqSection({ faqs }: { faqs: FaqItemDTO[] }) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const { t } = useLanguage();

  const dynamicTexts = useMemo(
    () => faqs.flatMap((faq) => [faq.question, faq.answer]),
    [faqs]
  );

  const { tr } = useTranslatedTexts(dynamicTexts);

  if (faqs.length === 0) return null;

  return (
    <section
      id="faq"
      className="border-t border-white/[0.06] bg-[#050505] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <FadeIn className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/[0.07] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-amber-400">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span>{t.faq.badge}</span>
            </div>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.faq.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {t.faq.subtitle}
            </p>

            <div className="mt-7">
              <BookCallButton
                href="/#book-call"
                label={t.faq.cta}
                size="md"
              />
            </div>
          </FadeIn>

          {/* Right Column: Clean Minimalist Accordion */}
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-7">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-base font-semibold text-white sm:text-lg">
                      {tr(faq.question)}
                    </span>
                    <span
                      className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors",
                        isOpen
                          ? "border-amber-400/50 bg-amber-400/15 text-amber-400"
                          : "border-white/15 bg-white/[0.03] text-amber-400 hover:border-amber-400/40"
                      )}
                    >
                      {isOpen ? (
                        <X className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.25,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3.5 pr-10 text-sm leading-relaxed text-zinc-400 sm:text-base">
                          {tr(faq.answer)}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
