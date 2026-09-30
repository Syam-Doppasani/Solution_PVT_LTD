"use client";

import React, { useState } from "react";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  WorkflowIcon,
} from "./Icons";

export default function ProblemSolutionMatrix() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const scenarios = [
    {
      title: "Manual Multi-System Data Entry",
      tag: "Workflow Automation",
      clientStated:
        "“Our staff spends 15+ hours every week manually copying customer information from email forms into our CRM, accounting tools, and project spreadsheets.”",
      traditionalAgency:
        "Sells a standard contact form plugin that just sends another email notification.",
      engineeredSolution:
        "We build an end-to-end integration: Form UI → Validation API → PostgreSQL → Instant Webhook Distribution (CRM + Billing + Project Management) → Live Ops Dashboard.",
      workflowSteps: [
        "Customer Form Submit",
        "API Schema Validation",
        "Encrypted DB Record",
        "Webhook Dispatch to CRM",
        "Slack/Email Alerts",
        "Executive Dashboard",
      ],
      businessResult: "Eliminated 15 hrs/week of manual overhead; zero human data errors.",
    },
    {
      title: "Slow Document Processing & Invoicing",
      tag: "AI & Intelligence",
      clientStated:
        "“Vendor invoices and contracts arrive in PDFs via email. Cross-checking line items against purchase orders takes 5-7 days and errors slip through.”",
      traditionalAgency:
        "Tells the client to hire an offshore data-entry team or buy an expensive, generic SaaS suite.",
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
      businessResult: "Invoice approval time reduced from 7 days to 45 seconds.",
    },
    {
      title: "Outgrown Off-The-Shelf Software",
      tag: "Custom Web Application",
      clientStated:
        "“We are paying thousands of dollars every month for rigid commercial software that does not support our specific workflow and charges steep per-seat fees.”",
      traditionalAgency:
        "Attempts to stitch together 10 different Zapier zaps that break every month.",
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
      businessResult: "Saved $18,000/year in software licenses with a system custom-fit to operations.",
    },
    {
      title: "Repetitive Browser Work & Analysis",
      tag: "Chrome Extension / Browser Tool",
      clientStated:
        "“Our researchers spend hours every day visiting dozens of industry registries to verify corporate credentials and manually copy license numbers.”",
      traditionalAgency:
        "Says browser automation is outside their web-design service offerings.",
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
      businessResult: "Cut verification time per candidate from 20 minutes down to 30 seconds.",
    },
  ];

  const current = scenarios[activeTab];

  return (
    <section id="problem-solution" className="py-24 md:py-32 bg-[#FAFAF9] border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-[12px] font-semibold tracking-eyebrow uppercase mb-4">
            ENGINEERING PHILOSOPHY
          </div>
          <h2 className="font-brand text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight-custom text-[#0F2747] leading-tight mb-4">
            If a business problem can be solved with technology, we can engineer a solution for it.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            We don&apos;t simply sell fixed software packages. We diagnose the friction
            inside your actual business workflow and engineer the right digital system
            around it.
          </p>
        </div>

        {/* Interactive Scenario Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Scenario Tabs */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B] block mb-2">
              Select a Common Business Challenge:
            </span>
            {scenarios.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex flex-col ${
                  activeTab === idx
                    ? "bg-white border-[#2563EB] shadow-card ring-1 ring-[#2563EB]/20"
                    : "bg-[#FAFAF9] hover:bg-white border-[#E5E7EB] hover:border-[#CBD5E1]"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={`text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded ${
                      activeTab === idx
                        ? "bg-[#EFF6FF] text-[#2563EB]"
                        : "bg-[#F1F5F9] text-[#64748B]"
                    }`}
                  >
                    {item.tag}
                  </span>
                  <span className="font-mono text-xs text-[#94A3B8]">0{idx + 1}</span>
                </div>
                <h4 className="font-brand font-semibold text-sm sm:text-base text-[#0F2747]">
                  {item.title}
                </h4>
              </button>
            ))}
          </div>

          {/* Right Column: Dynamic Problem vs Engineered Solution Card */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-[#E5E7EB] p-6 sm:p-8 shadow-card">
            {/* Header */}
            <div className="border-b border-[#F1F5F9] pb-4 mb-6 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-[#2563EB] uppercase tracking-wider">
                  Transformation Case 0{activeTab + 1}
                </span>
                <h3 className="font-brand text-xl sm:text-2xl font-semibold text-[#0F2747] mt-0.5">
                  {current.title}
                </h3>
              </div>
              <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                <WorkflowIcon size={20} />
              </div>
            </div>

            {/* Client Problem Statement */}
            <div className="mb-6 p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <span className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider block mb-1">
                The Business Friction
              </span>
              <p className="text-sm sm:text-base text-[#1E293B] italic">
                {current.clientStated}
              </p>
            </div>

            {/* Contrast: Traditional Agency vs Solution PVT LTD */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-lg bg-[#FEF2F2]/60 border border-[#FEE2E2]">
                <span className="text-[11px] font-bold text-[#DC2626] uppercase tracking-wider block mb-1">
                  Typical Agency Reaction
                </span>
                <p className="text-xs text-[#7F1D1D] leading-relaxed">
                  {current.traditionalAgency}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE]">
                <span className="text-[11px] font-bold text-[#2563EB] uppercase tracking-wider block mb-1">
                  Our Engineered Approach
                </span>
                <p className="text-xs text-[#1E3A8A] leading-relaxed">
                  {current.engineeredSolution}
                </p>
              </div>
            </div>

            {/* Workflow Pipeline Visualization */}
            <div className="mb-6">
              <span className="text-xs font-semibold text-[#64748B] uppercase tracking-wider block mb-3">
                Engineered Architecture Pipeline:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {current.workflowSteps.map((step, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-2.5 rounded-md border border-[#E5E7EB] bg-[#FAFAF9] text-xs font-medium text-[#334155] flex items-center gap-2"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#0F2747] text-white flex items-center justify-center text-[10px] font-mono shrink-0">
                      {sIdx + 1}
                    </span>
                    <span className="truncate">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Outcome */}
            <div className="p-4 rounded-lg bg-[#F0FDF4] border border-[#DCFCE7] flex items-start gap-3">
              <CheckCircleIcon size={20} className="text-[#16A34A] shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-[#166534] uppercase tracking-wider block">
                  Measured Business Outcome
                </span>
                <p className="text-sm font-semibold text-[#14532D] mt-0.5">
                  {current.businessResult}
                </p>
              </div>
            </div>

            {/* Action */}
            <div className="mt-6 pt-4 border-t border-[#F1F5F9] flex items-center justify-between">
              <span className="text-xs text-[#64748B]">
                Have a similar challenge in your operations?
              </span>
              <a
                href="#inquiry"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#0F2747] transition-colors"
              >
                <span>Engineer your custom solution</span>
                <ArrowRightIcon size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
