"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  Cpu,
  ArrowRight,
  Workflow,
  Sparkles,
  Layers,
  Code2,
  Lock,
  Globe2,
} from "lucide-react";
import { motion } from "framer-motion";

export default function AboutUs() {
  const PILLARS = [
    {
      icon: Workflow,
      title: "Business-First Architecture",
      description:
        "We identify where operational time, revenue, or momentum is lost before writing a single line of code. If a streamlined workflow or automation is better than a bloated app, we engineer the cleaner, faster system.",
    },
    {
      icon: ShieldCheck,
      title: "100% Client IP Ownership",
      description:
        "You retain 100% legal ownership of all source code, database architectures, repositories, and digital assets upon delivery. Zero vendor lock-in, zero proprietary licensing fees.",
    },
    {
      icon: Code2,
      title: "Production Rigor, Not Prototypes",
      description:
        "Every system is built to sustain real transactional traffic with deterministic error boundaries, structured logging, automated CI/CD tests, and enterprise zero-trust security.",
    },
    {
      icon: Cpu,
      title: "Direct Senior Engineering Access",
      description:
        "You collaborate directly with senior systems architects and lead engineers. Weekly clickable staging builds, transparent progress, and zero junior intermediary layers.",
    },
  ];

  const METRICS = [
    {
      value: "99.98%",
      label: "Production Cloud SLA",
      detail: "High-availability multi-region cloud infrastructure.",
    },
    {
      value: "10",
      label: "Engineering Disciplines",
      detail: "Full-stack, AI, Mobile, DevOps, Security & Big Data.",
    },
    {
      value: "14–21d",
      label: "Rapid MVP Delivery",
      detail: "From blueprint to working clickable staging.",
    },
    {
      value: "100%",
      label: "Code & IP Transfer",
      detail: "Complete repository, schema, and asset ownership.",
    },
  ];

  return (
    <section
      id="about"
      aria-label="About WhiteSea Labs"
      className="relative w-full py-20 sm:py-28 md:py-32 bg-[#FAFAF9] border-b border-black/[0.06] overflow-hidden select-none font-ui"
    >
      {/* ── Subtle Warm Ambient Lighting (Matching Hero & Why Us) ── */}
      <div
        className="absolute top-1/4 -left-[10%] w-[540px] h-[540px] rounded-full bg-gradient-to-tr from-amber-100/30 via-orange-50/15 to-transparent blur-[140px] pointer-events-none z-0"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 -right-[10%] w-[540px] h-[540px] rounded-full bg-gradient-to-tl from-sky-100/25 via-indigo-50/15 to-transparent blur-[140px] pointer-events-none z-0"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* ── Section Header ── */}
        <div className="max-w-3xl mb-14 sm:mb-18 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200/90 shadow-2xs text-[11px] sm:text-xs font-mono font-semibold uppercase tracking-[0.2em] text-neutral-800 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span>About WhiteSea Labs · Solution Pvt. Ltd.</span>
          </div>

          <h2 className="font-brand font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[54px] leading-[1.12] tracking-[-0.035em] text-[#0A0A0C]">
            Clear thinking. Precise engineering.{" "}
            <span className="text-transparent bg-clip-text bg-[length:250%_auto] animate-intelligence-shimmer bg-gradient-to-r from-neutral-500 via-neutral-800 via-neutral-950 to-neutral-500">
              Real business outcomes.
            </span>
          </h2>

          <p className="mt-6 text-neutral-600 font-ui text-base sm:text-lg md:text-xl leading-relaxed">
            We are a modern software engineering consultancy and custom technology provider. We work with businesses that need high-performance technology executed at senior standards without having to recruit, manage, and maintain an expensive in-house 20-person engineering department.
          </p>
        </div>

        {/* ── Row 1: Studio Photographic Reality + Manifesto ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch mb-14 sm:mb-20">
          {/* Left Photographic Showcase Card (7 cols) */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden bg-white border border-neutral-200/90 shadow-[0_8px_30px_-6px_rgba(0,0,0,0.05)] relative group flex flex-col justify-between">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-neutral-100">
              <Image
                src="/about-studio.jpg"
                alt="WhiteSea Labs Senior Engineering Studio and Workstation"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

              {/* Floating Pill Tag */}
              <div className="absolute top-4 left-4 sm:top-5 sm:left-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-xl border border-white/80 shadow-md text-xs font-mono font-semibold text-[#0A0A0C]">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Senior Engineering Hub</span>
              </div>

              {/* Bottom Overlay Caption */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 text-white">
                <p className="text-xs sm:text-sm font-mono uppercase tracking-wider text-neutral-300 mb-1">
                  Production Rigor
                </p>
                <p className="font-brand font-bold text-base sm:text-xl tracking-tight leading-snug drop-shadow-sm">
                  Engineered around how your business actually operates.
                </p>
              </div>
            </div>

            {/* Bottom Card Context Box */}
            <div className="p-6 sm:p-8 bg-white flex flex-col justify-between flex-1">
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-ui">
                Rather than selling fixed, one-size-fits-all software templates, WhiteSea Labs audits your core operational workflows and engineers custom software around them—delivering web applications, AI automation pipelines, and enterprise systems that scale smoothly.
              </p>

              <div className="mt-6 pt-5 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-neutral-500">
                  <Globe2 className="w-4 h-4 text-neutral-700" />
                  <span>Global Operations · Solution Pvt. Ltd.</span>
                </div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0A0A0C] hover:text-amber-600 transition-colors"
                >
                  <span>Read Full Company Story</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Core Pillars Card (5 cols) */}
          <div className="lg:col-span-5 rounded-3xl p-6 sm:p-8 bg-white border border-neutral-200/90 shadow-[0_8px_30px_-6px_rgba(0,0,0,0.05)] flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 block mb-2">
                Guiding Principles
              </span>
              <h3 className="font-brand text-2xl sm:text-3xl font-bold text-[#0A0A0C] tracking-tight mb-3">
                How We Think & Build
              </h3>
              <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed mb-6 font-ui">
                Four foundational commitments that ensure every dollar spent translates into enduring business equity.
              </p>

              <div className="space-y-5">
                {PILLARS.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={idx} className="flex items-start gap-3.5 group/item">
                      <div className="w-10 h-10 rounded-xl bg-neutral-100 border border-neutral-200/80 flex items-center justify-center text-[#0A0A0C] shrink-0 mt-0.5 group-hover/item:bg-neutral-900 group-hover/item:text-white transition-colors duration-200 shadow-2xs">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-brand font-bold text-sm sm:text-base text-[#0A0A0C] mb-1">
                          {pillar.title}
                        </h4>
                        <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed font-ui">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-neutral-100">
              <blockquote className="text-xs sm:text-sm italic text-neutral-700 font-editorial border-l-2 border-amber-500 pl-3">
                &ldquo;Don&apos;t build technology for technology&apos;s sake. Build technology that solves a problem.&rdquo;
              </blockquote>
            </div>
          </div>
        </div>

        {/* ── Row 2: Secondary Photographic Collaboration + Proven Metrics ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch mb-14 sm:mb-20">
          {/* Left Metrics Grid (5 cols) */}
          <div className="lg:col-span-5 rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] text-white shadow-xl flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-mono font-medium text-amber-400 mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Measured Track Record</span>
              </div>

              <h3 className="font-brand text-2xl sm:text-3xl font-bold tracking-tight mb-2">
                Engineering Impact in Numbers
              </h3>
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-8 font-ui">
                Quantifiable metrics across all delivered web platforms, mobile apps, and automated AI pipelines.
              </p>

              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                {METRICS.map((metric, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white/[0.06] border border-white/10 backdrop-blur-md flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-brand font-extrabold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight">
                        {metric.value}
                      </span>
                      <p className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold mt-1">
                        {metric.label}
                      </p>
                    </div>
                    <p className="text-[11px] text-neutral-400 mt-2 leading-relaxed">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-neutral-400 font-mono">
                Full IP Ownership Transferred
              </span>
              <Link
                href="/our-work"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-amber-400 transition-colors"
              >
                <span>View Products</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Team Collaboration Photo & Delivery Workflow (7 cols) */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden bg-white border border-neutral-200/90 shadow-[0_8px_30px_-6px_rgba(0,0,0,0.05)] relative group flex flex-col justify-between">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-neutral-100">
              <Image
                src="/about-team.jpg"
                alt="WhiteSea Labs Systems Architects reviewing architectural blueprint"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

              {/* Floating Tag */}
              <div className="absolute top-4 left-4 sm:top-5 sm:left-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-xl border border-white/80 shadow-md text-xs font-mono font-semibold text-[#0A0A0C]">
                <Layers className="w-3.5 h-3.5 text-blue-600" />
                <span>Architecture Blueprinting</span>
              </div>

              {/* Bottom Overlay Caption */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 text-white">
                <p className="text-xs sm:text-sm font-mono uppercase tracking-wider text-neutral-300 mb-1">
                  Collaborative Engineering
                </p>
                <p className="font-brand font-bold text-base sm:text-xl tracking-tight leading-snug drop-shadow-sm">
                  From ambiguous operational requirements to ironclad technical blueprints.
                </p>
              </div>
            </div>

            {/* Bottom Context & 4 Delivery Steps */}
            <div className="p-6 sm:p-8 bg-white flex flex-col justify-between flex-1">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
                {[
                  { step: "01", name: "Discover", role: "Workflow audit" },
                  { step: "02", name: "Blueprint", role: "Architecture spec" },
                  { step: "03", name: "Sprint", role: "Bi-weekly staging" },
                  { step: "04", name: "Deploy", role: "SLA & IP handoff" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-neutral-50 border border-neutral-200/70"
                  >
                    <span className="text-[10px] font-mono font-bold text-amber-600 block">
                      {item.step}
                    </span>
                    <p className="font-brand font-bold text-xs sm:text-sm text-[#0A0A0C]">
                      {item.name}
                    </p>
                    <p className="text-[10px] text-neutral-500 font-ui mt-0.5">
                      {item.role}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-neutral-600 font-ui">
                  Have an existing codebase or legacy database requiring modernization?
                </p>
                <Link
                  href="/services#api-integrations"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0A0A0C] hover:text-amber-600 transition-colors"
                >
                  <span>See Integrations</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom Call To Action Banner ── */}
        <div className="rounded-3xl p-8 sm:p-12 bg-white/[0.85] backdrop-blur-2xl border border-neutral-200/90 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.06)] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl text-center md:text-left">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 block mb-1">
              Start The Conversation
            </span>
            <h3 className="font-brand text-2xl sm:text-3xl font-bold text-[#0A0A0C] tracking-tight">
              Ready to engineer your next business platform?
            </h3>
            <p className="mt-2 text-neutral-600 font-ui text-sm sm:text-base">
              Talk directly with senior systems architects. We analyze your requirements, identify technical risks, and prepare a concrete execution roadmap.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              href="/book-a-call"
              className="group inline-flex items-center gap-2 h-12 px-7 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white font-medium text-[15px] shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.98] transition-all"
            >
              <span>Schedule Architecture Call</span>
              <ArrowRight className="w-4 h-4 text-white transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-neutral-100 hover:bg-neutral-200/80 border border-neutral-200 text-[#0A0A0C] font-medium text-[15px] transition-all shadow-2xs"
            >
              <span>Explore 10 Services</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
