import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { NAV, PHONE, PHONE_HREF, EMAIL, ADDRESS, ACN, LICENCE } from "./constants";

export function Footer() {
  return (
    <footer className="bg-black text-white/70 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-5 text-sm text-white/60 max-w-md">
            Servicing residential, commercial and industrial properties across
            Melbourne with fully licensed and insured pest management. AS 3660.1
            compliant termite treatments, inspections, and full-spectrum pest control.
          </p>
        </div>
        <div>
          <div className="font-display uppercase text-white text-sm">Explore</div>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-brand">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-display uppercase text-white text-sm">Contact</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href={PHONE_HREF} className="hover:text-brand">{PHONE}</a></li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-brand break-all">{EMAIL}</a></li>
            <li>{ADDRESS}</li>
            <li className="text-white/40 pt-2">ACN {ACN} · Licence {LICENCE}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-white/10 text-xs text-white/40 flex flex-wrap justify-between gap-2">
        <div>© {new Date().getFullYear()} TermiTrack Pest Management. All rights reserved.</div>
        <div>100% Pest & Termite Solution</div>
      </div>
    </footer>
  );
}
