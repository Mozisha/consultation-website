import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/services";
import { ServiceIcon } from "./ServiceIcon";
import { RevealGroup, RevealItem } from "./Reveal";

/**
 * Six services in a hairline grid: one shared frame rather than
 * many floating rounded cards. Accent rule and icon on hover.
 */
export function ServiceGrid() {
  return (
    <RevealGroup as="ul" stagger={0.08} className="grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s, i) => (
        <RevealItem as="li" key={s.slug} className="bg-white">
          <Link
            href={`/services#service-${s.slug}`}
            className="group relative flex h-full flex-col p-8 transition-colors duration-500 ease-premium hover:bg-ivory sm:p-10"
          >
            <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-light transition-transform duration-700 ease-premium group-hover:scale-x-100" />
            <div className="flex items-start justify-between">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-navy/15 text-navy transition-all duration-500 ease-premium group-hover:border-accent group-hover:bg-navy-800 group-hover:text-accent-light">
                <ServiceIcon name={s.icon} className="h-6 w-6" />
              </span>
              <span className="font-title text-[0.8rem] text-ink/25">0{i + 1}</span>
            </div>
            <h3 className="mt-8 font-title text-[1.1rem] leading-tight text-navy">{s.title}</h3>
            <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-muted">{s.summary}</p>
            <span className="mt-8 inline-flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-navy transition-colors group-hover:text-accent-deep">
              Learn More
              <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-premium group-hover:translate-x-1" aria-hidden />
            </span>
          </Link>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
