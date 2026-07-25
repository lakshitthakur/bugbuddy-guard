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

function buildBusinessText(d: QuoteInput) {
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
  return rows.map(([k, v]) => `${k}: ${v}`).join("\n");
}

export const submitQuote = createServerFn({ method: "POST" })
  .inputValidator((data: QuoteInput) => data)
  .handler(async ({ data }) => {
    // Honeypot — pretend success.
    if (data.website && data.website.trim() !== "") {
      return { ok: true as const };
    }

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

    // Forward via FormSubmit (no signup / API key required).
    // First submission triggers a one-time confirmation email to the owner —
    // they must click the activation link once to enable future delivery.
    const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(BUSINESS_EMAIL)}`;
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: `New Quote Request — ${data.name} (${data.suburb})`,
        _replyto: data.email,
        _template: "table",
        _captcha: "false",
        Name: data.name,
        Phone: data.phone,
        Email: data.email,
        Suburb: data.suburb,
        PropertyType: data.property_type ?? "—",
        Services: (data.services ?? []).join(", ") || "—",
        Bedrooms: data.bedrooms ?? "—",
        Urgency: data.urgency ?? "—",
        Notes: data.notes ?? "—",
        Summary: buildBusinessText(data),
      }),
    });

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      throw new Error(`Delivery failed (${res.status}): ${body.slice(0, 200)}`);
    }

    return { ok: true as const };
  });
