"use client";

import React, { useState } from "react";
import { CheckCircleIcon, ArrowRightIcon, SparklesIcon, ClockIcon } from "./Icons";

export default function ProcessSection() {
  const [activePhase, setActivePhase] = useState<number>(0);

  const phases = [
    {
      step: "01",
      title: "Discover",
      badge: "Deep Audit",
      tagline: "Understand the business workflow, users, and core objectives.",
      description:
        "We spend time diving deep into your operations, existing friction points, user expectations, and technical constraints before proposing any architecture.",
      deliverables: [
        "Business workflow breakdown & friction map",
        "Technical constraints & integration audit",
        "User persona & operational journey mapping",
        "Core success metrics & ROI targets definition",
      ],
      timeframe: "Week 01",
    },
    {
      step: "02",
      title: "Plan",
      badge: "Architecture",
      tagline: "Lock down scope, schemas, technology stack, and milestones.",
      description:
        "We draft the system blueprints: choosing the right technology stack, structuring database schemas, scoping APIs, and locking down a phased milestone schedule.",
      deliverables: [
        "System architecture & security specification",
        "Database schema & relational data flow",
        "Technology stack justification report",
        "Phased milestone delivery roadmap",
      ],
      timeframe: "Week 01–02",
    },
    {
      step: "03",
      title: "Design",
      badge: "UI/UX Prototype",
      tagline: "Turn functional requirements into intuitive, accessible interfaces.",
      description:
        "We craft modern, accessible interfaces. Every screen is engineered for frictionless user comprehension, conversion, and brand authority.",
      deliverables: [
        "Information architecture & wireframe flows",
        "High-fidelity responsive UI components",
        "Interactive clickable prototype in Figma",
        "Complete design token system (CSS & Figma)",
      ],
      timeframe: "Week 02–03",
    },
    {
      step: "04",
      title: "Build",
      badge: "Full-Stack Code",
      tagline: "Develop the product with clean, type-safe, production engineering.",
      description:
        "We engineer the application end-to-end: type-safe React/TypeScript frontend, resilient APIs, background worker queues, and secure authentication.",
      deliverables: [
        "Modular TypeScript/React frontend components",
        "High-throughput REST/GraphQL backend APIs",
        "Role-based access & security controls (RBAC)",
        "Automated unit & integration test suite",
      ],
      timeframe: "Week 03–06",
    },
    {
      step: "05",
      title: "Launch",
      badge: "Zero Downtime",
      tagline: "Deploy, stress-test, monitor, and prepare systems for real users.",
      description:
        "We conduct rigorous load testing, cross-browser audits, and automated security scans, then configure production cloud hosting with automated CI/CD.",
      deliverables: [
        "Automated GitHub Actions CI/CD pipeline",
        "Domain, SSL, DNS & CDN edge configuration",
        "Performance tuning (Sub-second Core Web Vitals)",
        "Zero-downtime production cutover & runbook",
      ],
      timeframe: "Week 06–07",
    },
    {
      step: "06",
      title: "Improve",
      badge: "Telemetry & Scale",
      tagline: "Measure real usage and continuously iterate for growth.",
      description:
        "Our partnership doesn't end at deployment. We track real-world user metrics, collect behavioral telemetry, patch vulnerabilities, and scale capabilities.",
      deliverables: [
        "Real-time error logging & telemetry tracking",
        "Speed & query indexing performance tuning",
        "Iterative feature development sprints",
        "Scheduled backups & infrastructure autoscaling",
      ],
      timeframe: "Ongoing",
    },
  ];

  return (
    <section
      id="process"
      className="relative py-20 sm:py-28 md:py-32 bg-[#FFFFFF] border-b border-black/5 overflow-hidden"
    >
      {/* Background Ambient Studio Lighting (Matching Hero Theme) */}
      <div
        className="absolute top-[5%] left-[-8%] w-[520px] h-[520px] rounded-full bg-gradient-to-tr from-amber-100/25 via-orange-50/10 to-transparent blur-[140px] pointer-events-none -z-0"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-[5%] right-[-8%] w-[540px] h-[540px] rounded-full bg-gradient-to-tl from-sky-100/20 via-blue-50/10 to-transparent blur-[140px] pointer-events-none -z-0"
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
            <span>HOW WE WORK</span>
          </div>

          <h2 className="font-brand text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-[#0A0A0C] leading-[1.1] mb-4">
            From operational idea to{" "}
            <span className="text-transparent bg-clip-text bg-[length:250%_auto] animate-intelligence-shimmer bg-gradient-to-r from-neutral-500 via-neutral-800 via-neutral-950 to-neutral-500">
              production reality.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-normal max-w-2xl">
            Every project follows a disciplined, transparent engineering methodology. No guessing, zero missed deadlines, and complete architectural documentation.
          </p>
        </div>

        {/* Interactive Phase Indicator Tabs */}
        <div className="mb-10 overflow-x-auto pb-2 scrollbar-none">
          <div className="inline-flex items-center gap-2 p-1.5 rounded-2xl sm:rounded-full bg-white/80 backdrop-blur-md border border-neutral-200/80 shadow-xs min-w-max">
            {phases.map((phase, idx) => {
              const isActive = activePhase === idx;
              return (
                <button
                  key={phase.step}
                  type="button"
                  onClick={() => setActivePhase(idx)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#0A0A0C] text-white shadow-sm"
                      : "text-neutral-600 hover:text-black hover:bg-neutral-100"
                  }`}
                >
                  <span className="font-mono text-[11px] opacity-70">
                    {phase.step}
                  </span>
                  <span>{phase.title}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 6 Phases Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {phases.map((phase, idx) => {
            const isActive = activePhase === idx;
            return (
              <div
                key={phase.step}
                onClick={() => setActivePhase(idx)}
                className={`group relative rounded-3xl p-7 sm:p-8 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? "bg-white border-black/20 shadow-[0_16px_40px_-8px_rgba(0,0,0,0.08)] ring-1 ring-black/10 scale-[1.01]"
                    : "bg-white/80 hover:bg-white backdrop-blur-md border-black/5 hover:border-black/15 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_32px_-6px_rgba(0,0,0,0.07)] hover:-translate-y-1"
                }`}
              >
                <div>
                  {/* Top Step badge & Timeframe */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider transition-colors ${
                          isActive
                            ? "bg-[#0A0A0C] text-white"
                            : "bg-neutral-100 text-neutral-600 group-hover:bg-neutral-200"
                        }`}
                      >
                        PHASE {phase.step}
                      </span>
                      <span className="text-[11px] font-mono text-amber-700 bg-amber-50 border border-amber-200/60 px-2 py-0.5 rounded-full">
                        {phase.badge}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-neutral-500 font-medium">
                      <ClockIcon size={12} className="text-neutral-400" />
                      {phase.timeframe}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="font-brand text-2xl font-bold text-[#0A0A0C] mb-1.5 group-hover:text-black transition-colors">
                    {phase.title}
                  </h3>

                  <p className="text-xs font-semibold text-amber-700 mb-3">
                    {phase.tagline}
                  </p>

                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal mb-6">
                    {phase.description}
                  </p>

                  {/* Deliverables Checklist */}
                  <div className="pt-4 border-t border-neutral-100">
                    <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider block mb-3 flex items-center gap-1.5">
                      <SparklesIcon size={12} className="text-neutral-400" />
                      Key Deliverables
                    </span>
                    <ul className="space-y-2">
                      {phase.deliverables.map((item, dIdx) => (
                        <li
                          key={dIdx}
                          className="flex items-start gap-2.5 text-xs text-neutral-700 font-medium"
                        >
                          <CheckCircleIcon
                            size={14}
                            className="text-emerald-600 mt-0.5 shrink-0"
                          />
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-[#0A0A0C]">
                  <span className="text-neutral-600 group-hover:text-black transition-colors">
                    {isActive ? "Selected Milestone" : "Click to Focus"}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-neutral-100 group-hover:bg-[#0A0A0C] group-hover:text-white flex items-center justify-center transition-all">
                    <ArrowRightIcon size={12} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Process CTA Banner */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-black/10 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-[0_12px_32px_-6px_rgba(0,0,0,0.05)]">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 block mb-1">
              ESTIMATED PROJECT TIMELINE
            </span>
            <h4 className="font-brand text-xl sm:text-2xl font-bold text-[#0A0A0C]">
              Ready to begin Phase 01 discovery for your software?
            </h4>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-xl">
              Most custom builds reach MVP in 4 to 6 weeks with verified sprint deliverables and transparent Git commits.
            </p>
          </div>
          <a
            href="#inquiry"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white text-xs sm:text-sm font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition-all shrink-0 cursor-pointer"
          >
            <span>Start Phase 01 Discovery</span>
            <ArrowRightIcon size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
