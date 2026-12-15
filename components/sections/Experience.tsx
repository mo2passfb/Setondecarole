"use client";

import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import { EvidenceButton } from "../ui/ProofGallery";
import { PROOFS, type ProofId } from "@/lib/proofs";

type Item = { role: string; org: string; period: string; place: string; tasks: string[]; proofId?: ProofId };

function LeafNode({ side }: { side: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 60 40"
      className={`h-10 w-14 ${side === "left" ? "-scale-x-100" : ""}`}
      aria-hidden
    >
      <path d="M2 20 Q22 -4 58 10 Q34 38 2 20 Z" fill="#448B2F" />
      <path d="M4 20 Q28 14 52 11" stroke="#2E6B3A" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Each line of an entry rises in gently, one after another. */
const part = () => ({
  hidden: { opacity: 0, y: 14 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
});

export default function Experience() {
  const t = useTranslations("Experience");
  const items = t.raw("items") as Item[];
  const ref = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const grow = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  return (
    <section id="parcours" className="relative scroll-mt-20 overflow-hidden bg-forest-deep py-24 text-cream sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <p className="kicker !text-lime">{t("kicker")}</p>
        <h2 className="mt-4 max-w-3xl text-h2 text-cream">{t("title")}</h2>

        <ol ref={ref} className="relative mt-16 lg:mt-24">
          {/* The stem, growing with scroll */}
          <div aria-hidden className="absolute bottom-0 left-[18px] top-0 w-1.5 rounded-full bg-cream/10 lg:left-1/2 lg:-translate-x-1/2" />
          <motion.div
            aria-hidden
            className="absolute bottom-0 left-[18px] top-0 w-1.5 origin-top rounded-full bg-leaf lg:left-1/2 lg:-translate-x-1/2"
            style={{ scaleY: reduced ? 1 : grow }}
          />

          {items.map((item, i) => {
            const right = i % 2 === 0;
            const proofCount = item.proofId ? PROOFS[item.proofId].media.length : 0;
            return (
              <li key={item.role} className="relative grid pb-16 pl-14 last:pb-0 lg:grid-cols-2 lg:gap-24 lg:pl-0 lg:pb-24">
                {/* leaf on the stem */}
                <div
                  className={`absolute top-1 left-[21px] lg:left-1/2 ${right ? "" : "lg:-translate-x-full"} -translate-x-0.5`}
                >
                  <motion.div
                    initial={reduced ? false : { opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    style={{ originX: right ? 0 : 1, originY: 0.5 }}
                  >
                    <LeafNode side={right ? "right" : "left"} />
                  </motion.div>
                </div>

                <motion.div
                  className={right ? "lg:col-start-2" : "lg:col-start-1 lg:text-right"}
                  initial={reduced ? false : "hidden"}
                  whileInView="shown"
                  viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                  variants={{
                    hidden: {},
                    shown: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
                  }}
                >
                  <motion.p variants={part()} className="font-hand text-2xl text-lime">
                    {item.period} · {item.place}
                  </motion.p>
                  <motion.h3 variants={part()} className="mt-2 font-serif text-h3 text-cream">
                    {item.role}
                  </motion.h3>
                  <motion.p variants={part()} className="mt-1 text-lg font-medium text-cream/75">
                    {item.org}
                  </motion.p>
                  <ul className={`mt-6 space-y-2.5 text-cream/85 ${right ? "" : "lg:ml-auto"} max-w-lg`}>
                    {item.tasks.map((task) => (
                      <motion.li
                        key={task}
                        variants={part()}
                        className={`flex gap-3 ${right ? "" : "lg:flex-row-reverse"}`}
                      >
                        <span aria-hidden className="mt-2.5 h-1.5 w-3 shrink-0 rounded-full bg-lime/80" />
                        <span>{task}</span>
                      </motion.li>
                    ))}
                  </ul>
                  {item.proofId && proofCount > 0 && (
                    <motion.div variants={part()} className={`mt-6 ${right ? "" : "lg:text-right"}`}>
                      <EvidenceButton proofId={item.proofId} count={proofCount} />
                    </motion.div>
                  )}
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
