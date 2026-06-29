"use client";

import { useMemo, useState } from "react";
import { Send, Sparkles } from "lucide-react";

type LeadFormData = {
  fullName: string;
  phone: string;
  email: string;
  interestType: string;
  message: string;
};

type Errors = Partial<Record<keyof LeadFormData | "form", string>>;

const initialData: LeadFormData = {
  fullName: "",
  phone: "",
  email: "",
  interestType: "",
  message: ""
};

function validate(data: LeadFormData) {
  const errors: Errors = {};
  const digits = data.phone.replace(/\D/g, "");

  if (data.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  if (digits.length < 8 || digits.length > 15) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.interestType) {
    errors.interestType = "Please choose an interest type.";
  }

  return errors;
}

export function LeadForm() {
  const [data, setData] = useState(initialData);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const successMessage = useMemo(
    () => "Thank you. The ARNANI team will contact you shortly with curated project details.",
    []
  );

  function updateField(field: keyof LeadFormData, value: string) {
    setData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined, form: undefined }));
    if (status === "success") setStatus("idle");
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(data);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        setErrors(body?.errors || { form: body?.message || "Please try again." });
        setStatus("idle");
        return;
      }

      setData(initialData);
      setErrors({});
      setStatus("success");
    } catch {
      setErrors({ form: "Please check your connection and try again." });
      setStatus("idle");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" error={errors.fullName}>
          <input
            value={data.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
            className="focus-ring w-full rounded-md border border-arnani-gold/18 bg-white px-4 py-3 text-arnani-charcoal"
            placeholder="Your name"
            autoComplete="name"
          />
        </Field>

        <Field label="Phone Number" error={errors.phone}>
          <input
            value={data.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            className="focus-ring w-full rounded-md border border-arnani-gold/18 bg-white px-4 py-3 text-arnani-charcoal"
            placeholder="+91"
            autoComplete="tel"
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" error={errors.email}>
          <input
            value={data.email}
            onChange={(event) => updateField("email", event.target.value)}
            className="focus-ring w-full rounded-md border border-arnani-gold/18 bg-white px-4 py-3 text-arnani-charcoal"
            placeholder="you@example.com"
            autoComplete="email"
          />
        </Field>

        <Field label="Interest Type" error={errors.interestType}>
          <select
            value={data.interestType}
            onChange={(event) => updateField("interestType", event.target.value)}
            className="focus-ring w-full rounded-md border border-arnani-gold/18 bg-white px-4 py-3 text-arnani-charcoal"
          >
            <option value="">Select interest</option>
            <option>Residential</option>
            <option>Commercial</option>
            <option>Investment</option>
          </select>
        </Field>
      </div>

      <Field label="Message" error={errors.message}>
        <textarea
          value={data.message}
          onChange={(event) => updateField("message", event.target.value)}
          className="focus-ring min-h-32 w-full resize-y rounded-md border border-arnani-gold/18 bg-white px-4 py-3 text-arnani-charcoal"
          placeholder="Tell us what you are looking for"
        />
      </Field>

      {errors.form && (
        <p className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {errors.form}
        </p>
      )}

      {status === "success" && (
        <div
          className="flex items-start gap-3 rounded-md border border-arnani-gold/20 bg-arnani-gold/10 px-4 py-4 text-sm leading-6 text-arnani-ink"
          role="status"
          aria-live="polite"
        >
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-arnani-gold" />
          <span>{successMessage}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="focus-ring inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-arnani-gold px-6 py-3 text-sm font-semibold text-white shadow-gold transition hover:bg-arnani-goldDeep disabled:cursor-not-allowed disabled:opacity-70"
      >
        <span>{status === "submitting" ? "Submitting..." : "Submit Interest"}</span>
        <Send className="h-4 w-4" />
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  children
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-arnani-ink">
      <span>{label}</span>
      {children}
      {error && <span className="text-xs font-medium text-red-600">{error}</span>}
    </label>
  );
}
