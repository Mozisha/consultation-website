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
    summary:
      "Support and guidance with Nigerian passport application processes, documentation and application requirements.",
    description:
      "Applying for or renewing a Nigerian passport involves several steps, each with its own requirements. We help you understand what applies to your situation, prepare your documents carefully and follow the correct official procedure with confidence.",
    involves: [
      "An initial conversation to understand whether you need a new passport, a renewal or a replacement",
      "A clear explanation of the official application steps and what to expect at each stage",
      "A review of your documents to help reduce avoidable errors or omissions",
      "Guidance on completing your application through the appropriate official channels",
    ],
    documents: [
      "Proof of Nigerian citizenship, such as a birth certificate or previous passport",
      "Your National Identification Number (NIN)",
      "A valid means of identification",
      "Supporting documents that apply to your case, for example a change of name",
    ],
    timeframeClaim: "passportTimeframe",
  },
  {
    slug: "application-tracking",
    icon: "tracking",
    title: "Passport Application Tracking",
    shortTitle: "Application Tracking",
    summary:
      "Assistance with monitoring application progress and understanding available application status updates.",
    description:
      "Waiting on an application can be uncertain. We help you follow the progress of your passport application and explain what each available status update means, so you always know where things stand and what comes next.",
    involves: [
      "Help checking the status of your application using official tracking tools",
      "Plain-language explanations of status updates",
      "Guidance on next steps when an update requires action from you",
      "Ongoing communication while your application is in progress",
    ],
    documents: [
      "Your application reference or tracking details",
      "The payment or acknowledgement receipt for your application",
      "The details you provided in your original application",
    ],
  },
  {
    slug: "nin-application",
    icon: "nin",
    title: "NIN Application Assistance",
    shortTitle: "NIN Application",
    summary:
      "Guidance and support with National Identification Number application processes.",
    description:
      "Your National Identification Number is an essential part of many official processes, including passport applications. We guide you through the NIN enrolment and related procedures so you understand the requirements before you begin.",
    involves: [
      "An explanation of the NIN enrolment process and its requirements",
      "Help preparing the information and documents you will need",
      "Guidance on where and how to complete enrolment through official channels",
      "Support with understanding follow-up steps after enrolment",
    ],
    documents: [
      "A valid means of identification or supporting identity documents",
      "Proof of date and place of birth, where requested",
      "Any additional documents required for your specific circumstances",
    ],
    timeframeClaim: "ninTimeframe",
  },
  {
    slug: "evisa-application",
    icon: "evisa",
    title: "eVisa Application Assistance",
    shortTitle: "eVisa Application",
    summary:
      "Support with understanding eVisa requirements, documentation and application procedures.",
    description:
      "Electronic visa requirements differ from country to country and can change. We help you understand the requirements for your destination, prepare your documents and complete the online application process correctly.",
    involves: [
      "Guidance on the eVisa requirements for your intended destination",
      "Help organising the supporting documents the application asks for",
      "Assistance with understanding the online application form",
      "Support with following up after you submit",
    ],
    documents: [
      "A passport valid for the period your destination requires",
      "A recent passport-style photograph that meets the destination's specification",
      "Travel details such as itinerary, accommodation or invitation letters, where required",
      "Any supporting financial or employment documents your destination requests",
    ],
  },
  {
    slug: "tc-document",
    icon: "document",
    title: "TC Document Assistance",
    shortTitle: "TC Document",
    summary:
      "Assistance with the relevant TC document application process and its documentation requirements.",
    description:
      "We provide guidance with the TC document application process, helping you understand the requirements, prepare the right supporting documents and follow the correct procedure.",
    involves: [
      "An explanation of the TC document application requirements",
      "Help preparing and reviewing your supporting documents",
      "Guidance on submitting through the appropriate official channels",
    ],
    documents: [
      "Requirements depend on your circumstances. We will confirm exactly what you need during your consultation.",
    ],
    pendingNote:
      "Client to confirm: the full name and exact description of the TC document before publishing.",
  },
  {
    slug: "immigration-consultation",
    icon: "consultation",
    title: "Immigration Consultation",
    shortTitle: "Consultation",
    summary:
      "Personalised guidance to help you understand documentation requirements and available application procedures.",
    description:
      "Not sure where to start? A consultation gives you the space to talk through your situation, ask questions and leave with a clear understanding of the documentation and procedures that may apply to you.",
    involves: [
      "A one-to-one conversation about your goals and circumstances",
      "An overview of the documentation and procedures that may apply",
      "Practical next steps tailored to your situation",
      "Recommendations on which of our assistance services may help",
    ],
    documents: [
      "Any identity or travel documents you already hold",
      "Correspondence or reference numbers from any previous applications",
      "A short list of the questions you would like answered",
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
