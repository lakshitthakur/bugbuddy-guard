import { useEffect, useState } from "react";
import { Phone, MessageSquare } from "lucide-react";
import { PHONE, PHONE_HREF } from "./constants";

export function FloatingCall() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed z-[60] bottom-5 right-5 flex flex-col gap-3 transition-all duration-300 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <a
        href="/contact"
        aria-label="Get free quote"
        className="hidden sm:inline-flex items-center gap-2 rounded-full bg-ink text-white px-5 py-3 font-bold shadow-2xl hover:brightness-125 transition"
      >
        <MessageSquare className="h-5 w-5 text-brand" /> Free Quote
      </a>
      <a
        href={PHONE_HREF}
        aria-label={`Call ${PHONE}`}
        className="inline-flex items-center gap-2 rounded-full bg-brand text-white pl-4 pr-6 py-3 font-bold shadow-brand hover:brightness-110 transition animate-pulse-slow"
      >
        <span className="grid place-items-center h-8 w-8 rounded-full bg-white/20">
          <Phone className="h-4 w-4" />
        </span>
        <span className="hidden sm:inline">Call {PHONE}</span>
        <span className="sm:hidden">Call Now</span>
      </a>
    </div>
  );
}
