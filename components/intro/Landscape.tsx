"use client";

import { motion, type MotionValue } from "framer-motion";
import { GROUND_Y, PLANT_X } from "./timeline";

const W = 1600;
const HORIZON = 612;
/** Where the furrows meet, a little above the horizon. */
const VP = { x: 800, y: 470 };
const NEAR = 1320;

/** Point on the line from the vanishing point through (x at the bottom), at height y. */
function along(bottomX: number, y: number) {
  const k = (y - VP.y) / (NEAR - VP.y);
  return VP.x + (bottomX - VP.x) * k;
}

/** Furrows converging toward the horizon (one-point perspective). */
const FURROWS = Array.from({ length: 23 }, (_, i) => {
  const c = i - 11;
  const b0 = 800 + c * 170;
  const b1 = b0 + 74;
  const d = `M ${along(b0, HORIZON).toFixed(1)} ${HORIZON} L ${along(b1, HORIZON).toFixed(1)} ${HORIZON} L ${b1} ${NEAR} L ${b0} ${NEAR} Z`;
  const crest = `M ${along(b0 + 120, HORIZON).toFixed(1)} ${HORIZON} L ${b0 + 120} ${NEAR}`;
  return { c, b0, d, crest };
});

/** Young crops along the outer furrows, smaller toward the horizon. */
const CROPS = FURROWS.filter((f) => Math.abs(f.c) >= 4).flatMap((f) =>
  [650, 690, 740, 800, 870, 960, 1070].map((y, j) => {
    const s = 0.25 + ((y - HORIZON) / (NEAR - HORIZON)) * 1.4;
    return { x: along(f.b0 + 120, y) + ((j * 13 + f.c * 7) % 9) - 4, y, s, k: (j + f.c) % 3 };
  }),
).filter((p) => p.x < 560 || p.x > 1100);

/** Distant tree line: soft irregular crowns. */
const TREES = Array.from({ length: 34 }, (_, i) => {
  const x = -180 + i * 58 + ((i * 41) % 23);
  const r = 22 + ((i * 17) % 19);
  return { x, y: 592 - ((i * 29) % 14), r };
});

