"use client";

import React, { useState } from "react";

// ============================================================================
// VISUAL 01: REACH — Abstract Website & Conversion Architecture
// ============================================================================
function ReachVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <div
      className="relative w-full h-[200px] sm:h-[210px] rounded-[24px] bg-gradient-to-b from-[#F2F2EF] to-[#E8EAE4] p-3.5 flex flex-col justify-between overflow-hidden border border-black/[0.06] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] select-none"
      style={{ transform: isHovered ? "scale(1.03)" : "scale(1)" }}
    >
      {/* Background Architectural Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.25] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.07) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />

      {/* Layered Browser Top Chrome */}
      <div className="relative z-10 flex items-center justify-between pb-2 border-b border-black/[0.06]">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-neutral-300" />
          <span className="w-2 h-2 rounded-full bg-neutral-300" />
          <span className="w-2 h-2 rounded-full bg-neutral-300" />
        </div>
        <div className="px-2.5 py-0.5 rounded-full bg-white/85 backdrop-blur-md border border-black/[0.06] text-[10px] font-mono text-neutral-500 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          reach.titanlabs.io
        </div>
        <div className="w-4" />
      </div>

      {/* Layered Abstract Website Interface */}
      <div className="relative z-10 grid grid-cols-12 gap-2.5 my-auto items-center">
        {/* Wireframe Hero Panel */}
        <div className="col-span-7 bg-white/95 backdrop-blur-md rounded-xl p-3 border border-black/[0.05] shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
          <div className="w-16 h-2 rounded-full bg-[#0B0D10] mb-1.5" />
          <div className="w-24 h-1.5 rounded-full bg-neutral-300 mb-2.5" />
          <div className="h-8 w-full rounded-lg bg-neutral-100/90 flex items-center px-2.5 justify-between border border-black/[0.03]">
            <div className="w-12 h-1.5 rounded-full bg-neutral-400" />
            <div className="w-5 h-3.5 rounded-md bg-[#0B0D10] flex items-center justify-center">
              <span className="text-[8px] text-white">→</span>
            </div>
          </div>
        </div>

        {/* Live Conversion Uplift Glass Card */}
        <div className="col-span-5 flex flex-col gap-1.5">
          <div className="bg-white/95 backdrop-blur-md rounded-xl p-2.5 border border-black/[0.05] shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
            <span className="text-[9px] font-mono text-[#646A73] uppercase tracking-wider block">
              Conversion
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-[15px] font-brand font-bold text-[#0B0D10] leading-none">
                +142%
              </span>
              <span className="text-[10px] font-semibold text-emerald-600">▲</span>
            </div>
          </div>
          <div className="bg-white/75 backdrop-blur-xs rounded-lg px-2 py-1.5 border border-black/[0.04] flex items-center justify-between">
            <span className="text-[9px] font-mono text-neutral-500">Organic</span>
            <span className="text-[9px] font-mono text-[#1677FF] font-semibold">96.4%</span>
          </div>
        </div>
      </div>

      {/* Technical Data Trendline */}
      <div className="relative z-10 flex items-center justify-between pt-1.5 border-t border-black/[0.05]">
        <span className="text-[9.5px] font-mono text-neutral-400 uppercase tracking-widest">
          Acquisition System
        </span>
        <svg className="w-24 h-4" viewBox="0 0 96 16" fill="none">
          <path
            d="M 0,14 C 18,14 28,4 48,9 C 68,14 78,3 96,3"
            stroke="#1677FF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}

// ============================================================================
// VISUAL 02: BUILD — Abstract Mobile Product Interface
// ============================================================================
function BuildVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <div
      className="relative w-full h-[200px] sm:h-[210px] rounded-[24px] bg-gradient-to-b from-[#F2F2EF] to-[#E8EAE4] p-3.5 flex items-center justify-center overflow-hidden border border-black/[0.06] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] select-none"
      style={{ transform: isHovered ? "scale(1.03)" : "scale(1)" }}
    >
      {/* Background Radial Dots */}
      <div
        className="absolute inset-0 opacity-[0.3] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(0,0,0,0.08) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      />

      {/* Abstract Mobile Phone Silhouette */}
      <div className="relative z-10 w-[156px] h-[172px] rounded-[24px] bg-white border border-black/[0.1] shadow-[0_10px_28px_-6px_rgba(0,0,0,0.08)] p-2.5 flex flex-col justify-between overflow-hidden">
        {/* Top Speaker / Dynamic Notch */}
        <div className="flex justify-center">
          <div className="w-12 h-1.5 rounded-full bg-neutral-900" />
        </div>

        {/* Dark Interface Dashboard Detail with #1677FF soft blue accent */}
        <div className="bg-[#0B0D10] text-white rounded-xl p-2.5 shadow-xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[8.5px] font-mono text-neutral-400 tracking-wider">
              SYS-CORE
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#1677FF]" />
          </div>
          <div className="text-[12px] font-brand font-bold text-white leading-none mb-1.5">
            99.98% UPTIME
          </div>
          <div className="w-full h-1 bg-neutral-800 rounded-full overflow-hidden">
            <div className="w-[84%] h-full bg-[#1677FF]" />
          </div>
        </div>

        {/* 2-Tile Product Workflow Grid */}
        <div className="grid grid-cols-2 gap-1.5">
          <div className="bg-neutral-100/90 rounded-lg p-1.5 border border-black/[0.03]">
            <div className="w-3 h-3 rounded bg-neutral-300 mb-1" />
            <div className="w-9 h-1 rounded bg-neutral-400" />
          </div>
          <div className="bg-neutral-100/90 rounded-lg p-1.5 border border-black/[0.03]">
            <div className="w-3 h-3 rounded bg-[#1677FF]/40 mb-1" />
            <div className="w-7 h-1 rounded bg-neutral-400" />
          </div>
        </div>

        {/* Bottom Tab Bar */}
        <div className="flex items-center justify-around pt-1 border-t border-neutral-100">
          <div className="w-2.5 h-2.5 rounded-full bg-[#0B0D10]" />
          <div className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
          <div className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
        </div>
      </div>

      {/* Floating System Badge for 3D Product Feel */}
      <div className="absolute right-3.5 bottom-3.5 z-20 px-2.5 py-1 bg-white/95 backdrop-blur-md rounded-lg border border-black/[0.08] shadow-[0_4px_16px_rgba(0,0,0,0.06)] flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-[#1677FF] animate-pulse" />
        <span className="text-[9.5px] font-mono font-medium text-neutral-700">
          SaaS & Mobile
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// VISUAL 03: AUTOMATE — Workflow Visualization in Circular Glass Environment
// ============================================================================
function AutomateVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <div
      className="relative w-full h-[200px] sm:h-[210px] rounded-[24px] bg-gradient-to-b from-[#F2F2EF] to-[#E8EAE4] p-3.5 flex items-center justify-center overflow-hidden border border-black/[0.06] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] select-none"
      style={{ transform: isHovered ? "scale(1.03)" : "scale(1)" }}
    >
      {/* Circular Glass Environment Halo */}
      <div className="absolute w-[180px] h-[180px] rounded-full bg-white/60 border border-black/[0.05] shadow-[inset_0_2px_10px_rgba(255,255,255,0.9)] pointer-events-none" />

      {/* Workflow Pipeline: Trigger -> Process -> AI Agent -> Complete */}
      <div className="relative z-10 flex flex-col items-center gap-1.5 w-full max-w-[220px]">
        {/* Node 1: Trigger */}
        <div className="w-full flex items-center justify-between px-3 py-1 rounded-lg bg-white/95 border border-black/[0.06] shadow-2xs">
          <div className="flex items-center gap-2">
            <span className="text-[10px]">⚡</span>
            <span className="text-[10px] font-mono font-medium text-neutral-800">
              Trigger
            </span>
          </div>
          <span className="text-[9px] font-mono text-neutral-400">Event / Webhook</span>
        </div>

        {/* Technical Vector Connector */}
        <div className="w-[1px] h-2.5 bg-neutral-300 relative">
          <span className="absolute -top-0.5 -left-[1.5px] w-1 h-1 rounded-full bg-neutral-500 animate-ping" />
        </div>

        {/* Node 2: Process */}
        <div className="w-full flex items-center justify-between px-3 py-1 rounded-lg bg-white/95 border border-black/[0.06] shadow-2xs">
          <div className="flex items-center gap-2">
            <span className="text-[10px]">⚙️</span>
            <span className="text-[10px] font-mono font-medium text-neutral-800">
              Process
            </span>
          </div>
          <span className="text-[9px] font-mono text-neutral-400">Logic & Rules</span>
        </div>

        {/* Connector */}
        <div className="w-[1px] h-2.5 bg-neutral-300" />

        {/* Node 3: AI Agent (Warm Amber #F2A65A Accent) */}
        <div className="w-full flex items-center justify-between px-3 py-1 rounded-lg bg-gradient-to-r from-amber-50 to-orange-50/90 border border-amber-300/80 shadow-[0_2px_12px_rgba(242,166,90,0.18)]">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F2A65A] animate-pulse" />
            <span className="text-[10.5px] font-mono font-semibold text-amber-950">
              AI Agent
            </span>
          </div>
          <span className="text-[9px] font-mono text-amber-700 font-medium">
            Autonomous
          </span>
        </div>

        {/* Connector */}
        <div className="w-[1px] h-2.5 bg-neutral-300" />

        {/* Node 4: Complete */}
        <div className="w-full flex items-center justify-between px-3 py-1 rounded-lg bg-white/95 border border-black/[0.06] shadow-2xs">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-[10px] font-mono font-medium text-neutral-800">
              Complete
            </span>
          </div>
          <span className="text-[9px] font-mono text-emerald-600 font-semibold">
            Dispatched
          </span>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// VISUAL 04: CONNECT — Integration Hub (Radial Multi-System Nodes)
