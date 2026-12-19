import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "accent" | "light" | "dark" | "outline-light" | "outline-dark";

const variants: Record<Variant, string> = {
  accent: "bg-accent text-navy hover:bg-accent-light shadow-[0_10px_30px_-12px_rgba(147,182,255,0.7)]",
  light: "bg-white text-navy hover:bg-ivory",
  dark: "bg-navy text-white hover:bg-navy-800",
  "outline-light":
    "border border-white/35 text-white hover:border-accent-light hover:text-accent-light backdrop-blur-sm",
  "outline-dark": "border border-navy/25 text-navy hover:border-accent-deep hover:text-accent-deep",
};

export const buttonBase =
  "group/btn inline-flex items-center justify-center gap-2.5 rounded-sm px-6 py-3.5 text-[0.8rem] font-semibold uppercase tracking-[0.14em] transition-all duration-300 ease-premium disabled:cursor-not-allowed disabled:opacity-60";

export function buttonClass(variant: Variant = "accent", extra = "") {
  return `${buttonBase} ${variants[variant]} ${extra}`;
}

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
  external?: boolean;
};

export function ButtonLink({ variant = "accent", className = "", icon, external, children, ...rest }: Props) {
  const content = (
    <>
      {children}
      {icon && (
        <span className="transition-transform duration-300 ease-premium group-hover/btn:translate-x-0.5">
          {icon}
        </span>
      )}
    </>
  );
  const href = String(rest.href);
  if (external || /^(tel|mailto):/.test(href)) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={buttonClass(variant, className)}
        aria-label={rest["aria-label"]}
      >
        {content}
      </a>
    );
  }
  return (
    <Link {...rest} className={buttonClass(variant, className)}>
      {content}
    </Link>
  );
}
