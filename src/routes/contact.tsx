import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import inspectionImg from "@/assets/inspection.jpg";
import { PHONE, PHONE_HREF, EMAIL, ADDRESS, ACN, LICENCE } from "@/components/site/constants";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact TermiTrack | Free Pest Inspection Melbourne" },
      { name: "description", content: "Contact TermiTrack for a free pest or termite inspection anywhere in Melbourne. Call 0433 360 099 or send us a message." },
      { property: "og:title", content: "Contact TermiTrack — Free Inspection" },
      { property: "og:description", content: "Call, email or message TermiTrack for your free pest inspection." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <PageHero
          eyebrow="Contact"
          title="Book your free"
          highlight="inspection."
          subtitle="Call, email or send us a message. Most inspections booked within 24 hours across Melbourne."
          image={inspectionImg}
          imageAlt="Technician inspecting a Melbourne home"
        />

        <section className="bg-ink text-ink-foreground py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14">
            <div>
              <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">Get in touch</div>
              <h2 className="mt-3 font-display text-4xl md:text-5xl uppercase">
                We're ready when <span className="text-brand">you are.</span>
              </h2>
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
                    <div className="text-lg">{ADDRESS}</div>
                  </div>
                </li>
                <li className="flex gap-4 items-start">
                  <div className="h-11 w-11 rounded-full bg-brand grid place-items-center shrink-0"><Clock className="h-5 w-5 text-white" /></div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-white/50">Hours</div>
                    <div className="text-lg">Mon – Sat · 7am – 7pm</div>
                    <div className="text-sm text-white/60">Emergency call-out available 24/7</div>
                  </div>
                </li>
              </ul>
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/60">
                <div><span className="text-white/40">ACN:</span> {ACN}</div>
                <div><span className="text-white/40">Licence No:</span> {LICENCE}</div>
              </div>
            </div>
            <form
              className="rounded-2xl bg-white/5 border border-white/10 p-8 backdrop-blur h-fit"
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const body = `Name: ${data.get("name")}%0D%0APhone: ${data.get("phone")}%0D%0AProperty: ${data.get("property")}%0D%0AService: ${data.get("service")}%0D%0A%0D%0A${data.get("message")}`;
                window.location.href = `mailto:${EMAIL}?subject=Free Inspection Request&body=${body}`;
              }}
            >
              <div className="font-display text-xl uppercase">Request a free inspection</div>
              <div className="mt-6 grid gap-4">
                <input name="name" required placeholder="Your name" className="w-full rounded-md bg-white/10 border border-white/15 px-4 py-3 text-white placeholder:text-white/40 focus:border-brand outline-none" />
                <input name="phone" required placeholder="Phone number" className="w-full rounded-md bg-white/10 border border-white/15 px-4 py-3 text-white placeholder:text-white/40 focus:border-brand outline-none" />
                <input name="property" placeholder="Property address" className="w-full rounded-md bg-white/10 border border-white/15 px-4 py-3 text-white placeholder:text-white/40 focus:border-brand outline-none" />
                <select name="service" defaultValue="" className="w-full rounded-md bg-white/10 border border-white/15 px-4 py-3 text-white focus:border-brand outline-none">
                  <option value="" disabled className="bg-ink">Service required</option>
                  <option className="bg-ink">Termite inspection</option>
                  <option className="bg-ink">Termite treatment</option>
                  <option className="bg-ink">Pre-construction treatment</option>
                  <option className="bg-ink">General pest control</option>
                  <option className="bg-ink">Commercial program</option>
                  <option className="bg-ink">Other</option>
                </select>
                <textarea name="message" rows={4} placeholder="Tell us what you're seeing…" className="w-full rounded-md bg-white/10 border border-white/15 px-4 py-3 text-white placeholder:text-white/40 focus:border-brand outline-none resize-none" />
                <button type="submit" className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-brand px-6 py-4 font-bold text-white shadow-brand hover:brightness-110 transition">
                  Send request <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-4 text-xs text-white/50">* Free inspection subject to service area. Terms apply.</p>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
