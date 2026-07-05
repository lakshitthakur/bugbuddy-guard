export const PHONE = "0433 360 099";
export const PHONE_HREF = "tel:+61433360099";
export const WHATSAPP_NUMBER = "61433360099";
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi TermiTrack — I'd like a free pest/termite quote.")}`;
export const EMAIL = "Termitrackpestmanagement@gmail.com";
export const ADDRESS = "18 Corringa Way, Craigieburn VIC 3064";
export const ACN = "699498327";
export const LICENCE = "L012996";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/termites", label: "Termites" },
  { to: "/pests", label: "Pests" },
  { to: "/commercial", label: "Commercial" },
  { to: "/gallery", label: "Gallery" },
  { to: "/pricing", label: "Pricing" },
  { to: "/testimonials", label: "Reviews" },
  { to: "/book", label: "Book" },
  { to: "/emergency", label: "Emergency" },
  { to: "/about", label: "About" },
  { to: "/quote", label: "Get Quote" },
  { to: "/contact", label: "Contact" },
] as const;
