import { useEffect, useState } from "react";
import { Phone, MessageSquare, MessageCircle, X } from "lucide-react";
import { PHONE, PHONE_HREF, WHATSAPP_HREF } from "./constants";

export function FloatingCall() {
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed z-[60] bottom-5 right-5 flex flex-col items-end gap-3 transition-all duration-300 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      {open && (
        <div className="flex flex-col items-end gap-3 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener" className="inline-flex items-center gap-3 rounded-full bg-[#25D366] text-white pl-4 pr-5 py-3 font-bold shadow-2xl hover:brightness-110 transition">
            <MessageCircle className="h-5 w-5" /> WhatsApp
          </a>
          <a href={`sms:+${PHONE_HREF.replace(/\D/g, "")}`} className="inline-flex items-center gap-3 rounded-full bg-blue-600 text-white pl-4 pr-5 py-3 font-bold shadow-2xl hover:brightness-110 transition">
            <MessageSquare className="h-5 w-5" /> SMS
          </a>
          <a href="/quote" className="inline-flex items-center gap-3 rounded-full bg-ink text-white pl-4 pr-5 py-3 font-bold shadow-2xl hover:brightness-125 transition">
            <span className="text-brand">✎</span> Free Quote
          </a>
          <a href={PHONE_HREF} className="inline-flex items-center gap-3 rounded-full bg-brand text-white pl-4 pr-5 py-3 font-bold shadow-brand hover:brightness-110 transition">
            <Phone className="h-5 w-5" /> Call {PHONE}
          </a>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close contact menu" : "Open contact menu"}
        className="h-14 w-14 rounded-full bg-brand text-white grid place-items-center shadow-brand hover:brightness-110 transition"
      >
        {open ? <X className="h-6 w-6" /> : (
          <span className="relative">
            <Phone className="h-6 w-6" />
            <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-brand animate-pulse" />
          </span>
        )}
      </button>
    </div>
  );
}
