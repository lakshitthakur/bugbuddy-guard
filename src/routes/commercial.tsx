import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, Store, UtensilsCrossed, Warehouse, HeartPulse, GraduationCap, ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import commercialImg from "@/assets/commercial.jpg";

export const Route = createFileRoute("/commercial")({
  head: () => ({
    meta: [
      { title: "Commercial Pest Control Melbourne | TermiTrack" },
      { name: "description", content: "Discreet, scheduled commercial pest management for offices, retail, hospitality, warehousing, healthcare and food-handling sites across Melbourne." },
      { property: "og:title", content: "Commercial Pest Control — TermiTrack" },
      { property: "og:description", content: "Audit-ready programs for Melbourne businesses. HACCP-friendly reporting." },
      { property: "og:image", content: commercialImg },
    ],
  }),
  component: CommercialPage,
});

const sectors = [
  { icon: Building2, name: "Offices & Corporate", body: "After-hours servicing to keep workspaces uninterrupted." },
  { icon: Store, name: "Retail", body: "Storefront and stockroom protection to safeguard reputation and stock." },
  { icon: UtensilsCrossed, name: "Hospitality & Food", body: "HACCP-friendly programs and reporting for cafés, restaurants and kitchens." },
  { icon: Warehouse, name: "Warehousing & Logistics", body: "Rodent and stored-product pest control across large sites." },
  { icon: HeartPulse, name: "Healthcare", body: "Low-toxicity treatments compatible with medical and aged-care environments." },
  { icon: GraduationCap, name: "Education & Childcare", body: "Weekend and holiday servicing with child-safe application methods." },
];

function CommercialPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <PageHero
          eyebrow="Commercial"
          title="Commercial pest management"
          highlight="that scales."
          subtitle="Tailored programs for Melbourne businesses — with the reporting, documentation and discretion that commercial operators actually need."
          image={commercialImg}
          imageAlt="Commercial pest control technician in a warehouse"
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">Industries We Service</div>
              <h2 className="mt-3 font-display text-4xl md:text-5xl uppercase text-ink">
                Built for your <span className="text-brand">industry.</span>
              </h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {sectors.map(({ icon: Icon, name, body }) => (
                <article key={name} className="rounded-xl border border-border p-8 hover:border-brand hover:shadow-brand transition">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-brand text-white">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-display text-xl uppercase text-ink">{name}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-ink text-ink-foreground py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">Program Inclusions</div>
              <h2 className="mt-3 font-display text-4xl md:text-5xl uppercase">
                What's in a <span className="text-brand">commercial program.</span>
              </h2>
              <ul className="mt-8 grid gap-3">
                {[
                  "Site risk assessment & pest activity mapping",
                  "Scheduled service visits (monthly, quarterly or annual)",
                  "Digital service reports and treatment logs",
                  "Rodent baiting station network with numbered mapping",
                  "Insect monitoring devices",
                  "24/7 emergency call-out available",
                  "Fully documented audit pack",
                ].map((f) => (
                  <li key={f} className="flex gap-3 items-start rounded-md bg-white/5 border border-white/10 p-4">
                    <span className="h-2 w-2 rounded-full bg-brand mt-2 shrink-0" />
                    <span className="text-white/90">{f}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 font-bold text-white shadow-brand hover:brightness-110 transition">
                Request a proposal <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <img src={commercialImg} alt="Commercial technician on-site" loading="lazy" width={1600} height={1100} className="rounded-2xl w-full h-auto object-cover" />
          </div>
        </section>

        <CtaBand title="Ready for an audit-ready pest program?" sub="Request a tailored commercial proposal today." />
      </main>
      <Footer />
    </div>
  );
}
