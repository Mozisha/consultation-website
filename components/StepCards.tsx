"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Check, FileText, MessageCircle } from "lucide-react";

/**
 * "How It Works" as a pinned stack: while the section is pinned, scrolling
 * brings each step card up onto the pile; the cards behind shrink and peek
 * out, and the front card's small illustration plays once it lands.
 * Adapted from the trivestack-website StepCards.
 */

// From the back of the stack to the front, ending on the darkest card.
const cardColours = [
  { card: "bg-ivory-200 text-navy", panel: "bg-white/60", number: "text-navy/[0.06]" },
  { card: "bg-accent-light text-navy", panel: "bg-white/45", number: "text-navy/[0.07]" },
  { card: "bg-accent text-navy", panel: "bg-white/35", number: "text-navy/[0.08]" },
  { card: "bg-navy text-white", panel: "bg-white/10", number: "text-white/[0.06]" },
];

// In pixels. The section pins just below the scrolled navbar, and each card sits lower than the last.
const stickyTop = 72;
const peek = 14;
const riseDistance = 140;
// How much each card behind the front one shrinks.
const shrinkPerCard = 0.04;
// The share of the scroll spent stacking; the rest holds the finished stack.
const stackingShare = 0.85;

const mock = "w-full max-w-[300px] rounded-lg bg-white p-4 text-navy shadow-lg";

/** Counts through an illustration's frames while its card is at the front and on screen. */
function useFrames(frames: number, milliseconds: number, active: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [frame, setFrame] = useState(0);
  const playing = active && inView && !reduce;

  useEffect(() => {
    if (!playing) return;
    const started = performance.now();
    const timer = setInterval(() => {
      setFrame(Math.floor((performance.now() - started) / milliseconds) % frames);
    }, milliseconds);
    return () => clearInterval(timer);
  }, [playing, frames, milliseconds]);

  // Reduced motion shows the finished frame; an idle card shows its first.
  return { ref, frame: reduce ? frames - 1 : playing ? frame : 0 };
}

/* ── Step 1: a short conversation ─────────────────────────────── */
const chat = [
  { mine: true, text: "Hello, I need help renewing my passport." },
  { mine: false, text: "Happy to help. Is it a Nigerian passport?" },
  { mine: true, text: "Yes, it expires next month." },
  { mine: false, text: "Great, let's look at what you'll need." },
];

function ContactVisual({ active }: { active: boolean }) {
  const { ref, frame } = useFrames(chat.length + 3, 900, active);
  return (
    <div ref={ref} className={`${mock} space-y-2`}>
      <p className="flex items-center gap-2 text-[11px] font-semibold text-navy/60">
        <MessageCircle className="h-3.5 w-3.5 text-accent-deep" aria-hidden /> Seven Oceans Solutions
      </p>
      {chat.map((m, i) => (
        <motion.p
          key={m.text}
          className={`max-w-[85%] rounded-lg px-3 py-2 text-[12px] leading-snug ${
            m.mine ? "ml-auto rounded-tr-sm bg-navy text-white" : "rounded-tl-sm bg-ivory-200"
          }`}
          animate={i < frame ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.3 }}
        >
          {m.text}
        </motion.p>
      ))}
    </div>
  );
}

/* ── Step 2: requirements ticking off ─────────────────────────── */
const requirements = ["Proof of citizenship", "National Identification Number", "Valid means of ID", "Application steps explained"];

