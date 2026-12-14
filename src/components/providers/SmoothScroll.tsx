"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

const NAVBAR_OFFSET = -80;

export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Never run Lenis inside /admin routes
    if (!pathname || pathname.startsWith("/admin")) {
      return;
    }

    // Respect user reduced-motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      prevent: (node) => {
        if (!(node instanceof Element)) return false;
        return Boolean(
          node.closest(
            '[data-lenis-prevent], [role="dialog"], [aria-modal="true"]'
          )
        );
      },
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    // Smoothly scroll to anchor links on the current page (e.g. /#faq, /#services, #book-call)
    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || !rawHref.includes("#")) return;

      let parsedUrl: URL;
      try {
        parsedUrl = new URL(anchor.href, window.location.origin);
      } catch {
        return;
      }

      if (parsedUrl.origin !== window.location.origin) return;

      const normalizePath = (p: string) =>
        p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;

      const isSamePage =
        normalizePath(parsedUrl.pathname) ===
        normalizePath(window.location.pathname);

      if (!isSamePage) return;

      const hashId = decodeURIComponent(parsedUrl.hash.replace(/^#/, ""));
      if (!hashId) {
        event.preventDefault();
        lenis.scrollTo(0, { duration: 1.2 });
        return;
      }

      const targetEl = document.getElementById(hashId);
      if (!targetEl) return;

      event.preventDefault();
      if (window.location.hash !== `#${hashId}`) {
        window.history.pushState(null, "", `${parsedUrl.pathname}#${hashId}`);
      }
      lenis.scrollTo(targetEl, {
        offset: NAVBAR_OFFSET,
        duration: 1.2,
      });
    };

    document.addEventListener("click", handleAnchorClick);

    // Handle landing on a page with an existing URL hash (e.g. navigating from /services to /#faq)
    let hashTimer: number | undefined;
    if (window.location.hash) {
      const hashId = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      const targetEl = document.getElementById(hashId);
      if (targetEl) {
        hashTimer = window.setTimeout(() => {
          lenis.scrollTo(targetEl, {
            offset: NAVBAR_OFFSET,
            duration: 1.1,
          });
        }, 80);
      }
    }

    return () => {
      if (hashTimer !== undefined) {
        window.clearTimeout(hashTimer);
      }
      document.removeEventListener("click", handleAnchorClick);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [pathname]);

  return null;
}
