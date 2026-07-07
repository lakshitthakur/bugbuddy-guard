import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Phone, Menu, X, Star, Mail, MessageSquare } from "lucide-react";
import { Logo } from "./Logo";
import { NAV, PHONE, PHONE_HREF, EMAIL } from "./constants";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border shadow-sm">
      {/* Compact top utility bar */}
      <div className="bg-ink text-white text-[11px] sm:text-xs">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-3">
          <div className="hidden md:flex items-center gap-2 text-white/80">
            <div className="flex text-brand">
              {[0,1,2,3,4].map((i) => <Star key={i} className="h-3 w-3 fill-current" />)}
            </div>
            <span className="font-semibold">4.9</span>
            <span className="text-white/50">·</span>
            <span>Trusted across Melbourne</span>
          </div>
          <div className="hidden lg:flex items-center gap-2 text-white/70">
            <span className="uppercase tracking-widest text-[10px] text-brand font-bold">AS 3660.1</span>
            <span>Compliant Termite Management</span>
          </div>
          <div className="flex items-center gap-3 sm:gap-4 w-full md:w-auto">
            <a href={PHONE_HREF} className="inline-flex items-center gap-1.5 hover:text-brand transition">
              <Phone className="h-3 w-3" /> <span className="font-semibold sm:hidden">{PHONE}</span>
              <span className="hidden sm:inline">{PHONE}</span>
            </a>
            <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-1.5 hover:text-brand transition">
              <Mail className="h-3 w-3" /> <span className="hidden sm:inline">Contact Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navbar — compact height */}
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Logo />
        <nav className="hidden xl:flex items-center gap-5 text-sm font-semibold text-ink">
          {NAV.filter((n) => !["/quote", "/contact"].includes(n.to)).map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="hover:text-brand transition whitespace-nowrap"
              activeProps={{ className: "text-brand" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={PHONE_HREF}
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-brand text-brand-foreground px-4 py-2 text-sm font-bold shadow-brand hover:brightness-110 transition whitespace-nowrap"
          >
            <Phone className="h-4 w-4" /> {PHONE}
          </a>
          <Link
            to="/quote"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-emerald-600 text-white px-4 py-2 text-sm font-bold hover:brightness-110 transition whitespace-nowrap"
          >
            <MessageSquare className="h-4 w-4" /> Quote
          </Link>
          <button
            aria-label="Toggle menu"
            className="xl:hidden p-2 rounded-md hover:bg-secondary"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="xl:hidden border-t border-border bg-white">
          <nav className="mx-auto max-w-7xl px-4 py-3 flex flex-col gap-1">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-md font-semibold text-ink hover:bg-secondary"
                activeProps={{ className: "text-brand bg-secondary" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Link
                to="/quote"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 text-white px-4 py-2.5 text-sm font-bold"
              >
                <MessageSquare className="h-4 w-4" /> Get Quote
              </Link>
              <a href={PHONE_HREF} className="inline-flex items-center justify-center gap-2 rounded-md bg-brand text-white px-4 py-2.5 text-sm font-bold">
                <Phone className="h-4 w-4" /> Call Now
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
