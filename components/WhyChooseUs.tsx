"use client";

import React from "react";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  ShieldCheck,
  Workflow,
  Rocket,
  Code2,
  Users,
  CheckCircle2,
} from "lucide-react";
import type { WorksWheelItem } from "@/components/ui/works-wheel";
import type { Marker, Arc } from "@/components/ui/cobe-globe";

const Globe = dynamic(
  () => import("@/components/ui/cobe-globe").then((m) => m.Globe),
  { ssr: false }
);

const WHY_US_GLOBE_MARKERS: Marker[] = [
  { id: "sf", location: [37.7595, -122.4367], label: "San Francisco" },
  { id: "nyc", location: [40.7128, -74.006], label: "New York" },
  { id: "london", location: [51.5074, -0.1278], label: "London" },
  { id: "zurich", location: [47.3769, 8.5417], label: "Zurich" },
  { id: "dubai", location: [25.2048, 55.2708], label: "Dubai" },
  { id: "singapore", location: [1.3521, 103.8198], label: "Singapore" },
  { id: "tokyo", location: [35.6762, 139.6503], label: "Tokyo" },
  { id: "sydney", location: [-33.8688, 151.2093], label: "Sydney" },
];

const WHY_US_GLOBE_ARCS: Arc[] = [
  {
    id: "sf-tokyo",
    from: [37.7595, -122.4367],
    to: [35.6762, 139.6503],
    label: "SF → Tokyo",
  },
  {
    id: "nyc-london",
    from: [40.7128, -74.006],
    to: [51.5074, -0.1278],
    label: "NYC → London",
  },
  {
    id: "london-dubai",
    from: [51.5074, -0.1278],
    to: [25.2048, 55.2708],
    label: "London → Dubai",
  },
  {
    id: "dubai-singapore",
    from: [25.2048, 55.2708],
    to: [1.3521, 103.8198],
    label: "Dubai → Singapore",
  },
  {
    id: "singapore-sydney",
    from: [1.3521, 103.8198],
    to: [-33.8688, 151.2093],
    label: "Singapore → Sydney",
  },
];

const WHY_US_WHEEL_ITEMS: WorksWheelItem[] = [
  {
    number: "01",
    category: "Legal & IP Security",
    title: "Who owns the final source code & IP?",
    description:
      "You own 100% of the source code, repository, patents, and intellectual property from day one. No vendor lock-in or hidden licensing fees.",
    icon: ShieldCheck,
    tags: ["100% IP Transfer", "Full Repo Access", "Zero Lock-In"],
    href: "/book-a-call",
  },
  {
    number: "02",
    category: "Discovery & Scoping",
    title: "How do you scope projects without cost bloat?",
    description:
      "We begin with a comprehensive workflow audit and fixed milestone scoping to eliminate ambiguity and prevent surprise cost overruns.",
    icon: Workflow,
    tags: ["Workflow Audit", "Fixed Milestones", "Transparent Costs"],
    href: "/book-a-call",
  },
  {
    number: "03",
    category: "Iterative Delivery",
    title: "How fast will I see a working build?",
    description:
      "You receive weekly clickable staging builds and interactive prototypes, giving you full visibility and continuous feedback as features are built.",
    icon: Rocket,
    tags: ["Weekly Staging", "Interactive Demos", "Rapid Feedback"],
    href: "/book-a-call",
  },
  {
    number: "04",
    category: "Tech Architecture",
    title: "Can we choose or adapt our tech stack?",
    description:
      "We are tech-agnostic and select the exact high-performance stack (Next.js, Python, Cloud, AI) tailored to your business needs and scalability.",
    icon: Code2,
    tags: ["Tech Agnostic", "Modern Frameworks", "Cloud Native"],
    href: "/book-a-call",
  },
  {
    number: "05",
    category: "Senior Engineering",
    title: "Who will actually engineer my product?",
    description:
      "You collaborate directly with senior full-stack engineers and architects. Zero junior handoffs or opaque account management layers.",
    icon: Users,
    tags: ["Senior Engineers", "Direct Access", "No Junior Handoffs"],
    href: "/book-a-call",
  },
  {
    number: "06",
    category: "Post-Launch Support",
    title: "What support is provided post-deployment?",
    description:
      "We deliver 24/7 automated monitoring, cloud infrastructure scaling, and thorough team training for a seamless, hassle-free transition.",
    icon: CheckCircle2,
    tags: ["24/7 Monitoring", "Auto-Scaling", "Team Training"],
    href: "/book-a-call",
  },
];

