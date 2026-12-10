"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { MG } from "./MG";
import { FARMER_X, GROUND_Y, interp, lerp, settle } from "./timeline";

/* Palette ------------------------------------------------------------ */
const SKIN = "#6B4129";
const SKIN_SHADE = "#55321F";
const SKIN_LIGHT = "#82522F";
const SHIRT = "#F2F3EE";
const SHIRT_SHADE = "#D7DED0";
const SHIRT_LINE = "#C3CCBB";
const JEANS = "#3E5468";
const JEANS_SHADE = "#30435A";
const JEANS_CUFF = "#566F86";
const SHOE = "#4A2E1E";
const SOLE = "#2E1C12";
const LOCKS = "#22160E";
const LOCKS_LIGHT = "#3C2919";
const CAP = "#448B2F";
const CAP_DARK = "#2E6B3A";

/* Pose curves (scene seconds) ----------------------------------------- */

/** 0 standing, 1 half-kneeling to sow. */
export function crouchAt(v: number) {
  return interp(v, [0.15, 0.8, 2.05, 2.6], [0, 1, 1, 0]);
}
/** Forward lean of the upper body, degrees. */
export function leanAt(v: number) {
  return crouchAt(v) * 30 + interp(v, [7.75, 8.15, 9.45, 9.85], [0, 9, 9, 0]);
}
/** Front shoulder: 0 = arm hanging, negative = reaching forward. */
export function armAt(v: number) {
  return interp(
    v,
    [0, 0.5, 1.0, 1.9, 2.35, 2.7, 3.1, 4.55, 4.95, 7.7, 8.1, 8.35, 8.55, 8.8, 9.05, 9.3, 9.55, 9.95],
    [4, 4, -61, -61, 4, 4, 3, 3, 4, 4, -50, -64, -48, -64, -50, -62, -50, 4],
  );
}
/** Front elbow: 0 = straight, negative = forearm bent forward. */
export function elbowAt(v: number) {
  return interp(
    v,
    [0, 0.5, 1.0, 1.9, 2.35, 2.7, 3.1, 4.55, 4.95, 7.7, 8.1, 8.35, 8.55, 8.8, 9.05, 9.3, 9.55, 9.95],
    [-10, -10, -6, -6, -10, -10, -66, -66, -10, -10, -6, -22, -6, -22, -6, -20, -6, -10],
  );
}
/** Watering-can tilt while pouring. */
export function tiltAt(v: number) {
  return interp(v, [3.05, 3.35, 4.4, 4.7], [0, 32, 32, 0]);
}

const UPPER_ARM = 48;
const FOREARM = 52; // elbow to centre of the hand

function rot(x: number, y: number, deg: number): [number, number] {
  const r = (deg * Math.PI) / 180;
  return [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)];
}

/** Forward kinematics: where her front hand is, in scene coordinates. */
export function handWorld(v: number) {
  const c = crouchAt(v);
  const lean = leanAt(v);
  const a = armAt(v);
  const e = elbowAt(v);
  const [sx, sy] = rot(18, -80, lean); // shoulder, relative to the hip pivot
  const [ex, ey] = rot(0, UPPER_ARM, lean + a);
  const [hx, hy] = rot(0, FOREARM, lean + a + e);
  return {
    x: FARMER_X + sx + ex + hx,
    y: GROUND_Y - 112 + c * 60 + sy + ey + hy,
  };
}

/** Tip of the watering-can rose, in scene coordinates. */
export function spoutWorld(v: number) {
  const h = handWorld(v);
  const [x, y] = rot(66, 5, tiltAt(v));
  return { x: h.x + x, y: h.y + y };
}

/* Legs: hip, knee, ankle for standing and half-kneeling --------------- */
type P = [number, number];
const LEGS: Record<"back" | "front", { stand: P[]; kneel: P[] }> = {
  back: {
    stand: [[-6, -112], [-7, -62], [-9, -14]],
    kneel: [[-6, -52], [16, -10], [-30, -10]],
  },
  front: {
    stand: [[10, -112], [13, -62], [17, -14]],
    kneel: [[10, -52], [52, -70], [40, -14]],
  },
};
function legAt(side: "back" | "front", c: number) {
  const { stand, kneel } = LEGS[side];
  return stand.map(([x, y], i) => [lerp(x, kneel[i][0], c), lerp(y, kneel[i][1], c)] as P);
}

