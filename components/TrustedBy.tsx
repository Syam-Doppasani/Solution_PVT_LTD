"use client";

import React from "react";

interface CompanyLogo {
  name: string;
  category: string;
  svgIcon: React.ReactNode;
}

const COMPANIES: CompanyLogo[] = [
  {
    name: "NexusPay",
    category: "Global Fintech",
    svgIcon: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 0 0 18" fill="currentColor" fillOpacity="0.2" />
        <path d="M8 12h8" />
        <path d="M12 8v8" />
      </svg>
    ),
  },
  {
    name: "Synthetix AI",
    category: "Neural Workflows",
    svgIcon: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" fill="currentColor" fillOpacity="0.15" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    name: "Hyperion Cloud",
    category: "Infrastructure",
    svgIcon: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" fill="currentColor" fillOpacity="0.15" />
        <polyline points="13 13 15 11 17 13" />
        <line x1="15" y1="11" x2="15" y2="17" />
      </svg>
    ),
  },
  {
    name: "Chronos Health",
    category: "HealthTech Compliance",
    svgIcon: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" fill="currentColor" fillOpacity="0.15" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    name: "OmniFlow",
    category: "Workflow Automation",
    svgIcon: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="7" height="7" x="3" y="3" rx="1" fill="currentColor" fillOpacity="0.2" />
        <rect width="7" height="7" x="14" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="14" rx="1" fill="currentColor" fillOpacity="0.2" />
        <rect width="7" height="7" x="3" y="14" rx="1" />
      </svg>
    ),
  },
  {
    name: "Novastack",
    category: "Developer Platform",
    svgIcon: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.84Z" fill="currentColor" fillOpacity="0.15" />
        <path d="m22 12.5-8.58 3.91a2 2 0 0 1-1.66 0L2 12.5" />
        <path d="m22 17.5-8.58 3.91a2 2 0 0 1-1.66 0L2 17.5" />
      </svg>
    ),
  },
  {
    name: "Aether Dynamics",
    category: "Enterprise Systems",
    svgIcon: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" fill="currentColor" fillOpacity="0.25" />
        <circle cx="19" cy="5" r="2" />
        <circle cx="5" cy="19" r="2" />
        <path d="M10.4 13.6 6.4 17.6" />
        <path d="m17.6 6.4-4 4" />
      </svg>
    ),
  },
  {
    name: "Veloce Telemetry",
    category: "Dispatch Logistics",
    svgIcon: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" fill="currentColor" fillOpacity="0.15" />
      </svg>
    ),
  },
];

export default function TrustedBy() {
  // Duplicate array 3 times to ensure a completely seamless continuous infinite ticker
  const tickerLogos = [...COMPANIES, ...COMPANIES, ...COMPANIES];

  return (
    <section
      aria-label="Trusted by companies worldwide"
      className="relative w-full py-10 sm:py-14 bg-[#F5F3EF] border-y border-black/[0.06] overflow-hidden select-none font-ui"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Subtle Section Kicker */}
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-neutral-500 font-semibold flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
            <span>Trusted by Fast-Growing Companies & Modern Enterprises</span>
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
          </p>
        </div>

        {/* Continuous Infinite Logo Ticker with Left & Right Gradient Masks */}
        <div
          className="relative w-full overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
          }}
        >
          <div className="animate-logo-marquee flex items-center gap-12 sm:gap-16 py-2">
            {tickerLogos.map((company, index) => (
              <div
                key={`${company.name}-${index}`}
                className="group flex items-center gap-3 shrink-0 text-neutral-400 hover:text-[#0A0A0C] transition-all duration-300 cursor-default"
                title={`${company.name} — ${company.category}`}
              >
                <div className="text-neutral-400 group-hover:text-black transition-colors duration-300">
                  {company.svgIcon}
                </div>
                <div className="flex flex-col">
                  <span className="font-brand font-bold text-base sm:text-lg tracking-tight text-neutral-700 group-hover:text-[#0A0A0C] transition-colors duration-300 leading-none">
                    {company.name}
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-neutral-400 group-hover:text-neutral-600 transition-colors duration-300 mt-1">
                    {company.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