// ============================================================================
function ConnectVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <div
      className="relative w-full h-[200px] sm:h-[210px] rounded-[24px] bg-gradient-to-b from-[#F2F2EF] to-[#E8EAE4] p-3.5 flex items-center justify-center overflow-hidden border border-black/[0.06] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] select-none"
      style={{ transform: isHovered ? "scale(1.03)" : "scale(1)" }}
    >
      {/* SVG Radial System Vectors connecting 5 applications */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 260 200"
      >
        {/* Orbital Ring */}
        <circle
          cx="130"
          cy="100"
          r="62"
          fill="none"
          stroke="rgba(0,0,0,0.08)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        {/* Radial Connection Vectors */}
        <line x1="130" y1="100" x2="130" y2="38" stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
        <line x1="130" y1="100" x2="188" y2="58" stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
        <line x1="130" y1="100" x2="166" y2="152" stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
        <line x1="130" y1="100" x2="94" y2="152" stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
        <line x1="130" y1="100" x2="72" y2="58" stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
      </svg>

      {/* Satellite Node 1: CRM (Top) */}
      <div className="absolute top-[26px] left-[50%] -translate-x-1/2 px-2.5 py-0.5 rounded-md bg-white border border-black/[0.08] shadow-2xs text-[9px] font-mono text-neutral-700 font-medium">
        CRM
      </div>

      {/* Satellite Node 2: DB (Top-Right) */}
      <div className="absolute top-[48px] right-[24px] px-2.5 py-0.5 rounded-md bg-white border border-black/[0.08] shadow-2xs text-[9px] font-mono text-neutral-700 font-medium">
        DB
      </div>

      {/* Satellite Node 3: PAYMENTS (Bottom-Right) */}
      <div className="absolute bottom-[30px] right-[40px] px-2.5 py-0.5 rounded-md bg-white border border-black/[0.08] shadow-2xs text-[9px] font-mono text-neutral-700 font-medium">
        PAYMENTS
      </div>

      {/* Satellite Node 4: FILES (Bottom-Left) */}
      <div className="absolute bottom-[30px] left-[40px] px-2.5 py-0.5 rounded-md bg-white border border-black/[0.08] shadow-2xs text-[9px] font-mono text-neutral-700 font-medium">
        FILES
      </div>

      {/* Satellite Node 5: ANALYTICS (Top-Left) */}
      <div className="absolute top-[48px] left-[24px] px-2.5 py-0.5 rounded-md bg-white border border-black/[0.08] shadow-2xs text-[9px] font-mono text-neutral-700 font-medium">
        ANALYTICS
      </div>

      {/* Center Synchronization Hub: LINK / CONNECTION */}
      <div className="relative z-10 w-18 h-18 rounded-full bg-white border border-neutral-300 shadow-[0_6px_20px_rgba(0,0,0,0.06)] flex flex-col items-center justify-center p-1">
        <span className="w-1.5 h-1.5 rounded-full bg-[#1677FF] animate-ping mb-0.5" />
        <span className="text-[9px] font-mono font-bold tracking-wider text-[#0B0D10]">
          SYNC
        </span>
        <span className="text-[7.5px] font-mono text-neutral-400">HUB</span>
      </div>
    </div>
  );
}

