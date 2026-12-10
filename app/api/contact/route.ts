import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema, fieldErrors } from "@/lib/contact-schema";

/* ------------------------------------------------------------------ */
/* Simple in-memory rate limit: 5 messages per IP per 10 minutes.      */
/* On serverless it is per-instance, which is enough against bursts.   */
/* ------------------------------------------------------------------ */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return false;
}

const SUBJECT_LABELS: Record<string, string> = {
  job: "Emploi / recrutement",
  purchase: "Achat de produits",
  partnership: "Partenariat",
  other: "Autre",
};

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "validation", fields: fieldErrors(parsed.error) },
      { status: 422 },
    );
  }
  const data = parsed.data;

  // Honeypot filled: pretend everything went fine, send nothing.
  if (data.website) {
    return NextResponse.json({ ok: true });
  }

  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "alimagnidokpocarole1@gmail.com";
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio Carole <onboarding@resend.dev>";
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 500 });
  }

  const subjectLabel = SUBJECT_LABELS[data.subject] ?? data.subject;
  const lines = [
    `Nom : ${data.name}`,
    `E-mail : ${data.email}`,
    data.phone ? `Téléphone : ${data.phone}` : null,
    `Objet : ${subjectLabel}`,
    `Langue du site : ${data.locale.toUpperCase()}`,
    "",
    data.message,
  ].filter((l) => l !== null) as string[];

  const html = `
    <div style="font-family:Arial,sans-serif;font-size:15px;color:#1F2A22;line-height:1.55">
      <h2 style="color:#2E6B3A;margin:0 0 12px">Nouveau message depuis le portfolio</h2>
      <p style="margin:0 0 4px"><strong>Nom :</strong> ${escapeHtml(data.name)}</p>
      <p style="margin:0 0 4px"><strong>E-mail :</strong> ${escapeHtml(data.email)}</p>
      ${data.phone ? `<p style="margin:0 0 4px"><strong>Téléphone :</strong> ${escapeHtml(data.phone)}</p>` : ""}
      <p style="margin:0 0 4px"><strong>Objet :</strong> ${escapeHtml(subjectLabel)}</p>
      <p style="margin:0 0 16px;color:#555"><strong>Langue du site :</strong> ${data.locale.toUpperCase()}</p>
      <div style="white-space:pre-wrap;background:#F7F2E8;padding:16px;border-radius:8px">${escapeHtml(data.message)}</div>
      <p style="color:#555;font-size:13px;margin-top:16px">Répondez directement à cet e-mail pour écrire à ${escapeHtml(data.name)}.</p>
    </div>`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: data.email,
      subject: `[Portfolio] ${subjectLabel} — ${data.name}`,
      text: lines.join("\n"),
      html,
    });
    if (error) {
      console.error("[contact] Resend error", error);
      return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
    }
  } catch (err) {
    console.error("[contact] Unexpected error", err);
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
