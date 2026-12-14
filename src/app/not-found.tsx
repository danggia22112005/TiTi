"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#070709] px-4 text-center text-white">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
        {t.notFound.eyebrow}
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
        {t.notFound.title}
      </h1>
      <p className="mt-3 max-w-md text-sm text-zinc-400">
        {t.notFound.subtitle}
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{t.notFound.backHome}</span>
      </Link>
    </main>
  );
}
