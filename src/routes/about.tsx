import { createFileRoute } from "@tanstack/react-router";
import { Users, Award, Leaf, Shield } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import teamImg from "@/assets/team.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About TermiTrack | Melbourne Pest Management" },
      { name: "description", content: "TermiTrack is a licensed, family-owned Melbourne pest management company delivering AS 3660.1 termite treatments and full-spectrum pest control." },
      { property: "og:title", content: "About TermiTrack — Melbourne Pest Management" },
      { property: "og:description", content: "Licensed, insured, family-safe pest control across Melbourne." },
      { property: "og:image", content: teamImg },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: Shield, title: "Protect", body: "Protect the property, the people and the environment — in that order, every job." },
  { icon: Award, title: "Certify", body: "Every job signed off with the paperwork to prove it — AS 3660.1, warranties and reports." },
  { icon: Leaf, title: "Care", body: "APVMA-approved, low-toxicity products chosen for people, pets and the environment." },
  { icon: Users, title: "Serve", body: "Local Melbourne technicians who show up on time and treat your property like their own." },
];

const stats = [
  { n: "10+", l: "Years combined experience" },
  { n: "1,000s", l: "Melbourne properties protected" },
  { n: "100%", l: "Licensed & insured" },
  { n: "24 hrs", l: "Average booking time" },
];

function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <PageHero
          eyebrow="About"
          title="Melbourne's local"
          highlight="pest experts."
          subtitle="TermiTrack is a licensed, family-owned pest management company built on the principle that every home and business deserves a property that's protected, safe, and pest-free."
          image={teamImg}
          imageAlt="TermiTrack team in front of service van"
        />

        <section className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
            <img src={teamImg} alt="TermiTrack technicians" loading="lazy" width={1600} height={1100} className="rounded-2xl w-full h-auto object-cover" />
            <div>
              <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">Our Story</div>
              <h2 className="mt-3 font-display text-4xl md:text-5xl uppercase text-ink">
                Built on <span className="text-brand">trust</span> and technical rigour.
              </h2>
              <p className="mt-5 text-muted-foreground">
                We started TermiTrack because too many Melbourne homeowners were being handed
                termite reports they couldn't understand and quotes they couldn't verify. Our
                promise is simple: transparent inspections, honest advice, and treatments backed
                by AS 3660.1 compliance certificates.
              </p>
              <p className="mt-4 text-muted-foreground">
                Today we serve residential, commercial and industrial clients across Melbourne
                — from single-visit pest treatments to fully engineered pre-construction termite
                barrier systems for major builders.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-secondary py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.l} className="rounded-xl bg-white border border-border p-8 text-center">
                <div className="font-display text-4xl md:text-5xl text-brand">{s.n}</div>
                <div className="mt-2 text-sm uppercase tracking-widest text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">Our Values</div>
              <h2 className="mt-3 font-display text-4xl md:text-5xl uppercase text-ink">
                Four values, <span className="text-brand">every job.</span>
              </h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {values.map(({ icon: Icon, title, body }) => (
                <div key={title} className="rounded-xl border border-border p-8 hover:border-brand transition">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white">
                    <Icon className="h-7 w-7" />
                  </div>
                  <div className="mt-5 font-display text-xl uppercase text-ink">{title}</div>
                  <div className="mt-2 text-sm text-muted-foreground leading-relaxed">{body}</div>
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
