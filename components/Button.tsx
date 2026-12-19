import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "gold" | "light" | "dark" | "outline-light" | "outline-dark";

const variants: Record<Variant, string> = {
  gold: "bg-gold text-navy hover:bg-gold-warm shadow-[0_10px_30px_-12px_rgba(217,164,65,0.7)]",
  light: "bg-white text-navy hover:bg-ivory",
  dark: "bg-navy text-white hover:bg-emerald-deep",
  "outline-light":
    "border border-white/35 text-white hover:border-gold-warm hover:text-gold-warm backdrop-blur-sm",
  "outline-dark": "border border-navy/25 text-navy hover:border-gold-deep hover:text-gold-deep",
};

export const buttonBase =
  "group/btn inline-flex items-center justify-center gap-2.5 rounded-sm px-6 py-3.5 text-[0.8rem] font-semibold uppercase tracking-[0.14em] transition-all duration-300 ease-premium disabled:cursor-not-allowed disabled:opacity-60";

export function buttonClass(variant: Variant = "gold", extra = "") {
  return `${buttonBase} ${variants[variant]} ${extra}`;
}

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
  external?: boolean;
};

export function ButtonLink({ variant = "gold", className = "", icon, external, children, ...rest }: Props) {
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
