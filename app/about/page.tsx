import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Check, Compass, Eye, Target } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Placeholder } from "@/components/Placeholder";
import { ButtonLink } from "@/components/Button";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Seven Oceans Solutions is an independent passport and immigration assistance consultancy, offering clear guidance and attentive service throughout your application journey.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Clarity first",
    text: "Plain-language explanations.",
  },
  {
    title: "Honest guidance",
    text: "Open about what we can and cannot do.",
  },
  {
    title: "Responsive support",
    text: "Prompt answers at every stage.",
  },
  {
    title: "Care with your information",
    text: "Discretion with your documents.",
  },
];

const whyUs = [
  "Focused on passport, NIN and travel documents",
  "Guidance tailored to you",
  "Easy to reach by phone and WhatsApp",
  "Support after you submit",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Your Trusted Partner for Passport and <span className="text-accent-light">Immigration</span>{" "}
            Assistance.
          </>
        }
        intro="Clear guidance for your passport and travel documents."
        image="/images/consultation.jpg"
        imageAlt="Two professionals in a consultation meeting"
      />

      {/* Introduction: editorial layout */}
      <section className="py-24 sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionHeading title="Who We Are" />
          </div>
          <div className="lg:col-span-7">
            <Reveal className="space-y-6 text-[1.05rem] leading-relaxed text-muted">
              <p className="text-[1.3rem] leading-snug font-light text-navy">
                Seven Oceans Solutions is an independent consultancy helping clients with passports, NIN,
                eVisas and travel documents.
              </p>
              <p>We help you understand the requirements, prepare your documents and follow the right steps.</p>
            </Reveal>
            <Reveal delay={0.1} className="mt-10">
              <Placeholder label="Company background">
                Founding story, location and verifiable registration details.
              </Placeholder>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="grain relative overflow-hidden bg-navy py-24 text-white sm:py-32">
        <div className="container-x">
          <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-2">
            {[
              {
                icon: Target,
                label: "Our Mission",
                text: "To make passport and immigration processes clear and manageable for every client.",
              },
              {
                icon: Eye,
                label: "Our Vision",
                text: "To be a trusted name in passport and immigration assistance.",
              },
            ].map((b, i) => (
              <Reveal key={b.label} delay={i * 0.1} className="bg-navy p-10 sm:p-14">
                <b.icon className="h-8 w-8 text-accent-light" strokeWidth={1.2} aria-hidden />
                <h2 className="mt-8 font-title text-[1.05rem] text-accent-light">{b.label}</h2>
                <p className="mt-4 text-[1.35rem] leading-snug font-light text-white sm:text-[1.55rem]">{b.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Approach to customer service */}
      <section className="py-24 sm:py-32">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative aspect-[5/4] overflow-hidden">
              <Image
                src="/images/handshake.jpg"
                alt="A professional handshake across a desk"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -top-5 -left-5 -z-10 h-1/2 w-1/2 border border-accent/50" aria-hidden />
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading
              title="Our Approach"
            />
            <ul className="mt-10 space-y-6">
              {principles.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.06} className="flex gap-6">
                  <span className="font-title text-[0.9rem] text-accent-deep">0{i + 1}</span>
                  <div>
                    <h3 className="font-title text-[1rem] text-navy">{p.title}</h3>
                    <p className="mt-1 text-[0.95rem] text-muted">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="bg-ivory-200/60 py-24 sm:py-32">
        <div className="container-x">
          <Reveal className="mx-auto max-w-4xl text-center">
            <Compass className="mx-auto h-9 w-9 text-accent-deep" strokeWidth={1.2} aria-hidden />
            <p className="mt-8 text-[1.45rem] leading-snug font-light text-balance text-navy sm:text-[1.95rem]">
              Honest, professional help, while{" "}
              <span className="text-accent-deep italic">official decisions rest with the authorities</span>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Why clients choose us */}
      <section className="py-24 sm:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading title="Why Choose Us" />
            <Reveal delay={0.1} className="mt-10">
              <ButtonLink href="/contact" icon={<ArrowRight className="h-4 w-4" />}>
                Speak With an Advisor
              </ButtonLink>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <ul className="border-t border-ink/10">
              {whyUs.map((w, i) => (
                <Reveal as="li" key={w} delay={i * 0.05} className="flex items-start gap-5 border-b border-ink/10 py-5">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-accent-light">
                    <Check className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  <p className="text-[1.05rem] leading-relaxed text-ink">{w}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={0.1} className="mt-10 grid gap-4 sm:grid-cols-2">
              <Placeholder label="Client testimonials" />
              <Placeholder label="Team or founder profile" />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
