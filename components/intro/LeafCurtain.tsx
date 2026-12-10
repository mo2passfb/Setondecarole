"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";

const LAYERS = [
  { body: "#B9C73A", leaf: "#C4CF09", leafDark: "#9DAA12", delay: 0 },
  { body: "#448B2F", leaf: "#55A13A", leafDark: "#3A7A28", delay: 0.09 },
  { body: "#2E6B3A", leaf: "#3B7F45", leafDark: "#24572E", delay: 0.18 },
];

/** Real leaf shapes along the top edge (1000-wide box, base on y = 140). */
const LEAVES = Array.from({ length: 15 }, (_, i) => {
  const x = -20 + i * 74 + ((i * 29) % 23);
  const rot = -38 + ((i * 47) % 76);
  const s = 0.8 + ((i * 13) % 7) / 10;
  return { x, rot, s };
});

function Leaf({ x, rot, s, fill, dark }: { x: number; rot: number; s: number; fill: string; dark: string }) {
  return (
    <g transform={`translate(${x} 150) rotate(${rot}) scale(${s} ${s * 1.4})`}>
      <path d="M 0 0 C -40 -30 -36 -96 0 -128 C 36 -96 40 -30 0 0 Z" fill={fill} />
      <path d="M 0 0 C 36 -30 40 -96 0 -128 Z" fill={dark} opacity={0.55} />
      <path d="M 0 -4 L 0 -118" stroke={dark} strokeWidth={3} strokeLinecap="round" />
      {[-30, -56, -82].map((y) => (
        <path key={y} d={`M 0 ${y} Q -12 ${y - 10} -20 ${y - 22} M 0 ${y} Q 12 ${y - 10} 20 ${y - 22}`} stroke={dark} strokeWidth={1.6} fill="none" opacity={0.7} />
      ))}
    </g>
  );
}

/**
 * Three leafy layers sweep up across the screen. `onCovered` fires once the
 * screen is fully hidden (to swap what is behind), `onDone` at the very end.
 */
export default function LeafCurtain({
  onCovered,
  onDone,
}: {
  onCovered: () => void;
  onDone: () => void;
}) {
  useEffect(() => {
    const a = setTimeout(onCovered, 550);
    const b = setTimeout(onDone, 1250);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [onCovered, onDone]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[80] overflow-hidden" aria-hidden>
      {LAYERS.map((l) => (
        <motion.svg
          key={l.body}
          viewBox="0 0 1000 2000"
          preserveAspectRatio="xMidYMin slice"
          className="absolute left-0 top-0 h-[260vh] w-full"
          initial={{ y: "100vh" }}
          animate={{ y: "-262vh" }}
          transition={{ duration: 1.1, delay: l.delay, ease: [0.65, 0, 0.35, 1] }}
        >
          {LEAVES.map((p, i) => (
            <Leaf key={i} {...p} fill={i % 2 ? l.leaf : l.body} dark={l.leafDark} />
          ))}
          <path d="M 0 140 Q 250 110 500 140 T 1000 136 L 1000 2000 L 0 2000 Z" fill={l.body} />
        </motion.svg>
      ))}
    </div>
  );
}
