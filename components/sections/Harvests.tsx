"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { harvestPhotos } from "@/lib/photos";
import { Rise } from "../ui/Motion";

type Item = {
  name: string;
  other: string;
  alt?: string;
};
type SpgItem = Item & { detail: string };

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

/** A field photo with its caption underneath. */
function PhotoCard({ item, photoIndex }: { item: Item; photoIndex: number }) {
  const photo = harvestPhotos[photoIndex];

  return (
    <li className="group flex flex-col">
      <figure className="flex flex-col">
        <div className="flex w-full justify-center px-3 sm:px-5">
          <div
            className={`relative block w-full max-w-[16rem] ${TILT[photoIndex]} transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1.5 group-hover:rotate-0`}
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
        <figcaption className="mt-4 px-2 text-center">
          <p className="font-serif text-xl leading-tight text-forest-deep">{item.name}</p>
          <p className="font-hand text-lg leading-none text-clay-deep">{item.other}</p>
        </figcaption>
      </figure>
    </li>
  );
}

function SpgTag({ item, index, badge }: { item: SpgItem; index: number; badge: string }) {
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
  const spg = t.raw("spg") as SpgItem[];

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

        <ul className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <PhotoCard key={item.name} item={item} photoIndex={idx} />
          ))}
        </ul>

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
