"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "./Button";
import { site } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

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

      <div className="container-x flex flex-1 flex-col justify-center pt-32 pb-20 sm:pt-40">
        <div className="max-w-3xl">
          <motion.h1
            {...rise(0.3)}
            className="display text-[2.45rem] leading-[1.1] text-white sm:text-6xl lg:text-[4.6rem]"
          >
            Your Journey Begins With the <em className="text-accent-light italic">Right Guidance.</em>
          </motion.h1>
          <motion.p {...rise(0.45)} className="mt-8 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
            Passport and immigration assistance, made simpler.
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
            <span className="h-px w-10 bg-accent" aria-hidden />
            <p className="font-serif text-base text-white/80 italic sm:text-[1.1rem]">{site.tagline}</p>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
