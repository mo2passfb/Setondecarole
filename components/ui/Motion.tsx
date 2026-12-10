/*
 * Scroll reveals without per-element JavaScript: elements carry `data-reveal`,
 * one IntersectionObserver (RevealObserver) marks them `data-shown`, and CSS
 * does the motion (see globals.css). Server components, zero hydration cost.
 */
import type { CSSProperties, ReactNode } from "react";

type DelayStyle = CSSProperties & { "--d"?: string };
const delayStyle = (delay: number): DelayStyle | undefined =>
  delay ? { "--d": `${delay}s` } : undefined;

/** Photo mask reveal: the picture "grows" up from the bottom edge. */
export function GrowReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div data-reveal="grow" className={className} style={delayStyle(delay)}>
      <div className="h-full w-full">{children}</div>
    </div>
  );
}

/** Gentle rise for text blocks. */
export function Rise({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "p";
}) {
  const Tag = as;
  return (
    <Tag data-reveal="rise" className={className} style={delayStyle(delay)}>
      {children}
    </Tag>
  );
}

/** A hand-drawn stroke that traces itself when it enters the viewport. */
export function DrawPath({
  d,
  viewBox,
  className,
  stroke = "currentColor",
  strokeWidth = 3,
  delay = 0,
}: {
  d: string | string[];
  viewBox: string;
  className?: string;
  stroke?: string;
  strokeWidth?: number;
  delay?: number;
  duration?: number;
}) {
  const paths = Array.isArray(d) ? d : [d];
  return (
    <svg
      viewBox={viewBox}
      className={className}
      fill="none"
      aria-hidden
      focusable="false"
      data-reveal="draw"
    >
      {paths.map((p, i) => (
        <path
          key={i}
          d={p}
          pathLength={1}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={delayStyle(delay + i * 0.25)}
        />
      ))}
    </svg>
  );
}

export const SCRIBBLES = {
  underline: "M 4 14 C 40 6 90 4 140 8 S 230 16 296 7",
  underlineLoose: "M 6 10 Q 60 2 120 9 T 240 8 Q 270 6 294 12",
  arrowDownRight: ["M 10 8 C 30 40 60 60 108 66", "M 92 54 L 109 66 L 90 74"],
  arrowLeft: ["M 110 20 C 80 8 40 12 12 34", "M 14 18 L 11 35 L 28 38"],
  circle: "M 150 12 C 60 2 8 22 10 46 C 12 74 120 84 200 70 C 268 58 290 30 240 16 C 210 8 170 8 130 14",
};