function WhyUsCard({ item }: { item: WorksWheelItem }) {
  const IconComponent = item.icon;

  return (
    <a
      href={item.href || "/book-a-call"}
      className="group relative flex flex-col justify-between rounded-xl sm:rounded-2xl lg:rounded-3xl p-3.5 sm:p-5 lg:p-5.5 xl:p-6 bg-white/[0.58] hover:bg-white/[0.78] backdrop-blur-2xl backdrop-saturate-[180%] border border-white/85 hover:border-white shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.95),inset_0_-1px_2px_rgba(255,255,255,0.3),0_10px_30px_-6px_rgba(15,23,42,0.06)] hover:shadow-[inset_0_2px_3px_rgba(255,255,255,1),0_16px_36px_-8px_rgba(15,23,42,0.09)] hover:-translate-y-1 transition-all duration-300 overflow-hidden select-none cursor-pointer h-full"
    >
      {/* Diagonal Water Glass Gloss Sheen */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-white/65 via-white/15 to-transparent pointer-events-none rounded-xl sm:rounded-2xl lg:rounded-3xl"
        aria-hidden="true"
      />

      {/* Top Specular Water Glint */}
      <div
        className="absolute top-0 inset-x-4 sm:inset-x-8 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          {/* Top: Icon Bubble & Number Pill */}
          <div className="flex items-center justify-between gap-1.5">
            {IconComponent ? (
              <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-10 lg:h-10 rounded-xl sm:rounded-2xl bg-white/65 group-hover:bg-white/90 backdrop-blur-xl border border-white/90 shadow-[inset_0_1.5px_2px_rgba(255,255,255,1),0_4px_12px_rgba(0,0,0,0.04)] flex items-center justify-center text-[#0A0A0C] group-hover:scale-105 transition-all duration-300 shrink-0">
                <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 text-[#0A0A0C] transition-transform duration-300 group-hover:scale-110" />
              </div>
            ) : null}

            {item.number ? (
              <div className="inline-flex items-center px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/55 backdrop-blur-md border border-white/75 shadow-[inset_0_0.8px_1px_rgba(255,255,255,0.8)] shrink-0">
                <span className="font-mono text-[10px] sm:text-xs font-bold text-neutral-800 tracking-wider">
                  {item.number}
                </span>
              </div>
            ) : null}
          </div>

          {/* Category Tagline */}
          {item.category ? (
            <div className="mt-2.5 sm:mt-3.5">
              <span className="font-ui text-[9.5px] sm:text-[11px] lg:text-[11.5px] font-semibold tracking-wider uppercase text-neutral-500 line-clamp-1 block">
                {item.category}
              </span>
            </div>
          ) : null}

          {/* Question Title */}
          <h3 className="font-brand text-[13.5px] sm:text-[17px] lg:text-[17px] xl:text-[18px] font-bold text-[#0A0A0C] tracking-[-0.025em] leading-[1.25] mt-1 group-hover:text-black transition-colors">
            {item.title}
          </h3>

          {/* Answer / Description */}
          {item.description ? (
            <p className="font-ui text-[11.5px] sm:text-[13px] lg:text-[13.5px] leading-[1.48] text-neutral-600 font-normal mt-1.5 sm:mt-2">
              {item.description}
            </p>
          ) : null}

          {/* Deliverables / Capabilities Tags */}
          {item.tags && item.tags.length > 0 ? (
            <div className="flex flex-wrap gap-1 sm:gap-1.5 mt-2.5 sm:mt-3.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-md sm:rounded-lg font-ui text-[9px] sm:text-[10.5px] font-medium bg-white/55 hover:bg-white/75 backdrop-blur-md text-neutral-700 border border-white/75 shadow-[inset_0_0.8px_1px_rgba(255,255,255,0.8)] transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        {/* Bottom Action CTA */}
        <div className="mt-3 sm:mt-4 pt-2 sm:pt-3 border-t border-black/[0.06] flex items-center justify-between">
          <span className="font-ui text-[11px] sm:text-[12.5px] font-semibold text-neutral-800 group-hover:text-[#0A0A0C] transition-colors">
            Explore
          </span>
          <div className="w-6 h-6 sm:w-7.5 sm:h-7.5 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white flex items-center justify-center shrink-0 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.3),0_4px_12px_rgba(0,0,0,0.2)] group-hover:scale-105 transition-all duration-200">
            <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white transition-transform duration-200 group-hover:translate-x-0.5" />
          </div>
        </div>
      </div>
    </a>
  );
}

function WhyUsVideo() {
  return (
    <div className="relative w-full max-w-[260px] sm:max-w-[320px] md:max-w-[360px] lg:max-w-[400px] xl:max-w-[430px] flex flex-col items-center select-none mx-auto">
      {/* Primary Video Container with Organic Bottom Melt */}
      <div
        className="relative w-full flex items-center justify-center pointer-events-none select-none z-10"
        style={{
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
      <div className="relative w-full -mt-8 sm:-mt-10 lg:-mt-12 z-20 pointer-events-none select-none flex flex-col items-center">
        {/* Soft Warm Studio Spotlight Pool */}
        <div className="w-[82%] h-7 sm:h-9 rounded-[100%] bg-gradient-to-r from-amber-200/20 via-orange-100/30 to-amber-200/20 blur-xl pointer-events-none" />

        {/* Deep Ground Contact Elliptical Shadow */}
        <div className="w-[80%] h-5 sm:h-6 rounded-[100%] bg-gradient-to-r from-transparent via-neutral-900/25 to-transparent blur-md transform scale-y-[0.32] -mt-6 sm:-mt-7 pointer-events-none" />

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
        <div className="w-full max-w-[260px] sm:max-w-[320px] md:max-w-[360px] lg:max-w-[400px] xl:max-w-[430px]">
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
  );
}

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      aria-label="Why Choose Us"
      className="relative w-full bg-[#F5F3EF] text-[#0A0A0C] scroll-mt-24 sm:scroll-mt-28 pt-16 sm:pt-20 md:pt-24 pb-16 sm:pb-20 md:pb-24 border-b border-black/[0.06] overflow-hidden select-none"
    >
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

      {/* ── Background 3D Cobe Globe: Global Engineering Reach ── */}
      <div
        className="absolute left-1/2 top-[460px] sm:top-[500px] lg:top-[56%] -translate-x-1/2 -translate-y-1/2 w-[580px] sm:w-[740px] md:w-[960px] lg:w-[1360px] xl:w-[1480px] aspect-square pointer-events-none select-none z-0 flex items-center justify-center opacity-85 sm:opacity-80 lg:opacity-65 transition-opacity duration-700"
        aria-hidden="true"
        style={{
          WebkitMaskImage:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 42%, rgba(0,0,0,0.9) 64%, rgba(0,0,0,0.35) 78%, transparent 88%)",
          maskImage:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 42%, rgba(0,0,0,0.9) 64%, rgba(0,0,0,0.35) 78%, transparent 88%)",
        }}
      >
        <div className="w-full h-full relative">
          <Globe
            markers={WHY_US_GLOBE_MARKERS}
            arcs={WHY_US_GLOBE_ARCS}
            className="w-full h-full"
            markerColor={[0.12, 0.2, 0.5]}
            baseColor={[1, 1, 1]}
            arcColor={[0.2, 0.45, 0.95]}
            glowColor={[0.96, 0.95, 0.93]}
            dark={0}
            mapBrightness={10}
            markerSize={0.028}
            markerElevation={0.012}
            arcWidth={0.75}
            arcHeight={0.25}
            speed={0.0024}
          />
        </div>
      </div>

      <div className="relative w-full max-w-[1700px] 2xl:max-w-[1850px] mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* ================================================================= */}
        {/* 1. SECTION HEADER: Title & Tagline On Top                         */}
        {/* ================================================================= */}
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center mb-10 sm:mb-14 z-20">
          <h2 className="font-brand font-bold text-[38px] sm:text-[48px] md:text-[58px] lg:text-[64px] leading-[1.04] tracking-[-0.035em] text-[#0A0A0C]">
            Why Choose{" "}
            <span className="text-transparent bg-clip-text bg-[length:250%_auto] animate-intelligence-shimmer bg-gradient-to-r from-neutral-400 via-neutral-700 via-neutral-900 to-neutral-400">
              Us
            </span>
          </h2>

          <p className="mt-3 sm:mt-4 text-[15px] sm:text-[16px] md:text-[17px] leading-[1.58] text-neutral-600 font-normal font-ui max-w-[650px] mx-auto text-balance">
            We provide world-class software engineering, autonomous AI systems, and scalable cloud solutions for businesses all over the world — delivering senior architectural precision, 100% IP ownership, and 24/7 reliability wherever you operate.
          </p>

          {/* CTA Action Button */}
          <div className="mt-5 sm:mt-6 flex items-center justify-center">
            <a
              href="/book-a-call"
              id="whyus-cta-primary"
              className="group relative inline-flex items-center justify-center gap-2 h-11 sm:h-12 px-6 sm:px-7 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white font-medium text-[14px] sm:text-[15px] tracking-[-0.01em] shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.4),0_10px_20px_-4px_rgba(0,0,0,0.3)] hover:shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.5),0_16px_28px_-4px_rgba(0,0,0,0.4)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              <span>Book A Call</span>
              <ArrowRight
                className="w-4 h-4 text-white ml-0.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* ================================================================= */}
        {/* 2. MOBILE LAYOUT (< lg): Video Centered + 2-Column Cards Grid    */}
        {/* ================================================================= */}
        <div className="block lg:hidden z-20">
          <div className="flex items-center justify-center -mt-4 mb-8">
            <WhyUsVideo />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4.5">
            {WHY_US_WHEEL_ITEMS.map((item) => (
              <WhyUsCard key={item.number} item={item} />
            ))}
          </div>
        </div>

        {/* ================================================================= */}
        {/* 3. DESKTOP LAYOUT (lg+): 3 Cards LEFT | WebM Video | 3 Cards RIGHT*/}
        {/* ================================================================= */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-5 xl:gap-7 items-center z-20">
          {/* Left Column: Cards 01, 02, 03 */}
          <div className="lg:col-span-4 flex flex-col gap-4.5 xl:gap-5">
            {WHY_US_WHEEL_ITEMS.slice(0, 3).map((item) => (
              <WhyUsCard key={item.number} item={item} />
            ))}
          </div>

          {/* Center Column: WebM Video */}
          <div className="lg:col-span-4 flex items-center justify-center">
            <WhyUsVideo />
          </div>

          {/* Right Column: Cards 04, 05, 06 */}
          <div className="lg:col-span-4 flex flex-col gap-4.5 xl:gap-5">
            {WHY_US_WHEEL_ITEMS.slice(3, 6).map((item) => (
              <WhyUsCard key={item.number} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
