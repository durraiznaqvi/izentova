"use client";

import { useState, type FormEvent } from "react";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { submitContactForm } from "@/lib/contact-adapter";
import { cn } from "@/lib/utils";

const interests = [
  "Telecommunications",
  "Artificial Intelligence",
  "IT Solutions",
  "Cybersecurity",
  "Consulting",
  "Other",
];

type Status = "idle" | "submitting" | "success" | "error";

type Errors = Partial<Record<"name" | "email" | "company" | "interest" | "message", string>>;

const inputClasses =
  "focus-ring w-full rounded-lg border border-border-default bg-white/[0.02] px-4 py-3 text-[15px] text-text-primary placeholder:text-text-faint transition-colors focus:border-border-accent";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [errorMessage, setErrorMessage] = useState("");

  function validate(data: FormData): Errors {
    const next: Errors = {};
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const company = String(data.get("company") || "").trim();
    const interest = String(data.get("interest") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name) next.name = "Name is required.";
    if (!email) next.email = "Business email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email address.";
    if (!company) next.company = "Company is required.";
    if (!interest) next.interest = "Select an area of interest.";
    if (!message || message.length < 10) next.message = "Tell us a bit more (10+ characters).";

    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const validation = validate(data);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      const firstInvalid = form.querySelector<HTMLElement>('[aria-invalid="true"]');
      firstInvalid?.focus();
      return;
    }

    setStatus("submitting");
    const result = await submitContactForm({
      name: String(data.get("name")),
      email: String(data.get("email")),
      company: String(data.get("company")),
      phone: String(data.get("phone") || ""),
      interest: String(data.get("interest")),
      message: String(data.get("message")),
    });

    if (result.ok) {
      setStatus("success");
      form.reset();
    } else {
      setStatus("error");
      setErrorMessage(result.error);
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-center rounded-2xl border border-border-subtle bg-bg-surface-1 p-12 text-center"
      >
        <CheckCircle2 className="h-10 w-10 text-aqua" aria-hidden="true" />
        <h2 className="mt-5 font-display text-xl font-medium tracking-tight">
          Message sent.
        </h2>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-secondary">
          A member of our team will follow up shortly. Thanks for reaching out to
          Izentova Solutions.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Name" htmlFor="name" error={errors.name} required>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={inputClasses}
          />
        </Field>
        <Field label="Business email" htmlFor="email" error={errors.email} required>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClasses}
          />
        </Field>
        <Field label="Company" htmlFor="company" error={errors.company} required>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            aria-invalid={!!errors.company}
            aria-describedby={errors.company ? "company-error" : undefined}
            className={inputClasses}
          />
        </Field>
        <Field label="Phone" htmlFor="phone" optional>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={inputClasses}
          />
        </Field>
      </div>

      <Field label="Area of interest" htmlFor="interest" error={errors.interest} required>
        <select
          id="interest"
          name="interest"
          defaultValue=""
          aria-invalid={!!errors.interest}
          aria-describedby={errors.interest ? "interest-error" : undefined}
          className={cn(inputClasses, "appearance-none")}
        >
          <option value="" disabled>
            Select an area
          </option>
          {interests.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Project description" htmlFor="message" error={errors.message} required>
        <textarea
          id="message"
          name="message"
          rows={5}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={cn(inputClasses, "resize-none")}
        />
      </Field>

      {status === "error" && (
        <div
          role="alert"
          aria-live="polite"
          className="flex items-start gap-3 rounded-lg border border-danger/30 bg-danger/[0.06] px-4 py-3 text-sm text-danger"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="focus-ring inline-flex h-13 items-center justify-center gap-2 rounded-full bg-text-primary px-7 py-3.5 text-[15px] font-medium text-bg-base transition-all duration-300 ease-[var(--ease-out)] hover:bg-cyan hover:shadow-[0_0_32px_-4px_rgba(64,224,255,0.5)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {status === "submitting" ? "Sending..." : "Send Inquiry"}
      </button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  required,
  optional,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 flex items-center gap-1 text-sm text-text-secondary">
        {label}
        {required && <span className="text-cyan" aria-hidden="true">*</span>}
        {optional && <span className="text-xs text-text-faint">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} role="alert" className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
