"use client";

import React from "react";
import {
  TargetIcon,
  ScaleIcon,
  ShieldCheckIcon,
  WorkflowIcon,
  CheckCircleIcon,
} from "./Icons";

export default function WhyChooseUs() {
  const principles = [
    {
      icon: <WorkflowIcon size={24} className="text-[#2563EB]" />,
      title: "Engineering First",
      subtitle: "Structured engineering decisions built around real requirements.",
      description:
        "We don't assemble fragile shortcuts or bloat projects with trending buzzwords. Every architecture, database index, and API contract is engineered with mathematical clarity.",
    },
    {
      icon: <TargetIcon size={24} className="text-[#2563EB]" />,
      title: "Business Driven",
      subtitle: "Technology aligned with measurable business goals.",
      description:
        "Software is an investment, not a vanity project. We evaluate every technical choice against your ROI, operational speed, user retention, and business bottom line.",
    },
    {
      icon: <ScaleIcon size={24} className="text-[#2563EB]" />,
      title: "Built to Scale",
      subtitle: "Maintainable systems designed for future growth.",
      description:
        "Clean folder structures, strict TypeScript typing, modular services, and thorough documentation mean your systems can scale seamlessly as your user base multiplies.",
    },
    {
      icon: <ShieldCheckIcon size={24} className="text-[#2563EB]" />,
      title: "Transparent Delivery",
      subtitle: "Clear communication from discovery through deployment.",
      description:
        "No technical black boxes or disappearing developers. You get direct engineering contact, regular milestone demos, transparent Git commits, and zero surprise fees.",
    },
  ];

  const comparison = [
    {
      factor: "Approach to Scope",
      genericAgency: "Pushes templates and fixed generic packages regardless of your workflow.",
      solutionPvtLtd: "Audits your actual business bottlenecks first, then custom-engineers the solution.",
    },
    {
      factor: "Tech Stack Selection",
      genericAgency: "Whatever developer happens to be available or trending on social media.",
      solutionPvtLtd: "Strictly technology-agnostic: the optimal stack for your specific performance and scale.",
    },
    {
      factor: "Code Quality & Handoff",
      genericAgency: "Undocumented codebases with tangled dependencies and plugin vulnerabilities.",
      solutionPvtLtd: "Clean, type-safe, production-ready code with complete documentation and zero vendor lock-in.",
    },
    {
      factor: "Intellectual Property",
      genericAgency: "Often reserves proprietary modules or requires ongoing platform lock-in.",
      solutionPvtLtd: "100% full ownership of all source code, databases, design tokens, and infrastructure.",
    },
  ];

  return (
    <section id="why-us" className="py-24 md:py-32 bg-[#FFFFFF] border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-[12px] font-semibold tracking-eyebrow uppercase mb-4">
            WHY WORK WITH US
          </div>
          <h2 className="font-brand text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight-custom text-[#0F2747] leading-tight mb-4">
            We solve the problem before we build the technology.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            Good software starts with understanding the business. We combine
            product thinking, engineering, design, and automation to build
            solutions that are useful beyond launch day.
          </p>
        </div>

        {/* 4 Core Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {principles.map((p, idx) => (
            <div
              key={idx}
              className="bg-[#FAFAF9] rounded-[12px] border border-[#E5E7EB] p-6 sm:p-7 flex flex-col justify-between hover:bg-white hover:border-[#CBD5E1] transition-all duration-200 shadow-xs hover:shadow-card group"
            >
              <div>
                <div className="w-12 h-12 rounded-[10px] bg-white border border-[#E2E8F0] flex items-center justify-center mb-5 group-hover:border-[#DBEAFE] group-hover:bg-[#EFF6FF] transition-colors">
                  {p.icon}
                </div>
                <h3 className="font-brand text-lg font-semibold text-[#0F2747] mb-2">
                  {p.title}
                </h3>
                <p className="text-xs font-semibold text-[#2563EB] mb-3">
                  {p.subtitle}
                </p>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {p.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Contrast Matrix Table */}
        <div className="bg-[#FAFAF9] rounded-xl border border-[#E5E7EB] p-6 sm:p-8 shadow-xs">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] block mb-1">
              THE DIFFERENCE IN EXECUTION
            </span>
            <h3 className="font-brand text-2xl font-semibold text-[#0F2747]">
              Generic Agency vs Engineering Partner
            </h3>
            <p className="text-sm text-[#64748B] mt-1">
              Why fast-growing companies and established enterprises partner with Solution PVT LTD.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8F0] text-xs font-semibold text-[#64748B] uppercase tracking-wider">
                  <th className="pb-3.5 pr-4 font-ui">Dimension</th>
                  <th className="pb-3.5 px-4 font-ui text-[#94A3B8]">Typical Agency / Freelancer</th>
                  <th className="pb-3.5 pl-4 font-ui text-[#0F2747]">Solution PVT LTD</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {comparison.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/80 transition-colors">
                    <td className="py-4 pr-4 font-semibold text-[#0F2747] align-top text-xs sm:text-sm">
                      {row.factor}
                    </td>
                    <td className="py-4 px-4 text-[#64748B] align-top text-xs sm:text-sm">
                      <span className="inline-block mr-1 text-[#DC2626]">✕</span> {row.genericAgency}
                    </td>
                    <td className="py-4 pl-4 text-[#1E293B] font-medium align-top text-xs sm:text-sm bg-[#EFF6FF]/30 rounded">
                      <span className="inline-block mr-1 text-[#16A34A] font-bold">✓</span> {row.solutionPvtLtd}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
