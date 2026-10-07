"use client";

import React, { useState } from "react";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  WorkflowIcon,
  XCircleIcon,
  SparklesIcon,
} from "./Icons";

export default function ProblemSolutionMatrix() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const scenarios = [
    {
      title: "Manual Multi-System Data Entry",
      tag: "Workflow Automation",
      metricPill: "Eliminate 15 hrs/wk",
      clientStated:
        "“Our staff spends 15+ hours every week manually copying customer information from email forms into our CRM, accounting tools, and project spreadsheets.”",
      traditionalAgency:
        "Sells a standard contact form plugin that merely sends another email notification to an already overflowing inbox.",
      engineeredSolution:
        "We build an end-to-end integration pipeline: Form UI → Validation API → PostgreSQL → Instant Webhook Distribution (CRM + Billing + Project Management) → Live Ops Dashboard.",
      workflowSteps: [
        "Customer Form Submit",
        "API Schema Validation",
        "Encrypted DB Record",
        "Webhook Dispatch to CRM",
        "Slack/Email Alerts",
        "Executive Dashboard",
      ],
      businessResult: "Eliminated 15 hrs/week of manual overhead; zero human data transcription errors.",
    },
    {
      title: "Slow Document Processing & Invoicing",
      tag: "AI & Intelligence",
      metricPill: "7d → 45s Speedup",
      clientStated:
        "“Vendor invoices and contracts arrive in PDFs via email. Cross-checking line items against purchase orders takes 5-7 days and errors slip through.”",
      traditionalAgency:
        "Tells the client to hire an offshore data-entry team or purchase an expensive, bloated SaaS suite with rigid schemas.",
      engineeredSolution:
        "We engineer an automated ingestion engine: PDF Ingestion API → OCR & LLM Semantic Extraction → Match Against ERP Database → Discrepancy Flagging → One-Click Approval.",
      workflowSteps: [
        "Automated PDF Ingestion",
        "OCR & AI Field Parser",
        "PO Database Match",
        "Anomaly Detection",
        "Instant Approval Flow",
        "ERP Ledger Sync",
      ],
      businessResult: "Invoice approval turnaround reduced from 7 days down to 45 seconds with 99.4% accuracy.",
    },
    {
      title: "Outgrown Off-The-Shelf Software",
      tag: "Custom Web Application",
      metricPill: "$18k/yr Saved",
      clientStated:
        "“We are paying thousands of dollars every month for rigid commercial software that does not support our specific workflow and charges steep per-seat fees.”",
      traditionalAgency:
        "Attempts to stitch together 10 different Zapier connectors that frequently desync and fail silently.",
      engineeredSolution:
        "We build a purpose-engineered, multi-tenant web application tailored precisely to your operational workflow, with custom permissions, analytics, and 100% owned source code.",
      workflowSteps: [
        "Workflow Requirements Audit",
        "Tailored Relational Schema",
        "Role-Based Access Control",
        "Modular Business Logic",
        "Private Cloud Deployment",
        "Zero Per-Seat Fees",
      ],
      businessResult: "Saved $18,000/year in commercial software licenses with a system 100% tailored to team operations.",
    },
    {
      title: "Repetitive Browser Work & Analysis",
      tag: "Chrome Extension / Tool",
      metricPill: "20m → 30s Verification",
      clientStated:
        "“Our researchers spend hours every day visiting dozens of industry registries to verify corporate credentials and manually copy license numbers.”",
      traditionalAgency:
        "Claims that custom in-browser automation is outside standard agency web-design scope.",
      engineeredSolution:
        "We develop a dedicated Chrome extension that runs in the researcher's browser, auto-detects entity names, queries registries in the background, and autofills records with one click.",
      workflowSteps: [
        "Active Tab Context Listener",
        "Entity Detection Script",
        "Background API Registry Lookup",
        "Inline Verification Badge",
        "One-Click DB Export",
        "Audit Log Trail",
      ],
      businessResult: "Cut verification time per candidate from 20 minutes down to 30 seconds with complete audit tracking.",
    },
  ];

  const current = scenarios[activeTab];

  return (
    <section
      id="problem-solution"
      className="relative py-20 sm:py-28 md:py-32 bg-[#FFFFFF] border-b border-black/5 overflow-hidden"
    >
      {/* Background Ambient Studio Lighting (Matching Hero Theme) */}
      <div
        className="absolute top-[10%] left-[-10%] w-[540px] h-[540px] rounded-full bg-gradient-to-tr from-amber-100/25 via-orange-50/10 to-transparent blur-[140px] pointer-events-none -z-0"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-[10%] right-[-10%] w-[560px] h-[560px] rounded-full bg-gradient-to-tl from-sky-100/20 via-blue-50/10 to-transparent blur-[140px] pointer-events-none -z-0"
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
            <span>ENGINEERING PHILOSOPHY</span>
          </div>

          <h2 className="font-brand text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-[#0A0A0C] leading-[1.1] mb-4">
            If a business problem can be solved with technology, we can{" "}
            <span className="text-transparent bg-clip-text bg-[length:250%_auto] animate-intelligence-shimmer bg-gradient-to-r from-neutral-500 via-neutral-800 via-neutral-950 to-neutral-500">
              engineer a solution for it.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-normal max-w-2xl">
            We don&apos;t simply resell fixed software packages or generic templates. We diagnose the friction inside your operational workflow and engineer custom digital architecture to resolve it.
          </p>
        </div>

        {/* Interactive Scenario Selector & Transformation Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Bento Selector Tabs */}
          <div className="lg:col-span-5 space-y-3.5">
            <div className="flex items-center justify-between px-1 mb-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Common Operational Friction Points
              </span>
              <span className="text-[11px] font-mono text-neutral-400">
                4 Scenarios
              </span>
            </div>

            {scenarios.map((item, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left p-5 rounded-2xl sm:rounded-3xl border transition-all duration-300 flex flex-col justify-between cursor-pointer group ${
                    isActive
                      ? "bg-white border-black/20 shadow-[0_12px_32px_-6px_rgba(0,0,0,0.08)] ring-1 ring-black/5 scale-[1.01]"
                      : "bg-white/70 hover:bg-white/95 backdrop-blur-md border-black/5 hover:border-black/15 shadow-xs hover:shadow-md"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[11px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full transition-colors ${
                          isActive
                            ? "bg-[#0A0A0C] text-white"
                            : "bg-neutral-100 text-neutral-600 group-hover:bg-neutral-200"
                        }`}
                      >
                        {item.tag}
                      </span>
                      <span className="text-[11px] font-mono font-medium text-amber-700 bg-amber-50 border border-amber-200/60 px-2 py-0.5 rounded-full">
                        {item.metricPill}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-semibold text-neutral-400 group-hover:text-neutral-900 transition-colors">
                      0{idx + 1}
                    </span>
                  </div>

                  <h4 className="font-brand font-bold text-base sm:text-lg text-[#0A0A0C] group-hover:text-black transition-colors">
                    {item.title}
                  </h4>
                </button>
              );
            })}
          </div>

          {/* Right Column: Dynamic Problem vs Engineered Solution Card */}
          <div className="lg:col-span-7 bg-white/90 backdrop-blur-xl rounded-3xl border border-black/10 p-6 sm:p-9 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.06)] relative overflow-hidden">
            {/* Subtle top indicator bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-neutral-900 to-sky-400" />

            {/* Header */}
            <div className="border-b border-neutral-100 pb-5 mb-6 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono font-bold text-amber-600 uppercase tracking-wider">
                    Transformation Case 0{activeTab + 1}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-neutral-300" />
                  <span className="text-xs font-medium text-neutral-500">
                    {current.tag}
                  </span>
                </div>
                <h3 className="font-brand text-2xl sm:text-3xl font-bold text-[#0A0A0C]">
                  {current.title}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-[#F5F3EF] border border-black/5 text-[#0A0A0C] flex items-center justify-center shrink-0 shadow-xs">
                <WorkflowIcon size={24} />
              </div>
            </div>

            {/* Client Problem Statement */}
            <div className="mb-6 p-4.5 rounded-2xl bg-[#F8FAFC]/90 border border-neutral-200/80 relative">
              <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider block mb-1.5 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                The Operational Bottleneck
              </span>
              <p className="text-sm sm:text-base text-neutral-800 italic leading-relaxed">
                {current.clientStated}
              </p>
            </div>

            {/* Contrast: Traditional Agency vs WhiteSea Labs Engineered Approach */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="p-4.5 rounded-2xl bg-rose-50/70 border border-rose-200/70 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold text-rose-700 uppercase tracking-wider block mb-1.5 flex items-center gap-1.5">
                    <XCircleIcon size={14} className="text-rose-600 shrink-0" />
                    Traditional Agency Reaction
                  </span>
                  <p className="text-xs sm:text-[13px] text-rose-950 leading-relaxed font-normal">
                    {current.traditionalAgency}
                  </p>
                </div>
              </div>

              <div className="p-4.5 rounded-2xl bg-emerald-50/80 border border-emerald-200/80 flex flex-col justify-between shadow-xs">
                <div>
                  <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block mb-1.5 flex items-center gap-1.5">
                    <CheckCircleIcon size={14} className="text-emerald-600 shrink-0" />
                    WhiteSea Labs Engineered Approach
                  </span>
                  <p className="text-xs sm:text-[13px] text-emerald-950 leading-relaxed font-medium">
                    {current.engineeredSolution}
                  </p>
                </div>
              </div>
            </div>

            {/* Workflow Pipeline Visualization */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-neutral-600 uppercase tracking-wider flex items-center gap-1.5">
                  <SparklesIcon size={14} className="text-amber-500" />
                  Engineered Architecture Pipeline
                </span>
                <span className="text-[11px] font-mono text-neutral-400">
                  Automated Flow
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {current.workflowSteps.map((step, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-3 rounded-xl border border-neutral-200/90 bg-white/90 text-xs font-medium text-neutral-800 flex items-center gap-2.5 hover:border-black/25 transition-all shadow-2xs hover:shadow-xs group"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#0A0A0C] text-white flex items-center justify-center text-[10px] font-mono font-bold shrink-0 group-hover:bg-amber-500 transition-colors">
                      {sIdx + 1}
                    </span>
                    <span className="truncate">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Outcome */}
            <div className="p-4.5 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-emerald-500/5 border border-emerald-500/30 flex items-start gap-3.5 shadow-xs">
              <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                <CheckCircleIcon size={18} />
              </div>
              <div>
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">
                  Measured Business Outcome
                </span>
                <p className="text-sm sm:text-base font-bold text-emerald-950 mt-0.5">
                  {current.businessResult}
                </p>
              </div>
            </div>

            {/* Action Bar */}
            <div className="mt-6 pt-5 border-t border-neutral-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <span className="text-xs text-neutral-500">
                Facing a similar operational bottleneck in your organization?
              </span>
              <a
                href="#inquiry"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white text-xs font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition-all cursor-pointer"
              >
                <span>Engineer Custom Solution</span>
                <ArrowRightIcon size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
