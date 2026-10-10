"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  ShieldCheck,
  Workflow,
  Rocket,
  Code2,
  Users,
  CheckCircle2,
} from "lucide-react";
import { WorksWheel, type WorksWheelItem } from "@/components/ui/works-wheel";

const WHY_US_WHEEL_ITEMS: WorksWheelItem[] = [
  {
    number: "01",
    category: "Legal & IP Security",
    title: "Who owns the final source code & IP?",
    description:
      "You own 100% of the source code, repository, patents, and intellectual property from day one. No vendor lock-in or hidden licensing fees.",
    icon: ShieldCheck,
    tags: ["100% IP Transfer", "Full Repo Access", "Zero Lock-In"],
    href: "#inquiry",
  },
  {
    number: "02",
    category: "Discovery & Scoping",
    title: "How do you scope projects without cost bloat?",
    description:
      "We begin with a comprehensive workflow audit and fixed milestone scoping to eliminate ambiguity and prevent surprise cost overruns.",
    icon: Workflow,
    tags: ["Workflow Audit", "Fixed Milestones", "Transparent Costs"],
    href: "#inquiry",
  },
  {
    number: "03",
    category: "Iterative Delivery",
    title: "How fast will I see a working build?",
    description:
      "You receive weekly clickable staging builds and interactive prototypes, giving you full visibility and continuous feedback as features are built.",
    icon: Rocket,
    tags: ["Weekly Staging", "Interactive Demos", "Rapid Feedback"],
    href: "#inquiry",
  },
  {
    number: "04",
    category: "Tech Architecture",
    title: "Can we choose or adapt our tech stack?",
    description:
      "We are tech-agnostic and select the exact high-performance stack (Next.js, Python, Cloud, AI) tailored to your business needs and scalability.",
    icon: Code2,
    tags: ["Tech Agnostic", "Modern Frameworks", "Cloud Native"],
    href: "#inquiry",
  },
  {
    number: "05",
    category: "Senior Engineering",
    title: "Who will actually engineer my product?",
    description:
      "You collaborate directly with senior full-stack engineers and architects. Zero junior handoffs or opaque account management layers.",
    icon: Users,
    tags: ["Senior Engineers", "Direct Access", "No Junior Handoffs"],
    href: "#inquiry",
  },
  {
    number: "06",
    category: "Post-Launch Support",
    title: "What support is provided post-deployment?",
    description:
      "We deliver 24/7 automated monitoring, cloud infrastructure scaling, and thorough team training for a seamless, hassle-free transition.",
    icon: CheckCircle2,
    tags: ["24/7 Monitoring", "Auto-Scaling", "Team Training"],
    href: "#inquiry",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      aria-label="Why Choose Us"
      className="relative w-full h-[300vh] sm:h-[340vh] bg-[#F5F3EF] text-[#0A0A0C] border-b border-black/[0.06] select-none"
    >
      {/* Sticky Full-Viewport Container for Card Wheel Scroll Pinning */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden py-4 sm:py-6">
        {/* ── Background Layer: Subtle Warm Ambient Studio Lighting (Matching Hero) ── */}
        <div
          className="absolute top-[6%] left-[-6%] w-[520px] h-[520px] rounded-full bg-gradient-to-tr from-amber-100/20 via-orange-50/10 to-transparent blur-[140px] pointer-events-none z-0"
          aria-hidden="true"
        />
        <div
          className="absolute top-[10%] right-[-6%] w-[520px] h-[520px] rounded-full bg-gradient-to-tl from-sky-100/15 via-indigo-50/10 to-transparent blur-[140px] pointer-events-none z-0"
          aria-hidden="true"
        />
        <div
          className="absolute top-[18%] left-1/2 -translate-x-1/2 w-[650px] h-[360px] rounded-full bg-[#F5F3EF]/80 blur-[80px] pointer-events-none z-0"
          aria-hidden="true"
        />

        <div className="relative w-full max-w-[1700px] 2xl:max-w-[1850px] mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* ================================================================= */}
        {/* 1. SECTION HEADER: Title & Tagline On Top (Matching Hero Style)   */}
        {/* ================================================================= */}
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center mb-10 sm:mb-14 z-20">
          <h2 className="font-brand font-bold text-[38px] sm:text-[48px] md:text-[58px] lg:text-[64px] leading-[1.04] tracking-[-0.035em] text-[#0A0A0C]">
            Why Choose{" "}
            <span className="text-transparent bg-clip-text bg-[length:250%_auto] animate-intelligence-shimmer bg-gradient-to-r from-neutral-400 via-neutral-700 via-neutral-900 to-neutral-400">
              Us
            </span>
          </h2>

          <p className="mt-3 sm:mt-4 text-[15px] sm:text-[16px] md:text-[17px] leading-[1.58] text-neutral-600 font-normal font-ui max-w-[620px] mx-auto text-balance">
            From 100% IP ownership and direct senior engineer collaboration to weekly clickable builds — we engineer technology around the way your business actually works.
          </p>

          {/* CTA Action Button */}
          <div className="mt-5 sm:mt-6 flex items-center justify-center">
            <a
              href="#inquiry"
              id="whyus-cta-primary"
              className="group relative inline-flex items-center justify-center gap-2 h-11 sm:h-12 px-6 sm:px-7 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white font-medium text-[14px] sm:text-[15px] tracking-[-0.01em] shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.4),0_10px_20px_-4px_rgba(0,0,0,0.3)] hover:shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.5),0_16px_28px_-4px_rgba(0,0,0,0.4)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              <span>Get Started</span>
              <ArrowRight
                className="w-4 h-4 text-white ml-0.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* ================================================================= */}
        {/* 2. TWO-COLUMN LAYOUT: WebM Video (Positioned right next to wheel) */}
        {/* ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 sm:gap-4 lg:gap-6 items-center">
          {/* ── LEFT COLUMN: Upward-shifted WebM Video (Standing On Glossy Glass Studio Table) ── */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-start lg:ml-20 xl:ml-32 -mt-10 sm:-mt-16 lg:-mt-28 xl:-mt-36 z-10 relative">
            <div className="relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[415px] xl:max-w-[450px] flex flex-col items-center select-none">
              {/* Primary Video Container with Organic Bottom Melt */}
              <div
                className="relative w-full flex items-center justify-center pointer-events-none select-none z-10"
                style={{
                  // Multi-stage organic feather: top shoulders blend gently, bottom waist melts down (72% -> 98%), eliminating all hard cuts
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.3) 3%, rgba(0,0,0,0.85) 10%, black 20%, black 72%, rgba(0,0,0,0.4) 88%, transparent 98%), linear-gradient(to right, transparent 0%, rgba(0,0,0,0.25) 3%, rgba(0,0,0,0.55) 8%, rgba(0,0,0,0.82) 15%, black 22%, black 78%, rgba(0,0,0,0.82) 85%, rgba(0,0,0,0.55) 92%, rgba(0,0,0,0.25) 97%, transparent 100%)",
                  WebkitMaskComposite: "source-in",
                  maskImage:
                    "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.3) 3%, rgba(0,0,0,0.85) 10%, black 20%, black 72%, rgba(0,0,0,0.4) 88%, transparent 98%), linear-gradient(to right, transparent 0%, rgba(0,0,0,0.25) 3%, rgba(0,0,0,0.55) 8%, rgba(0,0,0,0.82) 15%, black 22%, black 78%, rgba(0,0,0,0.82) 85%, rgba(0,0,0,0.55) 92%, rgba(0,0,0,0.25) 97%, transparent 100%)",
                  maskComposite: "intersect",
                }}
              >
                <video
                  src="/WhyUs_section.webm"
                  autoPlay
                  muted
                  playsInline
                  loop
                  preload="auto"
                  aria-label="Why Choose Us visual animation"
                  className="w-full h-auto object-contain pointer-events-none select-none"
                  style={{
                    mixBlendMode: "multiply",
                    transform: "translateZ(0)",
                    willChange: "transform",
                  }}
                />
              </div>

              {/* ── Realistic Studio Floor Grounding & Contact Shadow Platform ── */}
              <div className="relative w-full -mt-10 sm:-mt-12 z-20 pointer-events-none select-none flex flex-col items-center">
                {/* Soft Warm Studio Spotlight Pool */}
                <div className="w-[82%] h-8 sm:h-10 rounded-[100%] bg-gradient-to-r from-amber-200/20 via-orange-100/30 to-amber-200/20 blur-xl pointer-events-none" />

                {/* Deep Ground Contact Elliptical Shadow */}
                <div className="w-[80%] h-6 sm:h-7 rounded-[100%] bg-gradient-to-r from-transparent via-neutral-900/25 to-transparent blur-md transform scale-y-[0.32] -mt-7 sm:-mt-8 pointer-events-none" />

                {/* Subtle Studio Floor Specular Line */}
                <div className="w-[72%] h-[1px] bg-gradient-to-r from-transparent via-black/15 to-transparent -mt-2 pointer-events-none" />
              </div>

              {/* ── Polished Floor Mirror Surface Reflection ── */}
              <div
                className="absolute top-[82%] left-0 right-0 w-full flex items-center justify-center pointer-events-none select-none opacity-35 origin-top transform scale-y-[-1] overflow-hidden z-0"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 25%, transparent 70%)",
                  maskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 25%, transparent 70%)",
                }}
                aria-hidden="true"
              >
                <div className="w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[415px] xl:max-w-[450px]">
                  <video
                    src="/WhyUs_section.webm"
                    autoPlay
                    muted
                    playsInline
                    loop
                    preload="auto"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="w-full h-auto object-contain blur-[1px]"
                    style={{
                      mixBlendMode: "multiply",
                      transform: "translateZ(0)",
                      willChange: "transform",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT COLUMN: Interactive 3D WorksWheel Component (Seamlessly Positioned Next To Video) ── */}
          <div className="lg:col-span-7 relative h-[580px] sm:h-[650px] md:h-[720px] lg:h-[760px] w-full lg:-ml-6 xl:-ml-10 z-20">
            <WorksWheel
              items={WHY_US_WHEEL_ITEMS}
              label="Why Choose Us"
              action="Explore"
              className="bg-transparent h-full w-full"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);
}
