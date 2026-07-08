import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Phone, Menu, X, Star, Mail, ChevronRight, MessageSquare } from "lucide-react";
import { Logo } from "./Logo";
import { NAV, PHONE, PHONE_HREF, EMAIL } from "./constants";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className={`${open ? "relative" : "sticky top-0"} z-50 bg-white/95 backdrop-blur border-b border-border shadow-sm`}>
      {/* Compact top utility bar */}
      <div className="bg-ink text-white text-[11px] sm:text-xs">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-3">
          <div className="hidden md:flex items-center gap-2 text-white/80">
            <div className="flex text-brand">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-3 w-3 fill-current" />
              ))}
            </div>
            <span className="font-semibold">4.9</span>
            <span className="text-white/50">·</span>
            <span>Trusted across Melbourne</span>
          </div>
          <div className="hidden lg:flex items-center gap-2 text-white/70">
            <span className="uppercase tracking-widest text-[10px] text-brand font-bold">AS 3660.1</span>
            <span>Compliant Termite Management</span>
          </div>
          <div className="flex items-center gap-3 sm:gap-4 w-full md:w-auto md:justify-end">
            <a href={PHONE_HREF} className="inline-flex items-center gap-1.5 hover:text-brand transition">
              <Phone className="h-3 w-3" /> <span className="font-semibold">{PHONE}</span>
            </a>
            <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-1.5 hover:text-brand transition">
              <Mail className="h-3 w-3" /> <span className="hidden sm:inline">Contact Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navbar — logo + phone + single MENU button (like Flick) */}
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-3">
        <div className="min-w-0 flex-1 overflow-hidden">
          <Logo />
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 shrink-0">
          <a
            href={PHONE_HREF}
            aria-label={`Call ${PHONE}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand text-white h-10 w-10 sm:h-auto sm:w-auto sm:px-4 md:px-5 sm:py-2.5 md:py-3 text-sm md:text-base font-bold shadow-brand hover:brightness-110 transition whitespace-nowrap"
          >
            <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="hidden sm:inline">{PHONE}</span>
          </a>
          <Link
            to="/quote"
            aria-label="Get a free quote"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 text-white h-10 w-10 sm:h-auto sm:w-auto sm:px-4 md:px-5 sm:py-2.5 md:py-3 text-sm md:text-base font-bold hover:brightness-110 transition whitespace-nowrap"
          >
            <MessageSquare className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="hidden sm:inline">Quote</span>
          </Link>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex items-center justify-center h-10 w-10 sm:h-12 sm:w-12 rounded-md hover:bg-secondary transition shrink-0"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-6 w-6 sm:h-7 sm:w-7" />}
          </button>
        </div>
      </div>


      {/* Full-width dropdown panel that expands the same page */}
      {open && (
        <div className="border-t border-border bg-white shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-2 divide-y divide-border">
            <Link
              to="/quote"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-4 py-4 bg-emerald-600 text-white font-bold rounded-md my-2 hover:brightness-110 transition"
            >
              <span className="uppercase tracking-wide">Get Free Quote</span>
              <ChevronRight className="h-5 w-5" />
            </Link>
            {NAV.filter((n) => n.to !== "/quote").map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between px-4 py-4 font-bold uppercase tracking-wide text-ink hover:bg-secondary hover:text-brand transition"
                activeProps={{ className: "text-brand" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                <span>{n.label}</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
