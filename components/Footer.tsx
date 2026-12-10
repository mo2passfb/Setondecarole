import { useLocale, useTranslations } from "next-intl";
import { CONTACT, getCvPath } from "@/lib/photos";
import { SOCIALS } from "@/lib/site";
import {
  FurrowDivider,
  LinkedInIcon,
  SproutMark,
  TikTokIcon,
  WhatsAppIcon,
} from "./ui/Illustrations";

export default function Footer() {
  const t = useTranslations("Footer");
  const nav = useTranslations("Nav");
  const locale = useLocale();
  const cvPath = getCvPath(locale);

  return (
    <footer className="relative mt-10 text-cream">
      <FurrowDivider className="block h-16 w-full sm:h-20" />
      <div className="bg-[#8F4527]">
        <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-14 sm:px-8 md:grid-cols-3 lg:px-12">
          <div>
            <div className="flex items-center gap-3">
              <SproutMark className="size-10 rounded-xl bg-cream p-1" />
              <p className="font-serif text-2xl leading-tight">Carole Alimagnidokpo</p>
            </div>
            <p className="mt-3 text-cream/85">{t("tagline")}</p>
            <p className="mt-2 font-hand text-xl text-lime">{t("signature")}</p>
            <p className="mt-1 text-sm text-cream/80">{t("made")}</p>
          </div>

          <nav aria-label={nav("mainNav")}>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
              {(
                [
                  ["about", "#a-propos"],
                  ["ferme", "#ferme-noudedji"],
                  ["journey", "#semis-recolte"],
                  ["skills", "#competences"],
                  ["experience", "#parcours"],
                  ["projects", "#projets"],
                  ["harvests", "#recoltes"],
                ] as const
              ).map(([k, href]) => (
                <li key={k}>
                  <a href={href} className="inline-flex min-h-11 items-center text-cream/90 hover:text-lime">
                    {nav(k)}
                  </a>
                </li>
              ))}
              <li>
                <a href={cvPath} download className="inline-flex min-h-11 items-center text-cream/90 hover:text-lime">
                  {nav("cv")} (PDF)
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="kicker !text-lime">{t("followTitle")}</p>
            <ul className="mt-4 flex items-center gap-3">
              {SOCIALS.tiktok && (
                <li>
                  <a
                    href={SOCIALS.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    title="TikTok"
                    className="group relative grid size-12 place-items-center rounded-2xl bg-/10 text-forest-deep ring-1 ring-cream/25 transition duration-300 hover:-translate-y-0.5 hover:bg-[#000000] hover:text-white-600 hover:ring-forest/60"
                  >
                    
                    <TikTokIcon className="relative size-5" />
                  </a>
                </li>
              )}
              {SOCIALS.linkedin && (
                <li>
                  <a
                    href={SOCIALS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                    className="group relative grid size-12 place-items-center rounded-2xl bg-/10 text-forest-deep ring-1 ring-cream/25 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-600 hover:text-white "
                  >
                  <LinkedInIcon className="relative size-5" />
                  </a>
                </li>
              )}
              {SOCIALS.whatsapp && (
                <li>
                  <a
                    href={SOCIALS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    title={`WhatsApp — ${CONTACT.phones[0].display}`}
                    className="group relative grid size-12 place-items-center rounded-2xl bg-/10 text-forest-deep ring-1 ring-cream/25 transition duration-300 hover:-translate-y-0.5 hover:bg-green-600 hover:text-white"
                  >
                  <WhatsAppIcon className="relative size-5" />
                  </a>
                </li>
              )}
            </ul>
            <a
              href={`mailto:${CONTACT.email}`}
              className="mt-6 inline-flex min-h-11 items-center text-sm text-cream/85 underline decoration-cream/30 underline-offset-4 hover:text-lime hover:decoration-lime"
            >
              {CONTACT.email}
            </a>
          </div>
        </div>
        <div className="mx-auto flex max-w-[90rem] flex-col items-start justify-between gap-3 border-t border-cream/20 px-5 py-6 text-sm text-cream/80 sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
            <p>{t("rights")}</p>
             <span aria-hidden className="hidden text-cream/40 sm:inline"></span>
            <p className="font-medium text-white/90">{t("credit")}</p>
          </div>
          <a href="#top" className="inline-flex min-h-11 items-center gap-2 hover:text-lime">
            {t("backToTop")}
            <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden>
              <path d="M7 15V2M2 7l5-5 5 5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
