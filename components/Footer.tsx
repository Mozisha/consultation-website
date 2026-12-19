import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { SocialIcons } from "./SocialIcons";
import { PendingValue } from "./Placeholder";
import { nav, site, whatsappLink, defaultWhatsappMessage } from "@/lib/site";
import { services } from "@/lib/services";

export function Footer() {
  const heading = "text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-gold";
  const link = "link-underline text-[0.92rem] text-white/65 transition-colors hover:text-white";

  return (
    <footer className="grain relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="container-x grid gap-14 pt-20 pb-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-7 max-w-sm text-[0.95rem] leading-relaxed text-white/60">
            Independent passport and immigration assistance, offering clear guidance through Nigerian
            passport, NIN, eVisa and travel documentation processes.
          </p>
          <a
            href={whatsappLink(defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-sm border border-gold/40 px-5 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-gold-warm transition-colors duration-300 hover:bg-gold hover:text-navy"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Chat on WhatsApp
          </a>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className={heading}>Quick Links</h2>
          <ul className="mt-6 space-y-3.5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className={heading}>Services</h2>
          <ul className="mt-6 space-y-3.5">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#service-${s.slug}`} className={link}>
                  {s.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className={heading}>Contact</h2>
          <ul className="mt-6 space-y-4 text-[0.92rem] text-white/70">
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <a href={site.contact.phoneHref} className="link-underline hover:text-white">
                {site.contact.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <a
                href={whatsappLink(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline hover:text-white"
              >
                WhatsApp us
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              {site.contact.email ? (
                <a href={`mailto:${site.contact.email}`} className="link-underline hover:text-white">
                  {site.contact.email}
                </a>
              ) : (
                <PendingValue label="Email" light />
              )}
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              {site.contact.address ? <span>{site.contact.address}</span> : <PendingValue label="Address" light />}
            </li>
          </ul>
          <div className="mt-8">
            <SocialIcons />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-8">
          <p className="max-w-4xl text-xs leading-relaxed text-white/45">
            <span className="font-semibold text-white/60">Disclaimer:</span> Seven Oceans Solutions is an
            independent assistance and consultancy service. We are not a government agency and are not
            affiliated with the Nigeria Immigration Service, the National Identity Management Commission or
            any other government immigration authority. We do not issue passports, visas or identification
            documents. All applications are processed, and all decisions made, by the relevant official
            authorities.
          </p>
          <div className="mt-6 flex flex-col gap-3 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Seven Oceans Solutions. All Rights Reserved.</p>
            <Link href="/contact" className="inline-flex items-center gap-1.5 text-white/60 hover:text-gold-warm">
              Speak with an advisor <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
