import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/Button";
import { CtaBanner } from "@/components/CtaBanner";
import { faqs } from "@/lib/faqs";
import { site, whatsappLink, defaultWhatsappMessage } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Nigerian passport applications, application tracking, NIN enrolment, eVisa applications and working with Seven Oceans Solutions.",
  alternates: { canonical: "/faqs" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function FaqsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHero
        title={
          <>
            Frequently asked <span className="text-gold-warm italic">questions</span>
          </>
        }
        intro="Clear answers to the questions we hear most often. If yours is not here, our team will be glad to help."
        image="/images/above-clouds.jpg"
        imageAlt="Sunlight breaking through clouds seen from an aircraft"
      />

      <section className="py-24 sm:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-28">
              <h2 className="display text-4xl leading-tight text-navy">We are here to help</h2>
              <p className="mt-5 leading-relaxed text-muted">
                Every application is different. Speak with our team for guidance on your specific situation.
              </p>
              <div className="mt-8 flex flex-col gap-3">
                <ButtonLink
                  href={whatsappLink(defaultWhatsappMessage)}
                  external
                  icon={<MessageCircle className="h-4 w-4" />}
                >
                  Ask on WhatsApp
                </ButtonLink>
                <ButtonLink href={site.contact.phoneHref} variant="outline-dark" icon={<Phone className="h-4 w-4" />}>
                  {site.contact.phoneDisplay}
                </ButtonLink>
              </div>
              <p className="mt-10 border-l-2 border-gold pl-5 text-sm leading-relaxed text-muted">
                Our answers are general guidance. Official requirements, fees and timelines are set by the
                relevant government authorities and may change.
              </p>
            </Reveal>
          </aside>
          <Reveal delay={0.1} className="lg:col-span-8">
            <FaqAccordion items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
