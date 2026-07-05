import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import termiteDamage from "@/assets/termite-damage.jpg";
import termiteMacro from "@/assets/termite-macro.jpg";
import inspection from "@/assets/inspection.jpg";
import spraying from "@/assets/spraying.jpg";
import residential from "@/assets/residential.jpg";
import commercial from "@/assets/commercial.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Before & After Gallery | TermiTrack Pest Control Melbourne" },
      { name: "description", content: "Real before-and-after photos from Melbourne termite jobs, pest treatments and commercial pest control programs by TermiTrack." },
      { property: "og:title", content: "Before & After — Real TermiTrack Jobs" },
      { property: "og:description", content: "See real termite damage and how we treat it." },
      { property: "og:image", content: termiteDamage },
    ],
  }),
  component: GalleryPage,
});

const CASES = [
  { before: termiteDamage, after: residential, title: "Subterranean termite damage — Craigieburn", body: "Extensive skirting damage repaired after full chemical soil treatment and monitoring stations installed." },
  { before: termiteMacro, after: inspection, title: "Active colony behind kitchen wall — Epping", body: "Live colony identified with thermal imaging. Baited and eliminated within 4 weeks." },
  { before: spraying, after: commercial, title: "Commercial rodent program — Somerton", body: "24-station perimeter baiting network installed. Zero activity across two consecutive quarterly audits." },
];

function GalleryPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <PageHero
          eyebrow="Gallery"
          title="Before &"
          highlight="after."
          subtitle="Real jobs from real Melbourne properties. Slide to compare — this is what termites do, and how we fix it."
          image={termiteDamage}
          imageAlt="Termite damage close-up"
        />

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
            {CASES.map((c, i) => (
              <Case key={i} {...c} reverse={i % 2 === 1} />
            ))}
          </div>
        </section>

        <CtaBand title="Worried about damage in your home?" sub="Free inspection — we'll show you what's really going on." />
      </main>
      <Footer />
    </div>
  );
}

function Case({ before, after, title, body, reverse }: { before: string; after: string; title: string; body: string; reverse?: boolean }) {
  const [pos, setPos] = useState(50);
  return (
    <div className={`grid lg:grid-cols-5 gap-10 items-center ${reverse ? "lg:[direction:rtl]" : ""}`}>
      <div className="lg:col-span-3 [direction:ltr]">
        <div
          className="relative w-full aspect-[4/3] overflow-hidden rounded-2xl border border-border select-none"
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setPos(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)));
          }}
          onTouchMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const x = e.touches[0].clientX - r.left;
            setPos(Math.max(0, Math.min(100, (x / r.width) * 100)));
          }}
        >
          <img src={after} alt="After treatment" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
            <img src={before} alt="Before treatment" className="absolute inset-0 h-full w-full object-cover" style={{ width: `${100 / (pos / 100)}%`, maxWidth: "none" }} />
          </div>
          <div className="absolute top-3 left-3 rounded-md bg-brand text-white text-xs font-bold px-3 py-1 uppercase tracking-widest">Before</div>
          <div className="absolute top-3 right-3 rounded-md bg-emerald-600 text-white text-xs font-bold px-3 py-1 uppercase tracking-widest">After</div>
          <div className="absolute inset-y-0 w-1 bg-white shadow-2xl pointer-events-none" style={{ left: `calc(${pos}% - 2px)` }}>
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-10 w-10 rounded-full bg-white border-2 border-brand grid place-items-center text-brand font-bold shadow-lg">⇔</div>
          </div>
        </div>
        <p className="mt-3 text-xs uppercase tracking-widest text-muted-foreground text-center">Drag / hover across the image to compare</p>
      </div>
      <div className="lg:col-span-2 [direction:ltr]">
        <div className="text-xs font-bold tracking-[0.2em] text-brand uppercase">Case study</div>
        <h3 className="mt-2 font-display text-3xl uppercase text-ink">{title}</h3>
        <p className="mt-4 text-muted-foreground leading-relaxed">{body}</p>
      </div>
    </div>
  );
}
