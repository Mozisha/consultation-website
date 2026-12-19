import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
// MapPin: re-add to this import when the office address is restored below.
import { ArrowUpRight, Clock, Mail, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { ContactFormWithParams } from "@/components/ContactFormWithParams";
import { PendingValue } from "@/components/Placeholder";
import { ButtonLink } from "@/components/Button";
import { site, whatsappLink, defaultWhatsappMessage } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Speak with Seven Oceans Solutions about passport, NIN, eVisa and travel documentation assistance. Call or WhatsApp +27 81 240 4428.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const details = [
    {
      icon: Phone,
      label: "Phone",
      value: (
        <a href={site.contact.phoneHref} className="link-underline">
          {site.contact.phoneDisplay}
        </a>
      ),
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: (
        <a href={whatsappLink(defaultWhatsappMessage)} target="_blank" rel="noopener noreferrer" className="link-underline">
          {site.contact.phoneDisplay}
        </a>
      ),
    },
    {
      icon: Mail,
      label: "Email",
      value: site.contact.email ? (
        <a href={`mailto:${site.contact.email}`} className="link-underline">
          {site.contact.email}
        </a>
      ) : (
        <PendingValue label="Email address" />
      ),
    },
    // Hidden until the client provides an office address (set site.contact.address in lib/site.ts).
    // {
    //   icon: MapPin,
    //   label: "Office",
    //   value: site.contact.address ?? <PendingValue label="Office address" />,
    // },
    {
      icon: Clock,
      label: "Hours",
      value: site.contact.hours ?? <PendingValue label="Opening hours" />,
    },
  ];

  return (
    <>
      <PageHero
        title={
          <>
            Speak with an <span className="text-accent-light">advisor</span>
          </>
        }
        intro="We're here to guide you through the next steps."
        image="/images/phone-contact.jpg"
        imageAlt="A person using a mobile phone"
      />

      {/* Need help band */}
      <section className="relative z-10 -mt-14">
        <div className="container-x">
          <Reveal className="grid items-center gap-8 bg-navy p-8 text-white shadow-[0_30px_60px_-30px_rgba(11,26,48,0.6)] sm:p-12 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 className="display text-[1.2rem] text-white sm:text-[1.4rem]">Need Help With Your Application?</h2>
              <p className="mt-3 max-w-2xl text-white/75">
                Our team is available to discuss your documentation needs and guide you through the next steps.
              </p>
              {site.publishFlyerClaims && site.flyerClaims.freeCounselling && (
                <p className="mt-4 text-sm font-semibold tracking-wide text-accent-light">
                  Free initial counselling available.
                </p>
              )}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <ButtonLink
                href={whatsappLink(defaultWhatsappMessage)}
                external
                icon={<MessageCircle className="h-4 w-4" />}
              >
                Chat on WhatsApp
              </ButtonLink>
              <ButtonLink href={site.contact.phoneHref} variant="outline-light" icon={<Phone className="h-4 w-4" />}>
                Call Us
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 sm:py-28">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Form */}
          <div id="enquiry" className="scroll-mt-28 lg:col-span-7">
            <Reveal>
              <h2 className="display text-[1.4rem] text-navy sm:text-[1.95rem]">How can we help?</h2>
            </Reveal>
            <Reveal delay={0.1} className="relative mt-12">
              <Suspense fallback={<ContactForm />}>
                <ContactFormWithParams />
              </Suspense>
            </Reveal>
          </div>

          {/* Details */}
          <aside className="lg:col-span-5">
            <Reveal delay={0.1} className="lg:sticky lg:top-28">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src="/images/travel-planning.jpg"
                  alt="Hands planning a journey over a world map"
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="border border-t-0 border-ink/10 bg-white p-8 sm:p-10">
                <h2 className="font-title text-[1.05rem] text-navy">Contact details</h2>
                <dl className="mt-8 space-y-6">
                  {details.map((d) => (
                    <div key={d.label} className="flex gap-4">
                      <dt className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent/40 text-accent-deep">
                        <d.icon className="h-4 w-4" aria-hidden />
                        <span className="sr-only">{d.label}</span>
                      </dt>
                      <dd>
                        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-muted" aria-hidden>
                          {d.label}
                        </p>
                        <div className="mt-1 text-[1.02rem] text-navy">{d.value}</div>
                      </dd>
                    </div>
                  ))}
                </dl>
                <a
                  href={whatsappLink(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-10 flex items-center justify-between gap-4 bg-navy px-6 py-5 text-white transition-colors hover:bg-navy-800"
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle className="h-5 w-5 text-accent-light" aria-hidden />
                    <span>
                      <span className="block text-sm font-semibold">Message us on WhatsApp</span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-accent-light transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </a>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
