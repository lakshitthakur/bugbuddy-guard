import { createFileRoute } from "@tanstack/react-router";
import {
  Phone, Mail, MapPin, Home, Search, Shield, SprayCan, ClipboardCheck,
  Bug, CheckCircle2, Leaf, Users, BadgeCheck, Clock, DollarSign, Building2,
  ArrowRight,
} from "lucide-react";
import heroImg from "@/assets/hero-technician.jpg";
import termiteImg from "@/assets/termite-macro.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const PHONE = "0433 360 099";
const PHONE_HREF = "tel:+61433360099";
const EMAIL = "Termitrackpestmanagement@gmail.com";

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-3 group">
      <div className="relative h-11 w-11 shrink-0 rounded-full bg-black grid place-items-center ring-2 ring-gold">
        <Bug className="h-6 w-6 text-gold" strokeWidth={2.5} />
      </div>
      <div className="leading-none">
        <div className="font-display text-2xl tracking-tight">
          <span className="text-brand">TERMI</span>
          <span className={light ? "text-white" : "text-ink"}>TRACK</span>
        </div>
        <div className={`text-[10px] font-semibold tracking-[0.15em] mt-0.5 ${light ? "text-white/70" : "text-muted-foreground"}`}>
          100% PEST & TERMITE SOLUTION
        </div>
      </div>
    </a>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Logo />
        <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-ink">
          <a href="#services" className="hover:text-brand transition">Services</a>
          <a href="#pests" className="hover:text-brand transition">Pests We Control</a>
          <a href="#why" className="hover:text-brand transition">Why Us</a>
          <a href="#compliance" className="hover:text-brand transition">Compliance</a>
          <a href="#contact" className="hover:text-brand transition">Contact</a>
        </nav>
        <a
          href={PHONE_HREF}
          className="hidden sm:inline-flex items-center gap-2 rounded-full bg-brand text-brand-foreground px-5 py-2.5 text-sm font-bold shadow-brand hover:brightness-110 transition"
        >
          <Phone className="h-4 w-4" /> {PHONE}
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-ink text-ink-foreground">
      <div className="absolute inset-0">
        <img src={heroImg} alt="TermiTrack technician inspecting a Melbourne home" className="h-full w-full object-cover opacity-40" width={1600} height={1104} />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-transparent" />
      </div>
      <div className="absolute -left-20 top-0 h-full w-40 bg-brand rotate-6 hidden md:block opacity-90" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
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
            AS 3660.1 compliant termite treatments, inspections, and general pest
            management for residential, commercial and industrial properties across Melbourne.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={PHONE_HREF} className="inline-flex items-center gap-2 rounded-md bg-brand px-6 py-4 font-bold text-white shadow-brand hover:brightness-110 transition">
              <Phone className="h-5 w-5" /> Call {PHONE}
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-md border-2 border-white/30 bg-white/5 px-6 py-4 font-bold text-white hover:bg-white/10 transition">
              Book Free Inspection <ArrowRight className="h-4 w-4" />
            </a>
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
  { icon: Home, title: "Pre-Construction Termite Treatment", body: "Part A and Part B — long-term protection engineered into new constructions before the first slab is poured." },
  { icon: Search, title: "Termite Inspection & Treatment", body: "Detailed inspection using the latest detection equipment and effective, targeted treatment for active termite problems." },
  { icon: Shield, title: "Pest Control", body: "Comprehensive control programs for all common pests across commercial and residential properties." },
  { icon: SprayCan, title: "General Pest Management", body: "Cockroaches, ants, spiders, rodents, fleas, bed bugs, wasps, bees and more — handled by trained technicians." },
  { icon: ClipboardCheck, title: "Prevention & Maintenance", body: "Regular scheduled inspections and maintenance programs designed to keep your property pest-free year round." },
  { icon: BadgeCheck, title: "Compliance Certificates", body: "AS 3660.1 termite treatment compliance certificates issued on completion — builder & council ready." },
];

