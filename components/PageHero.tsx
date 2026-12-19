import Image from "next/image";
import type { ReactNode } from "react";

/** Hero banner for inner pages: photograph, dark overlay, serif headline. */
export function PageHero({
  title,
  intro,
  image,
  imageAlt,
  children,
}: {
  title: ReactNode;
  intro?: ReactNode;
  image: string;
  imageAlt: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy pt-[88px]">
      <Image
        src={image}
        alt={imageAlt}
        fill
        preload
        sizes="100vw"
        className="-z-20 animate-hero-zoom object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/90 via-navy/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-navy/50 to-transparent" />

      <div className="container-x py-24 sm:py-32 lg:py-36">
        <div className="max-w-3xl animate-fade-up [animation-delay:100ms]">
          <h1 className="display text-[1.65rem] leading-[1.12] text-white sm:text-[2.25rem] lg:text-[2.65rem]">
            {title}
          </h1>
          {intro && <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/75">{intro}</p>}
          {children && <div className="mt-10">{children}</div>}
        </div>
      </div>
    </section>
  );
}
