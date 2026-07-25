import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Phone, Mail, Search, Shield, SprayCan, ClipboardCheck, Bug, CheckCircle2, Leaf,
  Users, BadgeCheck, Clock, DollarSign, Building2, ArrowRight, Home,
} from "lucide-react";
import heroImg from "@/assets/hero-technician.jpg";
import termiteImg from "@/assets/termite-macro.jpg";
import residentialImg from "@/assets/residential.jpg";
import commercialImg from "@/assets/commercial.jpg";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CtaBand } from "@/components/site/CtaBand";
import { PHONE, PHONE_HREF, EMAIL } from "@/components/site/constants";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TermiTrack | Termite & Pest Control Melbourne — Free Inspection" },
      { name: "description", content: "AS 3660.1 compliant termite treatments, inspections and pest control across Melbourne. Free inspection, competitive pricing, same-day service. Call 0433 360 099." },
      { property: "og:title", content: "TermiTrack | Termite & Pest Control Melbourne — Free Inspection" },
      { property: "og:description", content: "AS 3660.1 compliant termite treatments, inspections and pest control across Melbourne. Free inspection, competitive pricing, same-day service. Call 0433 360 099." },
    ],
  }),
  component: Index,
});

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
      <div className="absolute inset-0">
        <img src={heroImg} alt="TermiTrack technician inspecting a Melbourne home" className="h-full w-full object-cover opacity-40" width={1600} height={1104} />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-transparent" />
      </div>
      <div className="absolute -left-20 top-0 h-full w-40 bg-brand rotate-6 hidden md:block opacity-90" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-36">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand/15 border border-brand/40 px-4 py-1.5 text-xs font-bold tracking-widest text-white uppercase">
            <Shield className="h-3.5 w-3.5" /> Protecting home & business all year round
          </div>
          <h1 className="mt-6 font-display text-5xl md:text-7xl leading-[0.95] uppercase">
            Termite &<br />
            <span className="text-brand">Pest Control</span><br />
            Done Right.
          </h1>
          <p className="mt-6 text-lg text-white/80 max-w-xl">
            AS 3660.1 compliant termite treatments, inspections and general pest
            management for residential, commercial and industrial properties across Melbourne.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={PHONE_HREF} className="inline-flex items-center gap-2 rounded-md bg-brand px-6 py-4 font-bold text-white shadow-brand hover:brightness-110 transition">
              <Phone className="h-5 w-5" /> Call {PHONE}
            </a>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-md border-2 border-white/30 bg-white/5 px-6 py-4 font-bold text-white hover:bg-white/10 transition">
              Book Free Inspection <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl">
            {[
              { icon: Search, label: "Free Inspection" },
              { icon: DollarSign, label: "Competitive Pricing" },
              { icon: Clock, label: "Same-Day Service" },
              { icon: Building2, label: "Res / Com / Ind" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-sm text-white/85">
                <Icon className="h-5 w-5 text-brand shrink-0" />
                <span className="font-semibold">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
    { icon: Shield, label: "Safe & Effective", sub: "Treatments" },
    { icon: Users, label: "Family & Pet", sub: "Friendly Solutions" },
    { icon: Leaf, label: "Environment", sub: "Conscious" },
    { icon: BadgeCheck, label: "Licensed", sub: "& Insured" },
  ];
  return (
    <section className="bg-white border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map(({ icon: Icon, label, sub }) => (
          <div key={label} className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-full bg-brand grid place-items-center shrink-0">
              <Icon className="h-7 w-7 text-white" />
            </div>
            <div>
              <div className="font-display text-lg uppercase text-ink leading-none">{label}</div>
              <div className="text-sm text-muted-foreground mt-1">{sub}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const services = [
  { icon: Home, title: "Pre-Construction Termite Treatment", body: "Part A and Part B — long-term protection engineered into new constructions before the first slab is poured.", to: "/termites" },
  { icon: Search, title: "Termite Inspection & Treatment", body: "Detailed inspection using the latest detection equipment and effective, targeted treatment for active termites.", to: "/termites" },
  { icon: Shield, title: "Pest Control", body: "Comprehensive control programs for all common pests across commercial and residential properties.", to: "/pests" },
  { icon: SprayCan, title: "General Pest Management", body: "Cockroaches, ants, spiders, rodents, fleas, bed bugs, wasps, bees and more — handled by trained technicians.", to: "/pests" },
  { icon: ClipboardCheck, title: "Prevention & Maintenance", body: "Regular scheduled inspections and maintenance programs to keep your property pest-free year round.", to: "/services" },
  { icon: BadgeCheck, title: "Compliance Certificates", body: "AS 3660.1 termite treatment compliance certificates issued on completion — builder & council ready.", to: "/termites" },
] as const;

function Services() {
  return (
    <section className="bg-secondary py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">Our Services</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl uppercase text-ink">
            Complete pest & termite <span className="text-brand">solutions</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            From single-visit treatments to long-term protection programs, we cover every pest challenge Australian properties face.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, body, to }) => (
            <Link key={title} to={to} className="group relative overflow-hidden rounded-xl bg-white border border-border p-8 hover:border-brand hover:shadow-brand transition">
              <div className="absolute top-0 right-0 h-24 w-24 -translate-y-8 translate-x-8 rounded-full bg-brand/5 group-hover:bg-brand/10 transition" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-lg bg-brand text-white">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="relative mt-6 font-display text-xl uppercase text-ink">{title}</h3>
              <p className="relative mt-3 text-sm text-muted-foreground leading-relaxed">{body}</p>
              <div className="relative mt-5 inline-flex items-center gap-1 text-sm font-bold text-brand">
                Learn more <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Sectors() {
  const items = [
    { img: residentialImg, title: "Residential", body: "Homes, townhouses & apartments protected with family-safe treatments.", to: "/services" },
    { img: commercialImg, title: "Commercial", body: "Offices, retail, hospitality & healthcare — discreet, scheduled programs.", to: "/commercial" },
    { img: termiteImg, title: "Industrial", body: "Warehouses, food storage & manufacturing sites with audit-ready reporting.", to: "/commercial" },
  ];
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">Sectors We Serve</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl uppercase text-ink">
              Tailored to your <span className="text-brand">property type.</span>
            </h2>
          </div>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((s) => (
            <Link key={s.title} to={s.to} className="group relative overflow-hidden rounded-xl border border-border bg-white">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={s.img} alt={s.title} loading="lazy" width={1600} height={1100} className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="font-display text-2xl uppercase">{s.title}</div>
                  <div className="text-sm text-white/80 mt-1">{s.body}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const reasons = [
  { title: "Experienced & Trained Technicians", body: "Fully qualified, continually trained crews who know Australian pest behaviour inside out." },
  { title: "Latest Technology & Equipment", body: "Thermal imaging, moisture meters and reticulation systems — the tools that find hidden activity." },
  { title: "Safe, Approved & Eco-Friendly Chemicals", body: "APVMA-approved products chosen for effectiveness with family and pet safety in mind." },
  { title: "Fast, Reliable & Affordable Service", body: "Transparent quoting, on-time arrival, and same-day service where possible." },
  { title: "Satisfaction Guaranteed", body: "We stand behind every treatment. If it isn't right, we come back." },
];

function WhyUs() {
  return (
    <section className="bg-secondary py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-start">
        <div>
          <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">Why Choose Us</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl uppercase text-ink">
            Melbourne's <span className="text-brand">100% termite-proof</span> promise.
          </h2>
          <p className="mt-5 text-muted-foreground max-w-lg">
            We're a licensed, insured pest management team built on three principles: protect the property, protect the people, protect the environment. Every job is signed off with the paperwork to prove it.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={PHONE_HREF} className="inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 font-bold text-white shadow-brand hover:brightness-110 transition">
              <Phone className="h-4 w-4" /> Call {PHONE}
            </a>
            <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 rounded-md border-2 border-ink px-6 py-3 font-bold text-ink hover:bg-ink hover:text-white transition">
              <Mail className="h-4 w-4" /> Email us
            </a>
          </div>
        </div>
        <ul className="space-y-4">
          {reasons.map((r) => (
            <li key={r.title} className="flex gap-4 rounded-lg border border-border p-5 hover:border-brand transition bg-white">
              <CheckCircle2 className="h-6 w-6 text-brand shrink-0 mt-0.5" />
              <div>
                <div className="font-display uppercase text-ink">{r.title}</div>
                <div className="text-sm text-muted-foreground mt-1">{r.body}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    { name: "Sarah M.", area: "Craigieburn", quote: "Found active termites during our pre-purchase inspection. TermiTrack laid a full chemical barrier and issued the compliance certificate — total peace of mind." },
    { name: "David L.", area: "Coburg", quote: "Booked a general pest treatment and they were out the next day. Cockroaches gone, no smell, kids and dog totally fine." },
    { name: "Priya K.", area: "Point Cook", quote: "Professional, punctual and priced fairly. The technician walked me through every step and left the property spotless." },
  ];
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">What Clients Say</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl uppercase text-ink">
            Trusted across <span className="text-brand">Melbourne.</span>
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((t) => (
            <figure key={t.name} className="rounded-xl border border-border bg-secondary p-8">
              <div className="flex gap-1 text-brand">{"★★★★★"}</div>
              <blockquote className="mt-4 text-ink leading-relaxed">"{t.quote}"</blockquote>
              <figcaption className="mt-6 text-sm">
                <div className="font-display uppercase text-ink">{t.name}</div>
                <div className="text-muted-foreground">{t.area}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <Sectors />
        <WhyUs />
        <Testimonials />
        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
