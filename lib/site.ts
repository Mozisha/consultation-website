/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION — the single place to update company details.
 * ─────────────────────────────────────────────────────────────
 *  Any value set to `null` is still waiting on the client. The site
 *  shows a clearly labelled "to be confirmed" placeholder wherever a
 *  null value is used, so nothing is ever invented.
 */

export const site = {
  name: "Seven Oceans Solutions",
  shortName: "Seven Oceans",
  tagline: "Reliable Guidance. Clear Processes. Global Opportunities.",
  description:
    "Independent passport and immigration assistance: Nigerian passport application support, application tracking, NIN, eVisa and travel documentation guidance.",

  /** Public URL of the live site. Used for SEO metadata, sitemap and robots. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.sevenoceanssolutions.com",

  contact: {
    /** From the promotional flyer. */
    phoneDisplay: "+27 81 240 4428",
    phoneHref: "tel:+27812404428",
    /** International format, digits only, for wa.me links. */
    whatsappNumber: "27812404428",

    email: "mr.emekamba@icloud.com" as string | null,
    /** CLIENT TO PROVIDE */
    address: null as string | null,
    /** CLIENT TO PROVIDE, e.g. "Mon–Fri, 08:00–17:00 SAST" */
    hours: null as string | null,
  },

  /** CLIENT TO PROVIDE: paste full profile URLs. Empty ones show as placeholders. */
  social: {
    facebook: null as string | null,
    instagram: null as string | null,
    linkedin: null as string | null,
    x: null as string | null,
  },

  /**
   * Statements from the promotional flyer that need the client's confirmation
   * before they are published as service commitments. Keep `false` until
   * confirmed in writing; switching to `true` shows them on the Services page
   * as indicative figures with a disclaimer.
   */
  publishFlyerClaims: false,
  flyerClaims: {
    passportTimeframe: "9 working days",
    ninTimeframe: "3 to 5 working days",
    freeCounselling: true,
  },
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
] as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const defaultWhatsappMessage =
  "Hello Seven Oceans Solutions, I would like some guidance with my application.";
