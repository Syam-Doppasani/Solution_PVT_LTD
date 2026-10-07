"use client";

import React from "react";
import {
  Code2,
  Cpu,
  TrendingUp,
  Layers,
  Sparkles,
  CheckCircle2,
  Zap,
  Globe,
  Database,
  Smartphone,
  Monitor,
} from "lucide-react";

interface ArtifactProps {
  isHovered: boolean;
}

/**
 * 01. Software Development Artifact:
 * A sleek dark glass code editor with syntax highlighting & edge deployment tag.
 */
export function SoftwareDevArtifact({ isHovered }: ArtifactProps) {
  return (
    <div
      className={`relative w-full h-[152px] rounded-xl bg-[#0B0F17] border border-white/10 p-3 flex flex-col justify-between overflow-hidden shadow-inner transition-all duration-300 ${
        isHovered ? "border-sky-500/40 shadow-[0_0_24px_-4px_rgba(14,165,233,0.2)]" : ""
      }`}
    >
      {/* Subtle ambient corner light */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Window Title Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-red-500/80" />
          <span className="w-2 h-2 rounded-full bg-amber-500/80" />
          <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
          <span className="ml-1.5 font-mono text-[10px] text-neutral-400">service.ts</span>
        </div>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-mono text-[9px] font-medium border border-emerald-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Edge · 12ms
        </span>
      </div>

      {/* Code Snippet */}
      <div className="space-y-1 font-mono text-[10.5px] leading-tight select-none pt-1">
        <div className="text-neutral-400">
          <span className="text-purple-400">const</span>{" "}
          <span className="text-sky-300">platform</span> ={" "}
          <span className="text-amber-300">createApp</span>();
        </div>
        <div className="text-neutral-400">
          <span className="text-purple-400">await</span>{" "}
          <span className="text-sky-300">platform</span>.
          <span className="text-blue-400">deploy</span>(&#123;{" "}
          <span className="text-orange-300">scale</span>:{" "}
          <span className="text-emerald-400">&quot;global&quot;</span> &#125;);
        </div>
        <div className="text-neutral-500 text-[9.5px]">
          <span className="text-emerald-500/90">// ✓ Web &amp; Mobile sync active</span>
        </div>
      </div>

      {/* Bottom Status Ribbon */}
      <div className="flex items-center justify-between pt-2 border-t border-white/5 font-mono text-[9.5px] text-neutral-400">
        <div className="flex items-center gap-1.5 text-neutral-300">
          <Code2 className="w-3 h-3 text-sky-400" />
          <span>TypeScript 5.0</span>
        </div>
        <span className="text-sky-400 font-medium">99.99% Uptime</span>
      </div>
    </div>
  );
}

/**
 * 02. AI & Automation Artifact:
 * A visual node pipeline showing Input -> LLM Agent -> Autonomous Action.
 */
export function AiAutomationArtifact({ isHovered }: ArtifactProps) {
  return (
    <div
      className={`relative w-full h-[152px] rounded-xl bg-[#0D0F1C] border border-white/10 p-3 flex flex-col justify-between overflow-hidden shadow-inner transition-all duration-300 ${
        isHovered ? "border-indigo-500/40 shadow-[0_0_24px_-4px_rgba(99,102,241,0.22)]" : ""
      }`}
    >
      {/* Ambient neural glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-20 bg-indigo-500/15 rounded-full blur-2xl pointer-events-none" />

      {/* Pipeline Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-1.5 font-ui text-[10.5px] font-semibold text-neutral-300">
          <Sparkles className="w-3 h-3 text-indigo-400" />
          <span>Agent Pipeline</span>
        </div>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-ui text-[9px] font-medium border border-indigo-500/30">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping" />
          Active Agent
        </span>
      </div>

      {/* Interactive 3-Node Workflow */}
      <div className="flex items-center justify-between gap-1.5 my-auto px-1">
        {/* Node 1: Input */}
        <div className="flex flex-col items-center gap-1">
          <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 shadow-xs">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <span className="font-ui text-[9px] text-neutral-400">Trigger</span>
        </div>

        {/* Energy Connector 1 */}
        <div className="flex-1 h-[2px] bg-gradient-to-r from-amber-400/40 via-indigo-400 to-indigo-500 relative overflow-hidden rounded-full">
          <div className="absolute inset-0 bg-white/70 animate-pulse" />
        </div>

        {/* Node 2: LLM Brain Core */}
        <div className="flex flex-col items-center gap-1">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-[0_0_12px_rgba(99,102,241,0.5)] border border-indigo-400/40">
            <Cpu className="w-4 h-4" />
          </div>
          <span className="font-ui text-[9.5px] font-semibold text-white">LLM Agent</span>
        </div>

        {/* Energy Connector 2 */}
        <div className="flex-1 h-[2px] bg-gradient-to-r from-indigo-500 via-emerald-400 to-emerald-400/40 relative overflow-hidden rounded-full">
          <div className="absolute inset-0 bg-white/70 animate-pulse" />
        </div>

        {/* Node 3: Automated Action */}
        <div className="flex flex-col items-center gap-1">
          <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-emerald-400 shadow-xs">
            <CheckCircle2 className="w-3.5 h-3.5" />
          </div>
          <span className="font-ui text-[9px] text-neutral-400">Action</span>
        </div>
      </div>

      {/* Bottom KPI */}
      <div className="flex items-center justify-between pt-2 border-t border-white/5 font-ui text-[9.5px] text-neutral-400">
        <span>Workflow Speed: <strong className="text-emerald-400">+340%</strong></span>
        <span className="text-neutral-400 font-mono">0 Manual Steps</span>
      </div>
    </div>
  );
}

/**
 * 03. Business Solutions Artifact:
 * An executive data & operational cockpit with live sparkline analytics.
 */
export function BusinessSolutionsArtifact({ isHovered }: ArtifactProps) {
  return (
    <div
      className={`relative w-full h-[152px] rounded-xl bg-[#0E131C] border border-white/10 p-3 flex flex-col justify-between overflow-hidden shadow-inner transition-all duration-300 ${
        isHovered ? "border-amber-500/40 shadow-[0_0_24px_-4px_rgba(245,158,11,0.2)]" : ""
      }`}
    >
      {/* Ambient amber glow */}
      <div className="absolute bottom-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* KPI Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-1.5 font-ui text-[10.5px] font-semibold text-neutral-300">
          <Database className="w-3 h-3 text-amber-400" />
          <span>Operational Sync</span>
        </div>
        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 font-ui text-[9.5px] font-semibold">
          <TrendingUp className="w-2.5 h-2.5" />
          +28.4%
        </span>
      </div>

      {/* Live Mini Sparkline / Bar Chart */}
      <div className="flex items-end justify-between gap-1.5 h-12 pt-1 px-1">
        {[42, 65, 55, 80, 72, 94, 88].map((val, idx) => (
          <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
            <div
              className={`w-full rounded-sm transition-all duration-500 ${
                idx === 5
                  ? "bg-gradient-to-t from-amber-500 to-amber-300 shadow-[0_0_8px_rgba(245,158,11,0.5)]"
                  : "bg-white/15 hover:bg-white/30"
              }`}
              style={{ height: `${val}%` }}
            />
          </div>
        ))}
      </div>

      {/* Pill Deliverables */}
      <div className="flex items-center justify-between pt-2 border-t border-white/5 font-ui text-[9px]">
        <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-neutral-300">
          CRM Sync
        </span>
        <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-neutral-300">
          ERP Automation
        </span>
        <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-neutral-300">
          Custom Data
        </span>
      </div>
    </div>
  );
}

/**
 * 04. Digital Products Artifact:
 * A layered multi-device preview stack (Desktop + Mobile responsive frames).
 */
export function DigitalProductsArtifact({ isHovered }: ArtifactProps) {
  return (
    <div
      className={`relative w-full h-[152px] rounded-xl bg-[#0D121B] border border-white/10 p-3 flex flex-col justify-between overflow-hidden shadow-inner transition-all duration-300 ${
        isHovered ? "border-blue-500/40 shadow-[0_0_24px_-4px_rgba(37,99,235,0.22)]" : ""
      }`}
    >
      {/* Ambient blue glow */}
      <div className="absolute top-0 left-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Multi-Platform Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-1.5 font-ui text-[10.5px] font-semibold text-neutral-300">
          <Layers className="w-3 h-3 text-blue-400" />
          <span>Multi-Platform SaaS</span>
        </div>
        <div className="flex items-center gap-1 text-neutral-400">
          <Monitor className="w-3 h-3 text-neutral-300" />
          <Smartphone className="w-3 h-3 text-neutral-300" />
          <Globe className="w-3 h-3 text-neutral-300" />
        </div>
      </div>

      {/* Layered Devices Mockup */}
      <div className="relative w-full h-14 flex items-center justify-center my-auto">
        {/* Desktop window backdrop */}
        <div className="absolute inset-x-2 h-12 bg-white/5 border border-white/10 rounded-lg p-1.5 flex flex-col justify-between shadow-xs">
          <div className="w-16 h-1.5 rounded-full bg-white/20" />
          <div className="grid grid-cols-3 gap-1">
            <div className="h-5 rounded bg-white/10" />
            <div className="h-5 rounded bg-white/10" />
            <div className="h-5 rounded bg-blue-500/30 border border-blue-400/40" />
          </div>
        </div>

        {/* Floating Mobile Phone Frame */}
        <div
          className={`absolute right-4 -bottom-1 w-10 h-13 bg-[#111827] border border-white/20 rounded-lg p-1 shadow-lg transition-transform duration-300 ${
            isHovered ? "-translate-y-1 scale-105" : ""
          }`}
        >
          <div className="w-3 h-0.5 rounded-full bg-white/30 mx-auto mb-1" />
          <div className="w-full h-7 rounded bg-blue-500/20 border border-blue-400/30 flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Bottom Milestone */}
      <div className="flex items-center justify-between pt-2 border-t border-white/5 font-ui text-[9.5px] text-neutral-400">
        <span>From MVP to Scale</span>
        <span className="text-blue-400 font-semibold">Web · iOS · Chrome</span>
      </div>
    </div>
  );
}
