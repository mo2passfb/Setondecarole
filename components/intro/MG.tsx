"use client";

import { useRef, type SVGProps } from "react";
import { useMotionValueEvent, type MotionValue } from "framer-motion";

/**
 * An SVG <g> whose `transform` attribute follows a motion value.
 * Using the attribute (not CSS transforms) keeps rotations around explicit
 * pivots exact, in user units, on every browser.
 */
export function MG({
  transform,
  ...rest
}: { transform: MotionValue<string> } & Omit<
  SVGProps<SVGGElement>,
  "transform" | "ref"
>) {
  const ref = useRef<SVGGElement>(null);
  useMotionValueEvent(transform, "change", (v) =>
    ref.current?.setAttribute("transform", v),
  );
  return <g ref={ref} transform={transform.get()} {...rest} />;
}

/** Same idea for opacity, as an attribute. */
export function useAttr(
  ref: React.RefObject<SVGElement | null>,
  name: string,
  value: MotionValue<number | string>,
) {
  useMotionValueEvent(value, "change", (v) =>
    ref.current?.setAttribute(name, String(v)),
  );
}
