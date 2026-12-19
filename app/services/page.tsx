import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarClock, Check, FileText, Info, MessageCircle, PencilLine } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ButtonLink } from "@/components/Button";
import { CtaBanner } from "@/components/CtaBanner";
import { services } from "@/lib/services";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Nigerian passport application assistance, passport application tracking, NIN application assistance, eVisa application assistance, TC document assistance and immigration consultation.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Clear guidance for your <span className="text-gold-warm italic">passport &amp; travel</span> documentation
          </>
        }
        intro="Explore how we can assist you. Each service is designed to help you understand requirements, prepare thoroughly and follow the correct official procedures."
        image="/images/wing-clouds.jpg"
        imageAlt="An aircraft wing above the clouds"
      />

      {/* Independence notice */}
      <section className="border-b border-gold/25 bg-gold/[0.08]">
        <div className="container-x flex items-start gap-4 py-6">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden />
          <p className="text-sm leading-relaxed text-ink/80">
            <strong className="font-semibold text-navy">Please note:</strong> Seven Oceans Solutions is an
            independent assistance and consultancy service. We do not issue passports, visas or identification
            documents, and we are not a government agency. Applications are processed, official fees set, and
            decisions made solely by the relevant government authorities.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          {/* Sticky index */}
          <aside className="hidden lg:col-span-3 lg:block">
            <nav aria-label="Services" className="sticky top-28">
              <ol className="border-l border-ink/10">
                {services.map((s, i) => (
                  <li key={s.slug}>
                    <Link
                      href={`#service-${s.slug}`}
                      className="-ml-px flex gap-3 border-l border-transparent py-2.5 pl-5 text-[0.9rem] text-muted transition-colors hover:border-gold hover:text-navy"
                    >
                      <span className="text-gold-deep">0{i + 1}</span>
                      {s.shortTitle}
                    </Link>
                  </li>
                ))}
              </ol>
              <div className="mt-10 border-t border-ink/10 pt-8">
                <p className="font-serif text-xl text-navy">Not sure which service you need?</p>
                <Link
                  href="/contact"
                  className="group mt-4 inline-flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-emerald-deep"
                >
                  <span className="link-underline">Ask our team</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </div>
            </nav>
          </aside>

          <div className="space-y-24 lg:col-span-9 lg:space-y-32">
            {services.map((s, i) => {
              const timeframe =
                site.publishFlyerClaims && s.timeframeClaim ? site.flyerClaims[s.timeframeClaim] : null;
              return (
                <article key={s.slug} id={`service-${s.slug}`} className="scroll-mt-28">
                  <Reveal>
                    <div className="flex items-center gap-5">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-deep text-gold-warm">
                        <ServiceIcon name={s.icon} className="h-7 w-7" />
                      </span>
                      <span className="font-serif text-xl text-gold-deep">Service 0{i + 1}</span>
                    </div>
                    <h2 className="display mt-8 text-[2.2rem] leading-[1.1] text-navy sm:text-5xl">{s.title}</h2>
                    <p className="mt-6 max-w-3xl text-[1.08rem] leading-relaxed text-muted">{s.description}</p>
                  </Reveal>

                  {s.pendingNote && (
                    <Reveal className="mt-6">
                      <p className="inline-flex items-start gap-2 rounded-sm border border-dashed border-gold/60 bg-gold/[0.06] px-4 py-3 text-sm text-muted">
                        <PencilLine className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden />
                        {s.pendingNote}
                      </p>
                    </Reveal>
                  )}

                  <Reveal delay={0.08} className="mt-12 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 md:grid-cols-2">
                    <div className="bg-white p-8 sm:p-10">
                      <h3 className="flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold-deep">
                        <Check className="h-4 w-4" aria-hidden /> What this involves
                      </h3>
                      <ul className="mt-6 space-y-4">
                        {s.involves.map((item) => (
                          <li key={item} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink/85">
                            <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-ivory p-8 sm:p-10">
                      <h3 className="flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold-deep">
                        <FileText className="h-4 w-4" aria-hidden /> General documentation
                      </h3>
                      <ul className="mt-6 space-y-4">
                        {s.documents.map((item) => (
                          <li key={item} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink/85">
                            <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-emerald-deep" aria-hidden />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-6 text-xs leading-relaxed text-muted">
                        This list is for general information only. Official requirements can change, and we
                        confirm what applies to you during your consultation.
                      </p>
                    </div>
                  </Reveal>

                  {timeframe && (
                    <Reveal className="mt-6 flex items-start gap-3 text-sm text-muted">
                      <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden />
                      <p>
                        <span className="font-semibold text-navy">Indicative timeframe: {timeframe}.</span> This is
                        a guide only. Processing is carried out by the relevant authority, and actual times may
                        vary.
                      </p>
                    </Reveal>
                  )}

                  <Reveal
                    delay={0.12}
                    className="mt-8 flex flex-col gap-5 bg-navy p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8"
                  >
                    <p className="font-serif text-[1.4rem] leading-snug text-white">
                      Need help with {s.shortTitle.toLowerCase()}?
                    </p>
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <ButtonLink
                        href={`/contact?service=${s.slug}#enquiry`}
                        icon={<ArrowRight className="h-4 w-4" />}
                        className="px-5 py-3"
                      >
                        Enquire Now
                      </ButtonLink>
                      <ButtonLink
                        href={whatsappLink(`Hello Seven Oceans Solutions, I would like assistance with: ${s.title}.`)}
                        external
                        variant="outline-light"
                        icon={<MessageCircle className="h-4 w-4" />}
                        className="px-5 py-3"
                      >
                        WhatsApp
                      </ButtonLink>
                    </div>
                  </Reveal>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Supporting image band */}
      <section className="relative h-[42vh] min-h-[280px] overflow-hidden">
        <Image
          src="/images/document-signing.jpg"
          alt="A person signing documents at a desk"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-navy/55" />
        <div className="absolute inset-0 flex items-center">
          <div className="container-x">
            <p className="display max-w-2xl text-3xl leading-snug text-white sm:text-[2.6rem]">
              Well-prepared documents are the foundation of a smooth application.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
