"use client";

import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { PROOFS, type ProofId } from "@/lib/proofs";

type EvidenceButtonProps = {
  proofId: ProofId;
  count: number;
  className?: string;
};

/** Button is attached only to the career/project cards that have proof data. */
export function EvidenceButton({ proofId, count, className = "" }: EvidenceButtonProps) {
  const t = useTranslations("Proofs");
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const gallery = useRef<HTMLDivElement>(null);
  const locale = useLocale() === "fr" ? "fr" : "en";
  const collection = PROOFS[proofId];
  const activeMedia = selected === null ? null : collection.media[selected];

  const close = useCallback(() => {
    setOpen(false);
    setSelected(null);
  }, []);

  const step = useCallback((direction: -1 | 1) => {
    setSelected((current) => {
      if (current === null) return current;
      return (current + direction + collection.media.length) % collection.media.length;
    });
  }, [collection.media.length]);

  // Mount the dialog only after interaction. This keeps proof image URLs out of
  // the initial DOM and network waterfall altogether.
  useEffect(() => {
    if (!open) return;
    const element = dialog.current;
    if (!element) return;

    const previousOverflow = document.body.style.overflow;
    const site = document.getElementById("site");
    const triggerElement = trigger.current;
    element.showModal();
    document.body.style.overflow = "hidden";
    site?.classList.add("proof-background-active");

    return () => {
      document.body.style.overflow = previousOverflow;
      site?.classList.remove("proof-background-active");
      if (element.open) element.close();
      triggerElement?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const element = dialog.current;
    const focusTarget = selected === null
      ? gallery.current?.querySelector<HTMLElement>("button")
      : element?.querySelector<HTMLElement>("[data-close]");
    focusTarget?.focus();
  }, [open, selected]);

  useEffect(() => {
    if (!open || selected === null || collection.media.length < 2) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [collection.media.length, open, selected, step]);

  const openGallery = () => {
    setSelected(null);
    setOpen(true);
  };

  const openImage = (index: number) => setSelected(index);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={openGallery}
        className={`inline-flex min-h-10 items-center gap-2 rounded-full border border-current/25 bg-cream/10 px-4 py-2 text-sm font-semibold text-current transition hover:bg-cream/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime ${className}`}
        aria-haspopup="dialog"
      >
        {t("button", { count })}
        <span aria-hidden>↗</span>
      </button>

      {open && <dialog
        ref={dialog}
        aria-modal="true"
        aria-labelledby={`proof-title-${proofId}`}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(event) => {
          if (event.target === dialog.current) close();
        }}
        className="m-auto max-h-[calc(100dvh-1.5rem)] w-[min(58rem,calc(100vw-1.5rem))] max-w-none overflow-auto rounded-[28px] border border-ink/10 bg-cream p-0 text-ink shadow-2xl backdrop:bg-ink/65 backdrop:backdrop-blur-sm"
      >
        <div className="relative p-5 sm:p-8">
          <button
            data-close
            type="button"
            onClick={close}
            aria-label={t("close")}
            className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-paper text-forest-deep ring-1 ring-forest/15 transition hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:right-7 sm:top-7"
          >
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden>
              <path d="M4 4 16 16M16 4 4 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>

          <p className="kicker pr-12 text-center">{t("eyebrow", { count })}</p>
          <h2 id={`proof-title-${proofId}`} className="mt-2 text-center font-serif text-3xl leading-tight text-forest-deep sm:text-4xl">
            {collection.title[locale]}
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-center text-sm leading-relaxed text-ink/75 sm:text-base">
            {collection.context[locale]}
          </p>

          {activeMedia ? (
            <div className="mt-7">
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand sm:aspect-[16/10]">
                  {/* eslint-disable-next-line @next/next/no-img-element -- Public WebP stays out of the optimizer until interaction. */}
                  <img
                    src={activeMedia.src}
                    alt={activeMedia.alt[locale]}
                    width="1600"
                    height="1000"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  {collection.media.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => step(-1)}
                        aria-label={t("previous")}
                        className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-cream/95 text-forest-deep shadow-lg ring-1 ring-ink/10 transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                      >
                        <span aria-hidden className="text-2xl leading-none">‹</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => step(1)}
                        aria-label={t("next")}
                        className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-cream/95 text-forest-deep shadow-lg ring-1 ring-ink/10 transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                      >
                        <span aria-hidden className="text-2xl leading-none">›</span>
                      </button>
                    </>
                  )}
                </div>
                <figcaption className="mt-3 text-sm leading-relaxed text-ink/75" aria-live="polite">
                  {activeMedia.caption[locale]}
                  {collection.media.length > 1 && (
                    <span className="ml-2 font-semibold text-forest-deep">
                      {selected! + 1} / {collection.media.length}
                    </span>
                  )}
                </figcaption>
              </figure>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="mt-4 min-h-10 rounded-full bg-forest/10 px-4 py-2 text-sm font-semibold text-forest-deep hover:bg-forest/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              >
                {t("backToGrid")}
              </button>
            </div>
          ) : (
            <div ref={gallery} className="proof-marquee mx-auto mt-8 w-full max-w-5xl" aria-label={t("galleryLabel")}>
              <div className="proof-marquee-track">
                <ul className="proof-marquee-group" aria-label={t("galleryLabel")}>
                  {collection.media.map((media, index) => (
                    <li key={media.src} className="proof-marquee-item">
                      <button
                        type="button"
                        onClick={() => openImage(index)}
                        className="proof-card group w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
                        aria-label={`${media.alt[locale]}. ${t("enlarge")}`}
                      >
                        <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-sand ring-1 ring-ink/10">
                          {/* eslint-disable-next-line @next/next/no-img-element -- Native lazy loading fetches evidence only after the dialog opens. */}
                          <img
                            src={media.src}
                            alt=""
                            width="640"
                            height="480"
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-95"
                          />
                        </span>
                        <span className="mt-3 block text-center text-sm leading-relaxed text-ink/75">{media.caption[locale]}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <ul className="proof-marquee-group" aria-hidden="true">
                  {collection.media.map((media) => (
                    <li key={`${media.src}-loop`} className="proof-marquee-item">
                      <span className="proof-card block" aria-hidden="true">
                        <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-sand ring-1 ring-ink/10">
                          {/* eslint-disable-next-line @next/next/no-img-element -- Decorative duplicate for seamless looping; native lazy loading. */}
                          <img
                            src={media.src}
                            alt=""
                            width="640"
                            height="480"
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500"
                          />
                        </span>
                        <span className="mt-3 block text-center text-sm leading-relaxed text-ink/75">{media.caption[locale]}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </dialog>}
    </>
  );
}
