"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-white/[0.08] bg-[#050507] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400/15 ring-1 ring-amber-400/40">
                <span className="h-2.5 w-2.5 rounded-sm bg-amber-400" />
              </span>
              <span>
                TiTi<span className="text-amber-400">Studio</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              {t.footer.description}
            </p>
            <div className="mt-6 flex items-center gap-4 text-xs text-zinc-500">
              <span>hello@titistudio.com</span>
              <span>•</span>
              <span>{t.footer.location}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
              {t.footer.navHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link href="/" className="transition hover:text-white">
                  {t.footer.links.home}
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-white">
                  {t.footer.links.services}
                </Link>
              </li>
              <li>
                <Link
                  href="/case-studies"
                  className="transition hover:text-white"
                >
                  {t.footer.links.caseStudies}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  {t.footer.links.bookCall}
                </Link>
              </li>
            </ul>
          </div>

          {/* CTA & Portal */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
              {t.footer.readyHeading}
            </h3>
            <p className="mt-4 text-sm text-zinc-400">{t.footer.readyDesc}</p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 transition hover:text-amber-300"
            >
              <span>{t.footer.bookNow}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <div className="mt-6">
              <Link
                href="/admin"
                className="text-xs text-zinc-600 transition hover:text-zinc-400"
              >
                {t.footer.adminPortal}
              </Link>
            </div>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-12 border-t border-white/[0.06] pt-8 text-xs leading-relaxed text-zinc-500">
          <p>
            <strong className="text-zinc-400">{t.footer.disclaimerLabel}</strong>{" "}
            {t.footer.disclaimerBody}
          </p>
          <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} TiTi Studio LLC.{" "}
              {t.footer.rightsReserved}
            </p>
            <p className="font-mono text-[11px] text-zinc-600">
              Built with Next.js App Router • Prisma • Framer Motion
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
