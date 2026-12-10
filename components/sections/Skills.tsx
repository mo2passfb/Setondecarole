import { useTranslations } from "next-intl";
import { LeafBullet } from "../ui/Illustrations";
import { Rise } from "../ui/Motion";

type Family = { name: string; lead: string; items: string[] };

/* Each family gets its own treatment: soil, leaf, harvest. */
const STYLES = [
  {
    wrap: "bg-cream ring-1 ring-ink/10 lg:mt-0",
    title: "text-forest-deep",
    lead: "text-clay-deep",
    item: "text-ink/85",
    bullet: "text-clay",
    shape: "rounded-[36px_36px_8px_36px]",
  },
  {
    wrap: "bg-forest text-cream lg:mt-20",
    title: "text-cream",
    lead: "text-lime",
    item: "text-cream/90",
    bullet: "text-lime",
    shape: "rounded-[8px_48px_48px_48px]",
  },
  {
    wrap: "bg-sand lg:mt-8",
    title: "text-forest-deep",
    lead: "text-clay-deep",
    item: "text-ink/85",
    bullet: "text-leaf",
    shape: "rounded-[48px_8px_48px_48px]",
  },
];

function FamilyArt({ index }: { index: number }) {
  if (index === 0)
    return (
      <svg viewBox="0 0 120 60" className="h-14 w-28" aria-hidden>
        <path d="M0 40 Q60 30 120 40 L120 60 L0 60 Z" fill="#B5603A" />
        <path d="M0 48 Q60 40 120 48" stroke="#9A4B2B" strokeWidth="4" fill="none" />
        {[24, 60, 96].map((x) => (
          <g key={x}>
            <path d={`M${x} 40 C${x - 1} 30 ${x + 1} 24 ${x} 16`} stroke="#2E6B3A" strokeWidth="2.6" fill="none" strokeLinecap="round" />
            <path d={`M${x} 26 Q${x - 10} 14 ${x - 18} 19 Q${x - 10} 29 ${x} 26 Z`} fill="#448B2F" />
            <path d={`M${x} 22 Q${x + 8} 10 ${x + 17} 13 Q${x + 12} 24 ${x} 22 Z`} fill="#C4CF09" />
          </g>
        ))}
      </svg>
    );
  if (index === 1)
    return (
      <svg viewBox="0 0 120 60" className="h-14 w-28" aria-hidden>
        {[22, 60, 98].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy={i === 1 ? 18 : 24} r="9" fill={i === 1 ? "#C4CF09" : "#F7F2E8"} />
            <path d={`M${x - 15} ${i === 1 ? 54 : 58} Q${x} ${i === 1 ? 24 : 30} ${x + 15} ${i === 1 ? 54 : 58} Z`} fill={i === 1 ? "#C4CF09" : "#F7F2E8"} />
          </g>
        ))}
        <path d="M34 40 Q47 34 50 40 M70 40 Q73 34 86 40" stroke="#F7F2E8" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
    );
  return (
    <svg viewBox="0 0 120 70" className="h-14 w-28" aria-hidden>
      <path d="M30 34 Q32 6 60 6 Q88 6 90 34" stroke="#9A6A2E" strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="60" cy="34" rx="40" ry="9" fill="#7E5424" />
      <circle cx="46" cy="29" r="9" fill="#D8392B" />
      <circle cx="64" cy="27" r="9" fill="#E2502F" />
      <path d="M76 20 C82 26 83 34 80 40 C74 34 72 26 76 20 Z" fill="#7BAE3C" />
      <path d="M20 34 Q60 48 100 34 Q95 62 86 66 L34 66 Q25 62 20 34 Z" fill="#C9964F" />
    </svg>
  );
}

export default function Skills() {
  const t = useTranslations("Skills");
  const families = t.raw("families") as Family[];

  return (
    <section id="competences" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Rise>
              <p className="kicker">{t("kicker")}</p>
            </Rise>
            <Rise delay={0.05}>
              <h2 className="mt-4 text-h2 text-forest-deep">{t("title")}</h2>
            </Rise>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {families.map((f, i) => {
            const s = STYLES[i];
            return (
              <Rise
                key={f.name}
                delay={i * 0.1}
                className={`${s.wrap} ${s.shape} p-7 sm:p-9 ${i === 2 ? "md:col-span-2 lg:col-span-1" : ""}`}
              >
                <FamilyArt index={i} />
                <h3 className={`mt-6 font-serif text-h3 ${s.title}`}>{f.name}</h3>
                <p className={`mt-1 font-hand text-2xl ${s.lead}`}>{f.lead}</p>
                <ul className="mt-6 space-y-3.5">
                  {f.items.map((item) => (
                    <li key={item} className={`flex gap-3 leading-snug ${s.item}`}>
                      <LeafBullet className={`mt-0.5 size-5 shrink-0 ${s.bullet}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Rise>
            );
          })}
        </div>
      </div>
    </section>
  );
}
