"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";
import type { FaqItemDTO } from "@/types";

export function FaqSection({ faqs }: { faqs: FaqItemDTO[] }) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  if (faqs.length === 0) return null;

  return (
    <section id="faq" className="bg-[#070709] py-24 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
            FAQ
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Câu hỏi thường gặp
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            Mọi điều bạn cần biết trước khi đặt lịch Discovery Call cùng đội ngũ
            của chúng tôi.
          </p>
        </FadeIn>

        <div className="mt-10 space-y-3">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={cn(
                  "overflow-hidden rounded-2xl border bg-[#111114] transition-colors",
                  isOpen ? "border-amber-400/40" : "border-white/[0.08]"
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base font-semibold text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-200",
                      isOpen && "rotate-180 text-amber-400"
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="border-t border-white/[0.06] px-6 py-4 text-sm leading-relaxed text-zinc-400">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
