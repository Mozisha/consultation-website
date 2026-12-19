"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { LogoMark } from "./Logo";
import { useReveal } from "./Reveal";

/**
 * Mission, vision and commitment as stacked, pointed bands that nest into
 * an arrowhead. When they scroll into view the bands drop in one after
 * another with a small spring, and the globe swings into the top band.
 * Adapted from the trivestack-website LogoStatement.
 */

// How deep each point is, and the gap between bands, as a share of the stack's width.
// They scale together, so the bands keep nesting at any screen size.
const roof =
  "polygon(50% 0, 100% var(--point), 100% calc(100% - var(--point)), 50% 100%, 0 calc(100% - var(--point)), 0 var(--point))";
const chevron =
  "polygon(0 0, 50% var(--point), 100% 0, 100% calc(100% - var(--point)), 50% 100%, 0 calc(100% - var(--point)))";
const nested = "[margin-top:calc(var(--gap)-var(--point))]";
const clearsPoints = "[padding-block:calc(var(--point)+2rem)] md:[padding-block:calc(var(--point)+2.5rem)]";

const statements = [
  {
    title: "Our Mission",
    body: "To make passport and immigration processes clear and manageable for every client.",
    colour: "bg-accent text-navy",
  },
  {
    title: "Our Vision",
    body: "To be a trusted name in passport and immigration assistance.",
    colour: "bg-accent-deep text-white",
  },
  {
    title: "Our Commitment",
    body: "Honest, professional help, while official decisions rest with the authorities.",
    colour: "bg-navy text-white",
  },
];

const drop: Variants = {
  hidden: { opacity: 0, y: -56, transition: { duration: 0 } },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 22 } },
};

const swing: Variants = {
  hidden: { opacity: 0, rotate: -40, scale: 0.6, transition: { duration: 0 } },
  show: { opacity: 1, rotate: 0, scale: 1, transition: { type: "spring", stiffness: 180, damping: 14, delay: 0.25 } },
};

export function ChevronBands() {
  const { ref, hidden } = useReveal<HTMLDivElement>();
  const reduce = useReducedMotion();
  const state = hidden && !reduce ? "hidden" : "show";

  return (
    <motion.div
      ref={ref}
      className="[--gap:1.2cqw] [--point:9cqw] [container-type:inline-size]"
      initial={false}
      animate={state}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.18 } } }}
    >
      <motion.div
        variants={drop}
        className="relative grid items-center gap-6 bg-accent-light px-6 text-navy [padding-top:calc(var(--point)+2rem)] [padding-bottom:calc(var(--point)+1.5rem)] lg:grid-cols-[1fr_22%_1fr] lg:gap-10 lg:px-12 lg:[padding-block:calc(var(--point)+2.5rem)]"
        style={{ clipPath: roof }}
      >
        <h2 className="display text-[1.5rem] leading-tight lg:text-[2rem]">What Drives Us</h2>
        <p className="text-[1rem] leading-relaxed lg:col-start-3">
          The principles behind every application we support.
        </p>
        <motion.div
          variants={swing}
          className="mx-auto lg:absolute lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2"
          aria-hidden
        >
          <LogoMark className="h-20 w-20 text-navy lg:h-28 lg:w-28" />
        </motion.div>
      </motion.div>

      {statements.map((s, i) => (
        <motion.div key={s.title} variants={drop} className={nested}>
          <div
            className={`relative overflow-hidden px-6 md:pr-12 md:pl-[24%] ${clearsPoints} ${s.colour}`}
            style={{ clipPath: chevron }}
          >
            <span
              aria-hidden
              className="absolute top-1/2 left-2 -translate-y-1/2 font-title text-[7rem] leading-none opacity-10 md:left-6 md:text-[13rem]"
            >
              {i + 1}
            </span>
            <div className="relative grid gap-3 md:grid-cols-2 md:items-center md:gap-10">
              <h3 className="font-title text-[1.25rem] leading-tight md:text-[1.6rem]">{s.title}</h3>
              <p className="text-[1.05rem] leading-relaxed">{s.body}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
