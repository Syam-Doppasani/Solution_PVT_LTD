"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";

const services = [
  "AI integration",
  "AI agents and business automation",
  "Web application development",
  "Mobile application development",
  "Consulting and system integration",
  "Not sure yet",
];

const budgets = ["To be discussed", "Under $1,000", "$1,000–$5,000", "$5,000–$10,000", "$10,000–$25,000", "$25,000+"];

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  website: string;
  country: string;
  service: string;
  budget: string;
  projectDescription: string;
  websiteUrl: string;
};

const initialValues: FormValues = {
  fullName: "", email: "", phone: "", businessName: "", website: "", country: "",
  service: "", budget: "", projectDescription: "", websiteUrl: "",
};

export default function Bookademo4() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function update(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setErrorMessage("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "We couldn't send your enquiry. Please email contact@whitesealabs.com.");
      setStatus("success");
      setValues(initialValues);
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please email contact@whitesealabs.com.");
    }
  }

  if (status === "success") {
    return (
      <div className="soft-panel p-8 sm:p-10">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--green-pale)] text-[var(--green)]"><CheckCircle2 size={24}/></span>
        <p className="eyebrow mt-7">Enquiry sent</p>
        <h2 className="display-title mt-4 text-3xl sm:text-4xl">Thanks for reaching out.</h2>
        <p className="body-copy mt-4 text-sm">Your enquiry has been sent to WhiteSea Labs. We’ll review the details and follow up using the contact information you provided.</p>
        <button type="button" className="btn-secondary mt-8" onClick={() => setStatus("idle")}>Send another enquiry <ArrowUpRight size={15}/></button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="soft-panel space-y-5 p-6 sm:p-9">
      <div><p className="eyebrow">Project enquiry</p><h2 className="mt-4 font-[var(--font-display)] text-2xl font-semibold tracking-[-.045em] sm:text-3xl">Tell us what you’re looking to build.</h2><p className="body-copy mt-2 text-sm">Share a little context. Fields marked * are required.</p></div>
      <div><label className="field-label" htmlFor="fullName">Full name *</label><input className="field" id="fullName" name="fullName" autoComplete="name" placeholder="Your name" required maxLength={120} value={values.fullName} onChange={(e)=>update("fullName",e.target.value)}/></div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label className="field-label" htmlFor="email">Work email *</label><input className="field" id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={254} value={values.email} onChange={(e)=>update("email",e.target.value)}/></div>
        <div><label className="field-label" htmlFor="phone">Phone number</label><input className="field" id="phone" name="phone" type="tel" autoComplete="tel" placeholder="Optional" maxLength={40} value={values.phone} onChange={(e)=>update("phone",e.target.value)}/></div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label className="field-label" htmlFor="businessName">Company name</label><input className="field" id="businessName" name="businessName" autoComplete="organization" placeholder="Your company" maxLength={160} value={values.businessName} onChange={(e)=>update("businessName",e.target.value)}/></div>
        <div><label className="field-label" htmlFor="country">Country</label><input className="field" id="country" name="country" autoComplete="country-name" placeholder="Where are you based?" maxLength={100} value={values.country} onChange={(e)=>update("country",e.target.value)}/></div>
      </div>
      <div><label className="field-label" htmlFor="website">Company website</label><input className="field" id="website" name="website" type="url" placeholder="https://" maxLength={300} value={values.website} onChange={(e)=>update("website",e.target.value)}/></div>
      <div><label className="field-label" htmlFor="service">What do you need? *</label><select className="field" id="service" name="service" required value={values.service} onChange={(e)=>update("service",e.target.value)}><option value="" disabled>Choose a service</option>{services.map((service)=><option key={service} value={service}>{service}</option>)}</select></div>
      <div><label className="field-label" htmlFor="budget">Estimated project budget</label><select className="field" id="budget" name="budget" value={values.budget} onChange={(e)=>update("budget",e.target.value)}><option value="">Select if known</option>{budgets.map((budget)=><option key={budget} value={budget}>{budget}</option>)}</select></div>
      <div><label className="field-label" htmlFor="projectDescription">Tell us about your project *</label><textarea className="field min-h-[130px] resize-y" id="projectDescription" name="projectDescription" placeholder="What are you trying to build, improve, or automate?" required minLength={15} maxLength={5000} value={values.projectDescription} onChange={(e)=>update("projectDescription",e.target.value)}/></div>
      <div className="hidden" aria-hidden="true"><label htmlFor="websiteUrl">Leave this field empty</label><input id="websiteUrl" name="websiteUrl" tabIndex={-1} autoComplete="off" value={values.websiteUrl} onChange={(e)=>update("websiteUrl",e.target.value)}/></div>
      {status === "error" && <div role="alert" className="flex gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"><AlertCircle size={17} className="mt-0.5 shrink-0"/><span>{errorMessage}</span></div>}
      <p className="text-xs leading-6 text-[var(--muted)]">By sending this form, you agree that WhiteSea Labs may use these details to respond to your enquiry.</p>
      <button className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60" type="submit" disabled={status==="loading"}>{status==="loading"?"Sending enquiry…":"Send project enquiry"} <ArrowUpRight size={16}/></button>
      <p className="text-center text-[11px] text-[var(--muted)]">Prefer email? <a className="font-semibold text-[#2858B5]" href="mailto:contact@whitesealabs.com">contact@whitesealabs.com</a></p>
    </form>
  );
}
