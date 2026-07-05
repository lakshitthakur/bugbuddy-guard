import { createFileRoute } from "@tanstack/react-router";
import { Bug } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import sprayImg from "@/assets/spraying.jpg";

export const Route = createFileRoute("/pests")({
  head: () => ({
    meta: [
      { title: "Pests We Control | Cockroaches, Ants, Rodents & More | TermiTrack" },
      { name: "description", content: "TermiTrack controls cockroaches, ants, spiders, rodents, fleas, bed bugs, wasps, bees and silverfish across Melbourne. Family-safe treatments." },
      { property: "og:title", content: "Pests We Control — TermiTrack Melbourne" },
      { property: "og:description", content: "Full-spectrum pest control for every common Australian pest." },
    ],
  }),
  component: PestsPage,
});

const pests = [
  { name: "Cockroaches", body: "German, Australian and American cockroaches — treated with gel baits and residual spray in kitchens, bathrooms and voids." },
  { name: "Ants", body: "From sugar ants to coastal brown ants — targeted colony baiting and perimeter treatment." },
  { name: "Spiders", body: "Redbacks, white-tails, huntsmen and black house spiders — external and internal web treatment." },
  { name: "Rodents", body: "Rats and mice — professional baiting stations, entry-point sealing recommendations and monitoring." },
  { name: "Fleas", body: "Internal and yard flea treatments for homes with pets. Safe re-entry within hours." },
  { name: "Bed Bugs", body: "Multi-stage bedroom treatment targeting eggs, nymphs and adults — follow-up included." },
  { name: "Wasps & Bees", body: "Nest removal by trained technicians with correct PPE. Safe, quick and thorough." },
  { name: "Silverfish", body: "Wardrobe, roof-void and bookshelf treatment — protects paper, fabric and stored items." },
  { name: "Mosquitoes", body: "Yard fogging and larvicide treatment to reduce populations around outdoor living areas." },
];

function PestsPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <PageHero
          eyebrow="Pests"
          title="If it crawls, flies or gnaws —"
          highlight="we handle it."
          subtitle="A complete pest control service for Melbourne homes and businesses. Every treatment is delivered by licensed, insured technicians using APVMA-approved products."
          image={sprayImg}
          imageAlt="Pest control technician applying treatment"
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pests.map((p) => (
              <article key={p.name} className="group rounded-xl border border-border bg-white p-8 hover:border-brand hover:shadow-brand transition">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white">
                  <Bug className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-display text-2xl uppercase text-ink">{p.name}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{p.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-secondary py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-8">
            {[
              { t: "Family & Pet Safe", b: "APVMA-approved, low-toxicity products chosen with kids and pets in mind." },
              { t: "Warranty on Treatment", b: "If pests return within the warranty period, we come back at no extra cost." },
              { t: "Discreet Service", b: "Unmarked options available for commercial premises and shared residential buildings." },
            ].map((x) => (
              <div key={x.t} className="rounded-xl bg-white border border-border p-8">
                <div className="font-display uppercase text-ink text-xl">{x.t}</div>
                <div className="text-sm text-muted-foreground mt-2">{x.b}</div>
              </div>
            ))}
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
