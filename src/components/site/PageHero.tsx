import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function PageHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
      <div className="absolute inset-0">
        <img src={image} alt={imageAlt} className="h-full w-full object-cover opacity-35" width={1600} height={1100} />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
      </div>
      <div className="absolute -left-20 top-0 h-full w-40 bg-brand rotate-6 hidden md:block opacity-90" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <nav className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/60">
          <Link to="/" className="hover:text-brand">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-white">{eyebrow}</span>
        </nav>
        <h1 className="mt-5 font-display text-5xl md:text-6xl uppercase leading-[0.95] max-w-3xl">
          {title} {highlight && <span className="text-brand">{highlight}</span>}
        </h1>
        <p className="mt-5 text-lg text-white/80 max-w-2xl">{subtitle}</p>
      </div>
    </section>
  );
}
