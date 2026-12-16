"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";

const LINKS = [
  ["about", "#a-propos"],
  ["ferme", "#ferme-noudedji"],
  ["experience", "#parcours"],
  ["projects", "#projets"],
  ["harvests", "#recoltes"],
] as const;

export default function Header() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setScrolled(window.scrollY > 24);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Mobile menu: lock scroll, close on Escape, keep focus inside.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.style.overflow = "hidden";
    const first = panelRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
      }
      if (e.key === "Tab" && panelRef.current) {
        const items = panelRef.current.querySelectorAll<HTMLElement>("a,button");
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
          scrolled ? "glass shadow-[0_1px_0_rgba(31,42,34,0.1)]" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-4 px-5 sm:px-8 lg:h-20 lg:px-12">
          <a href="#top" className="group flex min-h-11 flex-col justify-center" aria-label={`Setonde Carole F. — ${t("home")}`}>
            <span className="font-serif text-lg leading-tight tracking-tight text-forest-deep transition-colors duration-300 group-hover:text-forest sm:text-xl">
              Setonde
            </span>
            <span className="font-serif text-lg leading-tight tracking-tight text-forest-deep/70 sm:text-xl">
              Carole F.
            </span>
          </a>

          <nav aria-label={t("mainNav")} className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {LINKS.map(([key, href]) => (
                <li key={key}>
                  <a
                    href={href}
                    className="relative inline-flex min-h-11 items-center whitespace-nowrap px-2.5 text-[0.92rem] font-medium text-ink/80 transition hover:text-forest after:absolute after:inset-x-2.5 after:bottom-2 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-lime after:transition-transform hover:after:scale-x-100"
                  >
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <nav aria-label={t("language")} className="flex items-center gap-1 text-sm font-semibold uppercase tracking-wider">
              <Link
                href="/"
                locale="fr"
                lang="fr"
                hrefLang="fr"
                title="Français"
                aria-current={locale === "fr" ? "page" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full px-2.5 transition hover:bg-forest/10 ${locale === "fr" ? "text-forest underline decoration-lime decoration-2 underline-offset-4" : "text-ink/60 hover:text-forest"}`}
              >
                FR
              </Link>
              <span aria-hidden className="text-ink/30">|</span>
              <Link
                href="/"
                locale="en"
                lang="en"
                hrefLang="en"
                title="English"
                aria-current={locale === "en" ? "page" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full px-2.5 transition hover:bg-forest/10 ${locale === "en" ? "text-forest underline decoration-lime decoration-2 underline-offset-4" : "text-ink/60 hover:text-forest"}`}
              >
                EN
              </Link>
            </nav>
            <a
              href="#contact"
              className="hidden min-h-11 items-center rounded-full bg-forest px-5 text-sm font-semibold text-cream transition hover:bg-forest-deep md:inline-flex"
            >
              {t("contact")}
            </a>
            <button
              ref={burgerRef}
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full text-forest-deep ring-1 ring-forest/25 xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t("close") : t("menu")}
              onClick={() => setOpen((o) => !o)}
            >
              <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
                <path d="M3 7 Q11 5 19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
                <path d="M3 15 Q11 17 19 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={t("mainNav")}
            className="fixed inset-0 z-50 flex flex-col bg-cream bg-[radial-gradient(120%_90%_at_85%_-10%,rgba(196,207,9,0.16),transparent_55%),radial-gradient(90%_70%_at_-10%_110%,rgba(181,96,58,0.14),transparent_60%)] px-6 pb-8 pt-5"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8, transition: { duration: 0.15 } }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-xl text-forest-deep">Setonde Carole F. ALIMAGNIDOKPO</span>
              <button
                type="button"
                className="inline-flex size-11 items-center justify-center rounded-full text-forest-deep ring-1 ring-forest/25"
                onClick={() => {
                  setOpen(false);
                  burgerRef.current?.focus();
                }}
                aria-label={t("close")}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
                  <path d="M4 4 L16 16 M16 4 L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <nav aria-label={t("mainNav")} className="mt-10 flex-1 overflow-y-auto">
              <ul className="space-y-1">
                {LINKS.map(([key, href], i) => (
                  <motion.li
                    key={key}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + i * 0.03, duration: 0.28 }}
                  >
                    <a
                      href={href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-12 items-baseline gap-4 py-1 font-serif text-[2rem] leading-tight text-forest-deep"
                    >
                      <span className="font-sans text-sm font-semibold text-clay-deep">0{i + 1}</span>
                      {t(key)}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <svg viewBox="0 0 400 60" className="mt-6 w-full" aria-hidden>
              <path d="M0 20 Q100 6 200 18 T400 16 L400 60 L0 60 Z" fill="#B5603A" />
              <path d="M0 36 Q100 24 200 34 T400 32" stroke="#9A4B2B" strokeWidth="5" fill="none" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
