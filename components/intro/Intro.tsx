"use client";

import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import Landscape from "./Landscape";
import Farmer from "./Farmer";
import {
  BasketBack,
  BasketFront,
  Drops,
  GroundCan,
  Plant,
  SeedAndSoil,
  Vegetables,
} from "./Growth";
import LeafCurtain from "./LeafCurtain";
import { CUES, isRunning, setMuted, sfx, unlock } from "./sounds";
import { INTRO_END, SCENE_END, STEP_LENGTH, interp, progress } from "./timeline";

type Phase = "waiting" | "playing" | "ended" | "leaving" | "gone";

/** The story is drawn on a 10 s scene clock and played back in 8 s. */
const DURATION = 8;
const SPEED = SCENE_END / DURATION;
const SOUND_KEY = "intro-sound";
/** Set once the visitor has been through the opening once; later visits skip it. */
const SEEN_KEY = "intro-seen";

function hasSeenIntro() {
  try {
    return window.localStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false; // storage blocked: play it every time
  }
}

function rememberIntro() {
  try {
    window.localStorage.setItem(SEEN_KEY, "1");
  } catch {
    // storage blocked: nothing to remember
  }
}

const VIEWBOX = {
  wide: "240 205 1120 700",
  tablet: "330 150 860 860",
  phone: "497 140 520 920",
};

function pickViewBox() {
  if (typeof window === "undefined") return VIEWBOX.wide;
  const ratio = window.innerWidth / window.innerHeight;
  if (ratio < 0.66) return VIEWBOX.phone;
  if (ratio < 1.1) return VIEWBOX.tablet;
  return VIEWBOX.wide;
}

