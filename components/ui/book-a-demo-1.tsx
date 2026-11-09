"use client";

import { useState, type FormEvent } from "react";
import { addSubmission } from "@/lib/crm-store";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const services = [
  "Website or digital product",
  "Web application or platform",
  "AI or workflow automation",
  "Mobile application",
  "Business software or integration",
  "Not sure yet",
];

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  service: string;
};

const initialValues: FormValues = {
  fullName: "",
  email: "",
  phone: "",
  businessName: "",
  service: "",
};

export default function Bookademo4() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [submitted, setSubmitted] = useState(false);

  function update(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!values.fullName.trim() || !values.email.trim() || !values.service) return;

    addSubmission({
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      businessName: values.businessName.trim(),
      service: values.service,
      source: "Website",
    });
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="soft-panel p-8 sm:p-10">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--green-pale)] text-[var(--green)]">
          <CheckCircle2 size={24} />
        </span>
        <p className="eyebrow mt-7">Message received</p>
        <h2 className="display-title mt-4 text-3xl sm:text-4xl">Thanks for reaching out.</h2>
        <p className="body-copy mt-4 text-sm">
          We’ve saved your enquiry. We’ll use the contact details you provided to follow up about your project.
        </p>
        <button
          type="button"
          className="btn-secondary mt-8"
          onClick={() => {
            setValues(initialValues);
            setSubmitted(false);
          }}
        >
          Send another message <ArrowUpRight size={15} />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="soft-panel space-y-5 p-6 sm:p-9">
      <div>
        <p className="eyebrow">A few details</p>
        <h2 className="mt-4 font-[var(--font-display)] text-2xl font-semibold tracking-[-.045em] sm:text-3xl">
          Tell us where to start.
        </h2>
        <p className="body-copy mt-2 text-sm">Fields marked with * are required.</p>
      </div>

      <div>
        <label className="field-label" htmlFor="fullName">Your name *</label>
        <input className="field" id="fullName" name="fullName" autoComplete="name" placeholder="Your name" required value={values.fullName} onChange={(event) => update("fullName", event.target.value)} />
      </div>

      <div>
        <label className="field-label" htmlFor="email">Email address *</label>
        <input className="field" id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required value={values.email} onChange={(event) => update("email", event.target.value)} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="phone">Phone number</label>
          <input className="field" id="phone" name="phone" type="tel" autoComplete="tel" placeholder="Optional" value={values.phone} onChange={(event) => update("phone", event.target.value)} />
        </div>
        <div>
          <label className="field-label" htmlFor="businessName">Company or project</label>
          <input className="field" id="businessName" name="businessName" autoComplete="organization" placeholder="Optional" value={values.businessName} onChange={(event) => update("businessName", event.target.value)} />
        </div>
      </div>

      <div>
        <label className="field-label" htmlFor="service">What would you like to explore? *</label>
        <select className="field" id="service" name="service" required value={values.service} onChange={(event) => update("service", event.target.value)}>
          <option value="" disabled>Choose an area</option>
          {services.map((service) => <option key={service} value={service}>{service}</option>)}
        </select>
      </div>

      <p className="text-xs leading-6 text-[var(--muted)]">
        By sending this form, you agree that WhiteSea Labs may use these details to respond to your enquiry.
      </p>

      <button className="btn-primary w-full" type="submit">
        Send enquiry <ArrowUpRight size={16} />
      </button>
    </form>
  );
}
