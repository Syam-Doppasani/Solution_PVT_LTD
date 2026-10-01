"use client";

import React from "react";
import { CheckCircleIcon } from "./Icons";

export default function WhoWeServe() {
  const tiers = [
    {
      title: "Startups & Founders",
      stage: "Idea to Traction",
      description:
        "Turning ambitious concepts into market-ready MVPs with rapid iteration and zero architectural bloat.",
      highlights: [
        "Rapid prototyping & MVP architecture",
        "Fast time-to-market (3–6 weeks)",
        "Scalable foundation ready for venture funding",
        "Clean, fully owned intellectual property",
      ],
    },
    {
      title: "Small Businesses",
      stage: "Eliminating Friction",
      description:
        "Replacing tedious spreadsheets, manual email steps, and paper forms with smooth digital systems.",
      highlights: [
        "Automated customer intake & invoicing",
        "Professional high-converting web presence",
        "Custom booking & appointment flows",
        "Cost-effective systems that pay for themselves",
      ],
    },
    {
      title: "Growing Companies",
      stage: "Scaling Operations",
      description:
        "Engineering custom tools and portals as team operations outgrow off-the-shelf software subscriptions.",
      highlights: [
        "Custom internal portals & CRM dashboards",
        "Multi-department data synchronization",
        "Role-based security & audit permissions",
        "High-performance databases & APIs",
      ],
    },
    {
      title: "Enterprises",
      stage: "Modernization & AI",
      description:
        "Developing specialized software modules, AI document pipelines, and high-security integrations.",
      highlights: [
        "Private on-prem or cloud AI integration",
        "Enterprise ERP & legacy database bridges",
        "Strict SOC2 / HIPAA compliance standards",
        "Dedicated engineering capacity & SLAs",
      ],
    },
  ];

  return (
    <section className="py-20 sm:py-24 md:py-32 bg-[#FFFFFF] border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200/80 shadow-xs text-neutral-800 text-[11.5px] font-semibold tracking-wider uppercase mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            WHO WE SERVE
          </div>
          <h2 className="font-brand text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#0A0A0C] leading-tight mb-4">
            Engineered for businesses at every stage.
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            Whether you are launching your first digital product or automating
            multi-million dollar company operations, we adapt our engineering to your exact phase.
          </p>
        </div>

        {/* Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((tier, idx) => (
            <div
              key={idx}
              className="bg-[#FAFAF9] rounded-2xl border border-black/5 p-6 sm:p-7 flex flex-col justify-between hover:bg-white hover:border-black/10 transition-all duration-200 shadow-xs hover:shadow-[0_16px_36px_-6px_rgba(0,0,0,0.08)] group"
            >
              <div>
                <span className="text-[11px] font-mono font-semibold uppercase text-amber-600 tracking-wider block mb-1">
                  {tier.stage}
                </span>
                <h3 className="font-brand text-xl font-bold text-[#0A0A0C] mb-3">
                  {tier.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-6">
                  {tier.description}
                </p>

                <div className="pt-4 border-t border-neutral-200/70">
                  <ul className="space-y-2.5">
                    {tier.highlights.map((h, hIdx) => (
                      <li
                        key={hIdx}
                        className="flex items-start gap-2 text-xs text-neutral-700"
                      >
                        <CheckCircleIcon
                          size={14}
                          className="text-emerald-600 mt-0.5 shrink-0"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
