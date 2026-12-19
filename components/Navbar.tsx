"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { buttonClass } from "./Button";
import { nav, site, whatsappLink, defaultWhatsappMessage } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll and allow Escape to close while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-premium ${
        solid
          ? "bg-navy/95 shadow-[0_1px_0_rgba(147,182,255,0.18)] backdrop-blur-md"
          : "bg-gradient-to-b from-navy/70 to-transparent"
      }`}
    >
      <div
        className={`container-x flex items-center justify-between transition-all duration-500 ease-premium ${
          scrolled ? "h-[72px]" : "h-[88px]"
        }`}
      >
        <Logo tone="light" />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative py-2 text-[0.82rem] font-medium tracking-[0.06em] transition-colors duration-300 ${
                    isActive(item.href) ? "text-accent-light" : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-500 ease-premium ${
                      isActive(item.href) ? "w-full" : "w-0"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={site.contact.phoneHref}
            className="flex items-center gap-2 text-[0.8rem] font-medium text-white/75 transition-colors hover:text-accent-light xl:flex"
          >
            <Phone className="h-3.5 w-3.5 text-accent" aria-hidden />
            <span className="hidden xl:inline">{site.contact.phoneDisplay}</span>
            <span className="sr-only xl:hidden">Call {site.contact.phoneDisplay}</span>
          </a>
          <Link href="/contact" className={buttonClass("accent", "px-5 py-3 text-[0.72rem]")}>
            Get Assistance
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-accent lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grain fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto bg-navy lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pt-10 pb-10">
              <ul className="space-y-1">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={item.href}
                      onNavigate={() => setOpen(false)}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`flex items-baseline gap-4 border-b border-white/10 py-5 font-title text-[1.4rem] ${
                        isActive(item.href) ? "text-accent-light" : "text-white"
                      }`}
                    >
                      <span className="font-sans text-xs tracking-[0.2em] text-accent/70">0{i + 1}</span>
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="mt-auto space-y-3 pt-10"
              >
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className={buttonClass("accent", "w-full")}
                >
                  Get Assistance
                </Link>
                <a
                  href={whatsappLink(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass("outline-light", "w-full")}
                >
                  WhatsApp {site.contact.phoneDisplay}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