function Leg({ t, side }: { t: MotionValue<number>; side: "back" | "front" }) {
  const back = side === "back";
  const thigh = useTransform(t, (v) => {
    const [h, k] = legAt(side, crouchAt(v));
    return `M ${h[0].toFixed(1)} ${h[1].toFixed(1)} L ${k[0].toFixed(1)} ${k[1].toFixed(1)}`;
  });
  const shin = useTransform(t, (v) => {
    const [, k, a] = legAt(side, crouchAt(v));
    return `M ${k[0].toFixed(1)} ${k[1].toFixed(1)} L ${a[0].toFixed(1)} ${a[1].toFixed(1)}`;
  });
  const foot = useTransform(t, (v) => {
    const c = crouchAt(v);
    const [, , a] = legAt(side, c);
    const r = back ? c * 62 : 0; // back foot: toes tucked under when kneeling
    return `translate(${a[0].toFixed(1)} ${a[1].toFixed(1)}) rotate(${r.toFixed(1)})`;
  });
  return (
    <g>
      <motion.path d={thigh} stroke={back ? JEANS_SHADE : JEANS} strokeWidth={26} strokeLinecap="round" fill="none" />
      <motion.path d={shin} stroke={back ? JEANS_SHADE : JEANS} strokeWidth={21} strokeLinecap="round" fill="none" />
      <MG transform={foot}>
        {/* rolled-up cuff, ankle, shoe */}
        <path d="M -11 -10 L 11 -10 L 11 -2 L -11 -2 Z" fill={JEANS_CUFF} />
        <path d="M -6 -3 L 7 -3 L 7 4 L -6 4 Z" fill={back ? SKIN_SHADE : SKIN} />
        <path d="M -11 3 Q -12 12 -3 13 L 22 13 Q 28 11 25 6 Q 16 2 7 1 L -9 1 Z" fill={SHOE} />
        <path d="M -11 11 L 26 11 L 25 14 L -10 14 Z" fill={SOLE} />
      </MG>
    </g>
  );
}

/* Arm: upper arm in a rolled sleeve, forearm, hand ------------------- */
function Arm({
  shoulder,
  elbow,
  back,
  children,
}: {
  shoulder: MotionValue<string>;
  elbow: MotionValue<string>;
  back?: boolean;
  children?: React.ReactNode;
}) {
  const skin = back ? SKIN_SHADE : SKIN;
  return (
    <MG transform={shoulder}>
      <MG transform={elbow}>
        <path d={`M 0 0 L 0 ${FOREARM - 10}`} stroke={skin} strokeWidth={14} strokeLinecap="round" />
        {!back && <path d={`M 3 6 L 3 ${FOREARM - 14}`} stroke={SKIN_LIGHT} strokeWidth={3} strokeLinecap="round" opacity={0.5} />}
        <g transform={`translate(0 ${FOREARM})`}>
          <path d="M -7 -12 Q -10 2 -2 7 Q 7 8 8 -2 L 7 -12 Z" fill={skin} />
          <path d="M 6 -10 Q 13 -6 10 1" stroke={skin} strokeWidth={4.5} strokeLinecap="round" fill="none" />
          {children}
        </g>
      </MG>
      {/* sleeve over the upper arm */}
      <path
        d={`M -11 -4 Q -13 ${UPPER_ARM / 2} -9 ${UPPER_ARM - 2} L 9 ${UPPER_ARM - 2} Q 13 ${UPPER_ARM / 2} 11 -4 Z`}
        fill={back ? SHIRT_SHADE : SHIRT}
      />
      <path
        d={`M -10 ${UPPER_ARM - 9} Q 0 ${UPPER_ARM - 5} 10 ${UPPER_ARM - 9} L 10 ${UPPER_ARM} Q 0 ${UPPER_ARM + 3} -10 ${UPPER_ARM} Z`}
        fill={back ? SHIRT_LINE : SHIRT_SHADE}
      />
      <circle cx={0} cy={UPPER_ARM} r={7.5} fill={skin} />
    </MG>
  );
}

