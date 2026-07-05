import { Link } from "@tanstack/react-router";
import { Bug } from "lucide-react";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3 group">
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
    </Link>
  );
}
