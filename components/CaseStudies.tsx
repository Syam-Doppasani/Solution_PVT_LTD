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
    <section id="work" className="py-24 md:py-32 bg-[#FFFFFF] border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-[12px] font-semibold tracking-eyebrow uppercase mb-4">
            SELECTED WORK
          </div>
          <h2 className="font-brand text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight-custom text-[#0F2747] leading-tight mb-4">
            Ideas turned into working products.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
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
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeFilter === f.id
                    ? "bg-[#0F2747] text-white shadow-xs"
                    : "bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0] hover:text-[#0F2747]"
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
              className="bg-[#FAFAF9] rounded-[12px] border border-[#E5E7EB] p-7 sm:p-8 flex flex-col justify-between hover:border-[#CBD5E1] transition-all duration-200 shadow-xs hover:shadow-card group"
            >
              <div>
                {/* Meta Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-semibold text-[#2563EB] uppercase tracking-wider">
                    {study.client}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white border border-[#E2E8F0] text-[11px] font-medium text-[#64748B]">
                    {study.category.toUpperCase()}
                  </span>
                </div>

                {/* Title & Tagline */}
                <h3 className="font-brand text-xl sm:text-2xl font-semibold text-[#0F2747] mb-2 group-hover:text-[#2563EB] transition-colors">
                  {study.title}
                </h3>
                <p className="text-sm font-medium text-[#334155] mb-6">
                  {study.tagline}
                </p>

                {/* Metrics Highlight Banner */}
                <div className="grid grid-cols-3 gap-3 p-4 rounded-lg bg-white border border-[#E5E7EB] mb-6">
                  {study.metrics.map((m, mIdx) => (
                    <div key={mIdx} className="text-center sm:text-left">
                      <span className="font-brand font-bold text-base sm:text-lg text-[#0F2747] block">
                        {m.value}
                      </span>
                      <span className="text-[11px] text-[#64748B] block mt-0.5 font-medium leading-tight">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Problem -> Approach Summary */}
                <div className="space-y-3 mb-6">
                  <div className="text-xs">
                    <span className="font-bold text-[#64748B] uppercase tracking-wider block mb-1">
                      Problem:
                    </span>
                    <p className="text-[#475569] leading-relaxed line-clamp-2">
                      {study.problem}
                    </p>
                  </div>
                  <div className="text-xs">
                    <span className="font-bold text-[#2563EB] uppercase tracking-wider block mb-1">
                      Engineered Solution:
                    </span>
                    <p className="text-[#334155] leading-relaxed line-clamp-2">
                      {study.solution}
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer: Tech Stack & Modal Trigger */}
              <div className="pt-4 border-t border-[#E5E7EB] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {study.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 bg-white border border-[#E2E8F0] text-[#64748B] text-[11px] font-mono rounded"
                    >
                      {tech}
                    </span>
                  ))}
                  {study.technologies.length > 4 && (
                    <span className="px-1.5 py-0.5 text-[11px] font-mono text-[#94A3B8]">
                      +{study.technologies.length - 4}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedStudy(study)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2747] hover:text-[#2563EB] transition-colors py-1"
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
            <div className="bg-white rounded-xl border border-[#E5E7EB] max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative">
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedStudy(null)}
                className="absolute top-5 right-5 p-2 rounded-lg text-[#64748B] hover:text-[#0F2747] hover:bg-[#F1F5F9]"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="mb-6">
                <span className="text-xs font-mono font-semibold text-[#2563EB] uppercase tracking-wider block">
                  {selectedStudy.client}
                </span>
                <h3 className="font-brand text-2xl sm:text-3xl font-semibold text-[#0F2747] mt-1">
                  {selectedStudy.title}
                </h3>
                <p className="text-sm text-[#475569] mt-1 font-medium">
                  {selectedStudy.tagline}
                </p>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-3 p-4 rounded-lg bg-[#FAFAF9] border border-[#E5E7EB] mb-6">
                {selectedStudy.metrics.map((m, idx) => (
                  <div key={idx}>
                    <span className="font-brand font-bold text-lg text-[#0F2747] block">
                      {m.value}
                    </span>
                    <span className="text-xs text-[#64748B] block mt-0.5">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Step-by-Step Breakdown */}
              <div className="space-y-5 text-sm mb-6">
                <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                  <span className="text-xs font-bold text-[#DC2626] uppercase tracking-wider block mb-1">
                    01 — The Business Problem
                  </span>
                  <p className="text-[#334155] leading-relaxed">
                    {selectedStudy.problem}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                  <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider block mb-1">
                    02 — Our Engineering Approach
                  </span>
                  <p className="text-[#334155] leading-relaxed">
                    {selectedStudy.approach}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE]">
                  <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider block mb-1">
                    03 — The Built Solution
                  </span>
                  <p className="text-[#1E3A8A] leading-relaxed">
                    {selectedStudy.solution}
                  </p>
                </div>

                <div>
                  <span className="text-xs font-bold text-[#166534] uppercase tracking-wider block mb-2">
                    04 — Verified Outcomes
                  </span>
                  <ul className="space-y-2">
                    {selectedStudy.results.map((res, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2 text-xs sm:text-sm text-[#334155]">
                        <CheckCircleIcon size={16} className="text-[#16A34A] shrink-0 mt-0.5" />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technologies */}
              <div className="pt-4 border-t border-[#E5E7EB]">
                <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider block mb-2">
                  Technologies Deployed:
                </span>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedStudy.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 bg-[#FAFAF9] border border-[#E5E7EB] text-[#334155] text-xs font-mono rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <a
                    href="#inquiry"
                    onClick={() => setSelectedStudy(null)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[8px] bg-[#0F2747] text-white text-xs font-semibold hover:bg-[#0A1B33] transition-colors"
                  >
                    <span>Discuss Similar Project</span>
                    <ArrowRightIcon size={14} />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedStudy(null)}
                    className="text-xs text-[#64748B] hover:text-[#0F2747] font-medium"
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
