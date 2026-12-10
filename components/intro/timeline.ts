import { cubicBezier, useTransform, type MotionValue } from "framer-motion";

/** Total length of the four scenes, in seconds. */
export const SCENE_END = 10;
/** A short beat after the harvest, while the landscape softens. */
export const INTRO_END = 10.35;
export const STEP_LENGTH = 2.5;

export const organic = cubicBezier(0.45, 0, 0.2, 1);
export const settle = cubicBezier(0.34, 1.45, 0.64, 1); // small overshoot
export const fall = cubicBezier(0.55, 0, 1, 0.45);

/** Scene layout, in SVG user units (viewBox 0 0 1600 1000). */
export const GROUND_Y = 780;
export const FARMER_X = 760;
export const PLANT_X = 890;
export const BASKET_X = 640;

type Ease = (v: number) => number;

/**
 * Keyframes over the master timeline. `ease` applies to every segment unless
 * an array is given.
 */
export function useKeys<T extends number | string>(
  t: MotionValue<number>,
  times: number[],
  values: T[],
  ease: Ease | Ease[] = organic,
) {
  return useTransform(t, times, values, { ease, clamp: true });
}

/** Pure keyframe interpolation, for transforms computed inside useTransform. */
export function interp(
  v: number,
  times: number[],
  values: number[],
  ease: Ease = organic,
): number {
  if (v <= times[0]) return values[0];
  for (let i = 1; i < times.length; i++) {
    if (v <= times[i]) {
      const p = (v - times[i - 1]) / (times[i] - times[i - 1] || 1);
      return values[i - 1] + (values[i] - values[i - 1]) * ease(p);
    }
  }
  return values[values.length - 1];
}

export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/** Interpolate two SVG path strings with identical structure. */
export function lerpPath(a: string, b: string, p: number): string {
  const nb = b.match(/-?\d*\.?\d+/g) ?? [];
  let i = 0;
  return a.replace(/-?\d*\.?\d+/g, (n) => {
    const out = lerp(parseFloat(n), parseFloat(nb[i] ?? n), p);
    i++;
    return out.toFixed(2);
  });
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const progress = (v: number, from: number, to: number) =>
  clamp01((v - from) / (to - from));
