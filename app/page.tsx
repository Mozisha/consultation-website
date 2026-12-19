import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Headset, HandHeart, MessagesSquare, Route } from "lucide-react";
import { HomeHero } from "@/components/HomeHero";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceGrid } from "@/components/ServiceGrid";
import { ProcessSteps } from "@/components/ProcessSteps";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/Button";
import { faqs } from "@/lib/faqs";

const reasons = [
  {
    icon: Headset,
    title: "Professional Assistance",
    text: "Knowledgeable, courteous support that helps you understand requirements and prepare your documents with care.",
  },
  {
    icon: MessagesSquare,
    title: "Reliable Communication",
    text: "Clear, timely responses by phone and WhatsApp, so you are never left wondering about your next step.",
  },
  {
    icon: Route,
    title: "Application Progress Support",
    text: "Help following your application and understanding each available status update along the way.",
  },
  {
    icon: HandHeart,
    title: "Customer-Focused Guidance",
    text: "Advice shaped around your circumstances, explained in plain language without unnecessary jargon.",
  },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* Introduction */}
      <section className="overflow-hidden py-24 sm:py-32">
        <div className="container-x grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
          <Reveal className="relative lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src="/images/traveller-gate.jpg"
                alt="A traveller waiting at an airport gate as a plane takes off"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div
              className="absolute -right-4 -bottom-4 -z-10 h-2/3 w-2/3 border border-gold/50 sm:-right-6 sm:-bottom-6"
              aria-hidden
            />
            <div className="absolute bottom-6 left-6 max-w-[15rem] bg-navy/90 p-6 backdrop-blur-sm sm:bottom-10 sm:-left-8 lg:-left-10">
              <p className="font-serif text-2xl leading-snug text-white">Guidance at every stage</p>
              <p className="mt-2 text-xs leading-relaxed text-white/60">
                From first questions to tracking your application&rsquo;s progress.
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            <SectionHeading title="Making Your Immigration Journey Easier" />
            <Reveal delay={0.1} className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-muted">
              <p>
                At Seven Oceans Solutions, we provide assistance with passport applications, application
                progress tracking and essential travel documentation.
              </p>
              <p>
                Our goal is to help clients better understand application requirements, navigate documentation
                processes and receive guidance throughout their application journey.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="mt-10 grid grid-cols-3 border-y border-ink/10">
              {["Passports", "Identity", "Travel"].map((t, i) => (
                <div key={t} className={`py-6 ${i > 0 ? "border-l border-ink/10 pl-5" : ""}`}>
                  <p className="font-serif text-2xl text-navy">{t}</p>
                  <p className="mt-1 text-[0.7rem] uppercase tracking-[0.18em] text-gold-deep">Documentation</p>
                </div>
              ))}
            </Reveal>
            <Reveal delay={0.3} className="mt-10">
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-emerald-deep"
              >
                <span className="link-underline">More about us</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-ivory-200/60 py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              title="Assistance for every step of your documentation"
              intro="Independent guidance across passport, identity and travel documentation processes. Official applications are always completed through the relevant government channels."
            />
            <Reveal delay={0.1}>
              <ButtonLink href="/services" variant="outline-dark" icon={<ArrowRight className="h-4 w-4" />}>
                View All Services
              </ButtonLink>
            </Reveal>
          </div>
          <div className="mt-16">
            <ServiceGrid />
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="grain relative overflow-hidden bg-emerald-deep py-24 text-white sm:py-32">
        <div
          className="pointer-events-none absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full bg-gold/10 blur-3xl"
          aria-hidden
        />
        <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <SectionHeading
              tone="light"
              title={
                <>
                  Why Choose <span className="text-gold-warm italic">Seven Oceans</span> Solutions?
                </>
              }
              intro="We combine attentive service with a clear understanding of documentation processes, so you can approach your application with more confidence."
            />
            <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2">
              {reasons.map((r, i) => (
                <Reveal as="li" key={r.title} delay={i * 0.08}>
                  <r.icon className="h-7 w-7 text-gold-warm" strokeWidth={1.25} aria-hidden />
                  <h3 className="mt-5 font-serif text-[1.45rem] leading-tight text-white">{r.title}</h3>
                  <p className="mt-3 text-[0.93rem] leading-relaxed text-white/65">{r.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={0.15} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/traveller-silhouette.jpg"
                alt="Silhouette of a traveller with luggage watching a plane depart"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/80 via-transparent to-transparent" />
            </div>
            <div className="absolute top-8 -left-4 h-24 w-px bg-gold sm:-left-6" aria-hidden />
            <blockquote className="absolute right-6 bottom-6 left-6 sm:right-10 sm:bottom-10 sm:left-10">
              <p className="font-serif text-2xl leading-snug text-white italic sm:text-[1.75rem]">
                &ldquo;Clear guidance turns a complicated process into a manageable journey.&rdquo;
              </p>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            align="center"
            title="A simple, transparent process"
            intro="Four clear steps, from first conversation to following your application's progress."
          />
          <div className="mt-20">
            <ProcessSteps />
          </div>
        </div>
      </section>

      {/* FAQ preview */}
      <section className="border-t border-ink/10 bg-white py-24 sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading title="Questions, answered" />
            <Reveal delay={0.1} className="mt-6">
              <p className="text-[1.02rem] leading-relaxed text-muted">
                A few of the questions we are asked most often. For anything else, our team is happy to help.
              </p>
              <Link
                href="/faqs"
                className="group mt-8 inline-flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-emerald-deep"
              >
                <span className="link-underline">All FAQs</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-8">
            <FaqAccordion items={faqs.slice(0, 4)} />
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
