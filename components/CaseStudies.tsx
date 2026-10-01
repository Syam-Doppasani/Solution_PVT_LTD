"use client";

import React, { useState } from "react";
import { ArrowRightIcon, CheckCircleIcon, SparklesIcon, XIcon } from "./Icons";

interface CaseStudy {
  id: string;
  client: string;
  category: "automation" | "ai" | "saas" | "extension";
  categoryLabel: string;
  title: string;
  tagline: string;
  problem: string;
  approach: string;
  solution: string;
  technologies: string[];
  results: string[];
  metrics: { value: string; label: string }[];
}

export default function CaseStudies() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  const studies: CaseStudy[] = [
    {
      id: "logistics-portal",
      client: "TransLogix Freight Group",
      category: "automation",
      categoryLabel: "Workflow Automation",
      title: "Enterprise Dispatch & Logistics Automation",
      tagline: "Automating shipment dispatch, live tracking telemetry, and invoice reconciliation.",
      problem:
        "14 dispatch operators were spending 20+ hours each week manually tracking shipment statuses, notifying clients, and copying data into accounting spreadsheets.",
      approach:
        "Shadowed operators to map manual bottlenecks, then designed an automated webhook pipeline connecting GPS trackers directly with client notifications and accounting.",
      solution:
        "Engineered a real-time web portal with automated driver sync, client status webhooks, and one-click reconciliation that generates invoices immediately upon delivery.",
      technologies: ["Next.js", "Node.js", "PostgreSQL", "Redis", "Twilio API", "AWS ECS"],
      results: [
        "Saved 22 hours per week per dispatch operator",
        "Billing reconciliation errors reduced by 97%",
        "Customer status check calls decreased by 64%",
      ],
      metrics: [
        { value: "22 hrs/wk", label: "Saved Per Operator" },
        { value: "97%", label: "Fewer Billing Errors" },
        { value: "64%", label: "Fewer Inbound Calls" },
      ],
    },
    {
      id: "ai-doc-engine",
      client: "Veritas Health Compliance",
      category: "ai",
      categoryLabel: "AI & Document Engine",
      title: "AI Medical & Legal Document Processing Engine",
      tagline: "Extracting structured data from 80+ page medical and compliance audits in seconds.",
      problem:
        "Compliance analysts faced an 8-day turnaround backlog manually reviewing scanned 80+ page hospital compliance audits and transcribing complex diagnostic tables.",
      approach:
        "Developed a private, HIPAA-compliant document parsing engine using computer vision, table segmentation, and domain-tuned LLM extraction with deterministic audit logging.",
      solution:
        "A secure web dropzone that processes multi-page scanned PDFs into verified JSON records with confidence scores, anomaly alerts, and exportable audit ledgers.",
      technologies: ["Python", "FastAPI", "PyTorch", "Tesseract OCR", "PostgreSQL", "Docker"],
      results: [
        "Audit turnaround dropped from 8 business days to under 4 minutes",
        "Processed 65,000+ files with 99.6% field extraction accuracy",
        "Auditors redirected 80% of manual review time to client consultations",
      ],
      metrics: [
        { value: "8d → 4min", label: "Processing Speedup" },
        { value: "99.6%", label: "Extraction Accuracy" },
        { value: "65k+", label: "Audits Processed" },
      ],
    },
    {
      id: "saas-booking",
      client: "AuraStudio Wellness Franchise",
      category: "saas",
      categoryLabel: "Custom SaaS & Web App",
      title: "Multi-Tenant SaaS Booking & Member Operations",
      tagline: "Unifying scheduling, billing, and IoT facility access into a proprietary platform.",
      problem:
        "Franchise operators paid over $3,200/month across 4 disconnected SaaS subscriptions that did not synchronize with their studio smart lock access systems.",
      approach:
        "Architected a single multi-tenant cloud platform with role-based access for studio managers, instructors, and members, backed by Stripe Connect for direct payouts.",
      solution:
        "Built custom web and mobile applications with automated recurring subscriptions, instructor commission calculators, and IoT door lock check-in integrations.",
      technologies: ["Next.js", "React Native", "PostgreSQL", "Stripe Connect", "Tailwind CSS"],
      results: [
        "Completely replaced 4 legacy subscriptions, saving $38,400 annually",
        "Mobile booking completion rates increased by 42%",
        "Integrated IoT access reduced front-desk staffing requirements by 30%",
      ],
      metrics: [
        { value: "$38.4k", label: "Annual License Savings" },
        { value: "+42%", label: "Mobile Booking Rate" },
        { value: "100%", label: "Proprietary IP Owned" },
      ],
    },
    {
      id: "browser-tool",
      client: "Apex Commercial Advisory",
      category: "extension",
      categoryLabel: "Browser Extension & Tool",
      title: "Commercial Real Estate Browser Intelligence Tool",
      tagline: "In-browser valuation, registry verification, and automated deal pipeline sync.",
      problem:
        "Commercial brokers spent 15 hours every week manually cross-checking municipal deed registries and zoning portals to confirm property dimensions and ownership history.",
      approach:
        "Developed a Chrome extension that detects property addresses on active webpages and automatically queries municipal databases via a high-speed proxy API.",
      solution:
        "An in-browser overlay providing instant property tax history, zoning classifications, and one-click export into the firm's central deal pipeline.",
      technologies: ["Chrome Extension API", "TypeScript", "FastAPI", "PostgreSQL", "Tailwind CSS"],
      results: [
        "Property due diligence time reduced from 4 hours to 90 seconds",
        "Brokers submit initial LOIs 2.5x faster than competing firms",
        "Zero disruption to the broker's natural web browsing workflow",
      ],
      metrics: [
        { value: "90 sec", label: "Due Diligence Time" },
        { value: "2.5x", label: "Faster LOI Submissions" },
        { value: "100%", label: "Adoption Rate" },
      ],
    },
  ];

  const filterTabs = [
    { id: "all", label: "All Case Studies" },
    { id: "automation", label: "Workflow Automation" },
    { id: "ai", label: "AI & Document Engines" },
    { id: "saas", label: "Custom SaaS & Web Apps" },
    { id: "extension", label: "Browser Extensions" },
  ];

  const filtered =
    activeFilter === "all"
      ? studies
      : studies.filter((s) => s.category === activeFilter);

  return (
    <section
      id="work"
      className="relative py-20 sm:py-28 md:py-32 bg-[#FAFAF9] border-b border-black/5 overflow-hidden"
    >
      {/* Background Ambient Studio Lighting (Matching Hero Theme) */}
      <div
        className="absolute top-[8%] left-[-10%] w-[520px] h-[520px] rounded-full bg-gradient-to-tr from-amber-100/25 via-orange-50/10 to-transparent blur-[140px] pointer-events-none -z-0"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-[8%] right-[-10%] w-[540px] h-[540px] rounded-full bg-gradient-to-tl from-sky-100/20 via-blue-50/10 to-transparent blur-[140px] pointer-events-none -z-0"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200/90 shadow-xs text-neutral-800 text-[11.5px] font-semibold tracking-wider uppercase mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span>SELECTED WORK</span>
          </div>

          <h2 className="font-brand text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-[#0A0A0C] leading-[1.1] mb-4">
            Ideas engineered into{" "}
            <span className="text-transparent bg-clip-text bg-[length:250%_auto] animate-intelligence-shimmer bg-gradient-to-r from-neutral-500 via-neutral-800 via-neutral-950 to-neutral-500">
              working products.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-normal max-w-2xl">
            Explore digital systems and operational tools we have designed and engineered. Every project addresses a specific operational bottleneck with measurable business outcomes.
          </p>

          {/* Filter Tabs Capsule */}
          <div className="flex flex-wrap gap-2 mt-8">
            <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-white/80 backdrop-blur-md border border-neutral-200/80 shadow-xs">
              {filterTabs.map((f) => {
                const isActive = activeFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActiveFilter(f.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#0A0A0C] text-white shadow-xs"
                        : "text-neutral-600 hover:text-black hover:bg-neutral-100"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Case Studies Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {filtered.map((study) => (
            <div
              key={study.id}
              className="group relative bg-white/85 hover:bg-white backdrop-blur-md rounded-3xl border border-black/5 hover:border-black/15 p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_-8px_rgba(0,0,0,0.08)] hover:-translate-y-1"
            >
              <div>
                {/* Meta Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-amber-700 bg-amber-50 border border-amber-200/60 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      {study.client}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-600 group-hover:bg-neutral-200 transition-colors">
                    {study.categoryLabel}
                  </span>
                </div>

                {/* Title & Tagline */}
                <h3 className="font-brand text-2xl font-bold text-[#0A0A0C] mb-2 group-hover:text-black transition-colors">
                  {study.title}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-neutral-600 mb-6 leading-relaxed">
                  {study.tagline}
                </p>

                {/* Metrics Highlight Banner */}
                <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-[#F8FAFC]/90 border border-neutral-200/80 mb-6 shadow-2xs">
                  {study.metrics.map((m, mIdx) => (
                    <div key={mIdx} className="text-center sm:text-left">
                      <span className="font-brand font-bold text-lg sm:text-xl text-[#0A0A0C] block">
                        {m.value}
                      </span>
                      <span className="text-[11px] text-neutral-500 block mt-0.5 font-medium leading-tight">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Problem -> Engineered Solution Summary */}
                <div className="space-y-3 mb-6">
                  <div className="p-3.5 rounded-xl bg-neutral-50/80 border border-neutral-200/60 text-xs">
                    <span className="font-bold text-neutral-500 uppercase tracking-wider block mb-1">
                      Problem Context:
                    </span>
                    <p className="text-neutral-700 leading-relaxed line-clamp-2">
                      {study.problem}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200/60 text-xs">
                    <span className="font-bold text-emerald-800 uppercase tracking-wider block mb-1">
                      Engineered Solution:
                    </span>
                    <p className="text-emerald-950 leading-relaxed line-clamp-2 font-medium">
                      {study.solution}
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer: Tech Stack & Modal Trigger */}
              <div className="pt-5 border-t border-neutral-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {study.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-neutral-100/80 border border-neutral-200/60 text-neutral-700 text-[11px] font-mono rounded-lg"
                    >
                      {tech}
                    </span>
                  ))}
                  {study.technologies.length > 4 && (
                    <span className="px-2 py-1 text-[11px] font-mono text-neutral-400">
                      +{study.technologies.length - 4}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedStudy(study)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A0A0C] hover:text-amber-600 transition-colors py-1 cursor-pointer shrink-0"
                >
                  <span>View Full Architecture</span>
                  <ArrowRightIcon size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Case Study Detail Modal (Elevated Glassmorphism) */}
        {selectedStudy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
            <div className="bg-white/95 backdrop-blur-2xl rounded-3xl border border-black/10 max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-9 shadow-2xl relative">
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedStudy(null)}
                className="absolute top-6 right-6 p-2 rounded-2xl text-neutral-500 hover:text-[#0A0A0C] hover:bg-neutral-100 transition-colors cursor-pointer"
                aria-label="Close Case Study Modal"
              >
                <XIcon size={18} />
              </button>

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-xs font-mono font-bold text-amber-600 uppercase tracking-wider">
                    {selectedStudy.client}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-neutral-300" />
                  <span className="text-xs font-medium text-neutral-500">
                    {selectedStudy.categoryLabel}
                  </span>
                </div>
                <h3 className="font-brand text-2xl sm:text-3xl font-bold text-[#0A0A0C]">
                  {selectedStudy.title}
                </h3>
                <p className="text-sm text-neutral-600 mt-1 font-medium">
                  {selectedStudy.tagline}
                </p>
              </div>

              {/* Metrics Banner */}
              <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-[#F8FAFC] border border-black/5 mb-6">
                {selectedStudy.metrics.map((m, idx) => (
                  <div key={idx}>
                    <span className="font-brand font-bold text-lg sm:text-xl text-[#0A0A0C] block">
                      {m.value}
                    </span>
                    <span className="text-xs text-neutral-500 block mt-0.5 font-medium">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Step-by-Step Breakdown */}
              <div className="space-y-4 text-sm mb-6">
                <div className="p-4.5 rounded-2xl bg-rose-50/70 border border-rose-200/70">
                  <span className="text-xs font-bold text-rose-700 uppercase tracking-wider block mb-1">
                    01 — The Business Problem
                  </span>
                  <p className="text-rose-950 leading-relaxed text-xs sm:text-sm font-normal">
                    {selectedStudy.problem}
                  </p>
                </div>

                <div className="p-4.5 rounded-2xl bg-[#F8FAFC] border border-neutral-200/80">
                  <span className="text-xs font-bold text-neutral-600 uppercase tracking-wider block mb-1">
                    02 — Engineering Discovery & Approach
                  </span>
                  <p className="text-neutral-800 leading-relaxed text-xs sm:text-sm font-normal">
                    {selectedStudy.approach}
                  </p>
                </div>

                <div className="p-4.5 rounded-2xl bg-amber-50/70 border border-amber-200/70">
                  <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block mb-1">
                    03 — The Built Solution
                  </span>
                  <p className="text-amber-950 leading-relaxed text-xs sm:text-sm font-medium">
                    {selectedStudy.solution}
                  </p>
                </div>

                <div className="p-4.5 rounded-2xl bg-emerald-50/80 border border-emerald-200/80">
                  <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block mb-2">
                    04 — Verified Operational Outcomes
                  </span>
                  <ul className="space-y-2">
                    {selectedStudy.results.map((res, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-900 font-medium">
                        <CheckCircleIcon size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technologies */}
              <div className="pt-4 border-t border-neutral-100">
                <span className="text-xs font-bold text-neutral-600 uppercase tracking-wider block mb-2.5">
                  Technologies Deployed:
                </span>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedStudy.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 bg-neutral-100 border border-neutral-200/70 text-neutral-700 text-xs font-mono rounded-lg"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <a
                    href="#inquiry"
                    onClick={() => setSelectedStudy(null)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white text-xs font-semibold shadow-md hover:shadow-lg transition-all"
                  >
                    <span>Discuss Similar Project</span>
                    <ArrowRightIcon size={14} />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedStudy(null)}
                    className="text-xs text-neutral-500 hover:text-black font-semibold cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
