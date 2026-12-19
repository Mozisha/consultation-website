import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "./Button";

/** Animated with CSS alone, so the headline shows with the first paint instead of waiting for JavaScript. */
export function HomeHero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy">
      <div className="absolute inset-0 -z-20 animate-hero-zoom">
        <Image
          src="/images/hero-airport.jpg"
          alt="An aircraft at an international airport gate at golden hour"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[center_45%]"
        />
      </div>
      {/* Overlays for legibility */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/90 via-navy/55 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/70 via-transparent to-navy/30" />

      <div className="container-x flex flex-1 flex-col justify-center pt-32 pb-20 sm:pt-40">
        <div className="max-w-3xl">
          <h1 className="display animate-fade-up text-[1.85rem] leading-[1.1] text-white [--rise:28px] [animation-delay:150ms] sm:text-[2.8rem] lg:text-[3.45rem]">
            Your Journey Begins With the <span className="text-accent-light">Right Guidance.</span>
          </h1>
          <p className="mt-8 max-w-xl animate-fade-up text-lg leading-relaxed text-white/75 [animation-delay:300ms] sm:text-xl">
            Passport and immigration assistance, made simpler.
          </p>
          <div className="mt-11 flex animate-fade-up flex-col gap-4 [animation-delay:450ms] sm:flex-row">
            <ButtonLink href="/services" icon={<ArrowRight className="h-4 w-4" />}>
              Explore Our Services
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline-light">
              Speak With an Advisor
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
