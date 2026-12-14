"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import {
  FadeIn,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { ServiceIcon } from "@/components/ui/IconMap";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTranslatedTexts } from "@/hooks/useTranslatedTexts";
import type { ServiceDTO } from "@/types";

export function ServicesSection({ services }: { services: ServiceDTO[] }) {
  const { t } = useLanguage();

  const dynamicTexts = useMemo(
    () =>
      services.flatMap((s) => [
        s.title,
        s.shortDescription,
        s.badge,
        s.startingPrice,
        ...s.deliverables.slice(0, 3),
      ]),
    [services]
  );

  const { tr } = useTranslatedTexts(dynamicTexts);

  return (
    <section
      id="services"
      className="border-b border-white/[0.06] bg-[#050505] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/[0.07] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-amber-400">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span>{t.services.badge}</span>
          </div>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px]">
            {t.services.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            {t.services.subtitle}
          </p>
        </FadeIn>

        <StaggerGrid className="mt-12 grid gap-5 md:grid-cols-2">
          {services.map((service) => (
            <StaggerItem key={service.id}>
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.22 }}
                className="group relative flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0C0C0E] p-6 transition-colors hover:border-amber-400/40 sm:p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-400/10 text-amber-400">
                      <ServiceIcon name={service.icon} className="h-5 w-5" />
                    </div>
                    {service.badge && (
                      <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-mono text-[11px] font-medium text-amber-300">
                        {tr(service.badge)}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-white">
                    {tr(service.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {tr(service.shortDescription)}
                  </p>

                  {service.deliverables.length > 0 && (
                    <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-4">
                      {service.deliverables.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-zinc-300 sm:text-sm"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                          <span>{tr(item)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                  <p className="font-mono text-xs font-semibold text-zinc-300">
                    {service.startingPrice
                      ? tr(service.startingPrice)
                      : t.services.customProposal}
                  </p>
                  <Link
                    href={`/contact?service=${service.id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400 transition hover:text-amber-300"
                  >
                    <span>{t.services.bookForOffer}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* Conversion CTA right below Services */}
        <FadeIn className="mt-10 flex flex-col items-center justify-center gap-3 text-center">
          <BookCallButton
            href="/#book-call"
            label={t.services.primaryCta}
            size="md"
          />
          <Link
            href="/services"
            className="text-xs font-medium text-zinc-400 underline underline-offset-4 transition hover:text-amber-300"
          >
            {t.services.viewAllDeliverables}
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
