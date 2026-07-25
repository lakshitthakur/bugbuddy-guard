import { createServerFn } from "@tanstack/react-start";
import { getRequestIP } from "@tanstack/react-start/server";

const BUSINESS_EMAIL = "Termitrackpestmanagement@gmail.com";

export type QuoteInput = {
  name: string;
  phone: string;
  email: string;
  suburb: string;
  property_type?: string;
  services?: string[];
  bedrooms?: string;
  urgency?: string;
  notes?: string;
  // honeypot
  website?: string;
};

// Simple in-memory rate limit: 5 submissions / 10 min / IP.
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateBucket = new Map<string, number[]>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const list = (rateBucket.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (list.length >= RATE_LIMIT_MAX) return false;
  list.push(now);
  rateBucket.set(ip, list);
  return true;
}

function validEmail(e: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
}

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!),
  );
}

function normalizeResendFrom(value?: string) {
  const fallback = "onboarding@resend.dev";
  if (!value) return fallback;

  const trimmed = value
    .trim()
    .replace(/^QUOTE_FROM_EMAIL\s*=\s*/i, "")
    .replace(/^mailto:/i, "")
    .replace(/^['"]|['"]$/g, "")
    .trim();

  const angleMatch = trimmed.match(/<\s*([^\s@<>]+@[^\s@<>]+\.[^\s@<>]+)\s*>/);
  const directMatch = trimmed.match(/\b[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+\b/);
  const email = angleMatch?.[1] ?? directMatch?.[0] ?? fallback;

  return email.toLowerCase();
}

function buildBusinessHtml(d: QuoteInput) {
  const rows: [string, string][] = [
    ["Name", d.name],
    ["Phone", d.phone],
    ["Email", d.email],
    ["Suburb / Postcode", d.suburb],
    ["Property type", d.property_type ?? "—"],
    ["Services", (d.services ?? []).join(", ") || "—"],
    ["Bedrooms / size", d.bedrooms ?? "—"],
    ["Urgency", d.urgency ?? "—"],
    ["Notes", d.notes ?? "—"],
  ];
  return `<h2 style="font-family:Arial,sans-serif;color:#111">New Quote Request</h2>
    <table style="font-family:Arial,sans-serif;border-collapse:collapse">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:6px 12px;background:#f5f5f5;font-weight:bold">${esc(
              k,
            )}</td><td style="padding:6px 12px">${esc(String(v)).replace(/\n/g, "<br>")}</td></tr>`,
        )
        .join("")}
    </table>`;
}

function buildConfirmationHtml(d: QuoteInput) {
  return `<div style="font-family:Arial,sans-serif;max-width:560px;color:#111">
    <h2 style="color:#c1272d">Thanks, ${esc(d.name)} — we've received your request.</h2>
    <p>A TermiTrack specialist will contact you within <strong>1 business hour</strong> (Mon–Sat, 7am–7pm) to confirm your free written quote.</p>
    <p><strong>Your details</strong><br>
      Suburb: ${esc(d.suburb)}<br>
      Service: ${esc((d.services ?? []).join(", ") || d.property_type || "—")}<br>
      Urgency: ${esc(d.urgency ?? "—")}
    </p>
    <p>Need us sooner? Call <a href="tel:+61433360099" style="color:#c1272d">0433 360 099</a>.</p>
    <p style="color:#666;font-size:12px;margin-top:24px">TermiTrack Pest Management · Licence L012996 · Melbourne VIC</p>
  </div>`;
}

async function sendEmail(payload: {
  apiKey: string;
  from: string;
  to: string;
  subject: string;
  html: string;
  reply_to?: string;
}) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${payload.apiKey}`,
    },
    body: JSON.stringify({
      from: payload.from,
      to: [payload.to],
      subject: payload.subject,
      html: payload.html,
      reply_to: payload.reply_to,
    }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Resend ${res.status}: ${body}`);
  }
  return res.json() as Promise<{ id: string }>;
}

export const submitQuote = createServerFn({ method: "POST" })
  .inputValidator((data: QuoteInput) => data)
  .handler(async ({ data }) => {
    // Honeypot — pretend success.
    if (data.website && data.website.trim() !== "") {
      return { ok: true as const };
    }

    // Validation
    if (
      !data.name?.trim() ||
      !data.phone?.trim() ||
      !data.suburb?.trim() ||
      !validEmail(data.email ?? "")
    ) {
      throw new Error("Please fill in all required fields with a valid email.");
    }

    const ip = getRequestIP({ xForwardedFor: true }) ?? "unknown";
    if (!checkRateLimit(ip)) {
      throw new Error("Too many requests. Please try again shortly or call 0433 360 099.");
    }

    const apiKey = process.env.RESEND_API_KEY;
    const from = normalizeResendFrom(process.env.QUOTE_FROM_EMAIL);
    if (!apiKey) throw new Error("Email service not configured.");

    // 1) Business notification (reply-to = customer)
    await sendEmail({
      apiKey,
      from,
      to: BUSINESS_EMAIL,
      subject: `New Quote Request — ${data.name} (${data.suburb})`,
      html: buildBusinessHtml(data),
      reply_to: data.email,
    });

    // 2) Customer confirmation — best-effort (needs verified domain to reach non-owners)
    try {
      await sendEmail({
        apiKey,
        from,
        to: data.email,
        subject: "We've received your TermiTrack quote request",
        html: buildConfirmationHtml(data),
      });
    } catch (err) {
      console.error("Customer confirmation email failed:", err);
    }

    return { ok: true as const };
  });
