"use client";

import { useActionState, useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CircleCheck, LoaderCircle, MessageCircle, TriangleAlert } from "lucide-react";
import { submitContact } from "@/app/contact/actions";
import {
  GENERAL_ENQUIRY,
  readContactForm,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactState,
} from "@/lib/contact";
import { services } from "@/lib/services";
import { whatsappLink } from "@/lib/site";
import { buttonClass } from "./Button";

const initial: ContactState = { status: "idle" };

export function ContactForm({ defaultServiceSlug }: { defaultServiceSlug?: string | null }) {
  const [state, action, pending] = useActionState(submitContact, initial);
  const [clientErrors, setClientErrors] = useState<ContactErrors>({});
  const [formKey, setFormKey] = useState(0);
  const [dismissed, setDismissed] = useState<ContactState | null>(null);
  // Unique ids per instance, since pages stay mounted (hidden) after navigation.
  const uid = useId();
  const id = (f: string) => `${uid}-${f}`;

  const defaultService =
    services.find((s) => s.slug === defaultServiceSlug)?.title ??
    (state.status === "error" ? state.values.service : "");

  const serverErrors = state.status === "error" ? state.errors : {};
  const errors: ContactErrors = { ...serverErrors, ...clientErrors };
  const values = state.status === "error" ? state.values : undefined;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    const found = validateContact(readContactForm(new FormData(e.currentTarget)));
    setClientErrors(found);
    const first = Object.keys(found)[0] as ContactField | undefined;
    if (first) {
      e.preventDefault();
      document.getElementById(id(first))?.focus();
    }
  }

  function clearError(field: ContactField) {
    if (!clientErrors[field]) return;
    setClientErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  if (state.status === "success" && state !== dismissed) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-start py-6"
        role="status"
        aria-live="polite"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-deep text-gold-warm">
          <CircleCheck className="h-8 w-8" strokeWidth={1.4} aria-hidden />
        </span>
        <h3 className="display mt-8 text-4xl text-navy">
          Thank you{state.name ? `, ${state.name}` : ""}.
        </h3>
        <p className="mt-4 max-w-md text-[1.02rem] leading-relaxed text-muted">
          Your enquiry has been received. A member of our team will be in touch to discuss your
          documentation needs and the next steps.
        </p>
        <p className="mt-6 text-sm text-muted">Prefer a quicker conversation?</p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappLink(
              `Hello Seven Oceans Solutions, I have just sent an enquiry through your website${
                state.service ? ` about ${state.service}` : ""
              }.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("gold")}
          >
            <MessageCircle className="h-4 w-4" aria-hidden /> Continue on WhatsApp
          </a>
          <button type="button" onClick={() => {
              setDismissed(state);
              setFormKey((k) => k + 1);
            }} className={buttonClass("outline-dark")}>
            Send another enquiry
          </button>
        </div>
      </motion.div>
    );
  }

  const label = "mb-2 block text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-navy";
  const fieldProps = (f: ContactField) => ({
    id: id(f),
    name: f,
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": errors[f] ? id(`${f}-error`) : undefined,
    onChange: () => clearError(f),
    className: "field",
  });
  const errorText = (f: ContactField) => (
    <AnimatePresence>
      {errors[f] && (
        <motion.p
          id={id(`${f}-error`)}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-2 text-sm text-red-800"
        >
          {errors[f]}
        </motion.p>
      )}
    </AnimatePresence>
  );

  return (
    <form
      key={`${formKey}-${defaultServiceSlug ?? ""}`}
      action={action}
      onSubmit={onSubmit}
      noValidate
      className="grid gap-6 sm:grid-cols-2"
      aria-busy={pending}
    >
      {state.status === "error" && state.message && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-sm border border-red-800/20 bg-red-50 p-4 text-sm text-red-900 sm:col-span-2"
        >
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {state.message}
        </div>
      )}

      <div className="sm:col-span-2">
        <label htmlFor={id("name")} className={label}>
          Full name <span className="text-gold-deep">*</span>
        </label>
        <input {...fieldProps("name")} type="text" autoComplete="name" defaultValue={values?.name} placeholder="Your full name" />
        {errorText("name")}
      </div>

      <div>
        <label htmlFor={id("email")} className={label}>
          Email address <span className="text-gold-deep">*</span>
        </label>
        <input {...fieldProps("email")} type="email" autoComplete="email" inputMode="email" defaultValue={values?.email} placeholder="you@example.com" />
        {errorText("email")}
      </div>

      <div>
        <label htmlFor={id("phone")} className={label}>
          Phone / WhatsApp <span className="text-gold-deep">*</span>
        </label>
        <input {...fieldProps("phone")} type="tel" autoComplete="tel" inputMode="tel" defaultValue={values?.phone} placeholder="+27 00 000 0000" />
        {errorText("phone")}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor={id("service")} className={label}>
          Service of interest <span className="text-gold-deep">*</span>
        </label>
        <div className="relative">
          <select {...fieldProps("service")} defaultValue={defaultService} className="field appearance-none pr-12">
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value={GENERAL_ENQUIRY}>{GENERAL_ENQUIRY}</option>
          </select>
          <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-gold-deep" aria-hidden>
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
              <path d="M1 1.5 6 6.5l5-5" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </span>
        </div>
        {errorText("service")}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor={id("message")} className={label}>
          Message <span className="text-gold-deep">*</span>
        </label>
        <textarea
          {...fieldProps("message")}
          rows={5}
          defaultValue={values?.message}
          placeholder="Tell us briefly about your situation and how we can help."
          className="field resize-y"
        />
        {errorText("message")}
      </div>

      {/* Honeypot (hidden from people and assistive tech) */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("company_website")}>Leave this field empty</label>
        <input id={id("company_website")} name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-relaxed text-muted">
          By submitting, you agree that we may contact you about your enquiry. Please do not include
          passport numbers or other sensitive identity details in this form.
        </p>
        <button type="submit" disabled={pending} className={buttonClass("dark", "min-w-[13rem]")}>
          {pending ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              Send Enquiry <ArrowRight className="h-4 w-4" aria-hidden />
            </>
          )}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {pending ? "Sending your enquiry" : ""}
      </p>
    </form>
  );
}
