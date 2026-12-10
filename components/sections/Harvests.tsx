"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { getWhatsappHref, harvestPhotos } from "@/lib/photos";
import { Rise } from "../ui/Motion";

type Origin = "personal" | "farm";
type Item = {
  name: string;
  other: string;
  origin?: Origin;
  detail: string;
  alt?: string;
};

/* Organic crops for each basket photo */
const BLOBS = [
  "rounded-[58%_42%_50%_50%/52%_48%_52%_48%]",
  "rounded-[46%_54%_42%_58%/56%_44%_56%_44%]",
  "rounded-[40%_60%_60%_40%/50%_40%_60%_50%]",
  "rounded-[52%_48%_38%_62%/44%_56%_44%_56%]",
  "rounded-[60%_40%_48%_52%/50%_56%_44%_50%]",
  "rounded-[44%_56%_56%_44%/60%_46%_54%_40%]",
];
const TILT = ["-rotate-1", "rotate-1", "-rotate-1", "rotate-1", "-rotate-1", "rotate-1"];

/** Wooden shelf plank, drawn in SVG. */
function Shelf() {
  return (
    <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="block h-6 w-full sm:h-8" aria-hidden>
      <path d="M0 4 L1200 4 L1200 36 L0 36 Z" fill="#A9733F" />
      <path d="M0 36 L1200 36 L1200 50 L0 50 Z" fill="#7F5229" />
      <path d="M40 18 Q300 12 560 20 T1160 14" stroke="#8E5E30" strokeWidth="2" fill="none" opacity=".7" />
      <path d="M100 28 Q400 22 700 28 T1120 24" stroke="#C08A52" strokeWidth="1.5" fill="none" opacity=".6" />
    </svg>
  );
}

