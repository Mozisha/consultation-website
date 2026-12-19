"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "./ContactForm";

/** Pre-selects the service when arriving from a Services page "Enquire" button. */
export function ContactFormWithParams() {
  const service = useSearchParams().get("service");
  return <ContactForm defaultServiceSlug={service} />;
}