function Palm({ x, y, s, lean }: { x: number; y: number; s: number; lean: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M -5 0 Q ${-8 + lean} -80 ${6 + lean * 2} -158 L ${13 + lean * 2} -158 Q ${3 + lean} -80 6 0 Z`} fill="#5E5236" />
      <path d={`M 0 -20 L 5 -22 M ${1 + lean * 0.3} -50 L ${6 + lean * 0.3} -52 M ${2 + lean * 0.7} -82 L ${7 + lean * 0.7} -84 M ${4 + lean * 1.2} -114 L ${9 + lean * 1.2} -116`} stroke="#4A4029" strokeWidth={2} />
      <g transform={`translate(${10 + lean * 2} -158)`}>
        <g fill="#3B7032">
          <path d="M 0 0 Q -40 -30 -92 -2 Q -70 -10 -50 -8 Q -26 -10 0 0 Z" />
          <path d="M 0 0 Q -30 -54 -70 -62 Q -40 -40 0 0 Z" fill="#477F38" />
          <path d="M 0 0 Q 10 -62 -6 -88 Q 16 -52 0 0 Z" fill="#4E8C3D" />
          <path d="M 0 0 Q 40 -52 82 -56 Q 42 -30 0 0 Z" />
          <path d="M 0 0 Q 52 -26 96 6 Q 52 -8 0 0 Z" fill="#477F38" />
          <path d="M 0 0 Q 28 10 52 44 Q 20 16 0 0 Z" fill="#335F2B" />
          <path d="M 0 0 Q -32 10 -48 42 Q -20 16 0 0 Z" fill="#335F2B" />
        </g>
        <circle cx={2} cy={4} r={6} fill="#6B5226" />
      </g>
    </g>
  );
}

export default function Landscape({ wet }: { wet?: MotionValue<number> }) {
  return (
    <g>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FC6E6" />
          <stop offset="0.6" stopColor="#C6E4F1" />
          <stop offset="1" stopColor="#F2EEDC" />
        </linearGradient>
        <radialGradient id="sun-glow">
          <stop offset="0" stopColor="#FFF6D6" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#FFF0C2" stopOpacity="0.45" />
          <stop offset="1" stopColor="#FFF0C2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C58A62" />
          <stop offset="0.25" stopColor="#B4673F" />
          <stop offset="1" stopColor="#97502C" />
        </linearGradient>
        <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2EEDC" stopOpacity="0" />
          <stop offset="0.55" stopColor="#F2EEDC" stopOpacity="0.55" />
          <stop offset="1" stopColor="#F2EEDC" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="contact-shadow">
          <stop offset="0" stopColor="#3D1A0C" stopOpacity="0.45" />
          <stop offset="1" stopColor="#3D1A0C" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sky — extends beyond the frame so portrait crops never show an edge */}
      <rect x={-200} y={-200} width={W + 400} height={HORIZON + 260} fill="url(#sky)" />
      <circle cx={1230} cy={190} r={230} fill="url(#sun-glow)" />
      <circle cx={1230} cy={190} r={52} fill="#FFF8E2" />

      {/* Far hills, bluish with distance */}
      <path d="M -200 560 Q 120 486 420 526 T 980 506 Q 1260 462 1800 540 L 1800 640 L -200 640 Z" fill="#A9C9A0" />
      <path d="M -200 580 Q 260 528 600 566 T 1300 548 Q 1550 534 1800 570 L 1800 640 L -200 640 Z" fill="#8DB97A" />

      {/* Tree line and palms */}
      <g fill="#5F8F4A">
        {TREES.map((tr, i) => (
          <ellipse key={i} cx={tr.x} cy={tr.y} rx={tr.r} ry={tr.r * 0.8} />
        ))}
      </g>
      <g fill="#527F3F">
        {TREES.filter((_, i) => i % 2).map((tr, i) => (
          <ellipse key={i} cx={tr.x + 18} cy={tr.y + 8} rx={tr.r * 0.8} ry={tr.r * 0.6} />
        ))}
      </g>
      <Palm x={150} y={560} s={0.85} lean={-2} />
      <Palm x={262} y={566} s={0.62} lean={3} />
      <Palm x={1110} y={552} s={0.55} lean={-3} />
      <Palm x={1390} y={562} s={0.9} lean={2} />
      <Palm x={1500} y={570} s={0.65} lean={-1} />
      <path d="M -200 598 Q 400 588 800 600 T 1800 596 L 1800 616 L -200 616 Z" fill="#6E9F4C" />

      {/* Field */}
      <rect x={-200} y={HORIZON} width={W + 400} height={800} fill="url(#soil)" />
      {FURROWS.map((f) => (
        <g key={f.c}>
          <path d={f.d} fill="#7E3E21" opacity={0.42} />
          <path d={f.crest} stroke="#D49470" strokeWidth={3} opacity={0.35} />
        </g>
      ))}
      {/* Soft light across the far field, darker foreground */}
      <rect x={-200} y={560} width={W + 400} height={110} fill="url(#haze)" />
      <rect x={-200} y={900} width={W + 400} height={500} fill="#5A2612" opacity={0.12} />

      {CROPS.map((p, i) => (
        <g key={i} transform={`translate(${p.x.toFixed(1)} ${p.y}) scale(${p.s.toFixed(2)})`}>
          <ellipse cx={0} cy={1} rx={10} ry={2.5} fill="#5A2612" opacity={0.3} />
          <path d="M 0 0 Q -8 -14 -16 -16 Q -6 -8 0 0 Z" fill={p.k ? "#4F8F35" : "#5E9E3E"} />
          <path d="M 0 0 Q 2 -18 -2 -27 Q 7 -14 0 0 Z" fill="#6FB04A" />
          <path d="M 0 0 Q 8 -14 17 -15 Q 6 -7 0 0 Z" fill={p.k ? "#5E9E3E" : "#4F8F35"} />
        </g>
      ))}

      {wet && (
        <motion.ellipse cx={PLANT_X + 8} cy={GROUND_Y + 4} rx={56} ry={10} fill="#5E2814" style={{ opacity: wet }} />
      )}
    </g>
  );
}
