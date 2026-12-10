import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import Intro from "@/components/intro/Intro";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import FermeNoudedji from "@/components/sections/FermeNoudedji";
import Journey from "@/components/sections/Journey";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Certification from "@/components/sections/Certification";
import Harvests from "@/components/sections/Harvests";
import Info from "@/components/sections/Info";
import CvBlock from "@/components/sections/CvBlock";
import Contact from "@/components/sections/Contact";
import { FurrowDivider } from "@/components/ui/Illustrations";
import RevealObserver from "@/components/ui/RevealObserver";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Intro />
      <div id="site">
        <Suspense>
          <Header />
        </Suspense>
        <main id="main" tabIndex={-1} className="outline-none">
          <Suspense>
            <Hero />
          </Suspense>
          <Suspense>
            <About />
          </Suspense>
          <Suspense>
            <FermeNoudedji />
          </Suspense>
          <FurrowDivider className="block h-12 w-full sm:h-16" />
          <Suspense>
            <Journey />
          </Suspense>
          <Suspense>
            <Skills />
          </Suspense>
          <Suspense>
            <Experience />
          </Suspense>
          <Suspense>
            <Projects />
          </Suspense>
          <Suspense>
            <Certification />
          </Suspense>
          <Suspense>
            <Harvests />
          </Suspense>
          <Suspense>
            <Info />
          </Suspense>
          <Suspense>
            <CvBlock />
          </Suspense>
          <Suspense>
            <Contact />
          </Suspense>
        </main>
        <Suspense>
          <Footer />
        </Suspense>
      </div>
      <RevealObserver />
    </>
  );
}