// ============================================================================
// VISUAL 05: EXPERIMENT — Minimal Abstract 3D-Style Cube / System Object
// ============================================================================
function ExperimentVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <div
      className="relative w-full h-[200px] sm:h-[210px] rounded-[24px] bg-gradient-to-b from-[#F2F2EF] to-[#E8EAE4] p-4 flex items-center justify-between overflow-hidden border border-black/[0.06] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] select-none"
      style={{ transform: isHovered ? "scale(1.03)" : "scale(1)" }}
    >
      {/* Background Isometric Grid */}
      <div
        className="absolute inset-0 opacity-[0.25] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(60deg, rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(-60deg, rgba(0,0,0,0.06) 1px, transparent 1px)",
          backgroundSize: "20px 34.64px",
        }}
      />

      {/* Left Technical Meta Telemetry */}
      <div className="relative z-10 flex flex-col gap-2 max-w-[150px]">
        <div className="px-2 py-0.5 rounded bg-black/[0.04] text-[9px] font-mono text-neutral-600 tracking-wider w-fit">
          [SYS-EXP.05]
        </div>
        <div className="text-[11px] font-mono text-neutral-700">
          state: <span className="text-[#0B0D10] font-semibold">compiled</span>
        </div>
        <div className="text-[10px] font-mono text-neutral-500 leading-tight">
          unknown &rarr; engineered &rarr; working
        </div>
      </div>

      {/* Monochromatic Technical Wireframe Cube (Isometric Projection) */}
      <div className="relative z-10 w-32 h-32 flex items-center justify-center">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
        >
          {/* Top Diamond Facet */}
          <polygon
            points="50,18 84,36 50,54 16,36"
            fill="rgba(255,255,255,0.88)"
            stroke="#0B0D10"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Left Facet */}
          <polygon
            points="16,36 50,54 50,88 16,70"
            fill="rgba(240,240,238,0.7)"
            stroke="#0B0D10"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Right Facet */}
          <polygon
            points="50,54 84,36 84,70 50,88"
            fill="rgba(224,226,220,0.6)"
            stroke="#0B0D10"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Central System Coordinate Nucleus */}
          <circle cx="50" cy="54" r="3.5" fill="#1677FF" />
          <circle cx="50" cy="18" r="2" fill="#0B0D10" />
          <circle cx="84" cy="36" r="2" fill="#0B0D10" />
          <circle cx="16" cy="36" r="2" fill="#0B0D10" />
          <circle cx="50" cy="88" r="2" fill="#0B0D10" />
        </svg>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN SERVICES SECTION COMPONENT
