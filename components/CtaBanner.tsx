import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { ButtonLink } from "./Button";
import { Reveal } from "./Reveal";
import { StackingBlocks } from "./StackingBlocks";
import { whatsappLink, defaultWhatsappMessage } from "@/lib/site";

export function CtaBanner({
  title = "Ready to Take the Next Step?",
  text = "Let us help you navigate your passport and immigration documentation journey with greater confidence.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy [--block:24px] sm:[--block:32px] lg:[--block:44px] xl:[--block:52px]">
      <Image
        src="/images/window-sunset.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[center_60%] opacity-55"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/80 to-navy/60" />

      <StackingBlocks />

      <div className="container-x relative pt-24 pb-[calc(var(--block)*7.5)] sm:pt-32 lg:py-36">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="mx-auto block h-12 w-px bg-gradient-to-b from-transparent to-accent" aria-hidden />
          <h2 className="display mt-8 text-[1.55rem] leading-[1.15] text-white sm:text-[2.25rem]">{title}</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/75">{text}</p>
          <div className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink href="/contact" icon={<ArrowRight className="h-4 w-4" />}>
              Speak With Our Team
            </ButtonLink>
            <ButtonLink
              href={whatsappLink(defaultWhatsappMessage)}
              external
              variant="outline-light"
              icon={<MessageCircle className="h-4 w-4" />}
            >
              WhatsApp Us
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
