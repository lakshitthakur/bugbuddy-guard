import { createFileRoute, useSearch } from "@tanstack/react-router";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { CheckCircle2, Shield, Clock, BadgeCheck, ArrowRight, Phone, Loader2 } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import inspectionImg from "@/assets/inspection.jpg";
import { PHONE, PHONE_HREF } from "@/components/site/constants";

export const Route = createFileRoute("/quote")({
  validateSearch: (search: Record<string, unknown>) => ({
    quoteStatus: search.quoteStatus === "submitted" || search.quoteStatus === "error" ? search.quoteStatus : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Get a Free Quote | TermiTrack Pest & Termite Melbourne" },
      { name: "description", content: "Get a fast, obligation-free quote for termite treatment, pest control or pre-construction protection anywhere in Melbourne. Response within 1 business hour." },
      { property: "og:title", content: "Free Quote — TermiTrack" },
      { property: "og:description", content: "Obligation-free written quote. Response within 1 business hour." },
      { property: "og:image", content: inspectionImg },
    ],
  }),
  component: QuotePage,
});

const steps = [
  { n: "01", t: "Tell us about your property", d: "Two-minute form — the more detail, the more accurate the estimate." },
  { n: "02", t: "We call you back", d: "A licensed technician confirms scope, timing and access within 1 business hour." },
  { n: "03", t: "Written fixed-price quote", d: "Emailed to you with inclusions, warranty terms and next available date." },
];

const perks = [
  { icon: Shield, t: "Fully licensed & insured", d: "Licence L012996 · $20M public liability" },
  { icon: BadgeCheck, t: "AS 3660.1 compliant", d: "All termite work meets Australian Standards" },
  { icon: Clock, t: "Same-day service", d: "Emergency callouts available across Melbourne" },
  { icon: CheckCircle2, t: "Warranty backed", d: "Written service & product warranties on every job" },
];

