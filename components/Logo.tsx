import Link from "next/link";

/**
 * Brand logo placeholder built from the flyer's identity: a globe with
 * waves and the SEVEN OCEANS / SOLUTIONS wordmark.
 *
 * To use the official artwork, put it in /public/brand/ (SVG preferred)
 * and swap <LogoMark /> and the wordmark below for a next/image <Image>.
 */
export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={`text-accent ${className}`} aria-hidden="true" fill="none">
      {/* Globe */}
      <circle cx="24" cy="19" r="13" stroke="currentColor" strokeWidth="1.4" />
      <ellipse cx="24" cy="19" rx="5.5" ry="13" stroke="currentColor" strokeWidth="1.1" />
      <path d="M11.5 15.5h25M11.5 22.5h25" stroke="currentColor" strokeWidth="1.1" />
      {/* Waves */}
      <path
        d="M5 33c6.5-4.2 12.5 2.8 19.5-.6 6.4-3.1 11.8-3.6 18.5.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M9 39c5.3-3 10.4 2 16.2-.4 5.1-2.1 9.4-2.3 14.3.1"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity=".75"
      />
    </svg>
  );
}

export function Logo({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const text = tone === "light" ? "text-white" : "text-navy";
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 ${className}`}
      aria-label="Seven Oceans Solutions, home"
    >
      <LogoMark className="h-10 w-10 shrink-0 transition-transform duration-700 ease-premium group-hover:rotate-[8deg]" />
      <span className="flex flex-col leading-none">
        <span className={`font-title text-[1.12rem] font-semibold tracking-[0.1em] ${text}`}>
          SEVEN OCEANS
        </span>
        <span className="mt-1.5 flex items-center gap-2 font-title text-[0.62rem] font-medium tracking-[0.38em] text-accent">
          <span className="h-px w-3 bg-accent/70" />
          SOLUTIONS
          <span className="h-px w-3 bg-accent/70" />
        </span>
      </span>
    </Link>
  );
}
