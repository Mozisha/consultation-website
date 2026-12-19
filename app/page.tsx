import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Headset, HandHeart, MessagesSquare, Route } from "lucide-react";
import { HomeHero } from "@/components/HomeHero";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceGrid } from "@/components/ServiceGrid";
import { ProcessSteps } from "@/components/ProcessSteps";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/Button";

const reasons = [
  {
    icon: Headset,
    title: "Professional Assistance",
    text: "Knowledgeable support with your documents.",
  },
  {
    icon: MessagesSquare,
    title: "Reliable Communication",
    text: "Timely answers by phone and WhatsApp.",
  },
  {
    icon: Route,
    title: "Application Progress Support",
    text: "Help understanding every status update.",
  },
  {
    icon: HandHeart,
    title: "Customer-Focused Guidance",
    text: "Plain-language advice for your situation.",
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
              className="absolute -right-4 -bottom-4 -z-10 h-2/3 w-2/3 border border-accent/50 sm:-right-6 sm:-bottom-6"
              aria-hidden
            />
            <div className="absolute bottom-6 left-6 max-w-[15rem] bg-navy/90 p-6 backdrop-blur-sm sm:bottom-10 sm:-left-8 lg:-left-10">
              <p className="font-serif text-[1.3rem] leading-snug text-white">Guidance at every stage</p>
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
            <Reveal delay={0.3} className="mt-10">
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-navy"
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
              title="Our Services"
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
      <section className="grain relative overflow-hidden bg-navy py-24 text-white sm:py-32">
        <div
          className="pointer-events-none absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full bg-accent/10 blur-3xl"
          aria-hidden
        />
        <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <SectionHeading
              tone="light"
              title={
                <>
                  Why Choose <span className="text-accent-light italic">Seven Oceans</span> Solutions?
                </>
              }
            />
            <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {reasons.map((r, i) => (
                <Reveal as="li" key={r.title} delay={i * 0.08}>
                  <r.icon className="h-7 w-7 text-accent-light" strokeWidth={1.25} aria-hidden />
                  <h3 className="mt-5 font-serif text-[1.25rem] leading-tight text-white">{r.title}</h3>
                  <p className="mt-2 text-[0.93rem] text-white/65">{r.text}</p>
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
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
            </div>
            <div className="absolute top-8 -left-4 h-24 w-px bg-accent sm:-left-6" aria-hidden />
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            align="center"
            title="How It Works"
          />
          <div className="mt-20">
            <ProcessSteps />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
