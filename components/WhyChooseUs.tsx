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
      machinaFusion: "Audits your actual business bottlenecks first, then custom-engineers the solution.",
    },
    {
      factor: "Tech Stack Selection",
      genericAgency: "Whatever developer happens to be available or trending on social media.",
      machinaFusion: "Strictly technology-agnostic: the optimal stack for your specific performance and scale.",
    },
    {
      factor: "Code Quality & Handoff",
      genericAgency: "Undocumented codebases with tangled dependencies and plugin vulnerabilities.",
      machinaFusion: "Clean, type-safe, production-ready code with complete documentation and zero vendor lock-in.",
    },
    {
      factor: "Intellectual Property",
      genericAgency: "Often reserves proprietary modules or requires ongoing platform lock-in.",
      machinaFusion: "100% full ownership of all source code, databases, design tokens, and infrastructure.",
    },
  ];

  return (
    <section id="why-us" className="py-20 sm:py-24 md:py-32 bg-[#FFFFFF] border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200/80 shadow-xs text-neutral-800 text-[11.5px] font-semibold tracking-wider uppercase mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            WHY WORK WITH US
          </div>
          <h2 className="font-brand text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#0A0A0C] leading-tight mb-4">
            We solve the problem before we build the technology.
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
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
              className="bg-[#FAFAF9] rounded-2xl border border-black/5 p-6 sm:p-7 flex flex-col justify-between hover:bg-white hover:border-black/10 transition-all duration-200 shadow-xs hover:shadow-[0_16px_36px_-6px_rgba(0,0,0,0.08)] group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-white border border-neutral-200/80 flex items-center justify-center mb-5 group-hover:bg-[#0A0A0C] group-hover:text-white transition-colors text-neutral-800 shadow-2xs">
                  {p.icon}
                </div>
                <h3 className="font-brand text-lg font-bold text-[#0A0A0C] mb-2">
                  {p.title}
                </h3>
                <p className="text-xs font-semibold text-amber-600 mb-3">
                  {p.subtitle}
                </p>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {p.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Contrast Matrix Table */}
        <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-black/5 p-6 sm:p-8 shadow-[0_8px_30px_-6px_rgba(0,0,0,0.05)]">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 block mb-1">
              THE DIFFERENCE IN EXECUTION
            </span>
            <h3 className="font-brand text-2xl font-bold text-[#0A0A0C]">
              Generic Agency vs Engineering Partner
            </h3>
            <p className="text-sm text-neutral-500 mt-1">
              Why fast-growing companies and established enterprises partner with MachinaFusion.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-neutral-200/80 text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                  <th className="pb-3.5 pr-4 font-ui">Dimension</th>
                  <th className="pb-3.5 px-4 font-ui text-neutral-400">Typical Agency / Freelancer</th>
                  <th className="pb-3.5 pl-4 font-ui text-[#0A0A0C]">MachinaFusion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {comparison.map((row, idx) => (
                  <tr key={idx} className="hover:bg-neutral-50/60 transition-colors">
                    <td className="py-4 pr-4 font-semibold text-[#0A0A0C] align-top text-xs sm:text-sm">
                      {row.factor}
                    </td>
                    <td className="py-4 px-4 text-neutral-500 align-top text-xs sm:text-sm">
                      <span className="inline-block mr-1 text-rose-500 font-bold">✕</span> {row.genericAgency}
                    </td>
                    <td className="py-4 pl-4 text-neutral-900 font-medium align-top text-xs sm:text-sm bg-neutral-100/50 rounded-xl">
                      <span className="inline-block mr-1 text-emerald-600 font-bold">✓</span> {row.machinaFusion}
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
