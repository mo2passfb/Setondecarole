import type { Metadata, Viewport } from "next";
import { Fraunces, DM_Sans, Caveat } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { photos } from "@/lib/photos";
import { getSiteUrl } from "@/lib/site";
import "../globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["SOFT"],
  display: "swap",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dmsans",
  display: "swap",
});
const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["500", "700"],
  display: "swap",
  preload: false,
});

const CLIENT_NAMESPACES = ["Intro", "Nav", "Journey", "Experience", "Harvests", "Contact", "Proofs"];

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#2E6B3A",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return {
    metadataBase: new URL("https://setondecarole.netlify.app"),
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `/${locale}`,
      languages: { fr: "/fr", en: "/en" },
    },
    openGraph: {
      type: "profile",
      title: t("title"),
      description: t("description"),
      url: new URL(`/${locale}`, "https://setondecarole.netlify.app"),
      siteName: "Setonde Carole F. ALIMAGNIDOKPO",
      locale: locale === "fr" ? "fr_FR" : "en_GB",
      alternateLocale: locale === "fr" ? ["en_GB"] : ["fr_FR"],
      images: [
        {
          url: "https://setondecarole.netlify.app/images/carole-arrosage.jpg",
          width: photos.arrosage.width,
          height: photos.arrosage.height,
          alt: t("ogAlt"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: ["https://setondecarole.netlify.app/images/carole-arrosage.jpg"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  // Only the namespaces used by client components are sent to the browser.
  const all = await getMessages();
  const clientMessages = Object.fromEntries(
    CLIENT_NAMESPACES.map((ns) => [ns, all[ns]]),
  );

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${fraunces.variable} ${dmSans.variable} ${caveat.variable} antialiased`}
    >
      <body className="grain">
        {/* Opening animation is skipped on repeat visits (see SEEN_KEY in Intro.tsx).
            A hidden copy of the page must stay in the layout for hydration, so the
            inline script hides it until the client picks it up: no flash, and no
            accessibility tree with a duplicate header in the meantime. */}
        <style>{`html[data-intro-pending] body { visibility: hidden }`}</style>
        {/* Lets CSS hide scroll-reveal content only when JS will reveal it */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('intro-seen')==='1'&&!new URLSearchParams(location.search).has('introAt')){document.documentElement.dataset.introPending=''}}catch(e){}" +
              "document.documentElement.classList.add('js')",
          }}
        />
        <NextIntlClientProvider messages={clientMessages}>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
