import { useTranslations } from "next-intl";
import { CONTACT } from "@/lib/photos";
import { DrawPath, Rise, SCRIBBLES } from "../ui/Motion";
import ContactForm from "./ContactForm";

export default function Contact() {
  const t = useTranslations("Contact");

  return (
    <section id="contact" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto grid max-w-[90rem] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        <div className="lg:col-span-5">
          <Rise>
            <p className="kicker">{t("kicker")}</p>
          </Rise>
          <Rise delay={0.05}>
            <h2 className="relative mt-4 inline-block text-[clamp(3rem,2rem+5vw,6.5rem)] leading-none text-forest-deep">
              {t("title")}
              <DrawPath
                d={SCRIBBLES.underline}
                viewBox="0 0 300 20"
                className="absolute -bottom-4 left-0 h-5 w-full text-lime"
                strokeWidth={6}
                delay={0.15}
              />
            </h2>
          </Rise>
          <Rise delay={0.1}>
            <p className="mt-8 max-w-md text-lead text-ink/80">{t("lead")}</p>
          </Rise>

          <Rise delay={0.1} className="mt-10">
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center gap-3 rounded-full bg-[#1E7F4F] px-7 text-lg font-semibold text-white shadow-[0_5px_0_#145c38] transition hover:-translate-y-0.5 hover:shadow-[0_7px_0_#145c38] active:translate-y-0.5 active:shadow-[0_2px_0_#145c38]"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden fill="currentColor">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.6-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
              </svg>
              {t("whatsapp")}
            </a>
          </Rise>

          <Rise delay={0.12}>
            <p className="mt-12 kicker">{t("direct")}</p>
            <dl className="mt-5 space-y-5">
              <div>
                <dt className="text-sm font-medium text-muted">{t("phoneLabel")}</dt>
                <dd className="mt-1 flex flex-col">
                  {CONTACT.phones.map((p) => (
                    <a key={p.href} href={p.href} className="inline-flex min-h-11 items-center font-serif text-2xl text-forest-deep hover:text-forest hover:underline hover:decoration-lime hover:decoration-[3px] hover:underline-offset-4">
                      {p.display}
                    </a>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-muted">{t("emailLabel")}</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="inline-flex min-h-11 items-center break-all font-serif text-xl text-forest-deep hover:text-forest hover:underline hover:decoration-lime hover:decoration-[3px] hover:underline-offset-4 sm:text-2xl"
                  >
                    {CONTACT.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-muted">{t("locationLabel")}</dt>
                <dd className="mt-1 font-serif text-2xl text-forest-deep">{t("location")}</dd>
              </div>
            </dl>
          </Rise>
        </div>

        <div className="lg:col-span-7">
          <Rise delay={0.1}>
            <ContactForm />
          </Rise>
        </div>
      </div>
    </section>
  );
}
