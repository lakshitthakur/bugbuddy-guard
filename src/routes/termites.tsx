import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2, ShieldAlert, ArrowRight, Phone } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import termiteImg from "@/assets/termite-macro.jpg";
import damageImg from "@/assets/termite-damage.jpg";
import { PHONE, PHONE_HREF } from "@/components/site/constants";

export const Route = createFileRoute("/termites")({
  head: () => ({
    meta: [
      { title: "Termite Treatment & Inspection Melbourne | AS 3660.1 | TermiTrack" },
      { name: "description", content: "AS 3660.1 compliant termite inspections, chemical barriers, reticulation systems and active-termite treatment across Melbourne. Free inspection." },
      { property: "og:title", content: "Termite Treatment Melbourne — TermiTrack" },
      { property: "og:description", content: "Full termite management: inspection, treatment, pre-construction barriers, and AS 3660.1 compliance certificates." },
      { property: "og:image", content: damageImg },
    ],
  }),
  component: TermitesPage,
});

const signs = [
  "Hollow-sounding timber or sagging floors",
  "Mud tubes on walls, piers or foundations",
  "Discarded wings near windows after warm rain",
  "Tight-fitting doors and warped skirting",
  "Frass (termite droppings) resembling coffee grounds",
  "Blistered or bubbling paintwork",
];

const treatments = [
  { title: "Chemical Soil Treatment", body: "A continuous termiticide barrier applied to soil around and beneath the structure — the industry-standard AS 3660.1 solution." },
  { title: "Reticulation Systems", body: "Perforated pipework installed during construction that lets chemical be refreshed for decades without excavation." },
  { title: "Physical Barriers", body: "Stainless steel mesh and graded stone systems that block termite entry paths from the ground up." },
  { title: "Baiting & Monitoring", body: "In-ground bait stations that intercept foraging termites and eliminate the colony at its source." },
];

function TermitesPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <PageHero
          eyebrow="Termites"
          title="Termite treatment"
          highlight="done properly."
          subtitle="Termites cause more damage to Australian homes each year than fire, flood and storms combined. Our AS 3660.1 compliant treatments protect your biggest asset."
          image={termiteImg}
          imageAlt="Close-up of termites on damaged timber"
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
            <img src={damageImg} alt="Termite damage inside timber" loading="lazy" width={1600} height={1100} className="rounded-2xl w-full h-auto object-cover" />
            <div>
              <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">Warning Signs</div>
              <h2 className="mt-3 font-display text-4xl md:text-5xl uppercase text-ink">
                Do you have <span className="text-brand">termites?</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                Termites work silently. By the time you spot damage, the colony can already contain hundreds of thousands of workers. If you notice any of these signs, book an inspection immediately.
              </p>
              <ul className="mt-6 space-y-3">
                {signs.map((s) => (
                  <li key={s} className="flex gap-3 items-start">
                    <AlertTriangle className="h-5 w-5 text-brand shrink-0 mt-0.5" />
                    <span className="text-ink">{s}</span>
                  </li>
                ))}
              </ul>
              <a href={PHONE_HREF} className="mt-8 inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 font-bold text-white shadow-brand hover:brightness-110 transition">
                <Phone className="h-4 w-4" /> Call {PHONE}
              </a>
            </div>
          </div>
        </section>

        <section className="bg-secondary py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">Treatment Options</div>
              <h2 className="mt-3 font-display text-4xl md:text-5xl uppercase text-ink">
                Four proven <span className="text-brand">systems.</span>
              </h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {treatments.map((t) => (
                <div key={t.title} className="rounded-xl bg-white border border-border p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand text-white">
                    <ShieldAlert className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl uppercase text-ink">{t.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{t.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-ink text-ink-foreground py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-10">
            <div className="lg:col-span-3 rounded-2xl bg-white/5 border border-white/10 p-10">
              <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">AS 3660.1 Compliance</div>
              <h2 className="mt-3 font-display text-3xl md:text-4xl uppercase">
                Certified <span className="text-brand">termite management.</span>
              </h2>
              <p className="mt-4 text-white/70">
                Every termite management system we install is documented on a full Compliance Certificate — the document your builder, surveyor or council will ask for.
              </p>
              <div className="mt-8 grid sm:grid-cols-2 gap-3">
                {[
                  "Chemical Soil Treatment (Termiticide Barrier)",
                  "Physical Barrier",
                  "Reticulation System",
                  "New Building Work & Existing Structures",
                ].map((t) => (
                  <div key={t} className="flex gap-3 items-start">
                    <CheckCircle2 className="h-5 w-5 text-brand mt-0.5 shrink-0" />
                    <div className="text-sm font-semibold">{t}</div>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-lg bg-white/5 p-5 text-sm text-white/70">
                This certificate does not constitute a guarantee against termite attack. Regular inspections are recommended to ensure the system remains effective — at least every <span className="font-bold text-white">12 months</span>.
              </div>
            </div>
            <div className="lg:col-span-2 rounded-2xl bg-brand text-brand-foreground p-10 flex flex-col justify-between">
              <div>
                <div className="text-xs font-bold tracking-[0.2em] text-white/80 uppercase">Do Not</div>
                <h3 className="mt-3 font-display text-2xl uppercase">Protect the barrier</h3>
                <ul className="mt-6 space-y-4 text-sm">
                  {["Drill or penetrate the barrier", "Remove soil or disturb the barrier", "Use chemicals against the barrier", "Remove the installation label"].map((t) => (
                    <li key={t} className="flex gap-3 items-start">
                      <span className="mt-1 h-5 w-5 rounded-full bg-white text-brand grid place-items-center text-[10px] font-bold">✕</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link to="/contact" className="mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-white text-brand px-6 py-3 font-bold hover:bg-ink hover:text-white transition">
                Book inspection <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <CtaBand title="Suspect termites? Don't wait." sub="Damage compounds daily. Free inspection, same-day where possible." />
      </main>
      <Footer />
    </div>
  );
}
