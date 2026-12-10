"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { MG } from "./MG";
import { WateringCan, handWorld, spoutWorld } from "./Farmer";
import {
  BASKET_X,
  GROUND_Y,
  PLANT_X,
  clamp01,
  fall,
  interp,
  lerpPath,
  organic,
  progress,
  settle,
} from "./timeline";

/* ------------------------------------------------------------------ */
/* Seed hole, falling seed, closing soil                               */
/* ------------------------------------------------------------------ */

export function SeedAndSoil({ t }: { t: MotionValue<number> }) {
  // From the pinched fingers to the bottom of the furrow, with one bounce.
  const seed = useTransform(t, (v) => {
    const { x: x0, y: y0 } = handWorld(1.22);
    const x = interp(v, [1.22, 1.55], [x0, PLANT_X], organic);
    let y: number;
    if (v < 1.22) y = y0;
    else if (v < 1.5) y = y0 + (GROUND_Y - 2 - y0) * fall(progress(v, 1.22, 1.5));
    else if (v < 1.62) y = GROUND_Y - 2 - Math.sin(progress(v, 1.5, 1.62) * Math.PI) * 9;
    else if (v < 1.7) y = GROUND_Y - 2 - Math.sin(progress(v, 1.62, 1.7) * Math.PI) * 3;
    else y = GROUND_Y - 2;
    return `translate(${x.toFixed(2)} ${y.toFixed(2)})`;
  });
  const seedOpacity = useTransform(t, (v) => (v >= 1.22 && v < 2.05 ? 1 : 0));
  const mound = useTransform(t, (v) => {
    const s = interp(v, [1.72, 2.1], [0, 1], settle);
    return `translate(${PLANT_X} ${GROUND_Y}) scale(${s.toFixed(3)} ${Math.min(1, s).toFixed(3)})`;
  });
  const hole = useTransform(t, (v) => progress(v, 0.7, 0.95) * (1 - progress(v, 1.8, 2.1)));

  return (
    <g>
      <motion.ellipse
        cx={PLANT_X}
        cy={GROUND_Y}
        rx={13}
        ry={4.5}
        fill="#5E2814"
        style={{ opacity: hole }}
      />
      <motion.g style={{ opacity: seedOpacity }}>
        <MG transform={seed}>
          <ellipse rx={4} ry={5.5} fill="#7A5230" />
        </MG>
      </motion.g>
      <MG transform={mound}>
        <path d="M -18 2 Q -10 -9 0 -9 Q 10 -9 18 2 Z" fill="#A65230" />
        <path d="M -9 -4 Q 0 -8 8 -4" stroke="#C87850" strokeWidth={2} fill="none" />
      </MG>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Water drops                                                         */
/* ------------------------------------------------------------------ */

const DROPS = 8;
function dropPath(x: number, y: number, s: number) {
  return `M ${x} ${y - 7 * s} Q ${x + 4 * s} ${y} ${x} ${y + 3 * s} Q ${x - 4 * s} ${y} ${x} ${y - 7 * s} Z`;
}

export function Drops({ t }: { t: MotionValue<number> }) {
  const d = useTransform(t, (v) => {
    if (v < 3.3 || v > 4.75) return "M 0 0";
    const parts: string[] = [];
    const spout = spoutWorld(v);
    const fallH = GROUND_Y - spout.y;
    for (let i = 0; i < DROPS; i++) {
      const period = 0.42;
      const local = v - 3.3 - (i / DROPS) * period;
      if (local < 0) continue;
      if (v - (local % period) > 4.4) continue; // stop pouring
      const p = (local % period) / period;
      const jitter = ((i * 37) % 13) - 6;
      const x = spout.x + 2 + jitter * (0.4 + p) + p * 6;
      const y = spout.y + fallH * p * p;
      parts.push(dropPath(x, y, 1.1));
    }
    return parts.length ? parts.join(" ") : "M 0 0";
  });
  // Tiny splashes where the water lands
  const splash = useTransform(t, (v) => {
    if (v < 3.55 || v > 4.75) return "M 0 0";
    const k = ((v * 7) % 1) * 1;
    const r = 4 + k * 10;
    const x = spoutWorld(4).x + 6;
    return `M ${x - r} ${GROUND_Y - 1} Q ${x - r * 0.6} ${GROUND_Y - 6 - k * 4} ${x - r * 0.3} ${GROUND_Y - 1} M ${x + r * 0.3} ${GROUND_Y - 1} Q ${x + r * 0.6} ${GROUND_Y - 6 - k * 4} ${x + r} ${GROUND_Y - 1}`;
  });
  return (
    <g>
      <motion.path d={d} fill="#5FB2E0" />
      <motion.path d={splash} stroke="#8FCBEB" strokeWidth={2} fill="none" strokeLinecap="round" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* The watering can, once set down                                      */
/* ------------------------------------------------------------------ */

const HAND_DOWN = handWorld(5.05);

export function GroundCan({ t }: { t: MotionValue<number> }) {
  // Same spot as the hanging can at the end of step 2, then it settles.
  const tr = useTransform(t, (v) => {
    const k = interp(v, [5.05, 5.3, 5.38, 5.45], [0, 1, 0.93, 1], organic);
    const y = HAND_DOWN.y + (GROUND_Y - 52 - HAND_DOWN.y) * k;
    const x = HAND_DOWN.x + 58 * Math.min(1, k);
    return `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(6 * (1 - Math.min(1, k))).toFixed(2)})`;
  });
  const op = useTransform(t, (v) => (v >= 5.05 ? 1 : 0));
  return (
    <motion.g style={{ opacity: op }}>
      <MG transform={tr}>
        <WateringCan />
      </MG>
    </motion.g>
  );
}

/* ------------------------------------------------------------------ */
/* The plant                                                           */
/* ------------------------------------------------------------------ */

const STEM = "M 0 0 C -4 -40 8 -96 0 -152";
const LEAF_FOLDED = "M 0 0 Q 6 -5 10 -4 Q 7 1 0 0 Z";
const LEAF_OPEN = "M 0 0 Q 18 -26 48 -14 Q 26 8 0 0 Z";
const HALF_FOLDED = "M 0 0 Q 6 -5 10 -4 Q 5 -2 0 0 Z";
const HALF_OPEN = "M 0 0 Q 18 -26 48 -14 Q 24 -10 0 0 Z";
const VEIN_FOLDED = "M 0 0 L 7 -2";
const VEIN_OPEN = "M 0 0 Q 22 -10 42 -12";

const LEAVES = [
  { y: -40, side: 1, rot: -8, size: 0.95 },
  { y: -58, side: -1, rot: -4, size: 1 },
  { y: -80, side: 1, rot: -16, size: 0.9 },
  { y: -98, side: -1, rot: -12, size: 0.85 },
  { y: -120, side: 1, rot: -24, size: 0.72 },
  { y: -136, side: -1, rot: -22, size: 0.62 },
];

/** Stem x offset at a given height (approximation of the Bézier). */
function stemX(y: number) {
  const k = -y / 152;
  return Math.sin(k * Math.PI) * 3;
}

function Leaf({
  t,
  index,
}: {
  t: MotionValue<number>;
  index: number;
}) {
  const leaf = LEAVES[index];
  const start = 5.75 + index * 0.2;
  const d = useTransform(t, (v) =>
    lerpPath(LEAF_FOLDED, LEAF_OPEN, clamp01((v - start) / 0.55)),
  );
  const half = useTransform(t, (v) =>
    lerpPath(HALF_FOLDED, HALF_OPEN, clamp01((v - start) / 0.55)),
  );
  const vein = useTransform(t, (v) =>
    lerpPath(VEIN_FOLDED, VEIN_OPEN, clamp01((v - start) / 0.55)),
  );
  const tr = useTransform(t, (v) => {
    const s = interp(v, [start, start + 0.45], [0, leaf.size], settle);
    const unfold = interp(v, [start, start + 0.6], [-50, 0], organic);
    return `translate(${stemX(leaf.y).toFixed(2)} ${leaf.y}) scale(${(leaf.side * s).toFixed(3)} ${s.toFixed(3)}) rotate(${(leaf.rot + unfold).toFixed(2)})`;
  });
  return (
    <MG transform={tr}>
      <motion.path d={d} fill={index % 2 ? "#4F9A36" : "#5CAA3F"} />
      <motion.path d={half} fill={index % 2 ? "#3E7F2B" : "#478F32"} />
      <motion.path d={vein} stroke="#9CCB6B" strokeWidth={1.3} fill="none" strokeLinecap="round" opacity={0.8} />
    </MG>
  );
}

export function Plant({
  t,
  idle: time,
  still,
}: {
  t: MotionValue<number>;
  idle: MotionValue<number>;
  still: boolean;
}) {
  const stem = useTransform(t, (v) => interp(v, [5.05, 6.5], [0, 1], organic));
  const stemOpacity = useTransform(t, (v) => (v > 5.05 ? 1 : 0));
  const body = useTransform([t, time], ([v, ms]: number[]) => {
    const grow = interp(v, [5.05, 6.8], [0.55, 1], organic);
    const sway = still || v < 6 ? 0 : Math.sin(ms / 900) * 2.2;
    return `translate(${PLANT_X} ${GROUND_Y - 4}) rotate(${sway.toFixed(2)}) scale(${grow.toFixed(3)})`;
  });
  const coty = useTransform(t, (v) => {
    const s = interp(v, [5.2, 5.6], [0, 1], settle);
    return `translate(0 -16) scale(${s.toFixed(3)})`;
  });

  return (
    <MG transform={body}>
      <motion.path
        d={STEM}
        stroke="#2E6B3A"
        strokeWidth={6}
        strokeLinecap="round"
        fill="none"
        style={{ pathLength: stem, opacity: stemOpacity }}
      />
      <MG transform={coty}>
        <path d="M 0 0 Q -14 -14 -24 -6 Q -12 4 0 0 Z" fill="#7CC04F" />
        <path d="M 0 0 Q 14 -14 24 -6 Q 12 4 0 0 Z" fill="#6DB244" />
      </MG>
      {LEAVES.map((_, i) => (
        <Leaf key={i} t={t} index={i} />
      ))}
    </MG>
  );
}

/* ------------------------------------------------------------------ */
/* Vegetables: they ripen on the plant, then fly to the basket          */
/* ------------------------------------------------------------------ */

type Veg = {
  kind: "tomato" | "okra";
  x: number;
  y: number;
  rot: number;
  launch: number;
  bx: number;
  by: number;
};

const VEG: Veg[] = [
  { kind: "tomato", x: -30, y: -66, rot: 0, launch: 8.3, bx: -20, by: -50 },
  { kind: "okra", x: 32, y: -54, rot: 18, launch: 8.55, bx: 14, by: -52 },
  { kind: "tomato", x: 34, y: -98, rot: 0, launch: 8.8, bx: 6, by: -56 },
  { kind: "okra", x: -32, y: -104, rot: -20, launch: 9.05, bx: -6, by: -54 },
  { kind: "tomato", x: -6, y: -138, rot: 0, launch: 9.3, bx: 24, by: -52 },
];
const FLIGHT = 0.55;

function Vegetable({ t, veg, index }: { t: MotionValue<number>; veg: Veg; index: number }) {
  const tr = useTransform(t, (v) => {
    const sx = PLANT_X + veg.x;
    const sy = GROUND_Y + veg.y;
    const ex = BASKET_X + veg.bx;
    const ey = GROUND_Y + veg.by;
    const p = clamp01((v - veg.launch) / FLIGHT);
    const grow = interp(v, [7.5 + index * 0.1, 7.95 + index * 0.1], [0, 1], settle);
    if (p <= 0) {
      return `translate(${sx} ${sy}) rotate(${veg.rot}) scale(${grow.toFixed(3)})`;
    }
    const e = organic(p);
    const x = sx + (ex - sx) * e;
    const peak = 170 + index * 12;
    const y = sy + (ey - sy) * e - 4 * peak * e * (1 - e);
    const spin = veg.rot + e * (veg.kind === "okra" ? 300 : 200) * (index % 2 ? -1 : 1);
    const finalRot = veg.kind === "okra" ? 80 + index * 10 : 0;
    const r = p >= 1 ? finalRot : spin;
    return `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(1)})`;
  });
  return (
    <MG transform={tr}>
      {veg.kind === "tomato" ? (
        <g>
          <circle r={11} fill="#D8392B" />
          <path d="M 11 0 A 11 11 0 0 1 -6 9.2 Q 6 6 11 0 Z" fill="#B02A20" />
          <path d="M -6 -9 Q 0 -11 4 -9" stroke="#C3301F" strokeWidth={1} fill="none" />
          <ellipse cx={-4} cy={-4} rx={3} ry={2} fill="#F7A08E" transform="rotate(-35 -4 -4)" />
          <path
            d="M 0 -11 L -5 -15 L -1 -12 L 0 -17 L 1 -12 L 5 -15 Z"
            fill="#2E6B3A"
          />
        </g>
      ) : (
        <g>
          <path d="M 0 -4 C 6 4 6 22 0 32 C -6 22 -6 4 0 -4 Z" fill="#7BAE3C" />
          <path d="M 2 0 C 5 8 4 20 0 30 C 3 20 3 8 2 0 Z" fill="#5E8F2B" />
          <path d="M -2 0 L -1 26" stroke="#9AC85A" strokeWidth={1.2} />
          <path d="M -3 -4 L 3 -4 L 1 -9 L -1 -9 Z" fill="#4E7D26" />
        </g>
      )}
    </MG>
  );
}

export function Vegetables({ t }: { t: MotionValue<number> }) {
  return (
    <g>
      {VEG.map((veg, i) => (
        <Vegetable key={i} t={t} veg={veg} index={i} />
      ))}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Woven basket (back and front, so vegetables sit inside)             */
/* ------------------------------------------------------------------ */

function basketBounce(v: number) {
  let s = 0;
  for (const veg of VEG) {
    const land = veg.launch + FLIGHT;
    const k = (v - land) / 0.3;
    if (k > 0 && k < 1) s += Math.sin(k * Math.PI) * (1 - k) * 0.08;
  }
  return s;
}

export function BasketBack({ t }: { t: MotionValue<number> }) {
  const tr = useTransform(t, (v) => {
    const b = basketBounce(v);
    return `translate(${BASKET_X} ${GROUND_Y}) scale(${(1 + b * 0.6).toFixed(3)} ${(1 - b).toFixed(3)})`;
  });
  return (
    <MG transform={tr}>
      <ellipse cx={4} cy={2} rx={58} ry={8} fill="#5B2A16" opacity={0.25} />
      <path
        d="M -42 -46 Q -40 -118 0 -118 Q 40 -118 42 -46"
        stroke="#9A6A2E"
        strokeWidth={7}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M -42 -46 Q -40 -118 0 -118 Q 40 -118 42 -46"
        stroke="#C9964F"
        strokeWidth={2.5}
        strokeDasharray="6 5"
        fill="none"
      />
      <ellipse cx={0} cy={-46} rx={54} ry={13} fill="#7E5424" />
    </MG>
  );
}

export function BasketFront({ t }: { t: MotionValue<number> }) {
  const tr = useTransform(t, (v) => {
    const b = basketBounce(v);
    return `translate(${BASKET_X} ${GROUND_Y}) scale(${(1 + b * 0.6).toFixed(3)} ${(1 - b).toFixed(3)})`;
  });
  return (
    <MG transform={tr}>
      <path
        d="M -54 -46 Q 0 -28 54 -46 Q 48 -8 36 0 L -36 0 Q -48 -8 -54 -46 Z"
        fill="#C9964F"
      />
      <g stroke="#A77432" strokeWidth={2.2} fill="none" strokeLinecap="round">
        <path d="M -50 -30 Q 0 -16 50 -30" />
        <path d="M -46 -18 Q 0 -6 46 -18" />
        <path d="M -40 -7 Q 0 2 40 -7" />
        {[-36, -22, -8, 6, 20, 34].map((x) => (
          <path key={x} d={`M ${x} -36 Q ${x + 3} -18 ${x * 0.8} -1`} />
        ))}
      </g>
      <path
        d="M -54 -46 Q 0 -28 54 -46"
        stroke="#9A6A2E"
        strokeWidth={6}
        fill="none"
        strokeLinecap="round"
      />
    </MG>
  );
}
