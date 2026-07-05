import { Phone } from "lucide-react";
import { PHONE, PHONE_HREF } from "./constants";

export function CtaBand({
  title = "Don't wait for damage — protect your property today.",
  sub = "Free inspection · Competitive pricing · Same-day service available.",
}: {
  title?: string;
  sub?: string;
}) {
  return (
    <section className="bg-brand text-brand-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="font-display text-2xl md:text-3xl uppercase">{title}</div>
          <div className="text-white/85 text-sm mt-1">{sub}</div>
        </div>
        <a href={PHONE_HREF} className="inline-flex items-center gap-3 rounded-full bg-white text-brand px-8 py-4 font-bold hover:bg-ink hover:text-white transition">
          <Phone className="h-5 w-5" /> {PHONE}
        </a>
      </div>
    </section>
  );
}
