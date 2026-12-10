import Image from "next/image";
import { useTranslations } from "next-intl";
import { photos } from "@/lib/photos";
import { DrawPath, GrowReveal, Rise, SCRIBBLES } from "../ui/Motion";

type Fact = { value: string; label: string };
type Dimension = { title: string; text: string };

export default function About() {
  const t = useTranslations("About");
  const paragraphs = t.raw("paragraphs") as string[];
  const facts = t.raw("facts") as Fact[];
  const dimensions = t.raw("dimensions") as Dimension[];

  return (
    <section id="a-propos" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto grid max-w-[90rem] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        <div className="relative order-2 lg:order-1 lg:col-span-5">
          <div className="relative mx-auto max-w-sm -rotate-2 lg:mx-0 lg:mt-24 lg:max-w-none">
            <span
              aria-hidden
              className="liquid-accent -left-10 bottom-0 h-64 w-64 bg-clay/50"
            />
            <div className="bg-paper p-3 pb-14 shadow-[0_24px_50px_-28px_rgba(31,42,34,0.55)] ring-1 ring-ink/5">
              <GrowReveal className="aspect-[3/4] overflow-hidden">
                <Image
                  src={photos.arrosage}
                  alt={t("photoAlt")}
                  placeholder="blur"
                  sizes="(min-width: 1024px) 36vw, 80vw"
                  className="h-full w-full object-cover"
                />
              </GrowReveal>
              <p className="absolute bottom-4 left-5 font-hand text-2xl text-ink/75">{t("note")}</p>
            </div>
            {/* tape */}
            <span aria-hidden className="absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 rotate-3 bg-lime/70" />
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
          <Rise>
            <p className="kicker">{t("kicker")}</p>
          </Rise>
          <Rise delay={0.05}>
            <h2 className="mt-4 text-h2 text-forest-deep">{t("title")}</h2>
          </Rise>
          <div className="mt-8 space-y-5 text-lead text-ink/85">
            {paragraphs.map((p, i) => (
              <Rise as="p" key={i} delay={0.08 * i}>
                {p}
              </Rise>
            ))}
          </div>

          <Rise className="relative mt-10 flex gap-5 rounded-[28px_8px_28px_8px] bg-sand/70 p-6 sm:p-7">
            <svg viewBox="0 0 120 70" className="hidden w-28 shrink-0 sm:block" aria-hidden>
              <path d="M10 56 C30 10 90 4 110 30" stroke="#B5603A" strokeWidth="2.5" strokeDasharray="5 6" fill="none" strokeLinecap="round" />
              <circle cx="10" cy="56" r="5" fill="#2E6B3A" />
              <path d="M104 22 L112 31 L100 34" stroke="#B5603A" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <text x="0" y="70" fontSize="10" fill="#555" fontFamily="inherit">BJ</text>
              <text x="100" y="52" fontSize="10" fill="#555" fontFamily="inherit">FR</text>
            </svg>
            <div>
              <p className="font-serif text-2xl text-forest-deep">{t("mobilityTitle")}</p>
              <p className="mt-2 text-ink/80">{t("mobilityText")}</p>
            </div>
          </Rise>
        </div>
      </div>

      {/* Three positioning dimensions */}
      <div className="mx-auto mt-20 max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <Rise>
          <p className="kicker">{t("dimensionsTitle")}</p>
        </Rise>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {dimensions.map((d, i) => (
            <Rise
              key={d.title}
              delay={i * 0.08}
              className="rounded-[24px_8px_24px_8px] bg-paper p-6 ring-1 ring-ink/10 sm:p-7"
            >
              <span className="font-hand text-2xl text-clay-deep">0{i + 1}</span>
              <h3 className="mt-2 font-serif text-xl leading-snug text-forest-deep">{d.title}</h3>
              <p className="mt-2.5 text-[0.98rem] leading-relaxed text-ink/80">{d.text}</p>
            </Rise>
          ))}
        </div>
      </div>

      {/* Key figures: typographic, no cards */}
      <div className="mx-auto mt-20 max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Rise as="li" key={i} delay={i * 0.08} className={`relative ${i % 2 ? "lg:mt-10" : ""}`}>
              <span className="relative inline-block font-serif text-[clamp(3.5rem,2rem+5vw,6rem)] leading-none text-forest">
                {f.value}
                <DrawPath
                  d={SCRIBBLES.underlineLoose}
                  viewBox="0 0 300 20"
                  className="absolute -bottom-2 left-0 h-3 w-full text-lime"
                  strokeWidth={6}
                  delay={0.15 + i * 0.08}
                />
              </span>
              <p className="mt-4 max-w-[16rem] text-[0.98rem] leading-snug text-ink/75">{f.label}</p>
            </Rise>
          ))}
        </ul>
      </div>
    </section>
  );
}
