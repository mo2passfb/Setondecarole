"use client";

import { useEffect } from "react";

/** One observer for every `[data-reveal]` element on the page. */
export default function RevealObserver() {
  useEffect(() => {
    // Wait for the intro to leave: the page is hidden behind it until then, and
    // sections still hydrating must not be touched.
    let stop = () => {};
    const start = () => {
      stop = observe();
    };
    if (document.documentElement.dataset.intro === "done") start();
    else window.addEventListener("intro:done", start, { once: true });
    return () => {
      window.removeEventListener("intro:done", start);
      stop();
    };
  }, []);
  return null;
}

function observe(): () => void {
  const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown])");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.setAttribute("data-shown", ""));
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-shown", "");
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -10% 0px" },
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}
