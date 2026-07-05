import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Phone, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { NAV, PHONE, PHONE_HREF } from "./constants";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border">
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