// ============================================================================
export default function ServicesSection() {
  const [activeService, setActiveService] = useState<string | null>(null);

  // Dynamic central aura glow responding to hovered service
  const getCentralGlow = () => {
    switch (activeService) {
      case "reach":
      case "build":
      case "connect":
        return "bg-blue-500/20";
      case "automate":
        return "bg-[#F2A65A]/25";
      case "experiment":
        return "bg-gradient-to-r from-blue-500/15 via-amber-500/15 to-blue-500/15";
      default:
        return "bg-neutral-400/10";
    }
  };

  const getStatusColor = () => {
    switch (activeService) {
      case "automate":
        return "bg-[#F2A65A]";
      case "experiment":
        return "bg-[#0B0D10]";
      default:
        return "bg-[#1677FF]";
    }
  };

  return (
    <section
      id="services"
      className="relative w-full bg-[#F8F8F6] text-[#0B0D10] py-24 sm:py-28 md:py-32 overflow-hidden selection:bg-neutral-900 selection:text-white border-b border-black/[0.05]"
    >
      <div className="relative max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
        {/* ================================================================= */}
        {/* 1. SECTION INTRODUCTION                                           */}
        {/* ================================================================= */}
        <div className="mb-16 sm:mb-20">
          {/* Eyebrow */}
          <div className="flex items-center gap-2.5 text-[11px] sm:text-[12px] font-medium tracking-[0.18em] uppercase text-[#646A73] mb-6">
            <span className="w-2 h-2 rounded-full border border-neutral-500 bg-transparent inline-block" />
            <span>OUR SERVICES</span>
          </div>

          {/* Main Heading & Intro Description */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
            <h2 className="font-brand text-[44px] sm:text-[56px] lg:text-[72px] xl:text-[80px] font-[700] tracking-[-0.055em] leading-[0.98] text-[#0B0D10] max-w-3xl">
              <span>Complete digital</span>
              <br />
              <span>engineering </span>
              <span className="text-[#646A73]">for your business.</span>
            </h2>

            {/* Vertical Divider (Desktop) */}
            <div className="hidden lg:block h-[90px] w-[1px] bg-black/12 shrink-0 self-center" />

            {/* Intro Description */}
            <p className="text-[16px] sm:text-[17px] lg:text-[18px] text-[#646A73] leading-[1.5] max-w-[420px] font-normal">
              From customer acquisition to internal operations, we design and
              engineer connected digital systems that help your business grow,
              operate efficiently and solve real problems.
            </p>
          </div>
        </div>

        {/* ================================================================= */}
        {/* 2. MOBILE CENTRAL VISUAL (Positioned after intro on small screens) */}
        {/* ================================================================= */}
        <div className="lg:hidden mb-12 flex justify-center">
          <div className="business-core relative flex flex-col items-center justify-center p-6 sm:p-8">
            <div className="absolute inset-0 rounded-full border border-black/[0.06]" />
            <div className="absolute inset-2 rounded-full border border-dashed border-black/[0.08]" />
            <div
              className={`core-glow absolute inset-4 rounded-full blur-[24px] transition-all duration-700 pointer-events-none ${getCentralGlow()}`}
            />
            <div className="core-sphere relative w-44 h-44 sm:w-48 sm:h-48 rounded-full bg-gradient-to-b from-white/95 via-white/85 to-neutral-100/80 backdrop-blur-xl border border-white/80 shadow-[0_8px_32px_rgba(0,0,0,0.06),inset_0_2px_4px_rgba(255,255,255,0.9)] flex flex-col items-center justify-center">
              <div className="flex flex-col items-center justify-center text-center select-none">
                <span className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.04em] text-[#0B0D10] leading-[1.05]">
                  Your
                </span>
                <span className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.04em] text-[#0B0D10] leading-[1.05]">
                  Business
                </span>
                <span className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.04em] text-[#646A73] leading-[1.05]">
                  Growth
                </span>
              </div>
              <div className="mt-2.5 flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${getStatusColor()}`} />
                <span className="text-[9px] font-mono uppercase tracking-[0.16em] text-neutral-400">
                  Ecosystem
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* 3. MAIN CONNECTED SERVICES COMPOSITION (Desktop & Responsive)      */}
        {/* ================================================================= */}
        <div className="relative">
          {/* Subtle Underlying SVG Technical Connection Lines (Desktop lg+) */}
          <svg
            className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none -z-0"
            viewBox="0 0 1200 860"
            preserveAspectRatio="none"
          >
            <defs>
              <filter id="glow-line" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Path 1: Center to Reach (Top-Left) */}
            <path
              d="M 600,320 C 500,260 380,180 280,150"
              fill="none"
              stroke={activeService === "reach" ? "#1677FF" : "rgba(0,0,0,0.08)"}
              strokeWidth={activeService === "reach" ? 1.75 : 1}
              strokeDasharray={activeService === "reach" ? "none" : "4 4"}
              className="transition-all duration-500"
              filter={activeService === "reach" ? "url(#glow-line)" : undefined}
            />
            <circle
              cx="280"
              cy="150"
              r="3.5"
              fill="white"
              stroke={activeService === "reach" ? "#1677FF" : "rgba(0,0,0,0.2)"}
              strokeWidth="1.5"
            />

            {/* Path 2: Center to Build (Top-Right) */}
            <path
              d="M 600,320 C 700,260 820,180 920,150"
              fill="none"
              stroke={activeService === "build" ? "#1677FF" : "rgba(0,0,0,0.08)"}
              strokeWidth={activeService === "build" ? 1.75 : 1}
              strokeDasharray={activeService === "build" ? "none" : "4 4"}
              className="transition-all duration-500"
              filter={activeService === "build" ? "url(#glow-line)" : undefined}
            />
            <circle
              cx="920"
              cy="150"
              r="3.5"
              fill="white"
              stroke={activeService === "build" ? "#1677FF" : "rgba(0,0,0,0.2)"}
              strokeWidth="1.5"
            />

            {/* Path 3: Center to Automate (Middle-Left) */}
            <path
              d="M 600,380 C 490,400 370,440 280,480"
              fill="none"
              stroke={activeService === "automate" ? "#F2A65A" : "rgba(0,0,0,0.08)"}
              strokeWidth={activeService === "automate" ? 1.75 : 1}
              strokeDasharray={activeService === "automate" ? "none" : "4 4"}
              className="transition-all duration-500"
              filter={activeService === "automate" ? "url(#glow-line)" : undefined}
            />
            <circle
              cx="280"
              cy="480"
              r="3.5"
              fill="white"
              stroke={activeService === "automate" ? "#F2A65A" : "rgba(0,0,0,0.2)"}
              strokeWidth="1.5"
            />

            {/* Path 4: Center to Connect (Middle-Right) */}
            <path
              d="M 600,380 C 710,400 830,440 920,480"
              fill="none"
              stroke={activeService === "connect" ? "#1677FF" : "rgba(0,0,0,0.08)"}
              strokeWidth={activeService === "connect" ? 1.75 : 1}
              strokeDasharray={activeService === "connect" ? "none" : "4 4"}
              className="transition-all duration-500"
              filter={activeService === "connect" ? "url(#glow-line)" : undefined}
            />
            <circle
              cx="920"
              cy="480"
              r="3.5"
              fill="white"
              stroke={activeService === "connect" ? "#1677FF" : "rgba(0,0,0,0.2)"}
              strokeWidth="1.5"
            />

            {/* Path 5: Center to Experiment (Bottom-Center) */}
            <path
              d="M 600,430 L 600,640"
              fill="none"
              stroke={activeService === "experiment" ? "#0B0D10" : "rgba(0,0,0,0.08)"}
              strokeWidth={activeService === "experiment" ? 1.75 : 1}
              strokeDasharray={activeService === "experiment" ? "none" : "4 4"}
              className="transition-all duration-500"
            />
            <circle
              cx="600"
              cy="640"
              r="3.5"
              fill="white"
              stroke={activeService === "experiment" ? "#0B0D10" : "rgba(0,0,0,0.2)"}
              strokeWidth="1.5"
            />
          </svg>

          {/* Desktop 3-Column Ecosystem Layout */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* === LEFT COLUMN: 01 REACH & 03 AUTOMATE === */}
            <div className="lg:col-span-4 flex flex-col gap-6 lg:gap-8">
              {/* SERVICE 01 — REACH */}
              <article
                tabIndex={0}
                onMouseEnter={() => setActiveService("reach")}
                onMouseLeave={() => setActiveService(null)}
                onFocus={() => setActiveService("reach")}
                onBlur={() => setActiveService(null)}
                className="group relative bg-white rounded-[32px] border border-black/[0.08] p-7 sm:p-9 flex flex-col justify-between transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_16px_36px_-6px_rgba(0,0,0,0.06)] hover:border-black/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 cursor-pointer"
              >
                <div>
                  {/* Eyebrow / Label */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-700 font-semibold">
                      REACH
                    </span>
                    <span className="font-mono text-[12px] font-semibold text-neutral-400">
                      01
                    </span>
                  </div>

                  {/* Headline */}
                  <h3 className="font-brand text-[24px] sm:text-[27px] font-[700] tracking-[-0.04em] text-[#0B0D10] leading-[1.15] mb-3">
                    Turn attention into business.
                  </h3>

                  {/* Description */}
                  <p className="text-[14px] sm:text-[15px] text-[#646A73] leading-[1.55] mb-6">
                    Websites, landing pages and digital experiences designed to
                    attract the right people and turn interest into action.
                  </p>

                  {/* Visual Interface */}
                  <div className="mb-6">
                    <ReachVisual isHovered={activeService === "reach"} />
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {["Websites", "E-commerce", "Landing Pages", "SEO"].map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-mono bg-neutral-100/90 text-neutral-600 border border-neutral-200/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-4 border-t border-black/[0.05]">
                  <a
                    href="#inquiry"
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0B0D10] hover:text-[#1677FF] transition-colors"
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-1 inline-block">
                      &rarr;
                    </span>
                    <span>Learn more</span>
                  </a>
                </div>
              </article>

              {/* SERVICE 03 — AUTOMATE */}
              <article
                tabIndex={0}
                onMouseEnter={() => setActiveService("automate")}
                onMouseLeave={() => setActiveService(null)}
                onFocus={() => setActiveService("automate")}
                onBlur={() => setActiveService(null)}
                className="group relative bg-white rounded-[32px] border border-black/[0.08] p-7 sm:p-9 flex flex-col justify-between transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_16px_36px_-6px_rgba(0,0,0,0.06)] hover:border-black/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 cursor-pointer"
              >
                <div>
                  {/* Eyebrow / Label */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-700 font-semibold">
                      AUTOMATE
                    </span>
                    <span className="font-mono text-[12px] font-semibold text-neutral-400">
                      03
                    </span>
                  </div>

                  {/* Headline */}
                  <h3 className="font-brand text-[24px] sm:text-[27px] font-[700] tracking-[-0.04em] text-[#0B0D10] leading-[1.15] mb-3">
                    Remove the work nobody should be doing.
                  </h3>

                  {/* Description */}
                  <p className="text-[14px] sm:text-[15px] text-[#646A73] leading-[1.55] mb-6">
                    We identify repetitive workflows and replace unnecessary
                    manual steps with reliable automation and AI.
                  </p>

                  {/* Visual Interface */}
                  <div className="mb-6">
                    <AutomateVisual isHovered={activeService === "automate"} />
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {["AI", "Workflow Automation", "AI Agents", "Internal Tools"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-mono bg-neutral-100/90 text-neutral-600 border border-neutral-200/60"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-4 border-t border-black/[0.05]">
                  <a
                    href="#inquiry"
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0B0D10] hover:text-[#F2A65A] transition-colors"
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-1 inline-block">
                      &rarr;
                    </span>
                    <span>Learn more</span>
                  </a>
                </div>
              </article>
            </div>

            {/* === CENTER COLUMN: THE BUSINESS CORE VISUAL (Desktop Anchor) === */}
            <div className="hidden lg:flex lg:col-span-4 flex-col items-center justify-center self-center py-6">
              <div className="business-core relative flex flex-col items-center justify-center p-8 sm:p-10">
                {/* Outer orbital rings */}
                <div className="core-ring core-ring-1 absolute inset-0 rounded-full border border-black/[0.07] animate-[spin_50s_linear_infinite]" />
                <div className="core-ring core-ring-2 absolute inset-3 rounded-full border border-dashed border-black/[0.09]" />

                {/* Dynamic Aura Glow responding to hovered service */}
                <div
                  className={`core-glow absolute inset-6 rounded-full blur-[32px] transition-all duration-700 pointer-events-none ${getCentralGlow()}`}
                />

                {/* Orbit Tag Top */}
                <div className="absolute -top-3 px-3 py-1 bg-white/95 backdrop-blur-md rounded-full border border-black/[0.08] shadow-2xs text-[9.5px] font-mono tracking-widest text-neutral-500 uppercase">
                  SYSTEM CORE
                </div>

                {/* Main Frosted Glass Sphere */}
                <div className="core-sphere relative w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-gradient-to-b from-white/95 via-white/80 to-neutral-100/70 backdrop-blur-xl border border-white/80 shadow-[0_12px_40px_-8px_rgba(0,0,0,0.08),inset_0_2px_4px_rgba(255,255,255,0.9),inset_0_-2px_6px_rgba(0,0,0,0.03)] flex flex-col items-center justify-center transition-all duration-500">
                  <div className="flex flex-col items-center justify-center text-center select-none">
                    <span className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.04em] text-[#0B0D10] leading-[1.05]">
                      Your
                    </span>
                    <span className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.04em] text-[#0B0D10] leading-[1.05]">
                      Business
                    </span>
                    <span className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.04em] text-[#646A73] leading-[1.05]">
                      Growth
                    </span>
                  </div>

                  {/* Micro connection pulse indicator */}
                  <div className="mt-2.5 flex items-center gap-1.5">
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${getStatusColor()}`}
                    />
                    <span className="text-[9.5px] font-mono uppercase tracking-[0.16em] text-neutral-400">
                      Connected
                    </span>
                  </div>
                </div>

                {/* Orbit Tag Bottom */}
                <div className="absolute -bottom-3 px-3 py-1 bg-white/95 backdrop-blur-md rounded-full border border-black/[0.08] shadow-2xs text-[9.5px] font-mono tracking-widest text-neutral-500 uppercase">
                  ACTIVE HUB
                </div>
              </div>
            </div>

            {/* === RIGHT COLUMN: 02 BUILD & 04 CONNECT === */}
            <div className="lg:col-span-4 flex flex-col gap-6 lg:gap-8">
              {/* SERVICE 02 — BUILD */}
              <article
                tabIndex={0}
                onMouseEnter={() => setActiveService("build")}
                onMouseLeave={() => setActiveService(null)}
                onFocus={() => setActiveService("build")}
                onBlur={() => setActiveService(null)}
                className="group relative bg-white rounded-[32px] border border-black/[0.08] p-7 sm:p-9 flex flex-col justify-between transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_16px_36px_-6px_rgba(0,0,0,0.06)] hover:border-black/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 cursor-pointer"
              >
                <div>
                  {/* Eyebrow / Label */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-700 font-semibold">
                      BUILD
                    </span>
                    <span className="font-mono text-[12px] font-semibold text-neutral-400">
                      02
                    </span>
                  </div>

                  {/* Headline */}
                  <h3 className="font-brand text-[24px] sm:text-[27px] font-[700] tracking-[-0.04em] text-[#0B0D10] leading-[1.15] mb-3">
                    Turn ideas into working products.
                  </h3>

                  {/* Description */}
                  <p className="text-[14px] sm:text-[15px] text-[#646A73] leading-[1.55] mb-6">
                    Web and mobile products engineered around your customers,
                    your workflows and your business model.
                  </p>

                  {/* Visual Interface */}
                  <div className="mb-6">
                    <BuildVisual isHovered={activeService === "build"} />
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {["Web Apps", "Mobile Apps", "SaaS", "Portals"].map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-mono bg-neutral-100/90 text-neutral-600 border border-neutral-200/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-4 border-t border-black/[0.05]">
                  <a
                    href="#inquiry"
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0B0D10] hover:text-[#1677FF] transition-colors"
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-1 inline-block">
                      &rarr;
                    </span>
                    <span>Learn more</span>
                  </a>
                </div>
              </article>

              {/* SERVICE 04 — CONNECT */}
              <article
                tabIndex={0}
                onMouseEnter={() => setActiveService("connect")}
                onMouseLeave={() => setActiveService(null)}
                onFocus={() => setActiveService("connect")}
                onBlur={() => setActiveService(null)}
                className="group relative bg-white rounded-[32px] border border-black/[0.08] p-7 sm:p-9 flex flex-col justify-between transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_16px_36px_-6px_rgba(0,0,0,0.06)] hover:border-black/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 cursor-pointer"
              >
                <div>
                  {/* Eyebrow / Label */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-700 font-semibold">
                      CONNECT
                    </span>
                    <span className="font-mono text-[12px] font-semibold text-neutral-400">
                      04
                    </span>
                  </div>

                  {/* Headline */}
                  <h3 className="font-brand text-[24px] sm:text-[27px] font-[700] tracking-[-0.04em] text-[#0B0D10] leading-[1.15] mb-3">
                    Make your systems work together.
                  </h3>

                  {/* Description */}
                  <p className="text-[14px] sm:text-[15px] text-[#646A73] leading-[1.55] mb-6">
                    Connect the tools your business already uses so information
                    moves automatically instead of through people.
                  </p>

                  {/* Visual Interface */}
                  <div className="mb-6">
                    <ConnectVisual isHovered={activeService === "connect"} />
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {["APIs", "Integrations", "Databases", "CRM"].map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-mono bg-neutral-100/90 text-neutral-600 border border-neutral-200/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-4 border-t border-black/[0.05]">
                  <a
                    href="#inquiry"
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0B0D10] hover:text-[#1677FF] transition-colors"
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-1 inline-block">
                      &rarr;
                    </span>
                    <span>Learn more</span>
                  </a>
                </div>
              </article>
            </div>
          </div>

          {/* === BOTTOM ANCHOR: 05 EXPERIMENT (Visually Distinct & Centered) === */}
          <div className="mt-8 lg:mt-10 max-w-4xl mx-auto w-full">
            <article
              tabIndex={0}
              onMouseEnter={() => setActiveService("experiment")}
              onMouseLeave={() => setActiveService(null)}
              onFocus={() => setActiveService("experiment")}
              onBlur={() => setActiveService(null)}
              className="group relative bg-white rounded-[32px] border border-black/[0.08] p-8 sm:p-10 transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_20px_48px_-8px_rgba(0,0,0,0.08)] hover:border-black/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 cursor-pointer overflow-hidden"
            >
              {/* Subtle Technical Asymmetric Background Tint */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-neutral-100/60 to-transparent rounded-bl-full pointer-events-none" />

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                {/* Content Left Column */}
                <div className="md:col-span-7 flex flex-col justify-between">
                  <div>
                    {/* Eyebrow / Label */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0B0D10]" />
                        <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-800 font-semibold">
                          EXPERIMENT
                        </span>
                      </div>
                      <span className="font-mono text-[12px] font-semibold text-neutral-400">
                        05
                      </span>
                    </div>

                    {/* Headline */}
                    <h3 className="font-brand text-[28px] sm:text-[34px] font-[700] tracking-[-0.045em] text-[#0B0D10] leading-[1.12] mb-3">
                      Build what doesn&apos;t exist yet.
                    </h3>

                    {/* Description */}
                    <p className="text-[14.5px] sm:text-[15.5px] text-[#646A73] leading-[1.6] mb-6">
                      For unusual requirements that don&apos;t fit off-the-shelf
                      software, we design and engineer custom digital systems.
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {[
                        "Browser Extensions",
                        "Computer Vision",
                        "Custom Software",
                        "Experimental Products",
                      ].map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-mono bg-neutral-100/90 text-neutral-600 border border-neutral-200/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="pt-4 border-t border-black/[0.05]">
                    <a
                      href="#inquiry"
                      className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0B0D10] hover:text-black transition-colors"
                    >
                      <span className="transition-transform duration-300 group-hover:translate-x-1 inline-block">
                        &rarr;
                      </span>
                      <span>Learn more</span>
                    </a>
                  </div>
                </div>

                {/* Visual Right Column (Monochromatic Technical Wireframe Cube) */}
                <div className="md:col-span-5">
                  <ExperimentVisual isHovered={activeService === "experiment"} />
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
