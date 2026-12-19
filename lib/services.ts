/**
 * Service content. Edit copy here; the Home, Services, Footer and
 * Contact form all read from this list.
 */

export type ServiceIcon =
  | "passport"
  | "tracking"
  | "nin"
  | "evisa"
  | "document"
  | "consultation";

export type Service = {
  slug: string;
  icon: ServiceIcon;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  involves: string[];
  documents: string[];
  /** Shown as a visible note while the client still has to confirm details. */
  pendingNote?: string;
  /** Key into site.flyerClaims for an indicative timeframe, if one exists. */
  timeframeClaim?: "passportTimeframe" | "ninTimeframe";
};

export const services: Service[] = [
  {
    slug: "nigerian-passport",
    icon: "passport",
    title: "Nigerian Passport Application Assistance",
    shortTitle: "Passport Application",
    summary: "Guidance on requirements, documents and the application process.",
    description: "We help you understand what your passport application needs and prepare it correctly.",
    involves: [
      "Confirm whether you need a new passport, renewal or replacement",
      "Explain each official step",
      "Review your documents before you apply",
    ],
    documents: [
      "Proof of citizenship (e.g. birth certificate)",
      "Your NIN",
      "Valid means of identification",
    ],
    timeframeClaim: "passportTimeframe",
  },
  {
    slug: "application-tracking",
    icon: "tracking",
    title: "Passport Application Tracking",
    shortTitle: "Application Tracking",
    summary: "Help following your application and understanding status updates.",
    description: "We help you check your application and explain what each update means.",
    involves: [
      "Check your status on official tracking tools",
      "Explain updates in plain language",
      "Advise on any next steps",
    ],
    documents: [
      "Application reference number",
      "Payment or acknowledgement receipt",
    ],
  },
  {
    slug: "nin-application",
    icon: "nin",
    title: "NIN Application Assistance",
    shortTitle: "NIN Application",
    summary: "Guidance with the National Identification Number process.",
    description: "We guide you through NIN enrolment so you are prepared before you begin.",
    involves: [
      "Explain enrolment requirements",
      "Help prepare your documents",
      "Point you to the right official centre",
    ],
    documents: [
      "Valid means of identification",
      "Proof of date and place of birth, if requested",
    ],
    timeframeClaim: "ninTimeframe",
  },
  {
    slug: "evisa-application",
    icon: "evisa",
    title: "eVisa Application Assistance",
    shortTitle: "eVisa Application",
    summary: "Support with eVisa requirements and the online application.",
    description: "We help you understand your destination's eVisa rules and complete the application correctly.",
    involves: [
      "Check requirements for your destination",
      "Organise supporting documents",
      "Guide you through the online form",
    ],
    documents: [
      "Valid passport",
      "Passport-style photograph",
      "Travel details, if required",
    ],
  },
  {
    slug: "tc-document",
    icon: "document",
    title: "TC Document Assistance",
    shortTitle: "TC Document",
    summary: "Assistance with the TC document application process.",
    description: "We guide you through the TC document requirements and application.",
    involves: [
      "Explain the requirements",
      "Review your supporting documents",
      "Guide your submission",
    ],
    documents: [
      "Confirmed during your consultation",
    ],
    pendingNote:
      "Client to confirm: the exact name and description of the TC document.",
  },
  {
    slug: "immigration-consultation",
    icon: "consultation",
    title: "Immigration Consultation",
    shortTitle: "Consultation",
    summary: "Personalised guidance on documents and procedures.",
    description: "Talk through your situation and leave with clear next steps.",
    involves: [
      "One-to-one conversation",
      "Overview of what applies to you",
      "Clear next steps",
    ],
    documents: [
      "Any identity or travel documents you hold",
      "Previous application references, if any",
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
