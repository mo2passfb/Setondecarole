import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { photos, getCvPath } from "@/lib/photos";
import { DrawPath, SCRIBBLES } from "../ui/Motion";

export default function Hero() {
  const t = useTranslations("Hero");
  const locale = useLocale();
  const cvPath = getCvPath(locale);

  return (
    <section id="top" className="relative overflow-hidden pt-24 sm:pt-28 lg:pt-32">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-12">
        <div className="relative z-10 lg:col-span-7 lg:pt-10">
          <div>
            <p className="flex items-center gap-2 text-sm font-medium text-muted">
              <svg width="14" height="18" viewBox="0 0 14 18" aria-hidden className="text-clay">
                <path d="M7 17 C3 12 1 9 1 6.5 A6 6 0 0 1 13 6.5 C13 9 11 12 7 17 Z" fill="currentColor" />
                <circle cx="7" cy="6.5" r="2.2" fill="#F7F2E8" />
              </svg>
              {t("place")}
            </p>
          </div>

          <h1 className="mt-5 font-serif text-[10vw] leading-[0.88] tracking-[-0.03em] text-forest-deep sm:text-[9vw] lg:text-[5.5vw] 2xl:text-[6rem]">
            <span className="block">{t("nameFirst")}</span>
            <span className="block italic text-forest 2xl:text-[5.5rem] [font-variation-settings:'SOFT'_99]">
                {t("nameLast")}
              </span>
          </h1>

          <div>
            <p className="relative mt-6 inline-block font-serif text-h3 text-ink">
              {t("role")}
              <DrawPath
                d={SCRIBBLES.underline}
                viewBox="0 0 300 20"
                className="absolute -bottom-3 left-0 h-4 w-full text-lime"
                strokeWidth={5}
                delay={0.35}
              />
            </p>
          </div>

          <p className="mt-6 font-hand text-2xl text-clay-deep sm:text-[1.7rem]">
            {t("signature")}
          </p>

          <div>
            <p className="mt-4 max-w-xl text-lead text-ink/85">{t("lead")}</p>
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-forest px-7 py-3.5 font-semibold text-cream shadow-[0_5px_0_#1f4a28] transition hover:-translate-y-0.5 hover:shadow-[0_7px_0_#1f4a28] active:translate-y-0.5 active:shadow-[0_2px_0_#1f4a28]"
            >
              {t("contact")}
            </a>
            <a
              href={cvPath}
              download
              className="group inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-semibold text-forest-deep ring-2 ring-forest/70 transition hover:bg-forest/5"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden className="transition group-hover:translate-y-0.5">
                <path d="M9 2v10M4.5 8 9 12.5 13.5 8M3 16h12" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {t("cv")}
            </a>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative -mr-5 ml-8 sm:-mr-8 sm:ml-24 lg:-mr-12 lg:ml-0">
            <span
              aria-hidden
              className="liquid-accent -top-8 right-0 h-56 w-56 bg-leaf/60 sm:h-72 sm:w-72"
            />
            {/* clay blob behind the photo */}
            <svg viewBox="0 0 400 480" className="absolute -left-8 top-10 h-[92%] w-[88%] text-clay/90" aria-hidden>
              <path d="M60 40 C160 -10 330 10 370 120 C410 230 360 420 230 460 C110 495 20 420 12 300 C4 180 -20 80 60 40 Z" fill="currentColor" />
            </svg>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[46%_54%_18px_60%/38%_30%_70%_62%] shadow-[0_30px_60px_-30px_rgba(31,42,34,0.5)]">
              <Image
                src={photos.portrait}
                alt={t("photoAlt")}
                placeholder="blur"
                sizes="(min-width: 1024px) 42vw, 90vw"
                className="h-full w-full object-cover object-[50%_35%]"
              />
            </div>
            <div className="absolute -bottom-6 left-0 flex items-end gap-1 sm:-left-16 lg:-left-24">
              <DrawPath
                d={SCRIBBLES.arrowDownRight}
                viewBox="0 0 120 80"
                className="h-12 w-20 text-clay-deep"
                strokeWidth={2.5}
                delay={0.6}
              />
              <span className="-mb-4 -rotate-3 font-hand text-2xl text-clay-deep">{t("note")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