function QuotePage() {
  const search = useSearch({ from: "/quote" });
  const formRef = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState(search.quoteStatus === "submitted");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(
    search.quoteStatus === "error"
      ? "Something went wrong while submitting your request. Please try again or call " + PHONE + "."
      : null,
  );

  useEffect(() => {
    if (search.quoteStatus === "submitted") {
      setSent(true);
      setError(null);
    }
    if (search.quoteStatus === "error") {
      setError("Something went wrong while submitting your request. Please try again or call " + PHONE + ".");
    }
  }, [search.quoteStatus]);

  async function sendQuoteRequest(form: HTMLFormElement) {
    if (submitting) return;
    setError(null);

    if (!form.reportValidity()) return;

    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      suburb: String(fd.get("suburb") || "").trim(),
      property_type: String(fd.get("property_type") || ""),
      services: fd.getAll("service").map(String),
      bedrooms: String(fd.get("bedrooms") || ""),
      urgency: String(fd.get("urgency") || ""),
      notes: String(fd.get("notes") || ""),
      website: String(fd.get("website") || ""),
    };

    if (!payload.name || !payload.phone || !payload.email || !payload.suburb) {
      setError("Please fill in all required fields.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => ({ ok: false }))) as { ok?: boolean; message?: string };
      if (!response.ok || !result.ok) {
        throw new Error(result.message || "Quote request failed");
      }
      form.reset();
      setSent(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.error(err);
      setError("Something went wrong while submitting your request. Please try again or call " + PHONE + ".");
    } finally {
      setSubmitting(false);
    }
  }

  function handleQuoteSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void sendQuoteRequest(e.currentTarget);
  }

  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <PageHero
          eyebrow="Free Quote"
          title="Get your free"
          highlight="written quote."
          subtitle="No obligation. No sales pressure. A licensed technician replies within 1 business hour — Monday to Saturday."
          image={inspectionImg}
          imageAlt="TermiTrack technician preparing an inspection"
        />

        {/* Perks row */}
        <section className="bg-white border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {perks.map(({ icon: Icon, t, d }) => (
              <div key={t} className="flex gap-4 items-start">
                <div className="h-11 w-11 shrink-0 rounded-lg bg-brand/10 grid place-items-center text-brand">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold text-ink">{t}</div>
                  <div className="text-sm text-muted-foreground">{d}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Form + How it works */}
        <section className="bg-secondary py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-10">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="rounded-2xl bg-white border border-border shadow-sm p-8 md:p-10">
                {sent ? (
                  <div className="text-center py-10">
                    <div className="mx-auto h-14 w-14 rounded-full bg-brand/10 grid place-items-center text-brand">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h2 className="mt-5 font-display text-3xl uppercase text-ink">Thank you!</h2>
                    <p className="mt-3 text-muted-foreground">
                      Your quote request has been submitted successfully. Our team will contact you within 1 business hour.
                    </p>
                    <a href={PHONE_HREF} className="mt-6 inline-flex items-center gap-2 rounded-md bg-brand text-white px-6 py-3 font-bold shadow-brand">
                      <Phone className="h-4 w-4" /> Or call {PHONE}
                    </a>
                  </div>
                ) : (
                  <>
                    <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">Request a quote</div>
                    <h2 className="mt-2 font-display text-3xl md:text-4xl uppercase text-ink">Tell us about your property.</h2>
                    <form
                      ref={formRef}
                      className="mt-8 grid gap-5"
                      action="/api/quote"
                      method="post"
                      onSubmit={handleQuoteSubmit}
                    >
                      {/* Honeypot */}
                      <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        className="hidden"
                      />

                      <div className="grid md:grid-cols-2 gap-5">
                        <Field name="name" label="Full name" required />
                        <Field name="phone" label="Phone" type="tel" required />
                        <Field name="email" label="Email" type="email" required />
                        <Field name="suburb" label="Suburb / postcode" required />
                      </div>

                      <Fieldset legend="Property type">
                        {["Residential home", "Apartment / unit", "Commercial", "Industrial / warehouse", "Strata"].map((v) => (
                          <Radio key={v} name="property_type" value={v} />
                        ))}
                      </Fieldset>

                      <Fieldset legend="Service required">
                        {[
                          "Termite inspection",
                          "Termite treatment",
                          "Pre-construction (AS 3660.1)",
                          "General pest control",
                          "Rodent control",
                          "Commercial program",
                        ].map((v) => (
                          <Checkbox key={v} name="service" value={v} />
                        ))}
                      </Fieldset>

                      <div className="grid md:grid-cols-2 gap-5">
                        <Select
                          name="bedrooms"
                          label="Bedrooms / size"
                          options={["Studio / 1 bed", "2 bed", "3 bed", "4 bed", "5+ bed", "Commercial site"]}
                        />
                        <Select
                          name="urgency"
                          label="How urgent?"
                          options={["ASAP / emergency", "Within a week", "Within a month", "Just researching"]}
                        />
                      </div>

                      <div>
                        <label className="text-sm font-semibold text-ink">What are you seeing?</label>
                        <textarea
                          name="notes"
                          rows={4}
                          placeholder="Signs of activity, damage, previous treatments, access notes…"
                          className="mt-2 w-full rounded-md border border-input bg-white px-4 py-3 focus:border-brand outline-none resize-none"
                        />
                      </div>

                      <label className="flex items-start gap-3 text-sm text-muted-foreground">
                        <input type="checkbox" required className="mt-1 accent-[color:var(--brand)]" />
                        <span>I agree to be contacted about my request. TermiTrack will never share my details.</span>
                      </label>

                      {error && (
                        <div
                          role="alert"
                          className="rounded-md border border-brand/30 bg-brand/5 px-4 py-3 text-sm text-brand"
                        >
                          {error}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-brand px-6 py-4 font-bold text-white shadow-brand hover:brightness-110 transition disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                          </>
                        ) : (
                          <>
                            Send my free quote request <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </button>
                      <p className="text-xs text-muted-foreground">
                        Prefer to talk? Call <a href={PHONE_HREF} className="text-brand font-semibold">{PHONE}</a> — Mon–Sat, 7am–7pm.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>

            {/* How it works */}
            <aside className="lg:col-span-2 space-y-6">
              <div className="rounded-2xl bg-ink text-ink-foreground p-8">
                <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">How it works</div>
                <h3 className="mt-2 font-display text-2xl uppercase">From form to fixed price in 3 steps.</h3>
                <ol className="mt-6 space-y-5">
                  {steps.map((s) => (
                    <li key={s.n} className="flex gap-4">
                      <div className="font-display text-2xl text-brand w-10">{s.n}</div>
                      <div>
                        <div className="font-semibold">{s.t}</div>
                        <div className="text-sm text-white/70 mt-1">{s.d}</div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-border bg-white p-8">
                <div className="font-display text-xl uppercase text-ink">What's included</div>
                <ul className="mt-4 space-y-3 text-sm">
                  {[
                    "Written fixed-price quote (no hidden fees)",
                    "Recommended treatment plan",
                    "Estimated timeline & duration",
                    "Warranty & product information",
                    "Compliance documentation on request",
                  ].map((f) => (
                    <li key={f} className="flex gap-2 items-start">
                      <CheckCircle2 className="h-4 w-4 text-brand mt-0.5 shrink-0" />
                      <span className="text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <CtaBand
          title="Prefer to talk it through?"
          sub="Call us directly and we'll book your free inspection today."
        />
      </main>
      <Footer />
    </div>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-ink">
        {label} {required && <span className="text-brand">*</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-md border border-input bg-white px-4 py-3 focus:border-brand outline-none"
      />
    </label>
  );
}

function Select({ name, label, options }: { name: string; label: string; options: string[] }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-ink">{label}</span>
      <select
        name={name}
        defaultValue=""
        className="mt-2 w-full rounded-md border border-input bg-white px-4 py-3 focus:border-brand outline-none"
      >
        <option value="" disabled>Select…</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

function Fieldset({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-ink">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

function Radio({ name, value }: { name: string; value: string }) {
  return (
    <label className="cursor-pointer">
      <input type="radio" name={name} value={value} className="peer sr-only" />
      <span className="inline-block rounded-full border border-input bg-white px-4 py-2 text-sm text-ink peer-checked:bg-brand peer-checked:text-white peer-checked:border-brand transition">
        {value}
      </span>
    </label>
  );
}

function Checkbox({ name, value }: { name: string; value: string }) {
  return (
    <label className="cursor-pointer">
      <input type="checkbox" name={name} value={value} className="peer sr-only" />
      <span className="inline-block rounded-full border border-input bg-white px-4 py-2 text-sm text-ink peer-checked:bg-brand peer-checked:text-white peer-checked:border-brand transition">
        {value}
      </span>
    </label>
  );
}