export default function Intro() {
  const t = useTranslations("Intro");
  const steps = t.raw("steps") as string[];
  const reduced = useReducedMotion() ?? false;

  const time = useMotionValue(0);
  const visited = useRef(false);
  // Clock for small idle motions (breathing, swaying); stops with the story.
  const idle = useMotionValue(0);
  // Repeat visits: no story at all. The server renders the start screen, the mount
  // effect below drops it straight away (the layout's inline script already hides
  // the page, so nothing is painted until then).
  const [phase, setPhase] = useState<Phase>("waiting");
  const [step, setStep] = useState(0);
  const [viewBox, setViewBox] = useState(VIEWBOX.wide);
  const [sceneHidden, setSceneHidden] = useState(false);
  const enterRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  // Frame the scene for the screen shape (landscape / tablet / portrait phone).
  useEffect(() => {
    const update = () => setViewBox(pickViewBox());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Repeat visits: the story is not replayed, we land on the site directly.
  useEffect(() => {
    const alreadySeen = hasSeenIntro();
    const replay =
      process.env.NODE_ENV !== "production" &&
      new URLSearchParams(window.location.search).has("introAt");
    visited.current = alreadySeen && !replay;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (alreadySeen && !replay) setPhase("gone");
    delete document.documentElement.dataset.introPending;
  }, []);

  // Reduced motion: go straight to the finished picture.
  useEffect(() => {
    // Jumping the clock also flips the phase (see the time listener below).
    if (reduced) time.set(INTRO_END);
  }, [reduced, time]);

  // While the intro is up, the page behind it is inert and does not scroll.
  // Neither does the page while the inline script waits for us on a repeat visit.
  useEffect(() => {
    const site = document.getElementById("site");
    const html = document.documentElement;
    // Dev only: ?introAt=4.2 replays the story on a site already visited; the
    // inline script only hides the page, never the intro itself.
    const forcePlay =
      process.env.NODE_ENV !== "production" &&
      new URLSearchParams(window.location.search).has("introAt");
    if (phase === "gone" && !forcePlay) {
      site?.removeAttribute("inert");
      html.style.overflow = "";
      html.dataset.intro = "done";
      window.dispatchEvent(new Event("intro:done"));
      return;
    }
    site?.setAttribute("inert", "");
    html.style.overflow = "hidden";
  }, [phase]);

  // Dev only: ?introAt=4.2 freezes the timeline on a given second.
  const frozen = useRef<number | null>(null);
  useEffect(() => {
    if (process.env.NODE_ENV === "production") return;
    const at = new URLSearchParams(window.location.search).get("introAt");
    if (at !== null) {
      frozen.current = parseFloat(at);
      time.set(frozen.current);
      // Skip the start screen while inspecting a frame.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPhase((p) => (p === "waiting" ? "playing" : p));
    }
  }, [time]);

  // Let hydration finish before the clock starts, so the first frames are smooth.
  const started = useRef(false);
  useEffect(() => {
    const go = () => {
      started.current = true;
    };
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(go, { timeout: 600 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(go, 250);
    return () => clearTimeout(id);
  }, []);

  useAnimationFrame((_, delta) => {
    if (!started.current || frozen.current !== null) return;
    if (phase !== "playing" && phase !== "waiting") return;
    // Cap the delta so a background tab doesn't skip whole scenes.
    const step = Math.min(delta, 64);
    idle.set(idle.get() + step); // she breathes while waiting, too
    if (phase === "playing") time.set(Math.min(INTRO_END, time.get() + (step * SPEED) / 1000));
  });

  // Sound: on by default. Browsers only allow audio once the visitor has
  // interacted with the page, so we try right away (allowed on sites the
  // browser trusts) and again on the very first tap, click or key press.
  const [soundOn, setSoundOn] = useState(true);
  const [audible, setAudible] = useState(false);
  const soundRef = useRef(true);
  const tryUnlock = useCallback(async (): Promise<boolean> => {
    // The opening was already seen once: no story, no sound, nothing to unlock.
    if (visited.current || !soundRef.current) return false;
    const ok = await unlock();
    setAudible(ok);
    return ok;
  }, []);
  useEffect(() => {
    const saved = window.localStorage.getItem(SOUND_KEY) !== "off";
    soundRef.current = saved;
    setMuted(!saved);
    // Restoring a saved preference from storage after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!saved) setSoundOn(false);
    void tryUnlock();
    const events = ["pointerdown", "pointerup", "click", "touchend", "keydown"] as const;
    const wake = () => {
      void tryUnlock().then(() => {
        if (isRunning()) events.forEach((e) => window.removeEventListener(e, wake, true));
      });
    };
    events.forEach((e) => window.addEventListener(e, wake, true));
    return () => events.forEach((e) => window.removeEventListener(e, wake, true));
  }, [tryUnlock]);
  const toggleSound = useCallback(() => {
    // Sound wanted but still blocked by the browser: this click unlocks it.
    const next = soundRef.current && !isRunning() ? true : !soundRef.current;
    soundRef.current = next;
    setSoundOn(next);
    window.localStorage.setItem(SOUND_KEY, next ? "on" : "off");
    setMuted(!next);
    if (next) void tryUnlock();
  }, [tryUnlock]);
  const playing = soundOn && audible;

  // The start screen: this click is the gesture browsers need to allow sound.
  const startRef = useRef<HTMLButtonElement>(null);
  const begin = useCallback(() => {
    void tryUnlock();
    setPhase("playing");
  }, [tryUnlock]);
  useEffect(() => {
    if (phase === "waiting" && !visited.current) startRef.current?.focus({ preventScroll: true });
  }, [phase]);

  const prevTime = useRef(0);
  useMotionValueEvent(time, "change", (v) => {
    const prev = prevTime.current;
    prevTime.current = v;
    if (soundRef.current && frozen.current === null && v > prev && v - prev < 0.5) {
      for (const cue of CUES) if (cue.at > prev && cue.at <= v) cue.play();
    }
    const s = Math.min(3, Math.floor(v / STEP_LENGTH));
    setStep((prev) => (prev === s ? prev : s));
    if (v >= INTRO_END - 0.35 && (phase === "playing" || phase === "waiting")) setPhase("ended");
  });

  useEffect(() => {
    if (phase === "ended") {
      const id = setTimeout(() => enterRef.current?.focus({ preventScroll: true }), 700);
      return () => clearTimeout(id);
    }
  }, [phase]);

  // Mark the opening as seen once it is over or skipped, so a reload later on
  // does not replay it.
  useEffect(() => {
    if (phase === "ended" || phase === "leaving") rememberIntro();
  }, [phase]);

  const leave = useCallback(() => {
    if (phase === "leaving" || phase === "gone") return;
    rememberIntro();
    if (reduced) {
      setPhase("gone");
      return;
    }
    if (soundRef.current) sfx.rustle();
    setPhase("leaving");
  }, [phase, reduced]);

  const onCovered = useCallback(() => setSceneHidden(true), []);
  const onDone = useCallback(() => {
    rememberIntro();
    setPhase("gone");
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      document.getElementById("main")?.focus({ preventScroll: true });
    });
  }, []);

  // Escape skips, like the "Skip" link.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") leave();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [leave]);

  // The page is hidden by the layout's inline script until the mount effect
  // above ran (see "Repeat visits").

  const soften = useTransform(time, (v) => interp(v, [SCENE_END, INTRO_END], [0, 1]));
  const zoom = useTransform(time, (v) => interp(v, [SCENE_END, INTRO_END], [1, 1.04]));

  const wet = useWet(time);

  if (phase === "gone") return null;

  const showFinal = phase === "ended" || phase === "leaving";
  const waiting = phase === "waiting";

  return (
    <>
      {!sceneHidden && (
        <div
          ref={rootRef}
          className="fixed inset-0 z-[55] overflow-hidden bg-[#D3ECF5]"
          role="region"
          aria-label={t("label")}
        >
          <motion.svg
            viewBox={viewBox}
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 h-full w-full"
            style={{ scale: zoom }}
            aria-hidden
            focusable="false"
          >
            <Landscape wet={wet} />
            <SeedAndSoil t={time} />
            <GroundCan t={time} />
            <BasketBack t={time} />
            <Plant t={time} idle={idle} still={reduced} />
            <Farmer t={time} idle={idle} still={reduced} />
            <Drops t={time} />
            <Vegetables t={time} />
            <BasketFront t={time} />
          </motion.svg>

          {/* Clouds drift on the compositor, not the main thread */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[34%] overflow-hidden">
            {CLOUDS.map((c, i) => (
              <div
                key={i}
                className="cloud absolute left-0"
                style={{ top: c.top, width: c.w, ["--dur" as string]: c.dur, ["--delay" as string]: c.delay, ["--still" as string]: c.still }}
              >
                <CloudShape />
              </div>
            ))}
          </div>

          {/* Light veil behind the end text only; the scene stays visible */}
          <motion.div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(247,242,232,0.92)_0%,rgba(247,242,232,0.6)_32%,rgba(247,242,232,0)_58%)] lg:bg-[linear-gradient(100deg,rgba(247,242,232,0.9)_0%,rgba(247,242,232,0.55)_34%,rgba(247,242,232,0)_55%)]"
            style={{ opacity: soften }}
          />

          {/* Sound toggle */}
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={playing}
            aria-label={playing ? t("soundOff") : t("soundOn")}
            title={playing ? t("soundOff") : t("soundOn")}
            className={`absolute left-3 top-3 z-10 inline-flex min-h-11 items-center gap-2 rounded-full bg-cream/90 px-3 text-sm font-medium text-ink/80 ring-1 ring-ink/10 transition hover:text-ink sm:left-6 sm:top-5 ${
              soundOn && !audible && !waiting ? "animate-pulse ring-2 ring-forest/60" : ""
            }`}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
              <path d="M3 7.5h3l4-3.5v12l-4-3.5H3z" fill="currentColor" />
              {playing ? (
                <path d="M13 7a4 4 0 0 1 0 6M15.5 4.5a7.5 7.5 0 0 1 0 11" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              ) : (
                <path d="M13 7.5l5 5M18 7.5l-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              )}
            </svg>
            {soundOn && !audible && !waiting && <span aria-hidden>{t("soundOn")}</span>}
          </button>

          {/* Skip */}
          <button
            type="button"
            onClick={leave}
            className="absolute right-3 top-3 z-10 inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-ink/80 underline decoration-ink/30 underline-offset-4 transition hover:text-ink hover:decoration-ink sm:right-6 sm:top-5"
          >
            {t("skip")}
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
              <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Caption + numbered progress, under the picture */}
          <AnimatePresence>
            {!showFinal && !waiting && (
              <motion.div
                key="caption"
                className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-10 sm:pb-8"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: 16, transition: { duration: 0.4 } }}
              >
                <div className="glass rounded-2xl px-5 py-3 ring-1 ring-ink/10">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={step}
                      className="flex items-center gap-3 font-serif text-2xl text-ink sm:text-3xl"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      aria-live="polite"
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-forest font-sans text-base font-semibold text-cream">
                        {step + 1}
                      </span>
                      <span>{steps[step]}</span>
                    </motion.p>
                  </AnimatePresence>
                </div>
                <ol className="flex items-center gap-2" aria-label={t("stepLabel", { n: step + 1 })}>
                  {steps.map((label, i) => (
                    <ProgressDot key={label} index={i} time={time} active={i === step} label={label} />
                  ))}
                </ol>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Start screen */}
          <AnimatePresence>
            {waiting && (
              <motion.div
                key="start"
                className="absolute inset-0 flex items-end justify-center px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:items-start sm:pb-0 sm:pt-[9vh]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.35 } }}
              >
                <div className="glass w-full max-w-sm rounded-3xl px-7 py-7 text-center ring-1 ring-ink/10">
                  <p className="font-hand text-2xl text-clay-deep">{t("name")}</p>
                  <p className="mt-1 text-sm font-medium text-ink/75">{t("role")}</p>
                  <button
                    ref={startRef}
                    type="button"
                    onClick={begin}
                    className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-forest px-8 text-lg font-semibold text-cream shadow-[0_6px_0_#1f4a28] transition hover:-translate-y-0.5 hover:shadow-[0_8px_0_#1f4a28] active:translate-y-1 active:shadow-[0_2px_0_#1f4a28]"
                  >
                    <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden>
                      <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
                    </svg>
                    {t("start")}
                  </button>
                  <p className="mt-4 inline-flex items-center gap-2 text-sm text-ink/70">
                    <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden>
                      <path d="M3 7.5h3l4-3.5v12l-4-3.5H3z" fill="currentColor" />
                      <path d="M13 7a4 4 0 0 1 0 6M15.5 4.5a7.5 7.5 0 0 1 0 11" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
                    </svg>
                    {t("startHint")}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Final screen */}
          <AnimatePresence>
            {showFinal && (
              <motion.div
                key="final"
                className="absolute inset-0 flex flex-col justify-between px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-20 sm:px-12 sm:pt-24 lg:justify-start lg:px-20 lg:pt-[12vh]"
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } } }}
              >
                <div className="max-w-2xl">
                  <motion.p variants={rise} className="font-hand text-2xl text-clay-deep sm:text-3xl">
                    {t("name")}
                  </motion.p>
                  <motion.p variants={rise} className="mt-1 text-base font-medium text-ink/80 sm:text-lg">
                    {t("role")}
                  </motion.p>
                  <motion.p
                    variants={rise}
                    className="mt-4 font-serif text-[clamp(3.2rem,1.6rem+5.6vw,6.5rem)] leading-[0.9] tracking-tight text-forest-deep"
                  >
                    {t("discover")}
                  </motion.p>
                </div>
                <motion.div variants={rise} className="mt-8 flex justify-center lg:mt-10 lg:justify-start">
                  <button
                    ref={enterRef}
                    type="button"
                    onClick={leave}
                    className="group inline-flex min-h-14 w-full max-w-xs items-center justify-center gap-3 rounded-full bg-forest px-9 text-lg font-semibold text-cream shadow-[0_6px_0_#1f4a28] transition hover:-translate-y-0.5 hover:shadow-[0_8px_0_#1f4a28] active:translate-y-1 active:shadow-[0_2px_0_#1f4a28] sm:w-auto"
                  >
                    {t("enter")}
                    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden className="transition group-hover:translate-x-1">
                      <path d="M4 11h13M12 5.5 17.5 11 12 16.5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {phase === "leaving" && <LeafCurtain onCovered={onCovered} onDone={onDone} />}
    </>
  );
}

const CLOUDS = [
  { top: "10%", w: "clamp(150px, 22vw, 320px)", dur: "95s", delay: "-30s", still: "8vw" },
  { top: "42%", w: "clamp(90px, 12vw, 180px)", dur: "140s", delay: "-95s", still: "62vw" },
  { top: "22%", w: "clamp(120px, 16vw, 240px)", dur: "115s", delay: "-70s", still: "38vw" },
];

function CloudShape() {
  return (
    <svg viewBox="-24 -44 280 112" className="block w-full" focusable="false">
      <path
        d="M -20 60 Q -30 20 20 18 Q 30 -18 80 -10 Q 110 -40 160 -12 Q 210 -22 220 24 Q 260 30 250 60 Z"
        fill="#FFFFFF"
      />
      <path d="M 0 60 Q 120 48 250 60 L 250 64 L -20 64 Z" fill="#E4F2F8" />
    </svg>
  );
}

const rise = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

function useWet(time: ReturnType<typeof useMotionValue<number>>) {
  return useTransform(time, (v) => interp(v, [3.5, 4.6], [0, 0.3]));
}

function ProgressDot({
  index,
  time,
  active,
  label,
}: {
  index: number;
  time: ReturnType<typeof useMotionValue<number>>;
  active: boolean;
  label: string;
}) {
  const fill = useTransform(time, (v) =>
    progress(v, index * STEP_LENGTH, (index + 1) * STEP_LENGTH),
  );
  return (
    <li className="flex items-center gap-2">
      <span
        className={`grid size-7 place-items-center rounded-full text-xs font-semibold transition-colors duration-300 ${
          active ? "bg-forest text-cream" : "bg-cream/90 text-forest ring-1 ring-forest/30"
        }`}
        aria-current={active ? "step" : undefined}
      >
        {index + 1}
        <span className="sr-only"> {label}</span>
      </span>
      {index < 3 && (
        <span className="relative h-1 w-7 overflow-hidden rounded-full bg-cream/80 sm:w-12">
          <motion.span
            className="absolute inset-0 origin-left rounded-full bg-lime"
            style={{ scaleX: fill }}
          />
        </span>
      )}
    </li>
  );
}
