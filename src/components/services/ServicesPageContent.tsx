"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ServiceIcon } from "@/components/ui/IconMap";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTranslatedTexts } from "@/hooks/useTranslatedTexts";
import type { ServiceDTO } from "@/types";

export function ServicesPageContent({ services }: { services: ServiceDTO[] }) {
  const { t } = useLanguage();

  const dynamicTexts = useMemo(
    () =>
      services.flatMap((s) => [
        s.badge,
        s.title,
        s.shortDescription,
        s.description,
        s.startingPrice,
        ...s.deliverables,
      ]),
    [services]
  );

  const { tr } = useTranslatedTexts(dynamicTexts);

  return (
    <div className="bg-[#070709] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
            {t.servicesPage.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {t.servicesPage.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            {t.servicesPage.subtitle}
          </p>
        </FadeIn>

        <div className="mt-14 space-y-8">
          {services.map((service, index) => (
            <FadeIn key={service.id} delay={index * 0.06}>
              <article className="rounded-3xl border border-white/[0.08] bg-[#111114] p-7 sm:p-10">
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/25 bg-amber-400/10 text-amber-400">
                        <ServiceIcon name={service.icon} className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-xs text-zinc-500">
                          0{index + 1} / {t.servicesPage.serviceTag}
                        </span>
                        {service.badge && (
                          <span className="ml-2.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[11px] text-amber-300">
                            {tr(service.badge)}
                          </span>
                        )}
                      </div>
                    </div>

                    <h2 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
                      {tr(service.title)}
                    </h2>
                    <p className="mt-3 text-sm font-medium text-zinc-200 sm:text-base">
                      {tr(service.shortDescription)}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                      {tr(service.description)}
                    </p>
                  </div>

                  <div className="flex flex-col justify-between rounded-2xl border border-white/[0.06] bg-zinc-950/80 p-6 lg:col-span-5">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                        {t.servicesPage.deliverablesHeading}
                      </p>
                      <ul className="mt-4 space-y-3">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-zinc-300"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                            <span>{tr(item)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-white/[0.06] pt-5">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                          {t.servicesPage.startingAt}
                        </p>
                        <p className="font-display text-lg font-bold text-white">
                          {service.startingPrice
                            ? tr(service.startingPrice)
                            : t.servicesPage.customProposal}
                        </p>
                      </div>
                      <Link
                        href={`/contact?service=${service.id}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-amber-300"
                      >
                        <span>{t.servicesPage.bookCta}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
