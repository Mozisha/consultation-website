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
    text: "We explain requirements and procedures in plain language, so you understand what is needed and why.",
  },
  {
    title: "Honest guidance",
    text: "We are open about what we can and cannot do. Official decisions and timelines rest with the relevant authorities, and we never suggest otherwise.",
  },
  {
    title: "Responsive support",
    text: "We aim to answer your questions promptly and keep you informed at each stage of your journey.",
  },
  {
    title: "Care with your information",
    text: "We treat your personal documents and details with discretion and respect.",
  },
];

const whyUs = [
  "Focused expertise in Nigerian passport, NIN and travel documentation processes",
  "Guidance tailored to your circumstances, not a one-size-fits-all checklist",
  "Easy to reach by phone and WhatsApp",
  "Support that continues after you submit, with help following your application's progress",
  "Transparent about our role as an independent assistance service",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Your Trusted Partner for Passport and <span className="text-gold-warm italic">Immigration</span>{" "}
            Assistance.
          </>
        }
        intro="We help individuals and families approach passport and travel documentation processes with clarity, preparation and confidence."
        image="/images/consultation.jpg"
        imageAlt="Two professionals in a consultation meeting"
      />

      {/* Introduction: editorial layout */}
      <section className="py-24 sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionHeading title="Independent guidance for important documents" />
          </div>
          <div className="lg:col-span-7">
            <Reveal className="space-y-6 text-[1.05rem] leading-relaxed text-muted">
              <p className="font-serif text-[1.65rem] leading-snug text-navy">
                Seven Oceans Solutions is an independent consultancy that assists clients with passport
                applications, application tracking, NIN enrolment, eVisa applications and related travel
                documentation.
              </p>
              <p>
                Official processes can be detailed and unfamiliar. Our role is to help you understand the
                requirements that apply to you, prepare your documents thoroughly, and follow the correct
                official procedures, with a knowledgeable point of contact throughout.
              </p>
              <p>
                We are not a government body and we do not issue documents. We are a dedicated assistance
                service focused on making your application journey simpler and clearer.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-10">
              <Placeholder label="Company background">
                Add the founding story, the people behind the company, where you operate and who you serve.
                Only include details the company can verify, such as registration or membership information.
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
                text: "To provide professional, accessible assistance that helps clients understand documentation requirements and navigate passport and immigration processes with confidence.",
              },
              {
                icon: Eye,
                label: "Our Vision",
                text: "To be a trusted name in passport and immigration assistance, known for clear guidance, dependable communication and genuine care for every client.",
              },
            ].map((b, i) => (
              <Reveal key={b.label} delay={i * 0.1} className="bg-navy p-10 sm:p-14">
                <b.icon className="h-8 w-8 text-gold-warm" strokeWidth={1.2} aria-hidden />
                <h2 className="mt-8 font-serif text-2xl text-gold-warm">{b.label}</h2>
                <p className="mt-4 font-serif text-[1.75rem] leading-snug text-white sm:text-[2rem]">{b.text}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-xs text-white/40">
            Mission and vision statements are drafts. Client to review and confirm the final wording.
          </p>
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
            <div className="absolute -top-5 -left-5 -z-10 h-1/2 w-1/2 border border-gold/50" aria-hidden />
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading
              title="Service built around you"
              intro="Every client's situation is different. Our approach to customer service rests on four principles."
            />
            <ul className="mt-12 space-y-8">
              {principles.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.06} className="flex gap-6">
                  <span className="font-serif text-xl text-gold-deep">0{i + 1}</span>
                  <div>
                    <h3 className="font-serif text-[1.4rem] text-navy">{p.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{p.text}</p>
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
            <Compass className="mx-auto h-9 w-9 text-gold-deep" strokeWidth={1.2} aria-hidden />
            <p className="display mt-8 text-[1.9rem] leading-snug text-navy sm:text-[2.6rem]">
              We are committed to professional, honest assistance: helping you prepare well, understand each
              step, and stay informed, while always being clear that{" "}
              <span className="text-emerald-deep italic">official decisions rest with the authorities</span>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Why clients choose us */}
      <section className="py-24 sm:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading title="Why clients choose Seven Oceans Solutions" />
            <Reveal delay={0.1} className="mt-10">
              <ButtonLink href="/contact" icon={<ArrowRight className="h-4 w-4" />}>
                Speak With an Advisor
              </ButtonLink>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <ul className="border-t border-ink/10">
              {whyUs.map((w, i) => (
                <Reveal as="li" key={w} delay={i * 0.05} className="flex items-start gap-5 border-b border-ink/10 py-6">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-deep text-gold-warm">
                    <Check className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  <p className="text-[1.05rem] leading-relaxed text-ink">{w}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={0.1} className="mt-10 grid gap-4 sm:grid-cols-2">
              <Placeholder label="Client testimonials">
                Add genuine client testimonials, with permission, once you have them.
              </Placeholder>
              <Placeholder label="Team or founder profile">
                Add names, roles and photographs of the team, if you would like to feature them.
              </Placeholder>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
