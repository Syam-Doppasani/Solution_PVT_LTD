"use client";

import React, { useState } from "react";
import { ArrowRightIcon, CheckCircleIcon } from "./Icons";

interface CaseStudy {
  id: string;
  client: string;
  category: "automation" | "ai" | "saas" | "extension";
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
      title: "Enterprise Dispatch & Logistics Automation",
      tagline: "Automating shipment dispatch, live tracking, and invoicing reconciliation.",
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
        { value: "99.6%", label: "Field Extraction Accuracy" },
        { value: "65,000+", label: "Audits Processed" },
      ],
    },
    {
      id: "saas-booking",
      client: "AuraStudio Wellness Franchise",
      category: "saas",
      title: "Multi-Tenant SaaS Booking & Member Management",
      tagline: "Unifying scheduling, billing, and member access into a proprietary platform.",
      problem:
        "Franchise operators paid over $3,200/month across 4 disconnected SaaS subscriptions that did not synchronize with their studio smart lock access systems.",
      approach:
        "Architected a single multi-tenant cloud platform with role-based access for studio managers, instructors, and members, backed by Stripe Connect for direct payouts.",
      solution:
        "Built custom web and mobile applications with automated recurring subscriptions, instructor commission calculators, and IoT door lock check-in integrations.",
      technologies: ["Next.js 16", "React Native", "PostgreSQL", "Stripe Connect", "Tailwind CSS"],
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
      title: "Commercial Real Estate Browser Intelligence Tool",
      tagline: "In-browser valuation, registry verification, and automated deal pipeline sync.",
      problem:
        "Commercial brokers spent 15 hours every week manually cross-checking municipal deed registries and zoning portals to confirm property dimensions and ownership history.",
      approach:
        "Developed a Chrome extension that detects property addresses on active webpages and automatically queries municipal databases via a high-speed proxy API.",
      solution:
        "An in-browser overlay providing instant property tax history, zoning classifications, and one-click export into the firm's central deal pipeline.",
      technologies: ["Chrome Extension API", "TypeScript", "FastAPI", "PostgreSQL", "Tailwind"],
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

  const filtered =
    activeFilter === "all"
      ? studies
      : studies.filter((s) => s.category === activeFilter);

  return (
    <section id="work" className="py-20 sm:py-24 md:py-32 bg-[#FFFFFF] border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200/80 shadow-xs text-neutral-800 text-[11.5px] font-semibold tracking-wider uppercase mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            SELECTED WORK
          </div>
          <h2 className="font-brand text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#0A0A0C] leading-tight mb-4">
            Ideas turned into working products.
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            Explore some of the digital products, systems, and solutions we have
            designed and engineered. Every project addresses a specific business
            problem with measurable outcomes.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 mt-8">
            {[
              { id: "all", label: "All Case Studies" },
              { id: "automation", label: "Workflow Automation" },
              { id: "ai", label: "AI & Document Engines" },
              { id: "saas", label: "Custom SaaS & Web Apps" },
              { id: "extension", label: "Browser Extensions" },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFilter(f.id)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeFilter === f.id
                    ? "bg-[#0A0A0C] text-white shadow-xs"
                    : "bg-white/80 border border-neutral-200/80 text-neutral-700 hover:bg-neutral-100 hover:text-black"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((study) => (
            <div
              key={study.id}
              className="bg-[#FAFAF9] rounded-2xl border border-black/5 p-7 sm:p-8 flex flex-col justify-between hover:bg-white hover:border-black/10 transition-all duration-200 shadow-xs hover:shadow-[0_16px_36px_-6px_rgba(0,0,0,0.08)] group"
            >
              <div>
                {/* Meta Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-semibold text-amber-600 uppercase tracking-wider">
                    {study.client}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white border border-neutral-200/80 text-[11px] font-medium text-neutral-600">
                    {study.category.toUpperCase()}
                  </span>
                </div>

                {/* Title & Tagline */}
                <h3 className="font-brand text-xl sm:text-2xl font-bold text-[#0A0A0C] mb-2 group-hover:text-amber-600 transition-colors">
                  {study.title}
                </h3>
                <p className="text-sm font-medium text-neutral-700 mb-6">
                  {study.tagline}
                </p>

                {/* Metrics Highlight Banner */}
                <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-white border border-black/5 mb-6 shadow-2xs">
                  {study.metrics.map((m, mIdx) => (
                    <div key={mIdx} className="text-center sm:text-left">
                      <span className="font-brand font-bold text-base sm:text-lg text-[#0A0A0C] block">
                        {m.value}
                      </span>
                      <span className="text-[11px] text-neutral-500 block mt-0.5 font-medium leading-tight">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Problem -> Approach Summary */}
                <div className="space-y-3 mb-6">
                  <div className="text-xs">
                    <span className="font-bold text-neutral-500 uppercase tracking-wider block mb-1">
                      Problem:
                    </span>
                    <p className="text-neutral-600 leading-relaxed line-clamp-2">
                      {study.problem}
                    </p>
                  </div>
                  <div className="text-xs">
                    <span className="font-bold text-amber-600 uppercase tracking-wider block mb-1">
                      Engineered Solution:
                    </span>
                    <p className="text-neutral-800 leading-relaxed line-clamp-2 font-medium">
                      {study.solution}
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer: Tech Stack & Modal Trigger */}
              <div className="pt-4 border-t border-neutral-200/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {study.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 bg-white border border-neutral-200/80 text-neutral-700 text-[11px] font-mono rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                  {study.technologies.length > 4 && (
                    <span className="px-1.5 py-0.5 text-[11px] font-mono text-neutral-400">
                      +{study.technologies.length - 4}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedStudy(study)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A0A0C] hover:text-amber-600 transition-colors py-1 cursor-pointer"
                >
                  <span>View Case Study</span>
                  <ArrowRightIcon size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Case Study Detail Modal */}
        {selectedStudy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
            <div className="bg-white/95 backdrop-blur-xl rounded-2xl border border-black/10 max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative">
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedStudy(null)}
                className="absolute top-5 right-5 p-2 rounded-xl text-neutral-500 hover:text-[#0A0A0C] hover:bg-neutral-100 transition-colors cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="mb-6">
                <span className="text-xs font-mono font-semibold text-amber-600 uppercase tracking-wider block">
                  {selectedStudy.client}
                </span>
                <h3 className="font-brand text-2xl sm:text-3xl font-bold text-[#0A0A0C] mt-1">
                  {selectedStudy.title}
                </h3>
                <p className="text-sm text-neutral-600 mt-1 font-medium">
                  {selectedStudy.tagline}
                </p>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-[#FAFAF9] border border-black/5 mb-6">
                {selectedStudy.metrics.map((m, idx) => (
                  <div key={idx}>
                    <span className="font-brand font-bold text-lg text-[#0A0A0C] block">
                      {m.value}
                    </span>
                    <span className="text-xs text-neutral-500 block mt-0.5">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Step-by-Step Breakdown */}
              <div className="space-y-5 text-sm mb-6">
                <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200/70">
                  <span className="text-xs font-bold text-rose-700 uppercase tracking-wider block mb-1">
                    01 — The Business Problem
                  </span>
                  <p className="text-rose-950 leading-relaxed">
                    {selectedStudy.problem}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200/80">
                  <span className="text-xs font-bold text-neutral-600 uppercase tracking-wider block mb-1">
                    02 — Our Engineering Approach
                  </span>
                  <p className="text-neutral-800 leading-relaxed">
                    {selectedStudy.approach}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/70">
                  <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block mb-1">
                    03 — The Built Solution
                  </span>
                  <p className="text-amber-950 leading-relaxed">
                    {selectedStudy.solution}
                  </p>
                </div>

                <div>
                  <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block mb-2">
                    04 — Verified Outcomes
                  </span>
                  <ul className="space-y-2">
                    {selectedStudy.results.map((res, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-800">
                        <CheckCircleIcon size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technologies */}
              <div className="pt-4 border-t border-neutral-200">
                <span className="text-xs font-bold text-neutral-600 uppercase tracking-wider block mb-2">
                  Technologies Deployed:
                </span>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedStudy.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 bg-[#FAFAF9] border border-neutral-200/80 text-neutral-700 text-xs font-mono rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <a
                    href="#inquiry"
                    onClick={() => setSelectedStudy(null)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white text-xs font-semibold shadow-md hover:shadow-lg transition-all"
                  >
                    <span>Discuss Similar Project</span>
                    <ArrowRightIcon size={14} />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedStudy(null)}
                    className="text-xs text-neutral-500 hover:text-black font-medium cursor-pointer"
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
