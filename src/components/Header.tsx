"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS, TEMPLE_INFO } from "@/data/temple";
import { UI } from "@/i18n/dictionary";
import { pick } from "@/i18n/types";
import { LanguageToggle } from "./LanguageToggle";
import { LocalizedText } from "./LocalizedText";
import { useLanguage } from "./LanguageProvider";

export function Header() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return;

    const visibleThreshold = 1 / Math.max(window.innerWidth, 1);
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && drawer.open) {
          drawer.close();
          setExpanded(false);
        }
        if (entry.intersectionRatio >= 0.99) {
          setExpanded(true);
        }
      },
      { root: drawer, threshold: [visibleThreshold, 1] },
    );
    observer.observe(sheet);

    const handleScrollFallback = () => {
      if (!sheet.offsetWidth) return;
      const ratio = 1 - scroller.scrollLeft / sheet.offsetWidth;
      drawer.style.setProperty("--drawer-backdrop", String(Math.max(0, Math.min(1, ratio))));
    };
    const supportsScrollTimeline =
      typeof CSS !== "undefined" && CSS.supports("animation-timeline: scroll()");
    if (!supportsScrollTimeline) {
      scroller.addEventListener("scroll", handleScrollFallback, { passive: true });
    }

    return () => {
      observer.disconnect();
      if (!supportsScrollTimeline) {
        scroller.removeEventListener("scroll", handleScrollFallback);
      }
    };
  }, []);

  async function openDrawer() {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;

    drawer.showModal();
    if (
      typeof CSS === "undefined" ||
      !CSS.supports("scroll-initial-target", "nearest")
    ) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
      await new Promise((r) =>
        requestAnimationFrame(() => requestAnimationFrame(r)),
      );
    }
    scroller.scrollTo({ left: 0, behavior: "auto" });
  }

  function closeDrawer() {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
  }

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-temple-border/60 bg-temple-navy text-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-temple-ice"
        >
          <img
            src="/images/logo.jpg"
            alt={pick(TEMPLE_INFO.name, lang)}
            width={44}
            height={44}
            className="h-11 w-11 shrink-0 rounded-full border border-white/30 object-cover"
          />
          <div className="hidden min-w-0 leading-tight sm:block">
            <div className="truncate text-sm font-semibold tracking-wide lg:text-base">
              <LocalizedText value={TEMPLE_INFO.name} />
            </div>
            <div className="text-[11px] text-temple-ice/90 sm:text-xs">
              <LocalizedText value={UI.header.tagline} />
            </div>
          </div>
        </Link>

        <div className="flex shrink-0 items-center gap-2">
          {/* Desktop navigation */}
          <nav aria-label={pick(UI.header.mainNavigation, lang)} className="hidden lg:block">
            <ul className="flex items-center gap-1 xl:gap-2">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`rounded px-2.5 py-2 text-sm font-medium transition-colors xl:px-3 ${
                        active
                          ? "bg-white/15 text-white"
                          : "text-temple-ice hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <LocalizedText value={item.label} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Quick language toggle — always visible on desktop and mobile */}
          <LanguageToggle />

          {/* Mobile / tablet drawer trigger */}
          <button
            type="button"
            onClick={openDrawer}
            aria-label={pick(UI.header.openMenu, lang)}
            aria-expanded={expanded}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/25 text-white hover:bg-white/10 lg:hidden"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      {/* Native <dialog> scroll-snap navigation drawer */}
      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label={pick(UI.header.menu, lang)}
        className="drawer lg:hidden"
        onClick={(e) => {
          if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
            closeDrawer();
          }
        }}
        onCancel={(e) => {
          if (e.cancelable) {
            e.preventDefault();
            closeDrawer();
          }
        }}
      >
        <div ref={scrollerRef} className="drawer-scroller">
          <nav ref={sheetRef} className="drawer-sheet p-5 shadow-2xl">
            <div className="mb-6 flex items-center justify-between border-b border-white/15 pb-4">
              <span className="text-sm font-semibold text-white">
                <LocalizedText value={UI.header.menu} />
              </span>
              <button
                type="button"
                autoFocus
                onClick={closeDrawer}
                aria-label={pick(UI.header.closeMenu, lang)}
                className="inline-flex h-9 w-9 items-center justify-center rounded border border-white/25 text-white hover:bg-white/10"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </svg>
              </button>
            </div>
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeDrawer}
                      className={`block rounded px-3 py-2.5 text-base font-medium transition-colors ${
                        active
                          ? "bg-white/15 text-white"
                          : "text-temple-ice hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <LocalizedText value={item.label} />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 border-t border-white/15 pt-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-temple-ice/80">
                <LocalizedText value={UI.language} />
              </p>
              <LanguageToggle variant="drawer" />
            </div>
          </nav>
        </div>
      </dialog>
    </header>
  );
}
