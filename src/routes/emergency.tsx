import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Phone, Zap, ShieldAlert, Bug, Clock } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import termiteDamage from "@/assets/termite-damage.jpg";
import { PHONE, PHONE_HREF, WHATSAPP_HREF } from "@/components/site/constants";

export const Route = createFileRoute("/emergency")({
  head: () => ({
    meta: [
      { title: "Emergency Pest & Termite Response Melbourne — 24/7 | TermiTrack" },
      { name: "description", content: "24/7 emergency response for active termite infestations, wasp nests, rodent outbreaks and commercial pest emergencies across Melbourne." },
      { property: "og:title", content: "24/7 Emergency Pest Response — TermiTrack" },
      { property: "og:description", content: "Live termites? Wasp nest? Rodents? We respond same-day, 24/7." },
      { property: "og:image", content: termiteDamage },
    ],
  }),
  component: EmergencyPage,
});

function EmergencyPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        {/* Alert hero */}
        <section className="relative isolate overflow-hidden bg-brand text-brand-foreground">
          <div className="absolute inset-0 opacity-25">
            <img src={termiteDamage} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-brand via-brand/90 to-brand/70" />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/30 px-4 py-1.5 text-xs uppercase tracking-widest font-bold animate-pulse">
              <AlertTriangle className="h-3.5 w-3.5" /> 24/7 Emergency Line
            </div>
            <h1 className="mt-6 font-display text-5xl md:text-7xl uppercase leading-[0.95] max-w-3xl">
              Live infestation? <span className="text-black">Call us now.</span>
            </h1>
            <p className="mt-5 text-lg text-white/90 max-w-2xl">
              Active termites, wasps, rats or a commercial emergency? Our technicians respond across Melbourne 24 hours a day, 7 days a week.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={PHONE_HREF} className="inline-flex items-center gap-3 rounded-full bg-black text-white px-8 py-4 font-bold text-lg hover:bg-white hover:text-brand transition">
                <Phone className="h-5 w-5" /> {PHONE}
              </a>
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener" className="inline-flex items-center gap-3 rounded-full bg-emerald-600 text-white px-8 py-4 font-bold text-lg hover:brightness-110 transition">
                WhatsApp us
              </a>
            </div>
            <div className="mt-8 grid sm:grid-cols-3 gap-6 max-w-2xl">
              {[
                { icon: Clock, k: "< 60 min", l: "Callback promise" },
                { icon: Zap, k: "Same-day", l: "On-site response" },
                { icon: ShieldAlert, k: "24/7", l: "Any night, any weekend" },
              ].map(({ icon: Icon, k, l }) => (
                <div key={l} className="flex items-center gap-3">
                  <Icon className="h-8 w-8 shrink-0" />
                  <div>
                    <div className="font-display text-2xl leading-none">{k}</div>
                    <div className="text-xs text-white/80 uppercase tracking-widest mt-1">{l}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-4xl uppercase text-ink">When to call us <span className="text-brand">immediately.</span></h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: Bug, t: "Live termites visible", d: "Mud tubes, swarmers indoors, or timber that sounds hollow. Do NOT disturb — call us first." },
                { icon: AlertTriangle, t: "Wasp or bee nest near entry", d: "Aggressive swarms near doorways, playgrounds or eaves. Same-day removal." },
                { icon: ShieldAlert, t: "Rodent activity in commercial kitchen", d: "Sighting during trading hours risks health-inspection failure. Discreet urgent response." },
                { icon: Zap, t: "Post-storm pest surge", d: "Rains and heat drive ants, spiders and rodents indoors — treated on the day you call." },
                { icon: Bug, t: "Cockroach outbreak", d: "German cockroaches double in weeks. Fast response prevents infestation." },
                { icon: AlertTriangle, t: "Snake sightings", d: "We coordinate with licensed snake catchers for immediate safe relocation." },
              ].map(({ icon: Icon, t, d }) => (
                <article key={t} className="rounded-xl border-l-4 border-brand bg-secondary p-6">
                  <Icon className="h-6 w-6 text-brand" />
                  <h3 className="mt-3 font-display text-xl uppercase text-ink">{t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-ink text-ink-foreground py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">Don't wait</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl uppercase">Every hour matters with an active infestation.</h2>
            <a href={PHONE_HREF} className="mt-8 inline-flex items-center gap-3 rounded-full bg-brand text-white px-10 py-5 font-bold text-xl shadow-brand hover:brightness-110 transition">
              <Phone className="h-6 w-6" /> Call {PHONE}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
