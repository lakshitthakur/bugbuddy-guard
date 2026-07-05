import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Shield, SprayCan, ClipboardCheck, Home, BadgeCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import inspectionImg from "@/assets/inspection.jpg";
import sprayImg from "@/assets/spraying.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Pest & Termite Services Melbourne | TermiTrack" },
      { name: "description", content: "Full service list: termite treatments, inspections, general pest control, pre-construction protection, prevention & AS 3660.1 compliance certificates." },
      { property: "og:title", content: "TermiTrack Services — Termite & Pest Control Melbourne" },
      { property: "og:description", content: "Complete pest & termite solutions for residential, commercial and industrial properties." },
    ],
  }),
  component: ServicesPage,
});

const services = [
  { icon: Home, title: "Pre-Construction Termite Treatment", body: "Part A and Part B chemical barriers laid before the slab is poured — engineered protection from day one, compliant with AS 3660.1." },
  { icon: Search, title: "Termite Inspection", body: "Thorough visual and instrumented inspection — thermal imaging, moisture meters and sounding — with a detailed written report." },
  { icon: Shield, title: "Active Termite Treatment", body: "Targeted treatment of active termite activity, followed by a full property protection plan and monitoring." },
  { icon: SprayCan, title: "General Pest Management", body: "Cockroaches, ants, spiders, rodents, fleas, bed bugs, wasps, bees and silverfish — internal and external." },
  { icon: ClipboardCheck, title: "Prevention & Maintenance Programs", body: "Scheduled 6-monthly or annual programs that keep pests out of homes, offices, warehouses and food-handling sites." },
  { icon: BadgeCheck, title: "Compliance Certificates", body: "AS 3660.1 termite treatment compliance certificates issued on completion — accepted by builders, surveyors and councils." },
];

const process = [
  { step: "01", title: "Free Inspection", body: "We inspect your property and identify active or high-risk pest issues at no cost." },
  { step: "02", title: "Written Report & Quote", body: "You receive a clear written report with recommended treatments and a fixed-price quote." },
  { step: "03", title: "Treatment", body: "Our licensed technicians carry out the treatment using APVMA-approved, family-safe products." },
  { step: "04", title: "Certificate & Follow-Up", body: "Where required, we issue an AS 3660.1 certificate and book your next preventive visit." },
];

function ServicesPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <PageHero
          eyebrow="Services"
          title="Complete pest & termite"
          highlight="services."
          subtitle="Every treatment we offer, from a single-visit spray to fully engineered pre-construction termite barriers — delivered by licensed Melbourne technicians."
          image={sprayImg}
          imageAlt="Technician applying pest treatment inside a home"
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, body }) => (
              <article key={title} className="rounded-xl border border-border p-8 hover:border-brand hover:shadow-brand transition">
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-brand text-white">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-6 font-display text-xl uppercase text-ink">{title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-secondary py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-14 items-center">
              <img src={inspectionImg} alt="Technician inspecting timber framing" loading="lazy" width={1600} height={1100} className="rounded-2xl w-full h-auto object-cover" />
              <div>
                <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">How We Work</div>
                <h2 className="mt-3 font-display text-4xl md:text-5xl uppercase text-ink">
                  A clear <span className="text-brand">four-step</span> process.
                </h2>
                <ol className="mt-8 space-y-6">
                  {process.map((p) => (
                    <li key={p.step} className="flex gap-5">
                      <div className="font-display text-3xl text-brand w-14 shrink-0">{p.step}</div>
                      <div>
                        <div className="font-display uppercase text-ink text-lg">{p.title}</div>
                        <div className="text-sm text-muted-foreground mt-1">{p.body}</div>
                      </div>
                    </li>
                  ))}
                </ol>
                <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 font-bold text-white shadow-brand hover:brightness-110 transition">
                  Book a free inspection <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">What's Included</div>
            <h2 className="mt-3 font-display text-4xl uppercase text-ink">Every job comes with</h2>
            <div className="mt-8 grid md:grid-cols-2 gap-4">
              {[
                "Fully licensed & insured technicians",
                "APVMA-approved products",
                "Written inspection report",
                "Fixed transparent pricing",
                "Family & pet safe treatment options",
                "Warranty on workmanship",
                "AS 3660.1 compliance where required",
                "Follow-up reminders",
              ].map((f) => (
                <div key={f} className="flex gap-3 items-start rounded-lg border border-border p-4">
                  <CheckCircle2 className="h-5 w-5 text-brand shrink-0 mt-0.5" />
                  <div className="font-semibold text-ink">{f}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
