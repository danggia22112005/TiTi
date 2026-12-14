"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, TrendingUp, X } from "lucide-react";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useLanguage();

  const navLinks = [
    { href: "/services", label: t.navbar.services },
    { href: "/case-studies", label: t.navbar.caseStudies },
    { href: "/#system-results", label: t.navbar.results },
    { href: "/#faq", label: t.navbar.faq },
    { href: "/contact", label: t.navbar.reviews },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#050505]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400/15 text-amber-400 ring-1 ring-amber-400/35 transition group-hover:bg-amber-400/25">
            <TrendingUp className="h-4 w-4" />
          </span>
          <span>
            TiTi<span className="text-amber-400">Studio</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => {
            const active =
              link.href !== "/" &&
              !link.href.startsWith("/#") &&
              pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                prefetch={true}
                className={cn(
                  "text-sm font-medium transition-colors",
                  active ? "text-amber-400" : "text-zinc-400 hover:text-white"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher variant="dropdown" />
          <Link
            href="/admin"
            className="text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-200"
          >
            {t.navbar.admin}
          </Link>
          <BookCallButton
            href="/#book-call"
            label={t.navbar.bookCall}
            size="sm"
            showArrow={false}
          />
        </div>

        {/* Mobile Actions: compact Language Switcher + Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher variant="dropdown" />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={t.navbar.toggleMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition hover:bg-white/5"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#0C0C0E] md:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-500 transition hover:bg-white/5 hover:text-zinc-200"
              >
                {t.navbar.adminPortal}
              </Link>
              <LanguageSwitcher
                variant="mobile-list"
                onSelect={() => setMobileOpen(false)}
              />
              <div className="pt-3">
                <Link
                  href="/#book-call"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 shadow-[0_0_24px_rgba(245,158,11,0.35)]"
                >
                  <span>{t.navbar.bookCall}</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
