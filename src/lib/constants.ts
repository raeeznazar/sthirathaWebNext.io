export const SITE = {
  name: "Sthiratha",
  fullName: "Sthiratha Press & Digital Printing",
  url: "https://www.sthiratha.in",
  description:
    "Sthiratha is a Kozhikode printing house since 1980: digital & offset printing, photocopy, hard & spiral binding, ID card printing, pre-ink stamps, Malayalam & English DTP and office stationery. Send your file on WhatsApp for a quote.",
  themeColor: "#2f55d4",
  founded: 1980,
} as const;

export const CONTACT = {
  email: "sthirathapress@gmail.com",
  website: "www.sthiratha.in",
  whatsapp: "+919847166333",
  whatsappHref: "https://wa.me/919847166333",
  phone: "+91 98471 66333",
  phoneHref: "tel:+919847166333",
  hours: "Mon–Sat, 9:30 AM – 7:30 PM",
  address:
    "S.K. Arcade, Kannur Road, West Nadakkave, Vandipetta, West Hill, Kozhikode, Kerala 673011",
  mapsQuery: "Sthiratha Press S.K. Arcade Kannur Road West Nadakkave Kozhikode 673011",
} as const;

/** Builds a wa.me link with a ready-typed message so customers never face a blank chat. */
export function whatsappLink(message?: string): string {
  if (!message) return CONTACT.whatsappHref;
  return `${CONTACT.whatsappHref}?text=${encodeURIComponent(message)}`;
}

export const MAPS_DIRECTIONS_HREF = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  CONTACT.mapsQuery,
)}`;
export const MAPS_EMBED_SRC = `https://www.google.com/maps?q=${encodeURIComponent(
  CONTACT.mapsQuery,
)}&output=embed`;

/** `key` matches the section id used by the header's scroll-spy. */
export const NAV_LINKS = [
  { label: "Home", href: "/#home", key: "home" },
  { label: "Services", href: "/#services", key: "services" },
  { label: "How it works", href: "/#process", key: "process" },
  { label: "About", href: "/about", key: "about" },
  { label: "Contact", href: "/#contact", key: "contact" },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Contact us", href: "/#contact" },
] as const;

/** Prefilled WhatsApp text. Always English: it is read by shop staff, not by the visitor. */
export const QUOTE_MESSAGE = "Hi Sthiratha, I'd like a quote for printing.";
