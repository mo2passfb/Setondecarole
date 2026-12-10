import { useTranslations } from "next-intl";
import { Rise } from "../ui/Motion";

export default function Certification() {
  const t = useTranslations("Certification");
  const crops = t.raw("crops") as string[];

  return (
    <section
      id="certification"
      aria-labelledby="spg-title"
      className="relative scroll-mt-20 bg-forest py-20 text-cream sm:py-24"
    >
      <div className="mx-auto grid max-w-[90rem] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-7">
          <Rise>
            <p className="kicker !text-cream/85">{t("kicker")}</p>
          </Rise>
          <Rise delay={0.05}>
            <h2 id="spg-title" className="mt-4 text-h2">
              {t("title")}
            </h2>
          </Rise>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <Rise delay={0.1} className="rounded-2xl bg-cream/10 p-5 ring-1 ring-cream/15">
              <h3 className="font-serif text-xl text-lime">{t("roleTitle")}</h3>
              <p className="mt-2.5 text-[0.98rem] leading-relaxed text-cream/90">
                {t("roleText")}
              </p>
            </Rise>
            <Rise delay={0.08} className="rounded-2xl bg-cream/10 p-5 ring-1 ring-cream/15">
              <h3 className="font-serif text-xl text-lime">{t("coopTitle")}</h3>
              <p className="mt-2.5 text-[0.98rem] leading-relaxed text-cream/90">
                {t("coopText")}
              </p>
            </Rise>
          </div>

          <Rise delay={0.1}>
            <p className="mt-6 max-w-2xl border-l-4 border-lime pl-5 text-cream/90">
              {t("how")}
            </p>
          </Rise>

          <Rise delay={0.12}>
            <p className="mt-5 max-w-2xl rounded-xl bg-forest-deep/60 px-4 py-3 text-sm leading-relaxed text-cream/85 ring-1 ring-cream/15">
              {t("scopeNote")}
            </p>
          </Rise>
        </div>

        <Rise delay={0.1} className="relative lg:col-span-4 lg:col-start-9">
          {/* hand-stamped style mark, drawn in code — not the certificate */}
          <div className="relative mx-auto grid size-40 -rotate-6 place-items-center rounded-full border-[3px] border-dashed border-cream/80 text-center lg:mx-0">
            <div>
              <p className="font-serif text-3xl leading-none">SPG Bio</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-cream/85">
                {t("network")}
              </p>
            </div>
            <span aria-hidden className="absolute -right-1 top-3 size-4 rounded-full bg-renabio" />
          </div>
          <p className="mt-8 kicker !text-cream/85">{t("cropsLabel")}</p>
          <ul className="mt-3 flex flex-wrap gap-2.5">
            {crops.map((c) => (
              <li key={c} className="rounded-full bg-cream px-4 py-2 font-medium text-forest-deep">
                {c}
              </li>
            ))}
          </ul>
        </Rise>
      </div>
    </section>
  );
}
