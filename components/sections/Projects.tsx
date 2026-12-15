import { useTranslations } from "next-intl";
import { EvidenceButton } from "../ui/ProofGallery";
import { PROOFS } from "@/lib/proofs";
import { DripLine } from "../ui/Illustrations";
import { Rise } from "../ui/Motion";

export default function Projects() {
  const t = useTranslations("Projects");
  const hortiPoints = t.raw("horti.points") as string[];
  const countries = t.raw("climate.countries") as string[];

  return (
    <section id="projets" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <Rise>
          <p className="kicker">{t("kicker")}</p>
        </Rise>
        <Rise delay={0.05}>
          <h2 className="mt-4 max-w-4xl text-h2 text-forest-deep">{t("title")}</h2>
        </Rise>

        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Horti Benin — a technical block with the drip line */}
          <Rise className="relative overflow-hidden rounded-[40px_8px_40px_40px] bg-ink p-7 text-cream sm:p-10 lg:col-span-7">
            <p className="inline-flex rounded-full bg-cream/10 px-3 py-1 text-sm font-medium text-lime">
              {t("horti.tag")}
            </p>
            <h3 className="mt-5 font-serif text-[clamp(2.4rem,1.6rem+3vw,4rem)] leading-none">
              {t("horti.title")}
            </h3>
            <ol className="mt-8 space-y-5">
              {hortiPoints.map((p, i) => (
                <li key={p} className="flex gap-5">
                  <span className="font-serif text-3xl leading-none text-lime/90">{i + 1}</span>
                  <span className="pt-1 text-lg leading-snug text-cream/90">{p}</span>
                </li>
              ))}
            </ol>
            <div className="relative mt-10">
              <DripLine className="w-full max-w-md" />
              <p className="absolute -top-2 right-0 rotate-[-4deg] font-hand text-2xl text-sky sm:right-10">
                {t("horti.note")}
              </p>
            </div>
            <div className="mt-6">
              <EvidenceButton proofId="hortiBenin" count={PROOFS.hortiBenin.media.length} />
            </div>
          </Rise>

          {/* Climate gardens — four countries around one garden */}
          <Rise delay={0.1} className="relative flex flex-col rounded-[8px_40px_40px_40px] bg-sand p-7 sm:p-10 lg:col-span-5">
            <p className="inline-flex self-start rounded-full bg-forest/10 px-3 py-1 text-sm font-medium text-forest-deep">
              {t("climate.tag")}
            </p>
            <h3 className="mt-5 font-serif text-h3 text-forest-deep">{t("climate.title")}</h3>
            <p className="mt-4 text-lg leading-relaxed text-ink/80">{t("climate.text")}</p>

            <div className="relative mt-8 flex-1">
              <svg viewBox="0 0 320 220" className="mx-auto w-full max-w-sm" aria-hidden>
                {/* garden in the middle */}
                <circle cx="160" cy="112" r="46" fill="#F7F2E8" />
                <path d="M126 130 Q160 120 194 130 L194 140 Q160 132 126 140 Z" fill="#B5603A" />
                {[140, 160, 180].map((x) => (
                  <g key={x}>
                    <path d={`M${x} 130 C${x - 1} 118 ${x + 1} 110 ${x} 100`} stroke="#2E6B3A" strokeWidth="2.6" fill="none" strokeLinecap="round" />
                    <path d={`M${x} 114 Q${x - 9} 102 ${x - 15} 107 Q${x - 8} 116 ${x} 114 Z`} fill="#448B2F" />
                    <path d={`M${x} 108 Q${x + 8} 96 ${x + 14} 100 Q${x + 9} 110 ${x} 108 Z`} fill="#C4CF09" />
                  </g>
                ))}
                <circle cx="182" cy="84" r="10" fill="#F2C94C" />
                {/* links to partners */}
                {[
                  [42, 36],
                  [278, 36],
                  [42, 192],
                  [278, 192],
                ].map(([x, y], i) => (
                  <path key={i} d={`M${x} ${y} Q${(x + 160) / 2} ${i < 2 ? 40 : 190} 160 112`} stroke="#B5603A" strokeWidth="2" strokeDasharray="4 6" fill="none" strokeLinecap="round" opacity=".7" />
                ))}
              </svg>
              <ul className="absolute inset-0 grid grid-cols-2 grid-rows-2 text-sm font-semibold text-forest-deep sm:text-base">
                {countries.map((c, i) => (
                  <li
                    key={c}
                    className={`flex ${i % 2 ? "justify-end" : "justify-start"} ${i < 2 ? "items-start" : "items-end"}`}
                  >
                    <span className={`rounded-full px-3 py-1.5 ${c === "Bénin" || c === "Benin" ? "bg-forest text-cream" : "bg-cream"}`}>
                      {c}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Rise>

          {/* Delta Mono — one big figure */}
          <Rise className="relative grid items-center gap-6 overflow-hidden rounded-[40px] bg-clay-deep p-7 text-cream sm:p-10 md:grid-cols-[auto_1fr] md:gap-12 lg:col-span-12 lg:px-14">
            <div className="flex items-end gap-4">
              <span className="font-serif text-[clamp(6rem,4rem+9vw,12rem)] leading-[0.8] tracking-tight">
                {t("delta.stat")}
              </span>
              <span className="max-w-[11rem] pb-3 font-hand text-2xl leading-tight text-cream/90">
                {t("delta.statLabel")}
              </span>
            </div>
            <div className="md:border-l-2 md:border-dashed md:border-cream/40 md:pl-12">
              <p className="inline-flex rounded-full bg-cream/15 px-3 py-1 text-sm font-medium">{t("delta.tag")}</p>
              <h3 className="mt-4 font-serif text-h3">{t("delta.title")}</h3>
              <p className="mt-3 max-w-2xl text-lg leading-relaxed text-cream/90">{t("delta.text")}</p>
              <div className="mt-6">
                <EvidenceButton proofId="deltaMono" count={PROOFS.deltaMono.media.length} />
              </div>
            </div>
            <svg viewBox="0 0 200 60" className="pointer-events-none absolute -bottom-2 right-6 hidden h-16 w-52 lg:block" aria-hidden>
              <path d="M0 40 Q100 28 200 40 L200 60 L0 60 Z" fill="#6E3420" />
              {[30, 80, 130, 175].map((x) => (
                <g key={x}>
                  <path d={`M${x} 40 C${x - 1} 30 ${x + 1} 24 ${x} 16`} stroke="#F7F2E8" strokeWidth="2.4" fill="none" strokeLinecap="round" />
                  <path d={`M${x} 26 Q${x - 9} 14 ${x - 16} 19 Q${x - 9} 28 ${x} 26 Z`} fill="#C4CF09" />
                </g>
              ))}
            </svg>
          </Rise>
        </div>
      </div>
    </section>
  );
}
