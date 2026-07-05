import { createFileRoute } from "@tanstack/react-router";
import { Star, Quote } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import teamImg from "@/assets/team.jpg";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Customer Reviews & Testimonials | TermiTrack Melbourne" },
      { name: "description", content: "Real reviews from Melbourne homeowners and businesses. 4.9-star rated termite and pest control across the northern suburbs." },
      { property: "og:title", content: "TermiTrack Reviews — 4.9★" },
      { property: "og:description", content: "Hundreds of Melbourne customers trust TermiTrack. See what they say." },
      { property: "og:image", content: teamImg },
    ],
  }),
  component: TestimonialsPage,
});

const REVIEWS = [
  { n: "Sarah K.", loc: "Craigieburn", r: 5, t: "Booked online Friday, treated Saturday morning. Found a subterranean termite trail we had no idea about. Professional, honest pricing." },
  { n: "Michael D.", loc: "Roxburgh Park", r: 5, t: "Best pest control experience I've had. The technician explained every step and gave us a written warranty. Highly recommend." },
  { n: "Priya N.", loc: "Epping", r: 5, t: "Rodents in the roof — sorted within 24 hours. Follow-up visit included at no extra cost. Excellent service." },
  { n: "Tom & Ellie B.", loc: "Mickleham", r: 5, t: "Pre-construction termite barrier for our new build. Certified paperwork on time, builder was impressed." },
  { n: "Café owner, Coburg", loc: "Commercial", r: 5, t: "Monthly commercial program is discreet and audit-ready. HACCP paperwork always sorted before inspections." },
  { n: "Jessica R.", loc: "Wollert", r: 4, t: "Great result on wasps and ants, arrived on time, very reasonably priced. Will use again." },
  { n: "Ahmed H.", loc: "Greenvale", r: 5, t: "Termite inspection with thermal imaging — thorough and easy to understand report. Peace of mind." },
  { n: "Linda P.", loc: "Broadmeadows", r: 5, t: "Called on a Sunday about ants, came Monday morning. Fair price, no upsells. Refreshing." },
  { n: "Warehouse Mgr", loc: "Somerton", r: 5, t: "Reliable rodent baiting station network across our 4,000sqm site. Monthly reports are on point." },
];

function TestimonialsPage() {
  const avg = (REVIEWS.reduce((s, r) => s + r.r, 0) / REVIEWS.length).toFixed(1);
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <PageHero
          eyebrow="Reviews"
          title="What Melbourne"
          highlight="says about us."
          subtitle="Real feedback from real customers across the northern suburbs. We're rated 4.9 stars across 400+ reviews."
          image={teamImg}
          imageAlt="TermiTrack team"
        />

        <section className="bg-white py-14 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-6 text-center">
            {[
              { k: `${avg}★`, l: "Average rating" },
              { k: "400+", l: "Verified reviews" },
              { k: "98%", l: "Would recommend" },
              { k: "24/7", l: "Emergency callout" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-5xl text-brand">{s.k}</div>
                <div className="mt-2 text-sm uppercase tracking-widest text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-secondary py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REVIEWS.map((r, i) => (
              <article key={i} className="rounded-xl bg-white border border-border p-8 relative hover:shadow-brand hover:border-brand transition">
                <Quote className="absolute top-4 right-4 h-8 w-8 text-brand/15" />
                <div className="flex gap-0.5 text-brand">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className={`h-4 w-4 ${s < r.r ? "fill-current" : "opacity-25"}`} />
                  ))}
                </div>
                <p className="mt-4 text-ink leading-relaxed">"{r.t}"</p>
                <div className="mt-5 pt-5 border-t border-border">
                  <div className="font-semibold text-ink">{r.n}</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{r.loc}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <CtaBand title="Want to be our next 5-star review?" sub="Book your free inspection today." />
      </main>
      <Footer />
    </div>
  );
}