function GuidanceVisual({ active }: { active: boolean }) {
  const { ref, frame } = useFrames(requirements.length + 3, 800, active);
  return (
    <div ref={ref} className={mock}>
      <p className="text-[11px] font-semibold text-navy/60">Your requirements</p>
      <ul className="mt-3 space-y-2">
        {requirements.map((r, i) => {
          const done = i < frame;
          return (
            <li key={r} className="flex items-center gap-2.5 text-[12px]">
              <motion.span
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                animate={
                  done
                    ? { backgroundColor: "#0b1a30", borderColor: "#0b1a30", scale: [1, 1.2, 1] }
                    : { backgroundColor: "#ffffff", borderColor: "rgba(11,26,48,0.2)", scale: 1 }
                }
                transition={{ duration: 0.35 }}
              >
                <Check className={`h-3 w-3 ${done ? "text-accent-light" : "text-transparent"}`} aria-hidden />
              </motion.span>
              <span className={done ? "text-navy" : "text-navy/45"}>{r}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ── Step 3: documents getting ready ──────────────────────────── */
const files = ["birth-certificate.pdf", "nin-slip.pdf", "id-card.jpg"];

function SubmitVisual({ active }: { active: boolean }) {
  const { ref, frame } = useFrames(files.length + 4, 850, active);
  const ready = Math.min(frame, files.length);
  const complete = frame > files.length;
  return (
    <div ref={ref} className={mock}>
      <p className="text-[11px] font-semibold text-navy/60">Documents prepared</p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ivory-200">
        <motion.div
          className="h-full rounded-full bg-accent-deep"
          animate={{ width: `${(ready / files.length) * 100}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
      <div className="mt-3 space-y-1.5">
        {files.map((f, i) => (
          <motion.div
            key={f}
            className="flex items-center gap-2 rounded-md bg-ivory-200/70 px-2.5 py-1.5 text-[12px]"
            animate={i < ready ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <FileText className="h-3.5 w-3.5 text-accent-deep" aria-hidden />
            {f}
          </motion.div>
        ))}
      </div>
      <motion.p
        className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-navy"
        animate={{ opacity: complete ? 1 : 0 }}
      >
        <Check className="h-3.5 w-3.5 text-accent-deep" aria-hidden /> Ready for the official portal
      </motion.p>
    </div>
  );
}

/* ── Step 4: an example status timeline ───────────────────────── */
const statuses = ["Application received", "Under review", "Ready for collection"];

function TrackVisual({ active }: { active: boolean }) {
  const { ref, frame } = useFrames(statuses.length + 3, 1000, active);
  const reached = Math.min(frame, statuses.length);
  return (
    <div ref={ref} className={mock}>
      <p className="flex items-center justify-between text-[11px] font-semibold text-navy/60">
        Application status
        <span className="rounded-full bg-ivory-200 px-2 py-0.5 text-[10px] font-medium">Example</span>
      </p>
      <ol className="relative mt-4 space-y-4 pl-1">
        <span className="absolute top-2 bottom-2 left-[9px] w-px bg-navy/10" aria-hidden />
        {statuses.map((s, i) => {
          const on = i < reached;
          return (
            <li key={s} className="relative flex items-center gap-3 text-[12px]">
              <motion.span
                className="relative z-10 h-[11px] w-[11px] rounded-full border-2"
                animate={
                  on
                    ? { backgroundColor: "#2556d9", borderColor: "#2556d9", scale: [1, 1.35, 1] }
                    : { backgroundColor: "#ffffff", borderColor: "rgba(11,26,48,0.2)", scale: 1 }
                }
                transition={{ duration: 0.4 }}
              />
              <span className={on ? "font-semibold text-navy" : "text-navy/45"}>{s}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

const steps = [
  { title: "Contact Us", text: "Tell us what you need.", Visual: ContactVisual },
  { title: "Get Guidance", text: "Learn the process and requirements.", Visual: GuidanceVisual },
  { title: "Submit Your Information", text: "Provide your documents through the official channels.", Visual: SubmitVisual },
  { title: "Track Your Progress", text: "We help you follow every update.", Visual: TrackVisual },
];

// The stretch of scroll each card gets to arrive in.
const segment = stackingShare / (steps.length - 1);

function StepCard({ index, progress, active }: { index: number; progress: MotionValue<number>; active: boolean }) {
  const { title, text, Visual } = steps[index];
  const colours = cardColours[index];
  const reduce = useReducedMotion();
  // Invisible until the last part of its stretch, and solid early in the rise so the card behind doesn't show through.
  const riseStart = (index - 0.65) * segment;
  const riseEnd = index * segment;
  const solidAt = riseStart + (riseEnd - riseStart) * 0.15;
  const y = useTransform(progress, [riseStart, riseEnd], index === 0 ? [0, 0] : [riseDistance, 0]);
  const opacity = useTransform(progress, [riseStart, solidAt], index === 0 ? [1, 1] : [0, 1]);
  const scale = useTransform(
    progress,
    [index * segment, stackingShare + 0.001],
    [1, 1 - (steps.length - 1 - index) * shrinkPerCard],
  );

  return (
    <motion.article
      className={`absolute inset-x-0 grid h-[440px] origin-top content-start gap-4 overflow-hidden rounded-lg p-6 shadow-[0_-6px_20px_rgba(11,26,48,0.12)] md:h-[384px] md:grid-cols-2 md:items-center md:gap-10 md:p-10 ${colours.card}`}
      style={{ top: index * peek, y: reduce ? 0 : y, opacity: reduce ? 1 : opacity, scale: reduce ? 1 : scale }}
    >
      <span
        className={`pointer-events-none absolute -top-4 left-2 font-title text-[7rem] leading-none transition-opacity duration-300 md:-top-8 md:text-[15rem] ${colours.number} ${
          active ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="relative pt-10 md:pt-0">
        <p className="font-title text-sm opacity-60">Step {String(index + 1).padStart(2, "0")}</p>
        <h3 className="mt-2 font-title text-[1.3rem] leading-snug md:text-[1.7rem]">{title}</h3>
        <p className="mt-3 max-w-sm text-[1rem] leading-relaxed opacity-80">{text}</p>
      </div>
      <div
        aria-hidden="true"
        className={`relative flex h-[220px] items-center justify-center overflow-hidden rounded-md p-3 md:h-[300px] ${colours.panel}`}
      >
        <Visual active={active} />
      </div>
    </motion.article>
  );
}

/** The heading and the steps pin together; scrolling brings each card onto the pile. */
export function StepCards({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: [`start ${stickyTop}px`, "end end"] });
  const [front, setFront] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const landed = steps.findLastIndex((_, i) => value >= (i - 0.15) * segment);
    setFront(Math.max(landed, 0));
  });

  return (
    <div ref={ref} style={{ height: `${steps.length * 80}vh` }}>
      <div className="sticky pt-10 pb-10 md:pt-14" style={{ top: stickyTop }}>
        {children}
        <div className="relative mt-8 h-[484px] md:mt-12 md:h-[426px]">
          {steps.map((s, i) => (
            <StepCard key={s.title} index={i} progress={scrollYProgress} active={i === front} />
          ))}
        </div>
      </div>
    </div>
  );
}
