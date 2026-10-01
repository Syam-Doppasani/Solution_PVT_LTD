"use client";

import React, { useState } from "react";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  ClockIcon,
} from "./Icons";

export default function ProjectInquiryForm() {
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>(["Web Application"]);
  const [stage, setStage] = useState<string>("Idea");
  const [timeline, setTimeline] = useState<string>("1–3 months");
  const [projectDetails, setProjectDetails] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [company, setCompany] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const needOptions = [
    "Website",
    "Web Application",
    "Mobile App",
    "Chrome Extension",
    "AI Solution",
    "Automation",
    "Custom Software",
    "Not Sure Yet",
  ];

  const stageOptions = [
    "Idea",
    "Planning & Specs",
    "Design Ready",
    "Existing Product",
    "Need Improvements",
  ];

  const timelineOptions = [
    "ASAP",
    "Within 1 month",
    "1–3 months",
    "3+ months",
    "Exploring",
  ];

  const toggleNeed = (option: string) => {
    if (selectedNeeds.includes(option)) {
      if (selectedNeeds.length > 1) {
        setSelectedNeeds(selectedNeeds.filter((n) => n !== option));
      }
    } else {
      setSelectedNeeds([...selectedNeeds, option]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  return (
    <section id="inquiry" className="py-20 sm:py-24 md:py-32 bg-[#FAFAF9] border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Context & Guarantees */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200/80 shadow-xs text-neutral-800 text-[11.5px] font-semibold tracking-wider uppercase mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              LET&apos;S BUILD TOGETHER
            </div>
            <h2 className="font-brand text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#0A0A0C] leading-tight mb-4">
              Have a problem worth solving?
            </h2>
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed mb-8">
              Tell us what you&apos;re trying to build, improve, or automate. We&apos;ll help
              turn your requirement into a practical, high-impact digital solution.
            </p>

            {/* Direct Guarantees */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3 p-4.5 rounded-2xl bg-white/90 backdrop-blur-md border border-black/5 shadow-xs">
                <ClockIcon size={20} className="text-[#0A0A0C] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#0A0A0C]">
                    24-Hour Technical Assessment
                  </h4>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    Our engineering leads review your requirements and provide an initial scope breakdown within one business day.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4.5 rounded-2xl bg-white/90 backdrop-blur-md border border-black/5 shadow-xs">
                <ShieldCheckIcon size={20} className="text-[#0A0A0C] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#0A0A0C]">
                    Strict Non-Disclosure Guarantee
                  </h4>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    Mutual NDA available prior to sharing proprietary workflows. Your code and business data are 100% confidential.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Details */}
            <div className="pt-6 border-t border-neutral-200/80">
              <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider block mb-2">
                Direct Engineering Desk
              </span>
              <p className="text-sm font-medium text-[#0A0A0C]">
                contact@machinafusion.com
              </p>
              <p className="text-xs text-neutral-500 mt-1">
                Mon – Fri: 9:00 AM – 6:00 PM EST · Available Globally
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div className="lg:col-span-7 bg-white/90 backdrop-blur-md rounded-2xl border border-black/5 p-6 sm:p-9 shadow-[0_12px_36px_-6px_rgba(0,0,0,0.06)]">
            {submitted ? (
              <div className="text-center py-12 animate-in fade-in zoom-in-95 duration-200">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto mb-5 shadow-xs">
                  <CheckCircleIcon size={32} />
                </div>
                <h3 className="font-brand text-2xl font-bold text-[#0A0A0C] mb-2">
                  Inquiry Received Successfully
                </h3>
                <p className="text-sm text-neutral-600 max-w-md mx-auto mb-6">
                  Thank you, <strong className="text-[#0A0A0C]">{name || "there"}</strong>.
                  Our senior engineering team has received your project parameters and will
                  reach out to <strong className="text-[#0A0A0C]">{email}</strong> within 24 hours.
                </p>

                <div className="p-4 rounded-xl bg-[#FAFAF9] border border-black/5 text-left text-xs font-mono text-neutral-600 max-w-md mx-auto mb-8 space-y-1">
                  <div>
                    <span className="text-neutral-400">Reference ID:</span> MF-
                    {Math.floor(100000 + Math.random() * 900000)}
                  </div>
                  <div>
                    <span className="text-neutral-400">Selected Focus:</span>{" "}
                    {selectedNeeds.join(", ")}
                  </div>
                  <div>
                    <span className="text-neutral-400">Target Stage:</span> {stage}
                  </div>
                  <div>
                    <span className="text-neutral-400">Target Timeline:</span> {timeline}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setProjectDetails("");
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#0A0A0C] text-white text-xs font-semibold hover:bg-neutral-800 transition-all shadow-xs"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* 1. What do you need? */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2.5">
                    1. What do you need?{" "}
                    <span className="text-neutral-400 font-normal normal-case">
                      (Select all that apply)
                    </span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {needOptions.map((opt) => {
                      const isSelected = selectedNeeds.includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => toggleNeed(opt)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                            isSelected
                              ? "bg-[#0A0A0C] text-white border border-[#0A0A0C] shadow-xs"
                              : "bg-white text-neutral-700 border border-neutral-200/90 hover:bg-neutral-50 hover:border-neutral-300"
                          }`}
                        >
                          {isSelected && <span className="mr-1 text-amber-400">✓</span>}
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Current Stage */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2.5">
                    2. Current Project Stage
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {stageOptions.map((stg) => (
                      <button
                        key={stg}
                        type="button"
                        onClick={() => setStage(stg)}
                        className={`px-3 py-2 rounded-xl text-xs font-medium text-center transition-all ${
                          stage === stg
                            ? "bg-[#0A0A0C] text-white border border-[#0A0A0C] font-semibold shadow-xs"
                            : "bg-white text-neutral-700 border border-neutral-200/90 hover:bg-neutral-50"
                        }`}
                      >
                        {stg}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Tell us about your project */}
                <div>
                  <label
                    htmlFor="projectDetails"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2"
                  >
                    3. Tell us about your project or business challenge
                  </label>
                  <textarea
                    id="projectDetails"
                    required
                    rows={4}
                    value={projectDetails}
                    onChange={(e) => setProjectDetails(e.target.value)}
                    placeholder="What are you trying to build or improve? (e.g., We need to automate our client onboarding workflow and build a custom portal...)"
                    className="w-full px-3.5 py-3 rounded-xl border border-neutral-200/90 bg-[#FAFAF9] text-sm text-[#0A0A0C] placeholder-neutral-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all"
                  />
                </div>

                {/* 4. Timeline */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2.5">
                    4. Expected Delivery Timeline
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {timelineOptions.map((tl) => (
                      <button
                        key={tl}
                        type="button"
                        onClick={() => setTimeline(tl)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                          timeline === tl
                            ? "bg-[#0A0A0C] text-white border border-[#0A0A0C] shadow-xs"
                            : "bg-white text-neutral-700 border border-neutral-200/90 hover:bg-neutral-50"
                        }`}
                      >
                        {tl}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 5. Contact Information */}
                <div className="pt-2 border-t border-neutral-100">
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-3">
                    5. Contact Information
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <input
                        type="text"
                        required
                        placeholder="Your name *"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200/90 bg-[#FAFAF9] text-xs sm:text-sm text-[#0A0A0C] placeholder-neutral-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        placeholder="Company name"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200/90 bg-[#FAFAF9] text-xs sm:text-sm text-[#0A0A0C] placeholder-neutral-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        required
                        placeholder="you@company.com *"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200/90 bg-[#FAFAF9] text-xs sm:text-sm text-[#0A0A0C] placeholder-neutral-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black"
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        placeholder="Phone number (optional)"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200/90 bg-[#FAFAF9] text-xs sm:text-sm text-[#0A0A0C] placeholder-neutral-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit CTA matching obsidian button specifications */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white text-[15px] font-semibold shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.35),0_6px_16px_-2px_rgba(0,0,0,0.3)] hover:shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.5),0_10px_20px_-2px_rgba(0,0,0,0.4)] hover:-translate-y-0.5 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-70 group"
                  >
                    {isSubmitting ? (
                      <span>Submitting Specification...</span>
                    ) : (
                      <>
                        <span>Send Project Inquiry</span>
                        <ArrowRightIcon
                          size={16}
                          className="transition-transform duration-180 group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </button>
                  <p className="text-[11px] text-center text-neutral-400 mt-2.5">
                    Guaranteed response within 24 hours · NDA on request · Zero obligation
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
