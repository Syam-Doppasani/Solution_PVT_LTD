"use client";

import React from "react";
import {
  TargetIcon,
  ScaleIcon,
  ShieldCheckIcon,
  WorkflowIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowRightIcon,
  SparklesIcon,
} from "./Icons";

export default function WhyChooseUs() {
  const principles = [
    {
      icon: <WorkflowIcon size={24} className="text-[#0A0A0C]" />,
      number: "01",
      badge: "Zero Fluff",
      title: "Engineering First",
      subtitle: "Deterministic architecture over quick-fix shortcuts.",
      description:
        "We don't assemble fragile hacks or bloat projects with trending buzzwords. Every database index, API schema, and component hierarchy is engineered with mathematical clarity.",
      highlight: "Type-Safe & Audited",
    },
    {
      icon: <TargetIcon size={24} className="text-[#0A0A0C]" />,
      number: "02",
      badge: "ROI Centric",
      title: "Business Driven",
      subtitle: "Directly mapped to commercial profitability & speed.",
      description:
        "Software is an investment, not a vanity project. We evaluate every technical choice against user retention, operational hours saved, and your business bottom line.",
      highlight: "Quantified Outcomes",
    },
    {
      icon: <ScaleIcon size={24} className="text-[#0A0A0C]" />,
      number: "03",
      badge: "High Throughput",
      title: "Built to Scale",
      subtitle: "Maintainable systems prepared for high concurrency.",
      description:
        "Modular microservices, strict TypeScript contracts, automated CI/CD, and structured documentation ensure your platform scales gracefully as transaction volumes multiply.",
      highlight: "Zero Architectural Debt",
    },
    {
      icon: <ShieldCheckIcon size={24} className="text-[#0A0A0C]" />,
      number: "04",
      badge: "100% Owned",
      title: "Transparent Delivery",
      subtitle: "Direct engineering contact with zero vendor lock-in.",
      description:
        "No agency middlemen or disappearing developers. You get regular milestone demos, transparent Git commit logs, and 100% ownership of all source code, databases, and assets.",
      highlight: "Full Source & IP Handoff",
    },
  ];

  const comparison = [
    {
      factor: "Discovery & Problem Diagnosis",
      genericAgency: "Pushes one-size-fits-all WordPress/Shopify templates regardless of actual friction.",
      machinaFusion: "Deep operational workflow audit first, diagnosing exact bottlenecks before choosing architecture.",
    },
    {
      factor: "Technology Stack Selection",
      genericAgency: "Whatever developer happens to be available or whatever framework is trending on social media.",
      machinaFusion: "Strictly technology-agnostic: optimal stack chosen purely for performance, security, and scalability.",
    },
    {
      factor: "Code Quality & Documentation",
      genericAgency: "Tangled spaghetti code, undocumented dependencies, and third-party plugin vulnerabilities.",
      machinaFusion: "Clean, type-safe TypeScript, automated unit/integration tests, and comprehensive OpenAPI specs.",
    },
    {
      factor: "Intellectual Property & Licensing",
      genericAgency: "Reserves proprietary modules, charges recurring monthly retainers, or locks you to their hosting.",
      machinaFusion: "100% full intellectual property ownership. Complete source code, schemas, and cloud accounts transferred to you.",
    },
    {
      factor: "Post-Launch Performance",
      genericAgency: "Hands off an unmonitored build and charges exorbitant fees for every minor emergency fix.",
      machinaFusion: "Telemetry monitoring, automated error capture, database query tuning, and proactive performance optimization.",
    },
  ];

  return (
    <section
      id="why-us"
      className="relative py-20 sm:py-28 md:py-32 bg-[#FAFAF9] border-b border-black/5 overflow-hidden"
    >
      {/* Background Ambient Studio Lighting (Matching Hero Theme) */}
      <div
        className="absolute top-[8%] right-[-10%] w-[520px] h-[520px] rounded-full bg-gradient-to-bl from-amber-100/25 via-orange-50/10 to-transparent blur-[140px] pointer-events-none -z-0"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-[8%] left-[-10%] w-[540px] h-[540px] rounded-full bg-gradient-to-tr from-sky-100/20 via-blue-50/10 to-transparent blur-[140px] pointer-events-none -z-0"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200/90 shadow-xs text-neutral-800 text-[11.5px] font-semibold tracking-wider uppercase mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span>WHY WORK WITH US</span>
          </div>

          <h2 className="font-brand text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-[#0A0A0C] leading-[1.1] mb-4">
            We solve the problem before we{" "}
            <span className="text-transparent bg-clip-text bg-[length:250%_auto] animate-intelligence-shimmer bg-gradient-to-r from-neutral-500 via-neutral-800 via-neutral-950 to-neutral-500">
              build the technology.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-normal max-w-2xl">
            Reliable software starts with deep business empathy. We combine product thinking, systems engineering, clean design, and automation to build digital solutions that thrive long after launch day.
          </p>
        </div>

        {/* 4 Core Principles Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20 sm:mb-24">
          {principles.map((p, idx) => (
            <div
              key={idx}
              className="group relative bg-white/85 hover:bg-white backdrop-blur-md rounded-3xl border border-black/5 hover:border-black/15 p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_-8px_rgba(0,0,0,0.08)] hover:-translate-y-1"
            >
              <div>
                {/* Card Top Indicator */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#F5F3EF] border border-black/5 flex items-center justify-center text-neutral-800 group-hover:bg-[#0A0A0C] group-hover:text-white transition-all duration-300 shadow-xs [&>svg]:group-hover:text-white">
                    {p.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10.5px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-600 group-hover:bg-neutral-200 transition-colors">
                      {p.badge}
                    </span>
                    <span className="font-mono text-xs font-semibold text-neutral-400 group-hover:text-neutral-900 transition-colors">
                      {p.number}
                    </span>
                  </div>
                </div>

                {/* Title & Subtitle */}
                <h3 className="font-brand text-xl font-bold text-[#0A0A0C] mb-1.5 group-hover:text-black transition-colors">
                  {p.title}
                </h3>
                <p className="text-xs font-semibold text-amber-700 mb-3.5">
                  {p.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal mb-6">
                  {p.description}
                </p>
              </div>

              {/* Bottom Feature Chip */}
              <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-medium text-emerald-800 bg-emerald-50/80 border border-emerald-200/60 px-2.5 py-1 rounded-lg">
                  <SparklesIcon size={12} className="text-emerald-600" />
                  {p.highlight}
                </span>
                <span className="text-[11px] font-mono text-neutral-400">
                  Standard
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Contrast Matrix Table Card */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-black/10 p-6 sm:p-10 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.06)] relative overflow-hidden">
          {/* Subtle Top Accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-neutral-900 to-sky-400" />

          <div className="max-w-2xl mb-8">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 block mb-1.5">
              THE DIFFERENCE IN EXECUTION
            </span>
            <h3 className="font-brand text-2xl sm:text-3xl font-bold text-[#0A0A0C]">
              Generic Agency vs MachinaFusion
            </h3>
            <p className="text-sm sm:text-base text-neutral-600 mt-2 font-normal">
              Why high-velocity startups and established businesses trust us with mission-critical digital systems.
            </p>
          </div>

          <div className="overflow-x-auto -mx-2 sm:mx-0">
            <table className="w-full text-left border-collapse min-w-[620px]">
              <thead>
                <tr className="border-b border-neutral-200/80 text-[11.5px] font-bold text-neutral-500 uppercase tracking-wider">
                  <th className="pb-4 pr-6 font-mono">Dimension</th>
                  <th className="pb-4 px-6 font-mono text-neutral-400">Typical Agency / Freelancer</th>
                  <th className="pb-4 pl-6 font-mono text-[#0A0A0C] bg-neutral-100/50 rounded-t-2xl">
                    MachinaFusion Standard
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 text-xs sm:text-sm">
                {comparison.map((row, idx) => (
                  <tr key={idx} className="hover:bg-neutral-50/70 transition-colors">
                    <td className="py-4.5 pr-6 font-semibold text-[#0A0A0C] align-top">
                      {row.factor}
                    </td>
                    <td className="py-4.5 px-6 text-neutral-600 align-top font-normal">
                      <div className="flex items-start gap-2.5">
                        <XCircleIcon size={16} className="text-rose-500 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{row.genericAgency}</span>
                      </div>
                    </td>
                    <td className="py-4.5 pl-6 text-neutral-950 font-medium align-top bg-neutral-50/80 rounded-lg">
                      <div className="flex items-start gap-2.5">
                        <CheckCircleIcon size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{row.machinaFusion}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Bottom Table Action Bar */}
          <div className="mt-8 pt-6 border-t border-neutral-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs text-neutral-600 font-medium">
                Active Discovery Calls Available This Week
              </span>
            </div>
            <a
              href="#inquiry"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white text-xs font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition-all cursor-pointer"
            >
              <span>Schedule Engineering Discovery</span>
              <ArrowRightIcon size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
