import { useLocale, useTranslations } from "next-intl";
import { getCvPath } from "@/lib/photos";
import { Rise } from "../ui/Motion";

export default function CvBlock() {
  const t = useTranslations("Cv");
  const hero = useTranslations("Hero");
  const locale = useLocale();
  const cvPath = getCvPath(locale);
  const sections = t.raw("previewSections") as string[];

  return (
    <section id="cv" aria-labelledby="cv-title" className="relative scroll-mt-20 overflow-hidden bg-sand/60 py-24 sm:py-28">
      <div className="mx-auto grid max-w-[90rem] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        {/* Stylised preview of the PDF, drawn in HTML */}
        <Rise className="relative lg:col-span-5">
          <figure aria-label={t("previewLabel")} className="relative mx-auto w-full max-w-sm">
            <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-3 rotate-3 rounded-md bg-paper/70 ring-1 ring-ink/10" />
            <div className="relative -rotate-2 overflow-hidden rounded-md bg-paper shadow-[0_30px_50px_-30px_rgba(31,42,34,0.6)] ring-1 ring-ink/10">
              <div className="bg-forest px-6 py-6 text-cream">
                <p className="font-serif text-2xl leading-tight">Setonde Carole F. Alimagnidokpo</p>
                <p className="mt-1 text-sm text-cream/85">{t("previewRole")}</p>
              </div>
              <div className="space-y-5 px-6 py-6" aria-hidden>
                {sections.map((s, i) => (
                  <div key={s}>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-forest">{s}</p>
                    <div className="mt-2 space-y-1.5">
                      <div className="h-1.5 w-full rounded bg-ink/10" />
                      <div className={`h-1.5 rounded bg-ink/10 ${i % 2 ? "w-4/5" : "w-11/12"}`} />
                      {i < 2 && <div className="h-1.5 w-3/5 rounded bg-ink/10" />}
                    </div>
                  </div>
                ))}
                <div className="flex gap-1.5 pt-1">
                  <span className="h-2 w-10 rounded-full bg-lime" />
                  <span className="h-2 w-6 rounded-full bg-leaf" />
                  <span className="h-2 w-4 rounded-full bg-renabio" />
                </div>
              </div>
            </div>
          </figure>
        </Rise>

        <div className="lg:col-span-6 lg:col-start-7">
          <Rise>
            <p className="kicker">{t("kicker")}</p>
          </Rise>
          <Rise delay={0.05}>
            <h2 id="cv-title" className="mt-4 text-h2 text-forest-deep">
              {t("title")}
            </h2>
          </Rise>
          <Rise delay={0.1}>
            <p className="mt-5 max-w-lg text-lead text-ink/80">{t("text")}</p>
          </Rise>
          <Rise delay={0.1}>
            <a
              href={cvPath}
              download
              className="group mt-9 inline-flex min-h-14 items-center gap-3 rounded-full bg-forest px-8 text-lg font-semibold text-cream shadow-[0_5px_0_#1f4a28] transition hover:-translate-y-0.5 hover:shadow-[0_7px_0_#1f4a28] active:translate-y-0.5 active:shadow-[0_2px_0_#1f4a28]"
              aria-label={`${t("button")} — ${hero("nameFirst")} ${hero("nameLast")}`}
            >
              <svg width="20" height="20" viewBox="0 0 18 18" aria-hidden className="transition group-hover:translate-y-0.5">
                <path d="M9 2v10M4.5 8 9 12.5 13.5 8M3 16h12" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {t("button")}
            </a>
          </Rise>
        </div>
      </div>
    </section>
  );
}
