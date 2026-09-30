"use client";

import React, { useState } from "react";
import {
  ArrowRightIcon,
  ShieldCheckIcon,
  WorkflowIcon,
  CpuIcon,
  DatabaseIcon,
  CheckCircleIcon,
} from "./Icons";

export default function Hero() {
  const [activePipeline, setActivePipeline] = useState<"automation" | "ai" | "saas">("automation");

  const pipelines = {
    automation: {
      name: "Operations Automation",
      problem: "Manual customer data sync across 4 disparate systems causes 12 hrs/week delay.",
      solution: "Web Form → Webhook Gate → Deduplication API → PostgreSQL → Slack & CRM Sync → Real-time BI",
      nodes: [
        { label: "Intake Form", tech: "Next.js UI", status: "Active" },
        { label: "Secure API Gate", tech: "FastAPI / Node", status: "200 OK" },
        { label: "Pipeline Engine", tech: "Queue Worker", status: "Automated" },
        { label: "Data Store", tech: "PostgreSQL", status: "Encrypted" },
        { label: "Live Dashboard", tech: "Real-time Metrics", status: "Synced" },
      ],
      result: "99.8% reduction in manual data entry; instant client response time.",
      metric: "12 hrs/wk saved",
    },
    ai: {
      name: "AI & Document Intelligence",
      problem: "Manual extraction and verification of invoices and contracts taking hours per batch.",
      solution: "Document Ingestion → OCR / Embeddings → AI Validation → Approval Webhook → ERP Database",
      nodes: [
        { label: "Doc Ingestion", tech: "PDF / Images", status: "Processed" },
        { label: "OCR & Parser", tech: "Tesseract / Vision", status: "Extracted" },
        { label: "LLM Reasoning", tech: "Domain Model", status: "99.4% Acc." },
        { label: "Audit Ledger", tech: "Structured DB", status: "Verified" },
        { label: "Alert Dispatch", tech: "Webhook / Email", status: "Delivered" },
      ],
      result: "Contract processing turnaround dropped from 4 hours to 18 seconds.",
      metric: "94% faster flow",
    },
    saas: {
      name: "Custom Web Application",
      problem: "Off-the-shelf software lacks multi-tenant permissions, custom invoicing, and custom portals.",
      solution: "Role-Based Portal → Edge Cache API → Business Logic Engine → Managed Database → Tenant Analytics",
      nodes: [
        { label: "Customer Portal", tech: "React / SSR", status: "0.4s FCP" },
        { label: "Auth & RBAC", tech: "JWT / SSO", status: "Protected" },
        { label: "Microservices", tech: "REST / GraphQL", status: "Healthy" },
        { label: "Multi-tenant DB", tech: "PostgreSQL", status: "Isolated" },
        { label: "Client BI", tech: "Analytics Engine", status: "Live" },
      ],
      result: "Consolidated 3 separate subscriptions into 1 custom, proprietary system.",
      metric: "100% owned IP",
    },
  };

  const current = pipelines[activePipeline];

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#FAFAF9]">
      {/* Subtle background tech grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      {/* Decorative gradient blur accents (very subtle and restrained per design system) */}
      <div className="absolute top-20 right-1/4 w-96 h-96 bg-[#DBEAFE]/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#EFF6FF]/60 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Eyebrow badge matching design system */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] text-[11px] sm:text-[12px] font-semibold tracking-eyebrow uppercase mb-6 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
            <span>ENGINEERING · AI · AUTOMATION · DIGITAL PRODUCTS</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-brand text-4xl sm:text-5xl lg:text-[62px] font-semibold tracking-tight-custom text-[#0F2747] leading-[1.08] mb-6">
            We build technology that{" "}
            <span className="text-[#2563EB] relative">
              moves businesses forward.
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-[#475569] leading-relaxed max-w-2xl mx-auto mb-10 font-normal">
            We design and build websites, applications, AI systems, automation,
            and custom software that help businesses work smarter and grow with
            confidence.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="#inquiry"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-[8px] bg-[#0F2747] hover:bg-[#0A1B33] text-white text-[15px] font-semibold transition-all duration-180 shadow-subtle hover:translate-y-[-1px] group"
            >
              <span>Start a Project</span>
              <ArrowRightIcon
                size={16}
                className="transition-transform duration-180 group-hover:translate-x-1"
              />
            </a>

            <a
              href="#services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[8px] bg-white hover:bg-[#F8FAFC] text-[#0F2747] border border-[#CBD5E1] text-[15px] font-semibold transition-all duration-180 shadow-xs hover:border-[#94A3B8]"
            >
              <span>Explore Services</span>
              <ArrowRightIcon size={15} className="text-[#64748B]" />
            </a>
          </div>
        </div>

        {/* Interactive Engineering Architecture Visual */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#E5E7EB] shadow-card overflow-hidden transition-all duration-300">
          {/* Visual Header */}
          <div className="px-5 py-4 bg-[#F8FAFC] border-b border-[#E5E7EB] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 mr-2">
                <span className="w-3 h-3 rounded-full bg-[#E5E7EB] inline-block" />
                <span className="w-3 h-3 rounded-full bg-[#E5E7EB] inline-block" />
                <span className="w-3 h-3 rounded-full bg-[#E5E7EB] inline-block" />
              </div>
              <span className="text-[12px] font-mono text-[#64748B] font-medium">
                architecture_pipeline.sys
              </span>
            </div>

            {/* Pipeline Tabs */}
            <div className="flex items-center gap-1.5 bg-[#E5E7EB]/50 p-1 rounded-lg w-full sm:w-auto overflow-x-auto">
              {(
                [
                  { key: "automation", label: "Business Automation" },
                  { key: "ai", label: "AI & Intelligence" },
                  { key: "saas", label: "Custom SaaS Platform" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActivePipeline(tab.key)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all whitespace-nowrap ${
                    activePipeline === tab.key
                      ? "bg-white text-[#0F2747] shadow-xs"
                      : "text-[#64748B] hover:text-[#0F2747]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Flow Body */}
          <div className="p-6 sm:p-8">
            {/* Top context */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 p-4 rounded-lg bg-[#FAFAF9] border border-[#E5E7EB]">
              <div className="md:col-span-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] block mb-1">
                  Business Problem
                </span>
                <p className="text-sm font-medium text-[#111827]">
                  {current.problem}
                </p>
              </div>
              <div className="border-t md:border-t-0 md:border-l border-[#E5E7EB] pt-3 md:pt-0 md:pl-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] block mb-1">
                  Engineered Outcome
                </span>
                <p className="text-sm font-bold text-[#0F2747]">
                  {current.metric}
                </p>
                <span className="text-xs text-[#64748B]">{current.result}</span>
              </div>
            </div>

            {/* Visual Pipeline Nodes */}
            <div className="relative">
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 relative z-10">
                {current.nodes.map((node, index) => (
                  <div
                    key={node.label}
                    className="p-4 rounded-lg border border-[#E5E7EB] bg-white hover:border-[#3B82F6]/50 transition-all shadow-xs group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono font-semibold text-[#64748B] px-1.5 py-0.5 rounded bg-[#F1F5F9]">
                        0{index + 1}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono font-medium text-[#2563EB]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                        {node.status}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-[#0F2747] mb-1 font-brand">
                      {node.label}
                    </h4>
                    <p className="text-xs font-mono text-[#64748B]">
                      {node.tech}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture Footer Note */}
            <div className="mt-6 pt-4 border-t border-[#F1F5F9] flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-[#64748B] gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
                <span className="font-mono text-[#334155]">
                  Architecture: Modular, stateless microservices with end-to-end telemetry
                </span>
              </div>
              <span className="font-mono text-[#2563EB] font-medium">
                P99 Latency &lt; 42ms
              </span>
            </div>
          </div>
        </div>

        {/* 4 Trust & Capability Indicators Banner */}
        <div className="mt-14 max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-6 border-t border-[#E5E7EB]">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-md bg-[#EFF6FF] text-[#2563EB] shrink-0 mt-0.5">
              <WorkflowIcon size={18} />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#0F2747]">
                Problem First
              </h4>
              <p className="text-xs text-[#64748B] mt-0.5">
                We understand your workflows before writing a single line.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-md bg-[#EFF6FF] text-[#2563EB] shrink-0 mt-0.5">
              <ShieldCheckIcon size={18} />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#0F2747]">
                Enterprise Grade
              </h4>
              <p className="text-xs text-[#64748B] mt-0.5">
                Strict security, zero data leaks, and production reliability.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-md bg-[#EFF6FF] text-[#2563EB] shrink-0 mt-0.5">
              <CpuIcon size={18} />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#0F2747]">
                Tech Agnostic
              </h4>
              <p className="text-xs text-[#64748B] mt-0.5">
                Web, Mobile, AI, and Cloud chosen purely for your needs.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-md bg-[#EFF6FF] text-[#2563EB] shrink-0 mt-0.5">
              <CheckCircleIcon size={18} />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#0F2747]">
                Full Ownership
              </h4>
              <p className="text-xs text-[#64748B] mt-0.5">
                You own 100% of your source code, data, and intellectual property.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