function ProductCard({
  item,
  photoIndex,
  originLabel,
  availability,
  whatsappLabel,
  whatsappHref,
}: {
  item: Item;
  photoIndex: number;
  originLabel: string;
  availability: string;
  whatsappLabel: string;
  whatsappHref: string;
}) {
  const photo = harvestPhotos[photoIndex];
  const isFarm = item.origin === "farm";

  return (
    <li className="group relative flex flex-col">
      <div className="flex w-full justify-center px-3 sm:px-5">
        <div
          className={`relative block w-full max-w-[14.5rem] ${TILT[photoIndex]} transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1.5 group-hover:rotate-0`}
        >
          <Rise
            delay={(photoIndex % 3) * 0.08}
            className={`relative block aspect-square overflow-hidden ${BLOBS[photoIndex]} shadow-[0_18px_30px_-18px_rgba(60,30,10,0.7)] ring-4 ring-paper`}
          >
            <Image
              src={photo}
              alt={item.alt ?? item.name}
              placeholder="blur"
              sizes="(min-width: 1024px) 18vw, (min-width: 640px) 32vw, 80vw"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </Rise>
        </div>
      </div>

      <div className="relative z-0 -mt-3 w-full">
        <Shelf />
      </div>

      {/* Product sheet */}
      <div className="relative z-10 mx-2 -mt-2 flex flex-1 flex-col rounded-[8px_20px_8px_20px] bg-paper p-5 shadow-[0_10px_22px_-12px_rgba(31,42,34,0.45)] ring-1 ring-ink/10 sm:mx-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              isFarm
                ? "bg-clay/15 text-clay-deep"
                : "bg-forest/10 text-forest-deep"
            }`}
          >
            {originLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-forest-deep">
            <span aria-hidden className="size-1.5 rounded-full bg-leaf" />
            {availability}
          </span>
        </div>

        <div className="mt-3">
          <h3 className="font-serif text-2xl leading-tight text-forest-deep">{item.name}</h3>
          <p className="font-hand text-xl leading-none text-clay-deep">{item.other}</p>
        </div>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink/80">{item.detail}</p>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#1E7F4F] px-4 py-2 text-sm font-semibold text-white shadow-[0_3px_0_#145c38] transition hover:-translate-y-0.5 hover:shadow-[0_4px_0_#145c38] active:translate-y-0.5"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden fill="currentColor">
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.6-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
          </svg>
          {whatsappLabel}
        </a>
      </div>
    </li>
  );
}

function SpgTag({ item, index, badge }: { item: Item; index: number; badge: string }) {
  const leaf = ["#448B2F", "#2E6B3A", "#5E9E3E"][index];
  return (
    <li className={`relative ${["-rotate-1", "rotate-1", "-rotate-1"][index]}`}>
      <div className="relative flex h-full gap-4 rounded-[6px_22px_6px_22px] bg-[#E9D9B8] p-5 pl-6 shadow-[0_10px_20px_-14px_rgba(31,42,34,0.6)]">
        <span aria-hidden className="absolute left-3 top-3 size-2.5 rounded-full bg-cream ring-2 ring-[#C9AE7E]" />
        <svg viewBox="0 0 60 70" className="mt-2 h-16 w-14 shrink-0" aria-hidden>
          <path d="M30 68 C29 52 31 40 30 26" stroke="#2E6B3A" strokeWidth="3" strokeLinecap="round" fill="none" />
          {index === 0 && (
            <>
              <path d="M30 40 Q14 30 6 38 Q16 48 30 40 Z" fill={leaf} />
              <path d="M30 34 Q46 24 54 32 Q44 42 30 34 Z" fill={leaf} />
              <path d="M30 26 Q22 12 30 4 Q38 12 30 26 Z" fill="#7CC04F" />
            </>
          )}
          {index === 1 && (
            <>
              <path d="M30 46 Q8 40 4 52 Q18 58 30 46 Z" fill={leaf} />
              <path d="M30 36 Q52 28 56 40 Q42 46 30 36 Z" fill={leaf} />
              <path d="M30 26 Q12 12 18 4 Q30 10 30 26 Z" fill={leaf} />
            </>
          )}
          {index === 2 && (
            <>
              <path d="M30 44 Q10 34 8 46 Q20 54 30 44 Z" fill={leaf} />
              <path d="M30 34 Q50 24 54 36 Q40 42 30 34 Z" fill={leaf} />
              <circle cx="24" cy="22" r="4" fill="#3A2A4A" />
              <circle cx="33" cy="18" r="4" fill="#3A2A4A" />
              <circle cx="38" cy="26" r="4" fill="#3A2A4A" />
            </>
          )}
        </svg>
        <div>
          <span className="inline-block rounded-full bg-forest/15 px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wider text-forest-deep">
            {badge}
          </span>
          <p className="mt-1.5 font-serif text-xl leading-tight text-forest-deep">{item.name}</p>
          <p className="font-hand text-lg leading-none text-clay-deep">{item.other}</p>
          <p className="mt-2 text-sm leading-snug text-ink/80">{item.detail}</p>
        </div>
      </div>
    </li>
  );
}

export default function Harvests() {
  const t = useTranslations("Harvests");
  const items = t.raw("items") as Item[];
  const spg = t.raw("spg") as Item[];
  const [filter, setFilter] = useState<"all" | Origin>("all");

  const indexedItems = items
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => filter === "all" || item.origin === filter);

  return (
    <section id="recoltes" className="relative scroll-mt-20 bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Rise>
              <p className="kicker">{t("kicker")}</p>
            </Rise>
            <Rise delay={0.05}>
              <h2 className="mt-4 text-[clamp(3rem,2rem+5vw,6.5rem)] leading-none text-forest-deep">
                {t("title")}
              </h2>
            </Rise>
          </div>
          <Rise delay={0.1} className="lg:col-span-5">
            <p className="text-lead text-ink/80">{t("intro")}</p>
          </Rise>
        </div>

        {/* Origin filter */}
        <div className="mt-10 flex flex-wrap gap-2.5" role="group" aria-label={t("kicker")}>
          {(
            [
              ["all", t("filterAll")],
              ["personal", t("filterPersonal")],
              ["farm", t("filterFarm")],
            ] as const
          ).map(([key, label]) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                aria-pressed={active}
                className={`inline-flex min-h-11 items-center rounded-full px-5 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-forest text-cream shadow-sm"
                    : "bg-sand/80 text-forest-deep hover:bg-sand"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* The stall: awning + product cards on wooden shelves */}
        <div className="relative mt-8">
          <svg viewBox="0 0 1200 70" preserveAspectRatio="none" className="h-12 w-full sm:h-16" aria-hidden>
            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                d={`M${i * 100} 0 L${i * 100 + 100} 0 L${i * 100 + 100} 40 Q${i * 100 + 50} 70 ${i * 100} 40 Z`}
                fill={i % 2 ? "#F7F2E8" : "#2E6B3A"}
              />
            ))}
            <path d="M0 0 L1200 0" stroke="#1F4A28" strokeWidth="6" />
          </svg>

          <div className="rounded-b-[28px] bg-sand/60 px-3 pb-10 pt-10 sm:px-6">
            <ul className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {indexedItems.map(({ item, idx }) => {
                const originKey = item.origin === "farm" ? "farm" : "personal";
                const productLabel = `${item.name} (${item.other})`;
                return (
                  <ProductCard
                    key={item.name}
                    item={item}
                    photoIndex={idx}
                    originLabel={t(`originLabels.${originKey}`)}
                    availability={t("availability")}
                    whatsappLabel={t("whatsappButton")}
                    whatsappHref={getWhatsappHref(
                      t("whatsappMessage", { product: productLabel }),
                    )}
                  />
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-16">
          <Rise>
            <h3 className="flex items-center gap-3 font-serif text-h3 text-forest-deep">
              <span aria-hidden className="inline-block h-0.5 w-10 bg-lime" />
              {t("spgTitle")}
            </h3>
          </Rise>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {spg.map((item, i) => (
              <SpgTag key={item.name} item={item} index={i} badge={t("spgBadge")} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
