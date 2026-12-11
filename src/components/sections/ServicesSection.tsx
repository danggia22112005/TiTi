"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import {
  FadeIn,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { ServiceIcon } from "@/components/ui/IconMap";
import type { ServiceDTO } from "@/types";

export function ServicesSection({ services }: { services: ServiceDTO[] }) {
  return (
    <section id="services" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
              CORE CAPABILITIES
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              Hệ thống tăng trưởng khép kín từ Nội dung tới Doanh thu
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
              Mỗi dịch vụ có thể triển khai độc lập hoặc kết hợp thành cỗ máy
              tăng trưởng toàn phần cho thương hiệu của bạn.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 underline underline-offset-4 transition hover:text-zinc-600"
          >
            <span>Xem chi tiết tất cả dịch vụ</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </FadeIn>

        <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <StaggerItem key={service.id}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="group relative flex h-full flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm transition-colors hover:border-zinc-950"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-950 text-white">
                      <ServiceIcon name={service.icon} className="h-5 w-5" />
                    </div>
                    {service.badge && (
                      <span className="rounded-full border border-zinc-300 bg-zinc-100 px-3 py-1 font-mono text-[11px] font-medium text-zinc-800">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-zinc-950">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                    {service.shortDescription}
                  </p>

                  {service.deliverables.length > 0 && (
                    <ul className="mt-6 space-y-2.5 border-t border-zinc-100 pt-5">
                      {service.deliverables.slice(0, 4).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-zinc-700"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-zinc-950" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-zinc-100 pt-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Investment
                    </p>
                    <p className="font-display text-base font-semibold text-zinc-950">
                      {service.startingPrice || "Custom Proposal"}
                    </p>
                  </div>
                  <Link
                    href={`/contact?service=${service.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 transition group-hover:border-zinc-950 group-hover:bg-zinc-950 group-hover:text-white"
                  >
                    <span>Tư vấn gói này</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