export default function Farmer({
  t,
  idle: time,
  still,
}: {
  t: MotionValue<number>;
  idle: MotionValue<number>;
  still: boolean;
}) {
  const upper = useTransform([t, time], ([v, ms]: number[]) => {
    const breathe = still ? 0 : Math.sin(ms / 700) * 0.8;
    return `translate(0 ${(crouchAt(v) * 60 + breathe).toFixed(2)}) rotate(${leanAt(v).toFixed(2)} 0 -112)`;
  });
  const head = useTransform([t, time], ([v, ms]: number[]) => {
    const look = interp(v, [5.1, 5.6, 7.0, 7.5], [0, 10, 10, 0]) - crouchAt(v) * 8;
    const idle = still ? 0 : Math.sin(ms / 1100) * 1.5;
    return `rotate(${(look + idle).toFixed(2)} 4 -210)`;
  });
  const locks = useTransform([t, time], ([v, ms]: number[]) => {
    const lag = -leanAt(v) * 0.55;
    const idle = still ? 0 : Math.sin(ms / 800) * 2;
    return `rotate(${(lag + idle).toFixed(2)} 0 -246)`;
  });

  const frontShoulder = useTransform(t, (v) => `translate(18 -192) rotate(${armAt(v).toFixed(2)})`);
  const frontElbow = useTransform(t, (v) => `translate(0 ${UPPER_ARM}) rotate(${elbowAt(v).toFixed(2)})`);
  const backShoulder = useTransform(t, (v) => `translate(-16 -192) rotate(${(10 - crouchAt(v) * 42).toFixed(2)})`);
  const backElbow = useTransform(t, (v) => `translate(0 ${UPPER_ARM}) rotate(${(-10 - crouchAt(v) * 34).toFixed(2)})`);

  // The can stays level in the hand: undo shoulder + elbow + lean, then tilt.
  const can = useTransform(t, (v) => {
    const s = interp(v, [2.5, 2.85], [0, 1], settle);
    const counter = -(armAt(v) + elbowAt(v) + leanAt(v)) + tiltAt(v);
    return `rotate(${counter.toFixed(2)}) scale(${s.toFixed(3)})`;
  });
  const canInHand = useTransform(t, (v) => (v >= 2.5 && v < 5.05 ? 1 : 0));
  const seedInHand = useTransform(t, (v) =>
    v >= 0.75 && v < 1.22 ? interp(v, [0.75, 0.95], [0, 1], settle) : 0,
  );

  return (
    <g transform={`translate(${FARMER_X} ${GROUND_Y})`}>
      <ellipse cx={10} cy={2} rx={62} ry={10} fill="url(#contact-shadow)" />

      <Leg t={t} side="back" />
      <Leg t={t} side="front" />

      <MG transform={upper}>
        <Arm shoulder={backShoulder} elbow={backElbow} back />

        {/* Locks behind the head */}
        <MG transform={locks}>
          <g strokeLinecap="round" fill="none">
            {[
              "M -18 -248 Q -26 -222 -22 -186",
              "M -10 -252 Q -18 -224 -13 -180",
              "M -2 -254 Q -8 -226 -3 -184",
              "M -22 -242 Q -33 -216 -31 -192",
              "M -14 -246 Q -24 -214 -24 -178",
            ].map((d, i) => (
              <g key={i}>
                <path d={d} stroke={LOCKS} strokeWidth={8.5} />
                <path d={d} stroke={LOCKS_LIGHT} strokeWidth={2} strokeDasharray="3 5" />
              </g>
            ))}
          </g>
        </MG>

        {/* Hips and torso */}
        <path d="M -25 -114 L 27 -114 L 29 -94 Q 2 -86 -27 -94 Z" fill={JEANS} />
        <path d="M -25 -114 L 27 -114 L 27 -108 L -25 -108 Z" fill="#5A3A24" />
        <rect x={10} y={-114} width={9} height={6} rx={1} fill="#C9A15A" />
        <path
          d="M -26 -198 C -34 -170 -31 -140 -26 -110 L 27 -110 C 30 -130 35 -150 32 -168 C 30 -184 25 -196 14 -201 Q -6 -206 -26 -198 Z"
          fill={SHIRT}
        />
        <path
          d="M -26 -198 C -34 -170 -31 -140 -26 -110 L -10 -110 C -15 -140 -16 -172 -10 -202 Q -18 -202 -26 -198 Z"
          fill={SHIRT_SHADE}
        />
        <path d="M 4 -150 Q 14 -140 24 -146" stroke={SHIRT_LINE} strokeWidth={1.6} fill="none" strokeLinecap="round" />
        <path d="M -4 -128 Q 6 -122 18 -126" stroke={SHIRT_LINE} strokeWidth={1.6} fill="none" strokeLinecap="round" />
        <path d="M 16 -196 L 18 -112" stroke={SHIRT_LINE} strokeWidth={1.4} />
        {[-182, -164, -146, -128].map((y) => (
          <circle key={y} cx={20} cy={y} r={1.8} fill={SHIRT_LINE} />
        ))}
        {/* Neck and collar */}
        <path d="M -3 -218 L 12 -218 L 12 -196 L -3 -196 Z" fill={SKIN_SHADE} />
        <path d="M 2 -201 L 14 -201 L 20 -186 Z" fill={SHIRT_SHADE} />
        <path d="M -8 -203 L 3 -199 L -2 -186 Z" fill={SHIRT_SHADE} />

        {/* Head */}
        <MG transform={head}>
          <path
            d="M -16 -236 C -16 -256 2 -262 14 -258 C 26 -254 30 -243 29 -235 C 30 -230 32 -226 29 -223 C 27 -216 21 -210 12 -210 C 0 -210 -16 -220 -16 -236 Z"
            fill={SKIN}
          />
          <path d="M 12 -210 C 2 -210 -10 -216 -14 -226 C -8 -219 2 -214 14 -214 Z" fill={SKIN_SHADE} opacity={0.6} />
          <ellipse cx={-4} cy={-234} rx={5} ry={7} fill={SKIN_SHADE} />
          <path d="M -5 -238 Q -1 -234 -5 -229" stroke={SKIN} strokeWidth={1.4} fill="none" />
          {/* eye, brow, nose, lips */}
          <ellipse cx={18} cy={-238} rx={3.8} ry={2.4} fill="#F4EEE4" />
          <circle cx={19.2} cy={-238} r={2} fill="#1B120C" />
          <circle cx={19.8} cy={-238.8} r={0.6} fill="#FFFFFF" />
          <path d="M 13.8 -240.4 Q 18 -242.6 22.4 -240" stroke="#1B120C" strokeWidth={1.3} fill="none" strokeLinecap="round" />
          <path d="M 12 -246 Q 18 -249 24 -245.5" stroke={LOCKS} strokeWidth={2.2} fill="none" strokeLinecap="round" />
          <path d="M 26 -238 Q 31 -231 27.5 -228.5 Q 25.5 -228 24.5 -229" stroke={SKIN_SHADE} strokeWidth={2} fill="none" strokeLinecap="round" />
          <path d="M 18 -222.5 Q 23 -225 27.5 -222.5 Q 23 -217.5 18 -222.5 Z" fill="#7A3A2C" />
          <path d="M 18.5 -222.4 Q 23 -221 27 -222.4" stroke="#F4EEE4" strokeWidth={1.4} fill="none" strokeLinecap="round" />
          <circle cx={13} cy={-229} r={4.5} fill="#8C4C36" opacity={0.35} />
          {/* front locks */}
          <path d="M -12 -252 Q -18 -236 -16 -218" stroke={LOCKS} strokeWidth={8} strokeLinecap="round" fill="none" />
          <path d="M -4 -255 Q -10 -242 -9 -228" stroke={LOCKS} strokeWidth={6.5} strokeLinecap="round" fill="none" />
          {/* Green cap */}
          <path d="M -20 -244 Q -21 -270 4 -271 Q 28 -270 28 -248 Q 4 -252 -20 -244 Z" fill={CAP} />
          <path d="M 4 -271 Q 6 -258 5 -249" stroke={CAP_DARK} strokeWidth={1.4} fill="none" />
          <path d="M 16 -250 Q 40 -254 54 -245 Q 50 -240 40 -240 Q 26 -242 17 -244 Z" fill={CAP_DARK} />
          <path d="M 17 -244 Q 28 -242 40 -240" stroke="#1F4A28" strokeWidth={1.5} fill="none" />
          <path d="M 14 -243 Q 22 -240 30 -240 L 30 -237 Q 22 -237 14 -240 Z" fill={SKIN_SHADE} opacity={0.4} />
          <circle cx={4} cy={-271} r={3} fill={CAP_DARK} />
        </MG>

        {/* Front arm, holding the seed then the watering can */}
        <Arm shoulder={frontShoulder} elbow={frontElbow}>
          <motion.ellipse cx={2} cy={6} rx={3.5} ry={5} fill="#7A5230" style={{ opacity: seedInHand }} />
          <motion.g style={{ opacity: canInHand }}>
            <MG transform={can}>
              <WateringCan />
            </MG>
          </motion.g>
        </Arm>
      </MG>
    </g>
  );
}

/** Watering can drawn around its grip at (0, 0); the rose is at (66, 5). */
export function WateringCan() {
  return (
    <g>
      <path d="M -12 12 Q 4 -12 22 12" stroke="#8E1820" strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M 22 36 L 62 9" stroke="#B51D26" strokeWidth={7} strokeLinecap="round" />
      <ellipse cx={66} cy={5} rx={4} ry={8} fill="#8E1820" transform="rotate(-34 66 5)" />
      <path d="M -18 12 L 26 12 L 28 48 Q 4 54 -20 48 Z" fill="#C8202A" />
      <path d="M 14 12 L 26 12 L 28 48 Q 21 50 15 51 Z" fill="#A11A22" />
      <path d="M -18 12 L 26 12 L 26 18 L -18 18 Z" fill="#8E1820" />
      <path d="M -10 24 L -10 42" stroke="#E2575E" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
    </g>
  );
}
