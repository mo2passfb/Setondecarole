import Image from "next/image";
import { useTranslations } from "next-intl";
import { CONTACT, photos } from "@/lib/photos";
import { getShopUrl } from "@/lib/site";
import { LeafBullet } from "../ui/Illustrations";
import { GrowReveal, Rise } from "../ui/Motion";

export default function FermeNoudedji() {
  const t = useTranslations("Ferme");
  const contributions = t.raw("contributions") as string[];
  const shopUrl = getShopUrl();

  return (
    <section
      id="ferme-noudedji"
      aria-labelledby="ferme-title"
      className="relative scroll-mt-20 bg-sand/55 py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        <div className="lg:col-span-7">
          <Rise>
            <div className="flex flex-wrap items-center gap-3">
              <p className="kicker">{t("kicker")}</p>
              <span className="rounded-full bg-forest px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cream">
                {t("roleBadge")}
              </span>
            </div>
          </Rise>

          <Rise delay={0.05}>
            <h2 id="ferme-title" className="mt-4 text-h2 text-forest-deep">
              {t("title")}
            </h2>
          </Rise>

          <Rise delay={0.08}>
            <p className="mt-2 font-hand text-2xl text-clay-deep sm:text-3xl">
              {t("subtitle")}
            </p>
          </Rise>

          <Rise delay={0.1}>
            <p className="mt-6 max-w-2xl text-lead text-ink/85">{t("description")}</p>
          </Rise>

          <Rise delay={0.1} className="mt-8">
            <h3 className="font-serif text-xl text-forest-deep">{t("contributionTitle")}</h3>
            <ul className="mt-4 space-y-3">
              {contributions.map((item) => (
                <li key={item} className="flex gap-3 text-ink/85">
                  <LeafBullet className="mt-0.5 size-5 shrink-0 text-forest" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Rise>
{/*
          <Rise delay={0.12} className="mt-8 rounded-2xl border-l-4 border-clay bg-paper/85 px-5 py-4 text-sm leading-relaxed text-ink/80">
            {t("separationNote")}
          </Rise>
*/}
          <Rise delay={0.14} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            {shopUrl ? (
              <a
                href={shopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-3.5 font-semibold text-cream shadow-[0_5px_0_#1f4a28] transition hover:-translate-y-0.5 hover:shadow-[0_7px_0_#1f4a28] active:translate-y-0.5 active:shadow-[0_2px_0_#1f4a28]"
              >
                {t("shopButton")}
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
                  <path d="M5 13 13 5M7 5h6v6" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            ) : (
              <div className="flex flex-col gap-1.5">
                <span
                  aria-disabled="true"
                  className="inline-flex min-h-13 cursor-not-allowed items-center justify-center gap-2.5 rounded-full bg-forest/15 px-7 py-3.5 font-semibold text-forest-deep ring-1 ring-forest/30"
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
                    <path d="M3 5h12l-1.2 9.5H4.2L3 5Zm3.5 0V3.8a2.5 2.5 0 0 1 5 0V5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {t("shopPending")}
                </span>
                <p className="text-xs text-muted">{t("shopPendingHint")}</p>
              </div>
            )}
          {/*
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-[#1E7F4F] px-6 py-3.5 font-semibold text-white shadow-[0_4px_0_#145c38] transition hover:-translate-y-0.5 hover:shadow-[0_6px_0_#145c38]"
            >
              {t("whatsappCta")}
            </a>

            */}
          </Rise>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative mx-auto max-w-md rotate-1 lg:max-w-none">
            <span
              aria-hidden
              className="liquid-accent -right-8 -top-10 h-60 w-60 bg-lime/60"
            />
            <div className="rounded-[32px_10px_32px_10px] bg-paper p-3 shadow-[0_24px_50px_-28px_rgba(31,42,34,0.5)] ring-1 ring-ink/10">
              <GrowReveal className="aspect-[4/5] overflow-hidden rounded-[24px_6px_24px_6px]">
                <Image
                  src={photos.gombo1}
                  alt={t("photoAlt")}
                  placeholder="blur"
                  sizes="(min-width: 1024px) 38vw, 85vw"
                  className="h-full w-full object-cover"
                />
              </GrowReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
