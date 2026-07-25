import { createFileRoute } from "@tanstack/react-router";
import { getRequestIP } from "@tanstack/react-start/server";

const BUSINESS_EMAIL = "Termitrackpestmanagement@gmail.com";
const PHONE = "0433 360 099";

type QuotePayload = {
  name?: string;
  phone?: string;
  email?: string;
  suburb?: string;
  property_type?: string;
  services?: string[];
  bedrooms?: string;
  urgency?: string;
  notes?: string;
  website?: string;
};

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateBucket = new Map<string, number[]>();

function checkRateLimit(ip: string) {
  const now = Date.now();
  const list = (rateBucket.get(ip) ?? []).filter((time) => now - time < RATE_LIMIT_WINDOW_MS);
  if (list.length >= RATE_LIMIT_MAX) return false;
  list.push(now);
  rateBucket.set(ip, list);
  return true;
}

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function normalizePayload(payload: QuotePayload) {
  return {
    name: clean(payload.name),
    phone: clean(payload.phone),
    email: clean(payload.email),
    suburb: clean(payload.suburb),
    property_type: clean(payload.property_type) || "—",
    services: Array.isArray(payload.services) ? payload.services.map(clean).filter(Boolean) : [],
    bedrooms: clean(payload.bedrooms) || "—",
    urgency: clean(payload.urgency) || "—",
    notes: clean(payload.notes) || "—",
    website: clean(payload.website),
  };
}

function buildSummary(data: ReturnType<typeof normalizePayload>) {
  return [
    ["Name", data.name],
    ["Phone", data.phone],
    ["Email", data.email],
    ["Suburb / Postcode", data.suburb],
    ["Property type", data.property_type],
    ["Services", data.services.join(", ") || "—"],
    ["Bedrooms / size", data.bedrooms],
    ["Urgency", data.urgency],
    ["Notes", data.notes],
  ]
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");
}

export const Route = createFileRoute("/api/quote")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let payload: QuotePayload;

        try {
          payload = (await request.json()) as QuotePayload;
        } catch {
          return Response.json({ ok: false, message: "Invalid request." }, { status: 400 });
        }

        const data = normalizePayload(payload);

        if (data.website) {
          return Response.json({ ok: true });
        }

        if (!data.name || !data.phone || !data.suburb || !validEmail(data.email)) {
          return Response.json({ ok: false, message: "Please fill in all required fields." }, { status: 400 });
        }

        const ip = getRequestIP({ xForwardedFor: true }) ?? "unknown";
        if (!checkRateLimit(ip)) {
          return Response.json(
            { ok: false, message: `Too many requests. Please try again or call ${PHONE}.` },
            { status: 429 },
          );
        }

        const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(BUSINESS_EMAIL)}`;
        const formSubmitResponse = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Origin: new URL(request.url).origin,
            Referer: request.url,
          },
          body: JSON.stringify({
            _subject: `New TermiTrack Quote Request — ${data.name} (${data.suburb})`,
            _replyto: data.email,
            _template: "table",
            _captcha: "false",
            Name: data.name,
            Phone: data.phone,
            Email: data.email,
            Suburb: data.suburb,
            PropertyType: data.property_type,
            Services: data.services.join(", ") || "—",
            Bedrooms: data.bedrooms,
            Urgency: data.urgency,
            Notes: data.notes,
            Summary: buildSummary(data),
          }),
        });

        const text = await formSubmitResponse.text().catch(() => "");
        let responseBody: { success?: string | boolean; message?: string } = {};
        try {
          responseBody = text ? (JSON.parse(text) as typeof responseBody) : {};
        } catch {
          responseBody = {};
        }

        if (!formSubmitResponse.ok) {
          console.error("Quote delivery failed", formSubmitResponse.status, text.slice(0, 300));
          return Response.json({ ok: false, message: `Please try again or call ${PHONE}.` }, { status: 502 });
        }

        if (responseBody.success === "false" && responseBody.message && !responseBody.message.toLowerCase().includes("activation")) {
          console.error("Quote delivery rejected", responseBody.message);
          return Response.json({ ok: false, message: `Please try again or call ${PHONE}.` }, { status: 502 });
        }

        return Response.json({ ok: true });
      },
    },
  },
});