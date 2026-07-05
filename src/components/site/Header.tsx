import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Phone, Menu, X, Star, Mail, MessageSquare } from "lucide-react";
import { Logo } from "./Logo";
import { NAV, PHONE, PHONE_HREF, EMAIL } from "./constants";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border shadow-sm">
      {/* Top utility bar — always-visible marketing CTAs like Flick */}
      <div className="bg-ink text-white text-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-4">
          <div className="hidden md:flex items-center gap-2 text-white/80">
            <div className="flex text-brand">
              {[0,1,2,3,4].map((i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
            </div>
            <span className="font-semibold">4.9</span>
            <span className="text-white/50">·</span>
            <span>Trusted across Melbourne</span>
          </div>
          <div className="hidden md:flex items-center gap-2 text-white/70">
            <span className="uppercase tracking-widest text-[10px] text-brand font-bold">AS 3660.1</span>
            <span>Compliant Termite Management</span>
          </div>
          <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 hover:text-brand transition">
            <Mail className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Contact Us</span>
          </a>
        </div>
      </div>

      {/* Persistent Quote / Call bar (mobile-first, like screenshot) */}
      <div className="sm:hidden bg-brand/5 border-b border-brand/20">
        <div className="mx-auto max-w-7xl px-3 py-2 flex items-center gap-2">
          <Link to="/contact" className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 text-white px-3 py-2 text-xs font-bold shadow hover:brightness-110 transition">
            <MessageSquare className="h-4 w-4" /> GET FREE QUOTE
          </Link>
          <a href={PHONE_HREF} className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-brand text-white px-3 py-2 text-xs font-bold shadow-brand hover:brightness-110 transition">
            <Phone className="h-4 w-4" /> CALL NOW
          </a>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Logo />
        <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-ink">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="hover:text-brand transition"
              activeProps={{ className: "text-brand" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={PHONE_HREF}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-brand text-brand-foreground px-5 py-2.5 text-sm font-bold shadow-brand hover:brightness-110 transition"
          >
            <Phone className="h-4 w-4" /> {PHONE}
          </a>
          <button
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-md hover:bg-secondary"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-white">
          <nav className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="px-3 py-3 rounded-md font-semibold text-ink hover:bg-secondary"
                activeProps={{ className: "text-brand bg-secondary" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
            <a href={PHONE_HREF} className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-brand text-white px-5 py-3 font-bold">
              <Phone className="h-4 w-4" /> {PHONE}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
