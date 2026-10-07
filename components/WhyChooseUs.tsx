"use client";

import React from "react";
import {
  Workflow,
  Target,
  Scale,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function WhyChooseUs() {
  const principles = [
    {
      icon: Workflow,
      number: "01",
      badge: "Zero Fluff",
      title: "Engineering First",
      subtitle: "Deterministic architecture over quick-fix shortcuts.",
      description:
        "We don't assemble fragile hacks or bloat projects with trending buzzwords. Every database index, API schema, and component hierarchy is engineered with mathematical clarity.",
      highlight: "Type-Safe & Audited",
    },
    {
      icon: Target,
      number: "02",
      badge: "ROI Centric",
      title: "Business Driven",
      subtitle: "Directly mapped to commercial profitability & speed.",
      description:
        "Software is an investment, not a vanity project. We evaluate every technical choice against user retention, operational hours saved, and your business bottom line.",
      highlight: "Quantified Outcomes",
    },
    {
      icon: Scale,
      number: "03",
      badge: "High Throughput",
      title: "Built to Scale",
      subtitle: "Maintainable systems prepared for high concurrency.",
      description:
        "Modular microservices, strict TypeScript contracts, automated CI/CD, and structured documentation ensure your platform scales gracefully as transaction volumes multiply.",
      highlight: "Zero Architectural Debt",
    },
    {
      icon: ShieldCheck,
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
      genericAgency: "Pushes one-size-fits-all templates regardless of actual business friction.",
      whiteSeaLabs: "Deep operational workflow audit first, diagnosing exact bottlenecks before choosing architecture.",
    },
    {
      factor: "Technology Stack Selection",
      genericAgency: "Whatever developer happens to be available or whatever framework is trending on social media.",
      whiteSeaLabs: "Strictly technology-agnostic: optimal stack chosen purely for performance, security, and scalability.",
    },
    {
      factor: "Code Quality & Documentation",
      genericAgency: "Tangled spaghetti code, undocumented dependencies, and third-party plugin vulnerabilities.",
      whiteSeaLabs: "Clean, type-safe TypeScript, automated unit/integration tests, and comprehensive OpenAPI specs.",
    },
    {
      factor: "Intellectual Property & Licensing",
      genericAgency: "Reserves proprietary modules, charges recurring monthly retainers, or locks you to their hosting.",
      whiteSeaLabs: "100% full intellectual property ownership. Complete source code, schemas, and cloud accounts transferred to you.",
    },
    {
      factor: "Post-Launch Performance",
      genericAgency: "Hands off an unmonitored build and charges exorbitant fees for every minor emergency fix.",
      whiteSeaLabs: "Telemetry monitoring, automated error capture, database query tuning, and proactive performance optimization.",
    },
  ];

  return (
    <section
      id="why-us"
      aria-label="Why Work With Us"
      className="relative w-full bg-[#F5F3EF] text-[#0A0A0C] pt-14 sm:pt-18 md:pt-24 pb-16 sm:pb-24 md:pb-28 border-b border-black/[0.06] overflow-hidden select-none"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/60 backdrop-blur-md border border-white/80 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.9),0_2px_8px_rgba(0,0,0,0.03)] text-neutral-800 text-[11px] sm:text-[11.5px] font-semibold tracking-wider uppercase mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span className="font-ui">WHY WORK WITH US</span>
          </div>

          <h2 className="font-brand text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-bold tracking-tight text-[#0A0A0C] leading-[1.08] mb-4">
            We solve the problem before we{" "}
            <span className="text-transparent bg-clip-text bg-[length:250%_auto] animate-intelligence-shimmer bg-gradient-to-r from-neutral-500 via-neutral-800 via-neutral-950 to-neutral-500">
              build the technology.
            </span>
          </h2>
          <p className="font-ui text-sm sm:text-base md:text-lg text-neutral-600 leading-relaxed font-normal max-w-2xl">
            Reliable software starts with deep business empathy. We combine product thinking, systems engineering, clean design, and automation to build digital solutions that thrive long after launch day.
          </p>
        </div>

        {/* 4 Core Principles (Pure Water Glassmorphism · Matching Services) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 mb-16 sm:mb-20">
          {principles.map((p, idx) => {
            const IconComponent = p.icon;
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-7 transition-all duration-300 overflow-hidden select-none hover:-translate-y-1 sm:hover:-translate-y-2 bg-white/[0.42] hover:bg-white/[0.65] backdrop-blur-2xl backdrop-saturate-[180%] border border-white/80 hover:border-white shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.95),inset_0_-1px_2px_rgba(255,255,255,0.3),inset_1.5px_0_2px_rgba(255,255,255,0.5),0_6px_20px_-4px_rgba(15,23,42,0.05)] sm:shadow-[inset_0_2px_3px_rgba(255,255,255,0.95),inset_0_-2px_3px_rgba(255,255,255,0.3),inset_2px_0_3px_rgba(255,255,255,0.5),0_10px_30px_-6px_rgba(15,23,42,0.05),0_2px_8px_-2px_rgba(15,23,42,0.03)] hover:shadow-[inset_0_2px_3px_rgba(255,255,255,1),inset_0_-2px_3px_rgba(255,255,255,0.4),inset_2px_0_3px_rgba(255,255,255,0.6),0_14px_30px_-6px_rgba(15,23,42,0.08)] sm:hover:shadow-[inset_0_2.5px_4px_rgba(255,255,255,1),inset_0_-2px_4px_rgba(255,255,255,0.4),inset_2px_0_4px_rgba(255,255,255,0.6),0_22px_44px_-10px_rgba(15,23,42,0.08),0_6px_16px_-4px_rgba(15,23,42,0.04)]"
              >
                {/* Diagonal Water Glass Gloss Sheen */}
                <div
                  className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/15 to-transparent pointer-events-none rounded-2xl sm:rounded-3xl"
                  aria-hidden="true"
                />

                {/* Top Specular Water Glint */}
                <div
                  className="absolute top-0 inset-x-6 sm:inset-x-8 h-[1px] sm:h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    {/* Top: Icon Bubble & Number Pill */}
                    <div className="flex items-center justify-between mb-4 sm:mb-5">
                      <div className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-xl sm:rounded-2xl bg-white/60 group-hover:bg-white/85 backdrop-blur-xl border border-white/90 shadow-[inset_0_1px_1.5px_rgba(255,255,255,1),0_2px_6px_rgba(0,0,0,0.03)] sm:shadow-[inset_0_1.5px_2px_rgba(255,255,255,1),0_4px_12px_rgba(0,0,0,0.04)] flex items-center justify-center text-[#0A0A0C] group-hover:scale-105 transition-all duration-300">
                        <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 text-[#0A0A0C] transition-transform duration-300 group-hover:scale-110" />
                      </div>

                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <span className="font-ui text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider px-2 sm:px-2.5 py-0.5 rounded-full bg-white/50 backdrop-blur-md text-neutral-600 border border-white/70 shadow-[inset_0_0.8px_1px_rgba(255,255,255,0.7)]">
                          {p.badge}
                        </span>
                        <div className="inline-flex items-center px-2 py-0.5 sm:px-2.5 sm:py-0.5 rounded-full bg-white/50 backdrop-blur-md border border-white/70 shadow-[inset_0_0.8px_1px_rgba(255,255,255,0.8)]">
                          <span className="font-mono text-[9px] sm:text-[11px] font-bold text-neutral-800 tracking-wider">
                            {p.number}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="font-brand text-lg sm:text-xl md:text-[21px] font-bold text-[#0A0A0C] tracking-tight group-hover:text-black transition-colors mb-1 sm:mb-1.5">
                      {p.title}
                    </h3>
                    <p className="font-ui text-[11px] sm:text-xs font-semibold text-neutral-700 mb-2 sm:mb-3">
                      {p.subtitle}
                    </p>

                    <p className="font-ui text-xs sm:text-[13px] md:text-[13.5px] text-neutral-600 leading-relaxed font-normal mb-5 sm:mb-6">
                      {p.description}
                    </p>
                  </div>

                  {/* Bottom Highlight Chip */}
                  <div className="pt-3.5 border-t border-black/[0.05] flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-ui font-medium text-neutral-800 bg-white/55 backdrop-blur-md border border-white/70 px-2.5 py-1 rounded-lg shadow-[inset_0_0.8px_1px_rgba(255,255,255,0.7)]">
                      <Sparkles className="w-3 h-3 text-amber-600" />
                      {p.highlight}
                    </span>
                    <span className="font-mono text-[10px] sm:text-[11px] text-neutral-400">
                      Standard
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contrast Matrix Table Card (Pure Water Glassmorphism) */}
        <div className="relative rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 overflow-hidden bg-white/[0.42] backdrop-blur-2xl backdrop-saturate-[180%] border border-white/80 shadow-[inset_0_2px_3px_rgba(255,255,255,0.95),inset_0_-2px_3px_rgba(255,255,255,0.3),inset_2px_0_3px_rgba(255,255,255,0.5),0_12px_36px_-6px_rgba(15,23,42,0.05),0_2px_8px_-2px_rgba(15,23,42,0.03)]">
          {/* Diagonal Water Glass Gloss Sheen */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/15 to-transparent pointer-events-none rounded-2xl sm:rounded-3xl"
            aria-hidden="true"
          />

          {/* Top Specular Water Glint */}
          <div
            className="absolute top-0 inset-x-8 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10">
            <div className="max-w-2xl mb-6 sm:mb-8">
              <span className="font-ui text-xs font-mono font-bold uppercase tracking-wider text-amber-600 block mb-1.5">
                THE DIFFERENCE IN EXECUTION
              </span>
              <h3 className="font-brand text-2xl sm:text-3xl font-bold text-[#0A0A0C] tracking-tight">
                Generic Agency vs WhiteSea Labs
              </h3>
              <p className="font-ui text-sm sm:text-base text-neutral-600 mt-2 font-normal">
                Why high-velocity startups and established businesses trust us with mission-critical digital systems.
              </p>
            </div>

            <div className="overflow-x-auto -mx-2 sm:mx-0">
              <table className="w-full text-left border-collapse min-w-[620px]">
                <thead>
                  <tr className="border-b border-black/[0.08] text-[11px] sm:text-[11.5px] font-bold text-neutral-500 uppercase tracking-wider">
                    <th className="pb-3.5 pr-6 font-mono">Dimension</th>
                    <th className="pb-3.5 px-6 font-mono text-neutral-500">Typical Agency / Freelancer</th>
                    <th className="pb-3.5 pl-6 font-mono text-[#0A0A0C] bg-white/60 backdrop-blur-md rounded-t-xl border border-white/80 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.9)]">
                      WhiteSea Labs Standard
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.05] text-xs sm:text-sm font-ui">
                  {comparison.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/40 transition-colors">
                      <td className="py-4 pr-6 font-semibold text-[#0A0A0C] align-top">
                        {row.factor}
                      </td>
                      <td className="py-4 px-6 text-neutral-600 align-top font-normal">
                        <div className="flex items-start gap-2.5">
                          <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{row.genericAgency}</span>
                        </div>
                      </td>
                      <td className="py-4 pl-6 text-neutral-950 font-medium align-top bg-white/50 backdrop-blur-sm rounded-lg border border-white/70">
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{row.whiteSeaLabs}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Bottom Table Action Bar */}
            <div className="mt-8 pt-6 border-t border-black/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/50 backdrop-blur-md border border-white/70 shadow-[inset_0_0.8px_1px_rgba(255,255,255,0.8)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="font-ui text-xs text-neutral-700 font-medium">
                  Active Discovery Calls Available This Week
                </span>
              </div>
              <a
                href="#inquiry"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white text-xs sm:text-[13px] font-semibold shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.3),0_4px_10px_rgba(0,0,0,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Schedule Engineering Discovery</span>
                <ArrowRight className="w-3.5 h-3.5 text-white transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
