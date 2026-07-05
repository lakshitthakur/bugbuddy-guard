import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CalendarDays, Clock, CheckCircle2, ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import inspection from "@/assets/inspection.jpg";
import { EMAIL, PHONE, PHONE_HREF } from "@/components/site/constants";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book Online | TermiTrack Pest Control Melbourne" },
      { name: "description", content: "Pick a date and time online for your termite inspection or pest treatment. Instant confirmation from TermiTrack Melbourne." },
      { property: "og:title", content: "Book Online — TermiTrack" },
      { property: "og:description", content: "Reserve your inspection date and time in under a minute." },
      { property: "og:image", content: inspection },
    ],
  }),
  component: BookPage,
});

const SLOTS = ["7:00 AM", "9:00 AM", "11:00 AM", "1:00 PM", "3:00 PM", "5:00 PM"];
const SERVICES = ["Termite inspection", "Termite treatment", "General pest control", "Rodent control", "Commercial assessment"];

function BookPage() {
  const [monthOffset, setMonthOffset] = useState(0);
  const [date, setDate] = useState<Date | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [service, setService] = useState(SERVICES[0]);
  const [confirmed, setConfirmed] = useState<null | { ref: string }>(null);

  const monthDate = useMemo(() => {
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() + monthOffset);
    return d;
  }, [monthOffset]);

  const days = useMemo(() => {
    const first = new Date(monthDate);
    const pad = first.getDay();
    const daysInMonth = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    const cells: (Date | null)[] = Array(pad).fill(null);
    for (let i = 1; i <= daysInMonth; i++) cells.push(new Date(first.getFullYear(), first.getMonth(), i));
    return cells;
  }, [monthDate]);

  const today = new Date(); today.setHours(0, 0, 0, 0);

  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <PageHero
          eyebrow="Book Online"
          title="Reserve your"
          highlight="inspection."
          subtitle="Pick any available date and time — we'll confirm by phone within 1 business hour."
          image={inspection}
          imageAlt="TermiTrack technician arriving on site"
        />

        {confirmed ? (
          <section className="bg-secondary py-24">
            <div className="mx-auto max-w-2xl px-4 text-center">
              <div className="mx-auto h-16 w-16 rounded-full bg-brand/10 grid place-items-center text-brand">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="mt-6 font-display text-4xl uppercase text-ink">Booking received</h2>
              <p className="mt-3 text-muted-foreground">
                Reference <span className="font-mono text-ink">{confirmed.ref}</span>. We've received your requested slot — a TermiTrack coordinator will call to confirm within 1 business hour.
              </p>
              <a href={PHONE_HREF} className="mt-8 inline-flex items-center gap-2 rounded-md bg-brand text-white px-6 py-3 font-bold shadow-brand">
                Need it sooner? Call {PHONE}
              </a>
            </div>
          </section>
        ) : (
          <section className="bg-secondary py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8">
              {/* Calendar */}
              <div className="rounded-2xl bg-white border border-border p-8 shadow-sm">
                <div className="flex items-center gap-3">
                  <CalendarDays className="h-5 w-5 text-brand" />
                  <h3 className="font-display text-xl uppercase text-ink">1. Pick a date</h3>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <button onClick={() => setMonthOffset((m) => Math.max(0, m - 1))} className="text-sm px-3 py-1.5 rounded-md hover:bg-secondary disabled:opacity-40" disabled={monthOffset === 0}>← Prev</button>
                  <div className="font-semibold text-ink">
                    {monthDate.toLocaleString("en-AU", { month: "long", year: "numeric" })}
                  </div>
                  <button onClick={() => setMonthOffset((m) => Math.min(3, m + 1))} className="text-sm px-3 py-1.5 rounded-md hover:bg-secondary">Next →</button>
                </div>

                <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs uppercase tracking-widest text-muted-foreground">
                  {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <div key={i}>{d}</div>)}
                </div>
                <div className="mt-2 grid grid-cols-7 gap-1">
                  {days.map((d, i) => {
                    if (!d) return <div key={i} />;
                    const past = d < today;
                    const sunday = d.getDay() === 0;
                    const disabled = past || sunday;
                    const selected = date && d.toDateString() === date.toDateString();
                    return (
                      <button
                        key={i}
                        disabled={disabled}
                        onClick={() => setDate(d)}
                        className={`aspect-square rounded-md text-sm font-semibold transition ${
                          selected ? "bg-brand text-white shadow-brand" :
                          disabled ? "text-muted-foreground/40 cursor-not-allowed" :
                          "hover:bg-brand/10 text-ink"
                        }`}
                      >
                        {d.getDate()}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-4 text-xs text-muted-foreground">Sundays reserved for emergency callouts only. Call {PHONE}.</p>
              </div>

              {/* Slot + service */}
              <div className="rounded-2xl bg-white border border-border p-8 shadow-sm">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-brand" />
                  <h3 className="font-display text-xl uppercase text-ink">2. Pick a time</h3>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-2">
                  {SLOTS.map((s) => (
                    <button
                      key={s}
                      disabled={!date}
                      onClick={() => setSlot(s)}
                      className={`rounded-md py-3 text-sm font-semibold transition border ${
                        !date ? "border-input text-muted-foreground/40 cursor-not-allowed" :
                        slot === s ? "bg-brand text-white border-brand shadow-brand" :
                        "border-input hover:border-brand text-ink"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>

                <div className="mt-8">
                  <h3 className="font-display text-xl uppercase text-ink">3. Service</h3>
                  <select value={service} onChange={(e) => setService(e.target.value)} className="mt-4 w-full rounded-md border border-input bg-white px-4 py-3 focus:border-brand outline-none">
                    {SERVICES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>

                <form
                  className="mt-8 grid gap-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!date || !slot) return;
                    const d = new FormData(e.currentTarget);
                    const ref = "TT" + Math.random().toString(36).slice(2, 7).toUpperCase();
                    const body = `Ref: ${ref}%0D%0ADate: ${date.toDateString()}%0D%0ATime: ${slot}%0D%0AService: ${service}%0D%0AName: ${d.get("name")}%0D%0APhone: ${d.get("phone")}%0D%0AAddress: ${d.get("address")}`;
                    window.location.href = `mailto:${EMAIL}?subject=Online Booking ${ref}&body=${body}`;
                    setConfirmed({ ref });
                  }}
                >
                  <input name="name" required placeholder="Your name" className="w-full rounded-md border border-input bg-white px-4 py-3 focus:border-brand outline-none" />
                  <input name="phone" required placeholder="Phone" className="w-full rounded-md border border-input bg-white px-4 py-3 focus:border-brand outline-none" />
                  <input name="address" required placeholder="Property address" className="w-full rounded-md border border-input bg-white px-4 py-3 focus:border-brand outline-none" />
                  <button type="submit" disabled={!date || !slot} className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-brand px-6 py-4 font-bold text-white shadow-brand hover:brightness-110 transition disabled:opacity-50 disabled:cursor-not-allowed">
                    Confirm booking <ArrowRight className="h-4 w-4" />
                  </button>
                  {(!date || !slot) && <p className="text-xs text-muted-foreground text-center">Select a date and time above to enable booking.</p>}
                </form>
              </div>
            </div>
          </section>
        )}

        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
