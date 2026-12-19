"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { ButtonLink } from "./Button";
import { whatsappLink, defaultWhatsappMessage, site } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

const highlights = [
  { k: "Passport", v: "Application assistance" },
  { k: "Tracking", v: "Progress & status support" },
  { k: "NIN", v: "Enrolment guidance" },
  { k: "eVisa", v: "Documentation support" },
];

export function HomeHero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1, delay, ease },
        };

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy">
      <motion.div
        className="absolute inset-0 -z-20"
        initial={reduce ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease }}
      >
        <Image
          src="/images/hero-airport.jpg"
          alt="An aircraft at an international airport gate at golden hour"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[center_45%]"
        />
      </motion.div>
      {/* Overlays for legibility */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/95 via-navy/75 to-navy/25" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-transparent to-navy/40" />

      <div className="container-x flex flex-1 flex-col justify-center pt-32 pb-16 sm:pt-40">
        <div className="max-w-3xl">
          <motion.h1
            {...rise(0.3)}
            className="display text-[2.9rem] leading-[1.02] text-white sm:text-7xl lg:text-[5.4rem]"
          >
            Your Journey Begins With the <em className="text-gold-warm italic">Right Guidance.</em>
          </motion.h1>
          <motion.p {...rise(0.45)} className="mt-8 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
            Professional passport and immigration assistance designed to make your application journey
            simpler, clearer and more convenient.
          </motion.p>
          <motion.div {...rise(0.6)} className="mt-11 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/services" icon={<ArrowRight className="h-4 w-4" />}>
              Explore Our Services
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline-light">
              Speak With an Advisor
            </ButtonLink>
          </motion.div>
          <motion.div {...rise(0.75)} className="mt-12 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" aria-hidden />
            <p className="font-serif text-lg text-white/80 italic sm:text-xl">{site.tagline}</p>
          </motion.div>
        </div>
      </div>

      {/* Bottom service strip */}
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="border-t border-white/10 bg-navy/50 backdrop-blur-md"
      >
        <div className="container-x grid grid-cols-2 lg:grid-cols-[repeat(4,1fr)_auto]">
          {highlights.map((h, i) => (
            <div
              key={h.k}
              className={`py-6 pr-4 ${i % 2 === 1 ? "pl-5 sm:pl-8" : ""} ${
                i > 0 ? "lg:border-l lg:border-white/10 lg:pl-8" : ""
              } ${i % 2 === 1 ? "border-l border-white/10" : ""} ${i < 2 ? "border-b border-white/10 lg:border-b-0" : ""}`}
            >
              <p className="font-serif text-xl text-white">{h.k}</p>
              <p className="mt-1 text-xs tracking-wide text-white/55">{h.v}</p>
            </div>
          ))}
          <a
            href={whatsappLink(defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-2 hidden items-center gap-3 border-l border-white/10 py-6 pl-8 text-sm text-white/80 transition-colors hover:text-gold-warm lg:col-span-1 lg:flex"
          >
            <MessageCircle className="h-5 w-5 text-gold" aria-hidden />
            <span>
              <span className="block text-xs text-white/50">WhatsApp</span>
              {site.contact.phoneDisplay}
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
