"use client";

import React, { useState } from "react";
import { CheckCircleIcon, ArrowRightIcon } from "./Icons";

export default function ProcessSection() {
  const [activePhase, setActivePhase] = useState<number>(0);

  const phases = [
    {
      step: "01",
      title: "Discover",
      tagline: "Understand the business, users, challenges, and goals.",
      description:
        "We spend time diving deep into your operations, existing friction points, user expectations, and constraints before proposing any technical direction.",
      deliverables: [
        "Business workflow breakdown & friction map",
        "Technical constraints & integration audit",
        "User persona & journey mapping",
        "Core success metrics definition",
      ],
      timeframe: "Week 01",
    },
    {
      step: "02",
      title: "Plan",
      tagline: "Define scope, architecture, technology, and delivery roadmap.",
      description:
        "We draft the blueprints: choosing the right technology stack, structuring database schemas, scoping APIs, and locking down a phased milestone schedule.",
      deliverables: [
        "System architecture specification",
        "Database schema & data flow diagram",
        "Technology stack justification",
        "Milestone delivery roadmap",
      ],
      timeframe: "Week 01–02",
    },
    {
      step: "03",
      title: "Design",
      tagline: "Turn requirements into intuitive user experiences and interfaces.",
      description:
        "We craft clean, modern, and accessible interfaces. Every screen is engineered for frictionless user comprehension, conversion, and brand authority.",
      deliverables: [
        "Information architecture & wireframes",
        "High-fidelity responsive UI components",
        "Interactive clickable prototype",
        "Design token system (Figma / CSS)",
      ],
      timeframe: "Week 02–03",
    },
    {
      step: "04",
      title: "Build",
      tagline: "Develop the product with clean, maintainable, production-ready engineering.",
      description:
        "We engineer the application end-to-end: type-safe frontend, resilient APIs, background worker queues, database migrations, and secure authentication.",
      deliverables: [
        "Modular TypeScript/React frontend",
        "High-throughput REST/GraphQL backend",
        "Role-based access & security controls",
        "Automated unit & integration test suite",
      ],
      timeframe: "Week 03–06",
    },
    {
      step: "05",
      title: "Launch",
      tagline: "Deploy, test, monitor, and prepare the system for real users.",
      description:
        "We conduct rigorous load testing, cross-browser audits, and automated security scans, then configure production cloud hosting with automated CI/CD.",
      deliverables: [
        "Automated CI/CD deployment pipeline",
        "Domain, SSL & DNS configuration",
        "Performance optimization (Core Web Vitals)",
        "Zero-downtime production cutover",
      ],
      timeframe: "Week 06–07",
    },
    {
      step: "06",
      title: "Improve",
      tagline: "Learn from usage and continuously improve the product.",
      description:
        "Our partnership doesn't end at deployment. We track real-world user metrics, collect behavioral feedback, patch vulnerabilities, and scale capabilities.",
      deliverables: [
        "Error logging & telemetry tracking",
        "Speed & query performance tuning",
        "Iterative feature development",
        "Scheduled backups & infrastructure scaling",
      ],
      timeframe: "Ongoing",
    },
  ];

  return (
    <section id="process" className="py-24 md:py-32 bg-[#FAFAF9] border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-[12px] font-semibold tracking-eyebrow uppercase mb-4">
            HOW WE WORK
          </div>
          <h2 className="font-brand text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight-custom text-[#0F2747] leading-tight mb-4">
            From idea to working solution.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            Every project follows a disciplined, transparent engineering methodology.
            No guessing, no missed deadlines, and no technical debt.
          </p>
        </div>

        {/* 6 Phases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {phases.map((phase, idx) => (
            <div
              key={phase.step}
              onClick={() => setActivePhase(idx)}
              className={`rounded-[12px] p-6 sm:p-7 border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                activePhase === idx
                  ? "bg-white border-[#2563EB] shadow-card ring-1 ring-[#2563EB]/20"
                  : "bg-white hover:bg-[#FFFFFF] border-[#E5E7EB] hover:border-[#CBD5E1] shadow-xs"
              }`}
            >
              <div>
                {/* Step badge & Timeframe */}
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`font-mono text-xs font-bold px-2.5 py-1 rounded ${
                      activePhase === idx
                        ? "bg-[#0F2747] text-white"
                        : "bg-[#F1F5F9] text-[#64748B]"
                    }`}
                  >
                    PHASE {phase.step}
                  </span>
                  <span className="font-mono text-xs text-[#94A3B8]">
                    {phase.timeframe}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-brand text-xl font-semibold text-[#0F2747] mb-2">
                  {phase.title}
                </h3>

                <p className="text-xs font-semibold text-[#2563EB] mb-3">
                  {phase.tagline}
                </p>

                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-5">
                  {phase.description}
                </p>

                {/* Deliverables Checklist */}
                <div className="pt-4 border-t border-[#F1F5F9]">
                  <span className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider block mb-2.5">
                    Phase Deliverables:
                  </span>
                  <ul className="space-y-2">
                    {phase.deliverables.map((item, dIdx) => (
                      <li
                        key={dIdx}
                        className="flex items-start gap-2 text-xs text-[#334155]"
                      >
                        <CheckCircleIcon
                          size={14}
                          className="text-[#2563EB] mt-0.5 shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-[#F1F5F9] flex items-center justify-between text-xs font-semibold text-[#0F2747]">
                <span>{activePhase === idx ? "Active Step" : "View Details"}</span>
                <ArrowRightIcon size={14} className="text-[#2563EB]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
