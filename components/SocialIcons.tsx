import { site } from "@/lib/site";

const glyphs = {
  facebook: (
    <path d="M14 8.5V7c0-.8.3-1.2 1.3-1.2H17V2.6c-.6-.1-1.6-.2-2.7-.2-2.8 0-4.4 1.6-4.4 4.4v1.7H7v3.4h2.9V22h4.1V11.9h2.8l.5-3.4H14Z" fill="currentColor" />
  ),
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" />
    </g>
  ),
  linkedin: (
    <g fill="currentColor">
      <rect x="3.5" y="9" width="3.6" height="11.5" />
      <circle cx="5.3" cy="5.3" r="2.1" />
      <path d="M10 9h3.4v1.6c.6-1 1.8-1.9 3.6-1.9 3.3 0 3.9 2.1 3.9 4.9v6.9h-3.6v-6.1c0-1.4 0-3.3-2-3.3s-2.3 1.6-2.3 3.2v6.2H10V9Z" />
    </g>
  ),
  x: (
    <path d="M4 3.5h4.6l4 5.6 4.8-5.6h2.2l-6 7 6.8 9.9h-4.6l-4.4-6.2-5.4 6.2H3.8l6.6-7.6L4 3.5Z" fill="currentColor" />
  ),
};

const labels: Record<keyof typeof glyphs, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  x: "X (Twitter)",
};

export function SocialIcons() {
  return (
    <ul className="flex items-center gap-2.5">
      {(Object.keys(glyphs) as (keyof typeof glyphs)[]).map((key) => {
        const href = site.social[key];
        const icon = (
          <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
            {glyphs[key]}
          </svg>
        );
        const base =
          "flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-colors duration-300";
        return (
          <li key={key}>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={labels[key]}
                className={`${base} text-white/70 hover:border-accent hover:text-accent-light`}
              >
                {icon}
              </a>
            ) : (
              // Placeholder until the client provides the profile URL in lib/site.ts
              <span
                title={`${labels[key]}: link to be added`}
                aria-label={`${labels[key]} (link coming soon)`}
                role="img"
                className={`${base} cursor-default border-dashed text-white/30`}
              >
                {icon}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
