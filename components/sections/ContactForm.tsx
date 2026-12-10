"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useRef, useState, type FormEvent } from "react";
import { SUBJECTS, contactSchema, fieldErrors, type FieldErrors } from "@/lib/contact-schema";

type Status = "idle" | "sending" | "success" | "error" | "rate";
type Field = keyof FieldErrors;

export default function ContactForm() {
  const t = useTranslations("Contact.form");
  const locale = useLocale();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const read = () => {
    const fd = new FormData(formRef.current!);
    return {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      subject: String(fd.get("subject") ?? ""),
      message: String(fd.get("message") ?? ""),
      website: String(fd.get("website") ?? ""),
      locale,
    };
  };

  // Re-check a field once it has been flagged, so the message clears as you type.
  const revalidate = (target: EventTarget) => {
    const field = (target as HTMLInputElement).name as Field;
    if (!field || !errors[field]) return;
    const result = contactSchema.safeParse(read());
    const next = result.success ? {} : fieldErrors(result.error);
    setErrors((e) => ({ ...e, [field]: next[field] }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const values = read();
    const result = contactSchema.safeParse(values);
    if (!result.success) {
      const errs = fieldErrors(result.error);
      setErrors(errs);
      const first = Object.keys(errs)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        setStatus("success");
        formRef.current?.reset();
      } else if (res.status === 429) {
        setStatus("rate");
      } else if (res.status === 422) {
        const data = await res.json().catch(() => ({}));
        setErrors(data.fields ?? {});
        setStatus("idle");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const inputBase =
    "mt-2 block w-full rounded-2xl border-0 bg-paper px-4 py-3.5 text-base text-ink ring-1 ring-ink/15 transition placeholder:text-ink/35 focus:outline-none focus:ring-2 focus:ring-forest aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-renabio";

  const fieldError = (name: Field) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-2 flex items-center gap-2 text-sm font-medium text-renabio">
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
          <circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 3.8v3.7M7 9.6v.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        {t(`errors.${errors[name]}` as "errors.name")}
      </p>
    ) : null;

  const a11y = (name: Field) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            ref={statusRef}
            tabIndex={-1}
            role="status"
            className="flex min-h-[28rem] flex-col items-start justify-center rounded-[32px] bg-paper p-8 ring-1 ring-ink/10 outline-none sm:p-12"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <svg viewBox="0 0 80 80" className="size-20" aria-hidden>
              <path d="M8 66 Q40 58 72 66 L72 74 L8 74 Z" fill="#B5603A" />
              <motion.path
                d="M40 66 C39 52 41 42 40 28"
                stroke="#2E6B3A"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.55 }}
              />
              <motion.path
                d="M40 44 Q24 26 10 34 Q22 50 40 44 Z"
                fill="#448B2F"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                style={{ originX: "40px", originY: "44px" }}
              />
              <motion.path
                d="M40 36 Q54 16 70 22 Q60 40 40 36 Z"
                fill="#C4CF09"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.62, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                style={{ originX: "40px", originY: "36px" }}
              />
            </svg>
            <p className="mt-6 font-serif text-3xl text-forest-deep">{t("successTitle")}</p>
            <p className="mt-3 text-lg text-ink/80">{t("successText")}</p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-8 inline-flex min-h-11 items-center font-semibold text-forest underline decoration-lime decoration-[3px] underline-offset-4"
            >
              {t("again")}
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            onSubmit={onSubmit}
            onChange={(e) => revalidate(e.target)}
            onBlur={(e) => revalidate(e.target)}
            noValidate
            className="rounded-[32px] bg-sand/60 p-6 sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="font-medium text-ink">{t("name")}</label>
                <input id="name" name="name" type="text" autoComplete="name" required className={inputBase} {...a11y("name")} />
                {fieldError("name")}
              </div>
              <div>
                <label htmlFor="email" className="font-medium text-ink">{t("email")}</label>
                <input id="email" name="email" type="email" autoComplete="email" inputMode="email" required className={inputBase} {...a11y("email")} />
                {fieldError("email")}
              </div>
              <div>
                <label htmlFor="phone" className="font-medium text-ink">
                  {t("phone")} <span className="font-normal text-muted">({t("optional")})</span>
                </label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" className={inputBase} {...a11y("phone")} />
                {fieldError("phone")}
              </div>
              <div>
                <label htmlFor="subject" className="font-medium text-ink">{t("subject")}</label>
                <div className="relative">
                  <select id="subject" name="subject" required defaultValue="" className={`${inputBase} appearance-none pr-10`} {...a11y("subject")}>
                    <option value="" disabled>
                      —
                    </option>
                    {SUBJECTS.map((s) => (
                      <option key={s} value={s}>
                        {t(`subjects.${s}`)}
                      </option>
                    ))}
                  </select>
                  <svg className="pointer-events-none absolute right-4 top-1/2 mt-1 -translate-y-1/2 text-forest" width="14" height="10" viewBox="0 0 14 10" aria-hidden>
                    <path d="M1.5 2 7 7.5 12.5 2" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                {fieldError("subject")}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="font-medium text-ink">{t("message")}</label>
                <textarea id="message" name="message" rows={6} required className={`${inputBase} resize-y`} {...a11y("message")} />
                {fieldError("message")}
              </div>
              {/* Honeypot — hidden from people and assistive tech */}
              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="website">{t("honeypot")}</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-forest px-8 text-lg font-semibold text-cream shadow-[0_5px_0_#1f4a28] transition hover:-translate-y-0.5 hover:shadow-[0_7px_0_#1f4a28] active:translate-y-0.5 active:shadow-[0_2px_0_#1f4a28] disabled:cursor-wait disabled:opacity-80"
              >
                {status === "sending" ? (
                  <>
                    <svg className="size-5 animate-spin" viewBox="0 0 24 24" aria-hidden>
                      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".3" strokeWidth="3" fill="none" />
                      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                    </svg>
                    {t("sending")}
                  </>
                ) : (
                  <>
                    {t("submit")}
                    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
                      <path d="M3 10h12M10.5 5 15.5 10 10.5 15" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </>
                )}
              </button>
            </div>

            <div ref={statusRef} tabIndex={-1} aria-live="assertive" className="outline-none">
              {(status === "error" || status === "rate") && (
                <div className="mt-6 rounded-2xl bg-renabio/10 p-5 text-ink ring-1 ring-renabio/30">
                  <p className="font-semibold text-renabio">{t("errorTitle")}</p>
                  <p className="mt-1 text-ink/85">{status === "rate" ? t("rateLimited") : t("errorText")}</p>
                </div>
              )}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
