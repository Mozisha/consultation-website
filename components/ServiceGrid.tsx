import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/services";
import { ServiceIcon } from "./ServiceIcon";
import { Reveal } from "./Reveal";

/**
 * Six services in a hairline grid: one shared frame rather than
 * many floating rounded cards. Gold rule and icon on hover.
 */
export function ServiceGrid() {
  return (
    <ul className="grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s, i) => (
        <Reveal as="li" key={s.slug} delay={(i % 3) * 0.08} className="bg-white">
          <Link
            href={`/services#service-${s.slug}`}
            className="group relative flex h-full flex-col p-8 transition-colors duration-500 ease-premium hover:bg-ivory sm:p-10"
          >
            <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-gold to-gold-warm transition-transform duration-700 ease-premium group-hover:scale-x-100" />
            <div className="flex items-start justify-between">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-deep/15 text-emerald-deep transition-all duration-500 ease-premium group-hover:border-gold group-hover:bg-emerald-deep group-hover:text-gold-warm">
                <ServiceIcon name={s.icon} className="h-6 w-6" />
              </span>
              <span className="font-serif text-lg text-ink/25">0{i + 1}</span>
            </div>
            <h3 className="mt-8 font-serif text-[1.6rem] leading-tight text-navy">{s.title}</h3>
            <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-muted">{s.summary}</p>
            <span className="mt-8 inline-flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-emerald-deep transition-colors group-hover:text-gold-deep">
              Learn More
              <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-premium group-hover:translate-x-1" aria-hidden />
            </span>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
