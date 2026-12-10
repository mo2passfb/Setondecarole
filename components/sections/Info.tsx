import { useTranslations } from "next-intl";
import { LeafBullet } from "../ui/Illustrations";
import { Rise } from "../ui/Motion";

type Lang = { name: string; level: string };

export default function Info() {
  const t = useTranslations("Info");
  const languages = t.raw("languages") as Lang[];
  const practical = t.raw("practical") as string[];
  const interests = t.raw("interests") as string[];

  return (
    <section aria-labelledby="info-title" className="relative scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <Rise>
          <p className="kicker">{t("kicker")}</p>
        </Rise>
        <Rise delay={0.05}>
          <h2 id="info-title" className="mt-4 text-h2 text-forest-deep">
            {t("title")}
          </h2>
        </Rise>

        <div className="mt-12 grid gap-12 border-t-2 border-dashed border-ink/15 pt-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <Rise className="lg:col-span-4">
            <h3 className="font-serif text-2xl text-forest-deep">{t("languagesTitle")}</h3>
            <dl className="mt-5 divide-y divide-ink/10">
              {languages.map((l) => (
                <div key={l.name} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="font-medium text-ink">{l.name}</dt>
                  <dd className="font-hand text-xl text-clay-deep">{l.level}</dd>
                </div>
              ))}
            </dl>
          </Rise>

          <Rise delay={0.08} className="lg:col-span-3">
            <h3 className="font-serif text-2xl text-forest-deep">{t("practicalTitle")}</h3>
            <ul className="mt-5 space-y-3">
              {practical.map((p) => (
                <li key={p} className="flex items-center gap-3 text-ink/85">
                  <LeafBullet className="size-5 shrink-0 text-leaf" />
                  {p}
                </li>
              ))}
            </ul>
          </Rise>

          <Rise delay={0.1} className="md:col-span-2 lg:col-span-5">
            <h3 className="font-serif text-2xl text-forest-deep">{t("interestsTitle")}</h3>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {interests.map((i, k) => (
                <li
                  key={i}
                  className={`rounded-full px-4 py-2 text-[0.95rem] ${
                    k % 3 === 0 ? "bg-lime/35 text-ink" : k % 3 === 1 ? "bg-sand text-ink" : "text-ink ring-1 ring-ink/20"
                  }`}
                >
                  {i}
                </li>
              ))}
            </ul>
          </Rise>
        </div>
      </div>
    </section>
  );
}
