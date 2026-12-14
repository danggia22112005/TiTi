"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/cn";

export function LanguageSwitcher({
  variant = "dropdown",
  onSelect,
}: {
  variant?: "dropdown" | "mobile-list";
  onSelect?: () => void;
}) {
  const { locale, setLocale, currentOption, options, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  if (variant === "mobile-list") {
    return (
      <div className="border-t border-white/[0.08] pt-3">
        <div className="mb-2 flex items-center gap-2 px-3 text-[11px] font-mono uppercase tracking-wider text-zinc-500">
          <Globe className="h-3.5 w-3.5 text-amber-400" />
          <span>{t.navbar.languageLabel}</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 px-2">
          {options.map((item) => {
            const active = item.locale === locale;
            return (
              <button
                key={item.locale}
                type="button"
                onClick={() => {
                  setLocale(item.locale);
                  onSelect?.();
                }}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs font-medium transition",
                  active
                    ? "border-amber-400/50 bg-amber-400/15 text-amber-300"
                    : "border-white/[0.08] bg-white/[0.02] text-zinc-300 hover:border-white/20 hover:text-white"
                )}
              >
                <span className="flex items-center gap-2 truncate">
                  <span aria-hidden="true">{item.flag}</span>
                  <span className="truncate">{item.label}</span>
                </span>
                <span className="font-mono text-[10px] opacity-75">
                  {item.code}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.navbar.languageLabel}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition",
          open
            ? "border-amber-400/50 bg-amber-400/10 text-amber-300"
            : "border-white/10 bg-white/[0.03] text-zinc-300 hover:border-amber-400/40 hover:bg-white/[0.06] hover:text-white"
        )}
      >
        <Globe className="h-3.5 w-3.5 text-amber-400" />
        <span aria-hidden="true" className="text-xs leading-none">
          {currentOption.flag}
        </span>
        <span className="font-mono text-[11px] tracking-wider">
          {currentOption.code}
        </span>
        <ChevronDown
          className={cn(
            "h-3 w-3 text-zinc-400 transition-transform duration-200",
            open && "rotate-180 text-amber-400"
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            role="listbox"
            aria-label={t.navbar.languageLabel}
            data-lenis-prevent
            className="absolute right-0 z-50 mt-2 w-48 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0C0C0E]/95 p-1.5 shadow-[0_16px_48px_rgba(0,0,0,0.75)] backdrop-blur-xl"
          >
            {options.map((item) => {
              const active = item.locale === locale;
              return (
                <button
                  key={item.locale}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    setLocale(item.locale);
                    setOpen(false);
                    onSelect?.();
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium transition",
                    active
                      ? "bg-amber-400/15 text-amber-300"
                      : "text-zinc-300 hover:bg-white/[0.06] hover:text-white"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="text-sm leading-none">
                      {item.flag}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="font-mono text-[10px] text-zinc-500">
                      {item.code}
                    </span>
                    {active && <Check className="h-3.5 w-3.5 text-amber-400" />}
                  </span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
