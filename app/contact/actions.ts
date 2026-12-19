"use server";

import {
  GENERAL_ENQUIRY,
  readContactForm,
  validateContact,
  type ContactState,
} from "@/lib/contact";
import { services } from "@/lib/services";

const allowedServices = new Set([...services.map((s) => s.title), GENERAL_ENQUIRY]);

/**
 * Handles contact form submissions.
 *
 * DELIVERY: set the CONTACT_WEBHOOK_URL environment variable to forward each
 * enquiry as JSON to an inbox or automation, for example Formspree, Make,
 * Zapier or a Slack/Teams webhook. Without it, enquiries are only logged on
 * the server, which suits local development.
 */
export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real visitors never fill this hidden field.
  if (String(formData.get("company_website") ?? "") !== "") {
    return { status: "success", name: "", service: "" };
  }

  const values = readContactForm(formData);
  const errors = validateContact(values);
  if (!allowedServices.has(values.service)) {
    errors.service = "Please choose a service from the list.";
  }
  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  const payload = { ...values, submittedAt: new Date().toISOString(), source: "website-contact-form" };
  const webhook = process.env.CONTACT_WEBHOOK_URL;

  try {
    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
        cache: "no-store",
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    } else {
      console.info("[contact] New enquiry (CONTACT_WEBHOOK_URL not set):", payload);
    }
  } catch (err) {
    console.error("[contact] Failed to deliver enquiry", err);
    return {
      status: "error",
      errors: {},
      values,
      message:
        "We could not send your message just now. Please try again, or contact us directly on WhatsApp.",
    };
  }

  return { status: "success", name: values.name.split(" ")[0], service: values.service };
}