function Services() {
  return (
    <section id="services" className="bg-secondary py-24">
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
          {services.map(({ icon: Icon, title, body }) => (
            <article key={title} className="group relative overflow-hidden rounded-xl bg-white border border-border p-8 hover:border-brand hover:shadow-brand transition">
              <div className="absolute top-0 right-0 h-24 w-24 -translate-y-8 translate-x-8 rounded-full bg-brand/5 group-hover:bg-brand/10 transition" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-lg bg-brand text-white">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="relative mt-6 font-display text-xl uppercase text-ink">{title}</h3>
              <p className="relative mt-3 text-sm text-muted-foreground leading-relaxed">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const pests = ["Termites", "Cockroaches", "Ants", "Spiders", "Rodents", "Fleas", "Bed Bugs", "Wasps & Bees", "Silverfish"];

function Pests() {
  return (
    <section id="pests" className="relative bg-ink text-ink-foreground py-24 overflow-hidden">
      <img src={termiteImg} alt="" aria-hidden className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-25" width={1200} height={900} loading="lazy" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/95 to-ink/40" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between flex-wrap gap-6">
          <div>
            <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">Pests We Control</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl uppercase max-w-xl">
              If it crawls, flies or gnaws — <span className="text-brand">we handle it.</span>
            </h2>
          </div>
          <a href={PHONE_HREF} className="inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 font-bold text-white hover:brightness-110 transition">
            <Phone className="h-4 w-4" /> Get help now
          </a>
        </div>
        <div className="mt-12 grid grid-cols-3 lg:grid-cols-9 gap-3">
          {pests.map((p) => (
            <div key={p} className="rounded-lg bg-white/5 border border-white/10 hover:border-brand hover:bg-brand/10 transition px-4 py-6 text-center">
              <div className="mx-auto mb-3 h-10 w-10 rounded-full bg-brand grid place-items-center">
                <Bug className="h-5 w-5 text-white" />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider">{p}</div>
            </div>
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
    <section id="why" className="bg-white py-24">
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

function Compliance() {
  return (
    <section id="compliance" className="bg-secondary py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-10 items-stretch">
          <div className="lg:col-span-3 rounded-2xl bg-white border border-border p-10 shadow-ink">
            <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">Termite Treatment Compliance</div>
            <h2 className="mt-3 font-display text-3xl md:text-4xl uppercase text-ink">
              In accordance with <span className="text-brand">AS 3660.1</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Every termite management system we install is documented on a full Compliance Certificate — the same document your builder, surveyor or council will ask for.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {[
                "Chemical Soil Treatment (Termiticide Barrier)",
                "Physical Barrier",
                "Reticulation System",
                "New Building Work & Existing Structures",
              ].map((t) => (
                <div key={t} className="flex gap-3 items-start">
                  <div className="h-2 w-2 mt-2 rounded-full bg-brand shrink-0" />
                  <div className="text-sm font-semibold text-ink">{t}</div>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-lg bg-secondary p-5 text-sm text-muted-foreground">
              This certificate does not constitute a guarantee against termite attack. Regular inspections are recommended to ensure the system remains effective — at least every <span className="font-bold text-ink">12 months</span>.
            </div>
          </div>
          <div className="lg:col-span-2 rounded-2xl bg-ink text-ink-foreground p-10 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">Do Not</div>
              <h3 className="mt-3 font-display text-2xl uppercase">Protect the barrier</h3>
              <ul className="mt-6 space-y-4 text-sm">
                {[
                  "Drill or penetrate into barrier",
                  "Remove soil or disturb barrier",
                  "Use chemicals against barrier",
                ].map((t) => (
                  <li key={t} className="flex gap-3 items-start">
                    <span className="mt-1 h-5 w-5 rounded-full bg-brand grid place-items-center text-white text-[10px] font-bold">✕</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 rounded-lg bg-brand p-5">
              <div className="font-display uppercase text-lg">Do not remove this label</div>
              <div className="text-xs text-white/80 mt-1">A treated property must retain its installation label for future reference.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CtaBand() {
  return (
    <section className="bg-brand text-brand-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="font-display text-2xl md:text-3xl uppercase">Don't wait for damage — protect your property today.</div>
          <div className="text-white/85 text-sm mt-1">Free inspection · Competitive pricing · Same-day service available.</div>
        </div>
        <a href={PHONE_HREF} className="inline-flex items-center gap-3 rounded-full bg-white text-brand px-8 py-4 font-bold hover:bg-ink hover:text-white transition">
          <Phone className="h-5 w-5" /> {PHONE}
        </a>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-ink text-ink-foreground py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14">
        <div>
          <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">Contact</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl uppercase">
            Get your <span className="text-brand">free inspection</span> booked.
          </h2>
          <p className="mt-5 text-white/70 max-w-md">
            Call, email or send us a message. We'll confirm a time that suits you — most inspections booked within 24 hours.
          </p>
          <ul className="mt-10 space-y-5">
            <li className="flex gap-4 items-start">
              <div className="h-11 w-11 rounded-full bg-brand grid place-items-center shrink-0"><Phone className="h-5 w-5 text-white" /></div>
              <div>
                <div className="text-xs uppercase tracking-widest text-white/50">Call us</div>
                <a href={PHONE_HREF} className="font-display text-2xl">{PHONE}</a>
              </div>
            </li>
            <li className="flex gap-4 items-start">
              <div className="h-11 w-11 rounded-full bg-brand grid place-items-center shrink-0"><Mail className="h-5 w-5 text-white" /></div>
              <div>
                <div className="text-xs uppercase tracking-widest text-white/50">Email</div>
                <a href={`mailto:${EMAIL}`} className="text-lg break-all hover:text-brand transition">{EMAIL}</a>
              </div>
            </li>
            <li className="flex gap-4 items-start">
              <div className="h-11 w-11 rounded-full bg-brand grid place-items-center shrink-0"><MapPin className="h-5 w-5 text-white" /></div>
              <div>
                <div className="text-xs uppercase tracking-widest text-white/50">Office</div>
                <div className="text-lg">18 Corringa Way, Craigieburn VIC 3064</div>
              </div>
            </li>
          </ul>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/60">
            <div><span className="text-white/40">ACN:</span> 699498327</div>
            <div><span className="text-white/40">Licence No:</span> L012996</div>
          </div>
        </div>
        <form
          className="rounded-2xl bg-white/5 border border-white/10 p-8 backdrop-blur"
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            const body = `Name: ${data.get("name")}%0D%0APhone: ${data.get("phone")}%0D%0AProperty: ${data.get("property")}%0D%0A%0D%0A${data.get("message")}`;
            window.location.href = `mailto:${EMAIL}?subject=Free Inspection Request&body=${body}`;
          }}
        >
          <div className="font-display text-xl uppercase">Request a free inspection</div>
          <div className="mt-6 grid gap-4">
            <input name="name" required placeholder="Your name" className="w-full rounded-md bg-white/10 border border-white/15 px-4 py-3 text-white placeholder:text-white/40 focus:border-brand outline-none" />
            <input name="phone" required placeholder="Phone number" className="w-full rounded-md bg-white/10 border border-white/15 px-4 py-3 text-white placeholder:text-white/40 focus:border-brand outline-none" />
            <input name="property" placeholder="Property address" className="w-full rounded-md bg-white/10 border border-white/15 px-4 py-3 text-white placeholder:text-white/40 focus:border-brand outline-none" />
            <textarea name="message" rows={4} placeholder="Tell us what you're seeing (termites, ants, rodents…)" className="w-full rounded-md bg-white/10 border border-white/15 px-4 py-3 text-white placeholder:text-white/40 focus:border-brand outline-none resize-none" />
            <button type="submit" className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-brand px-6 py-4 font-bold text-white shadow-brand hover:brightness-110 transition">
              Send request <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-4 text-xs text-white/50">* Free inspection subject to service area. Terms apply.</p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-black text-white/70 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-10">
        <div>
          <Logo light />
          <p className="mt-5 text-sm text-white/60 max-w-sm">
            Servicing residential, commercial and industrial properties across Melbourne with fully licensed and insured pest management.
          </p>
        </div>
        <div>
          <div className="font-display uppercase text-white text-sm">Explore</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#services" className="hover:text-brand">Services</a></li>
            <li><a href="#pests" className="hover:text-brand">Pests we control</a></li>
            <li><a href="#why" className="hover:text-brand">Why choose us</a></li>
            <li><a href="#compliance" className="hover:text-brand">Compliance (AS 3660.1)</a></li>
            <li><a href="#contact" className="hover:text-brand">Contact</a></li>
          </ul>
        </div>
        <div>
          <div className="font-display uppercase text-white text-sm">Contact</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href={PHONE_HREF} className="hover:text-brand">{PHONE}</a></li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-brand break-all">{EMAIL}</a></li>
            <li>18 Corringa Way, Craigieburn VIC 3064</li>
            <li className="text-white/40 pt-2">ACN 699498327 · Licence L012996</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-white/10 text-xs text-white/40 flex flex-wrap justify-between gap-2">
        <div>© {new Date().getFullYear()} TermiTrack Pest Management. All rights reserved.</div>
        <div>100% Pest & Termite Solution</div>
      </div>
    </footer>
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
        <Pests />
        <WhyUs />
        <Compliance />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
