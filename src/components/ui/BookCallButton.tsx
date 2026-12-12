"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

export function BookCallButton({
  href = "/#book-call",
  label = "Book your free strategy call",
  size = "md",
  showArrow = true,
  className,
}: {
  href?: string;
  label?: string;
  size?: "sm" | "md" | "lg";
  showArrow?: boolean;
  className?: string;
}) {
  const sizeClasses =
    size === "sm"
      ? "px-4 py-2 text-xs"
      : size === "lg"
        ? "px-8 py-4 text-base"
        : "px-6 py-3.5 text-sm";

  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className="inline-block"
    >
      <Link
        href={href}
        className={cn(
          "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 font-semibold text-zinc-950 shadow-[0_0_28px_rgba(245,158,11,0.42)] transition-shadow duration-300 hover:shadow-[0_0_46px_rgba(245,158,11,0.68)]",
          sizeClasses,
          className
        )}
      >
        {/* Subtle glossy sweep on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
        <span className="relative z-10">{label}</span>
        {showArrow && (
          <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        )}
      </Link>
    </motion.div>
  );
}
