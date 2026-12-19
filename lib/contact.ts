/** Validation shared by the contact form (client) and its server action. */

export type ContactField = "name" | "email" | "phone" | "service" | "message";
export type ContactErrors = Partial<Record<ContactField, string>>;
export type ContactValues = Record<ContactField, string>;

export type ContactState =
  | { status: "idle" }
  | { status: "error"; errors: ContactErrors; values: ContactValues; message?: string }
  | { status: "success"; name: string; service: string };

export const GENERAL_ENQUIRY = "General enquiry";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s()-]{7,20}$/;

export function readContactForm(formData: FormData): ContactValues {
  const get = (k: string) => String(formData.get(k) ?? "").trim();
  return {
    name: get("name"),
    email: get("email"),
    phone: get("phone"),
    service: get("service"),
    message: get("message"),
  };
}

export function validateContact(v: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (v.name.length < 2) errors.name = "Please enter your full name.";
  else if (v.name.length > 120) errors.name = "Please shorten your name.";

  if (!v.email) errors.email = "Please enter your email address.";
  else if (!EMAIL.test(v.email)) errors.email = "Please enter a valid email address.";

  if (!v.phone) errors.phone = "Please enter a phone or WhatsApp number.";
  else if (!PHONE.test(v.phone) || v.phone.replace(/\D/g, "").length < 7)
    errors.phone = "Please enter a valid phone number, including the country code.";

  if (!v.service) errors.service = "Please choose the service you are interested in.";

  if (v.message.length < 10) errors.message = "Please tell us a little more (at least 10 characters).";
  else if (v.message.length > 3000) errors.message = "Please keep your message under 3,000 characters.";

  return errors;
}
