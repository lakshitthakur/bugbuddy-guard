import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Calculator, Info, ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import inspection from "@/assets/inspection.jpg";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing & Instant Estimate | TermiTrack Melbourne" },
      { name: "description", content: "Instant pricing estimate for termite inspection, pest control and commercial programs across Melbourne. Transparent, no hidden fees." },
      { property: "og:title", content: "Live Pricing Calculator — TermiTrack" },
      { property: "og:description", content: "Estimate your job cost in 30 seconds." },
      { property: "og:image", content: inspection },
    ],
  }),
  component: PricingPage,
});

const SERVICES = {
  "General pest control": { base: 180, perBed: 25 },
  "Termite inspection": { base: 260, perBed: 30 },
  "Termite treatment (chemical soil)": { base: 1800, perBed: 320 },
  "Termite baiting system": { base: 2400, perBed: 250 },
  "Pre-construction (AS 3660.1)": { base: 2200, perBed: 350 },
  "Rodent control": { base: 220, perBed: 30 },
  "End-of-lease pest treatment": { base: 260, perBed: 40 },
} as const;

type Service = keyof typeof SERVICES;

function PricingPage() {
  const [service, setService] = useState<Service>("General pest control");
  const [beds, setBeds] = useState(3);
  const [warranty, setWarranty] = useState(true);
  const [urgent, setUrgent] = useState(false);

  const { low, high } = useMemo(() => {
    const s = SERVICES[service];
    let base = s.base + s.perBed * beds;
    if (warranty) base *= 1.08;
    if (urgent) base *= 1.15;
    return { low: Math.round(base * 0.9), high: Math.round(base * 1.15) };
  }, [service, beds, warranty, urgent]);

  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <PageHero
          eyebrow="Pricing"
          title="Instant"
          highlight="price estimate."
          subtitle="Get a ballpark cost in seconds. Every quote is confirmed in writing after a free inspection."
          image={inspection}
          imageAlt="Technician preparing an inspection"
        />

        <section className="bg-secondary py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-8">
            {/* Calculator */}
            <div className="lg:col-span-3 rounded-2xl bg-white border border-border p-8 md:p-10 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-lg bg-brand/10 grid place-items-center text-brand">
                  <Calculator className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">Live calculator</div>
                  <h2 className="font-display text-2xl uppercase text-ink">Estimate your job</h2>
                </div>
              </div>

              <div className="mt-8 space-y-6">
                <div>
                  <label className="text-sm font-semibold text-ink">Service</label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value as Service)}
                    className="mt-2 w-full rounded-md border border-input bg-white px-4 py-3 focus:border-brand outline-none"
                  >
                    {Object.keys(SERVICES).map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-ink">Property size</label>
                    <span className="text-sm font-bold text-brand">{beds === 6 ? "Commercial" : `${beds} bedroom${beds > 1 ? "s" : ""}`}</span>
                  </div>
                  <input
                    type="range" min={1} max={6} value={beds}
                    onChange={(e) => setBeds(Number(e.target.value))}
                    className="mt-3 w-full accent-[color:var(--brand)]"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>1 bed</span><span>2</span><span>3</span><span>4</span><span>5+</span><span>Commercial</span>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <Toggle label="Extended warranty" desc="+8% — 12 month product warranty" on={warranty} set={setWarranty} />
                  <Toggle label="Same-day service" desc="+15% — priority booking" on={urgent} set={setUrgent} />
                </div>
              </div>
            </div>

            {/* Result */}
            <div className="lg:col-span-2 rounded-2xl bg-ink text-ink-foreground p-8 md:p-10 flex flex-col">
              <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">Estimated range</div>
              <div className="mt-3 font-display text-5xl md:text-6xl leading-none">
                ${low}<span className="text-white/40 text-3xl mx-2">–</span>${high}
              </div>
              <div className="mt-2 text-sm text-white/60">inc. GST · Melbourne metro</div>

              <ul className="mt-6 space-y-3 text-sm text-white/80">
                <li>✓ Free on-site inspection</li>
                <li>✓ Written fixed-price quote</li>
                <li>✓ AS 3660.1 compliant workmanship</li>
                <li>✓ Fully licensed & insured</li>
              </ul>

              <a href="/quote" className="mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-brand text-white px-6 py-4 font-bold shadow-brand hover:brightness-110 transition">
                Lock in this price <ArrowRight className="h-4 w-4" />
              </a>
              <p className="mt-4 text-xs text-white/50 flex gap-2 items-start">
                <Info className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                Estimate only. Final price confirmed after inspection based on infestation extent, access and site conditions.
              </p>
            </div>
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}

function Toggle({ label, desc, on, set }: { label: string; desc: string; on: boolean; set: (v: boolean) => void }) {
  return (
    <button type="button" onClick={() => set(!on)} className={`text-left rounded-lg border p-4 transition ${on ? "border-brand bg-brand/5" : "border-input hover:border-brand/40"}`}>
      <div className="flex items-center justify-between">
        <span className="font-semibold text-ink">{label}</span>
        <span className={`h-5 w-9 rounded-full transition relative ${on ? "bg-brand" : "bg-input"}`}>
          <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition ${on ? "left-4" : "left-0.5"}`} />
        </span>
      </div>
      <div className="text-xs text-muted-foreground mt-1">{desc}</div>
    </button>
  );
}
