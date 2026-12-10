"use client";

import Image, { type StaticImageData } from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { journeyPhotos } from "@/lib/photos";
import { Rise } from "../ui/Motion";

type Step = { title: string; text: string; alts: string[] };

const PLACES = ["left-0 top-0 w-[62%] -rotate-2 z-10", "right-0 top-[24%] w-[54%] rotate-2 z-20"];
const SHAPES = [
  "rounded-[24px_60px_24px_60px]",
  "rounded-[50%_50%_22px_22px]",
  "rounded-[18px]",
];

function Photo({
  src,
  alt,
  className,
  shape,
}: {
  src: StaticImageData;
  alt: string;
  className: string;
  shape: string;
}) {
  return (
    <figure className={className}>
      <div className={`overflow-hidden bg-sand shadow-[0_20px_40px_-24px_rgba(31,42,34,0.6)] ring-4 ring-paper ${shape}`}>
        <Image
          src={src}
          alt={alt}
          placeholder="blur"
          sizes="(min-width: 1024px) 20rem, 50vw"
          className="aspect-[4/5] h-full w-full object-cover"
        />
      </div>
    </figure>
  );
}

export default function Journey() {
  const t = useTranslations("Journey");
  const steps = t.raw("steps") as Step[];

  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let raf = 0;
    const onScroll = () => {
      // At most one measurement per frame while the carousel scrolls.
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const center = track.scrollLeft + track.clientWidth / 2;
        let closest = 0;
        let bestDist = Infinity;
        slideRefs.current.forEach((el, idx) => {
          if (!el) return;
          const elCenter = el.offsetLeft + el.offsetWidth / 2;
          const dist = Math.abs(elCenter - center);
          if (dist < bestDist) {
            bestDist = dist;
            closest = idx;
          }
        });
        setActive(closest);
      });
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const goTo = (index: number) => {
    const clamped = Math.max(0, Math.min(steps.length - 1, index));
    const el = slideRefs.current[clamped];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    }
    setActive(clamped);
  };

  return (
    <section
      id="semis-recolte"
      className="relative scroll-mt-20 bg-paper py-24 sm:py-28"
      aria-labelledby="journey-title"
    >
      <div className="mx-auto flex max-w-[90rem] flex-wrap items-end justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <div>
          <Rise>
            <p className="kicker">{t("kicker")}</p>
          </Rise>
          <Rise delay={0.05}>
            <h2 id="journey-title" className="mt-4 max-w-3xl text-h2 text-forest-deep">
              {t("title")}
            </h2>
          </Rise>
          <Rise delay={0.1}>
            <p className="mt-5 max-w-xl text-lead text-ink/80">{t("intro")}</p>
          </Rise>
        </div>

        {/* Carousel controls */}
        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-1.5 sm:flex" aria-label={t("title")}>
            {steps.map((step, i) => (
              <button
                key={step.title}
                type="button"
                onClick={() => goTo(i)}
                aria-current={active === i ? "step" : undefined}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold transition ${
                  active === i
                    ? "bg-forest text-cream"
                    : "bg-sand/80 text-forest-deep hover:bg-sand"
                }`}
              >
                <span>0{i + 1}</span>
                <span className="hidden md:inline">· {step.title}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label={t("prev")}
            className="inline-flex size-11 items-center justify-center rounded-full bg-sand text-forest-deep ring-1 ring-forest/20 transition hover:bg-forest hover:text-cream disabled:cursor-not-allowed disabled:opacity-40"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
              <path d="M11 4 6 9l5 5" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            disabled={active === steps.length - 1}
            aria-label={t("next")}
            className="inline-flex size-11 items-center justify-center rounded-full bg-sand text-forest-deep ring-1 ring-forest/20 transition hover:bg-forest hover:text-cream disabled:cursor-not-allowed disabled:opacity-40"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
              <path d="M7 4l5 5-5 5" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar relative mt-12 snap-x snap-mandatory overflow-x-auto scroll-pl-5 sm:scroll-pl-8 lg:scroll-pl-12"
      >
        <ol className="mx-auto flex w-max max-w-none gap-8 px-5 pb-4 sm:gap-12 sm:px-8 lg:gap-16 lg:px-12">
          {steps.map((step, index) => (
            <li
              key={step.title}
              ref={(el) => {
                slideRefs.current[index] = el;
              }}
              className="w-[82vw] max-w-[29rem] shrink-0 snap-start sm:w-[25rem] lg:w-[29rem]"
            >
              <div className="relative h-[min(86vw,25rem)] sm:h-[23rem] lg:h-[26rem]">
                {journeyPhotos[index].slice(0, 2).map((src, j) => (
                  <Photo
                    key={j}
                    src={src}
                    alt={step.alts[j]}
                    shape={SHAPES[(index + j) % SHAPES.length]}
                    className={`absolute ${PLACES[j]}`}
                  />
                ))}
              </div>
              <div className="mt-6">
                <p className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-forest font-semibold text-cream">
                    {index + 1}
                  </span>
                  <span className="font-hand text-2xl text-clay-deep">
                    0{index + 1} / 0{steps.length}
                  </span>
                </p>
                <h3 className="mt-4 font-serif text-[clamp(2.1rem,1.5rem+2.2vw,3.4rem)] leading-none text-forest-deep">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-sm text-lead text-ink/80">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
