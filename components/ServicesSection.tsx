"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Code2,
  Bot,
  Database,
  Rocket,
  Cloud,
  Smartphone,
  Palette,
  BarChart3,
  ShieldCheck,
  Workflow,
  ArrowRight,
} from "lucide-react";

interface ServiceItem {
  number: string;
  category: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  accentColor: string;
  videoUrl: string;
  tags: string[];
  href: string;
}

const SERVICES_DATA: ServiceItem[] = [
  {
    number: "01",
    category: "Full-Stack & Cloud",
    title: "Software Development",
    description:
      "High-performance websites, web applications, mobile apps, and robust cloud platforms built to scale.",
    icon: Code2,
    accentColor: "#0284c7",
    videoUrl: "/mobile.webm",
    tags: ["Next.js", "TypeScript", "Mobile & Web"],
    href: "#inquiry",
  },
  {
    number: "02",
    category: "Intelligent Workflows",
    title: "AI & Automation",
    description:
      "Autonomous agents, LLM pipelines, intelligent chatbots, and custom workflow automations that save hours.",
    icon: Bot,
    accentColor: "#4f46e5",
    videoUrl: "/mobile.webm",
    tags: ["LLM Agents", "Pipelines", "Zero Manual Steps"],
    href: "#inquiry",
  },
  {
    number: "03",
    category: "Enterprise Operations",
    title: "Business Solutions",
    description:
      "Internal tools, custom CRM/ERP systems, operational dashboards, and centralized data architectures.",
    icon: Database,
    accentColor: "#d97706",
    videoUrl: "/mobile.webm",
    tags: ["Internal Tools", "ERP / CRM", "Realtime Data"],
    href: "#inquiry",
  },
  {
    number: "04",
    category: "SaaS & Innovation",
    title: "Digital Products",
    description:
      "Rapid MVPs, prototypes, scalable SaaS platforms, and browser extensions engineered for traction.",
    icon: Rocket,
    accentColor: "#2563eb",
    videoUrl: "/mobile.webm",
    tags: ["MVP to Scale", "Multi-Platform", "High Conversion"],
    href: "#inquiry",
  },
  {
    number: "05",
    category: "Infrastructure & Scale",
    title: "Cloud & DevOps",
    description:
      "Automated CI/CD pipelines, container orchestration, serverless migrations, and high-availability systems.",
    icon: Cloud,
    accentColor: "#06b6d4",
    videoUrl: "/mobile.webm",
    tags: ["AWS / GCP", "Kubernetes", "CI/CD & Docker"],
    href: "#inquiry",
  },
  {
    number: "06",
    category: "Native & Cross-Platform",
    title: "Mobile App Engineering",
    description:
      "Fluid iOS and Android experiences with offline-first sync, push notifications, and native performance.",
    icon: Smartphone,
    accentColor: "#8b5cf6",
    videoUrl: "/mobile.webm",
    tags: ["React Native", "iOS & Android", "Offline Sync"],
    href: "#inquiry",
  },
  {
    number: "07",
    category: "Design Systems & UX",
    title: "UI/UX & Product Design",
    description:
      "Interactive prototypes, user journey mapping, design systems, and conversion-optimized interfaces.",
    icon: Palette,
    accentColor: "#ec4899",
    videoUrl: "/mobile.webm",
    tags: ["Figma Systems", "Micro-Interactions", "Wireframing"],
    href: "#inquiry",
  },
  {
    number: "08",
    category: "Big Data & Insights",
    title: "Data Engineering",
    description:
      "Scalable ETL pipelines, data warehousing, executive BI dashboards, and actionable business intelligence.",
    icon: BarChart3,
    accentColor: "#10b981",
    videoUrl: "/mobile.webm",
    tags: ["ETL Pipelines", "PostgreSQL", "BI Dashboards"],
    href: "#inquiry",
  },
  {
    number: "09",
    category: "Security & Zero-Trust",
    title: "Cybersecurity & Auditing",
    description:
      "Vulnerability auditing, SOC2 compliance roadmaps, penetration testing, and enterprise access control.",
    icon: ShieldCheck,
    accentColor: "#f43f5e",
    videoUrl: "/mobile.webm",
    tags: ["Zero Trust", "SOC2 Readiness", "Penetration Tests"],
    href: "#inquiry",
  },
  {
    number: "10",
    category: "Interoperability",
    title: "API & System Integration",
    description:
      "Custom REST & GraphQL APIs, third-party platform sync, webhook hubs, and legacy system modernization.",
    icon: Workflow,
    accentColor: "#6366f1",
    videoUrl: "/mobile.webm",
    tags: ["GraphQL & REST", "Webhook Hubs", "Legacy Modernization"],
    href: "#inquiry",
  },
];

export default function ServicesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const activeIndex = hoveredIndex ?? 0;
  const activeService = SERVICES_DATA[activeIndex];

  return (
    <section
      id="services"
      aria-label="Our Services"
      className="relative w-full bg-[#F5F3EF] text-[#0A0A0C] pt-14 sm:pt-18 md:pt-22 pb-16 sm:pb-24 md:pb-28 overflow-hidden select-none border-b border-black/[0.06]"
    >
      {/* ── Background Layer 1: Ethereal Iridescent Soap Bubble (Matching Hero) ── */}
      <div
        className="absolute left-1/2 -translate-x-1/2 pointer-events-none select-none z-0"
        aria-hidden="true"
        style={{
          top: "1%",
          width: "min(1000px, 90vw)",
          aspectRatio: "1 / 1",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 35%, rgba(0,0,0,0.7) 45%, rgba(0,0,0,0.4) 50%, transparent 56%)",
          maskImage:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 35%, rgba(0,0,0,0.7) 45%, rgba(0,0,0,0.4) 50%, transparent 56%)",
          opacity: 0.65,
        }}
      >
        <Image
          src="/machina-bubble.png"
          alt="Iridescent soap bubble background"
          width={1000}
          height={1000}
          priority
          className="w-full h-full object-contain pointer-events-none select-none"
        />
      </div>

      {/* ── Background Layer 2: Subtle Warm Ambient Studio Lighting (Matching Hero) ── */}
      <div
        className="absolute top-[6%] left-[-6%] w-[480px] h-[480px] rounded-full bg-gradient-to-tr from-amber-100/20 via-orange-50/10 to-transparent blur-[140px] pointer-events-none z-0"
        aria-hidden="true"
      />
      <div
        className="absolute top-[10%] right-[-6%] w-[480px] h-[480px] rounded-full bg-gradient-to-tl from-sky-100/15 via-indigo-50/10 to-transparent blur-[140px] pointer-events-none z-0"
        aria-hidden="true"
      />
      <div
        className="absolute top-[18%] left-1/2 -translate-x-1/2 w-[600px] h-[340px] rounded-full bg-[#F5F3EF]/80 blur-[80px] pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* ================================================================= */}
      {/* 1. SECTION HEADER: Clean title & typography matching Hero          */}
      {/* ================================================================= */}
      <div className="relative max-w-5xl w-full mx-auto px-4 sm:px-6 md:px-8 flex flex-col items-center text-center mb-6 sm:mb-8 md:mb-10 z-20">
        {/* Section Heading with Hero Intelligence Shimmer Gradient */}
        <h2 className="font-brand font-bold text-[38px] sm:text-[48px] md:text-[58px] lg:text-[66px] leading-[1.04] tracking-[-0.035em] text-[#0A0A0C]">
          Our{" "}
          <span className="text-transparent bg-clip-text bg-[length:250%_auto] animate-intelligence-shimmer bg-gradient-to-r from-neutral-400 via-neutral-700 via-neutral-900 to-neutral-400">
            Services
          </span>
        </h2>

        {/* Two-line Subtitle matching Hero body typography */}
        <p className="mt-3 sm:mt-4 text-[15px] sm:text-[16px] md:text-[17px] leading-[1.58] text-neutral-600 font-normal font-ui max-w-[580px] mx-auto text-balance">
          Technology that fits your business.
          <br className="hidden sm:inline" />
          {" "}From ideas to real-world solutions.
        </p>
      </div>

      {/* ================================================================= */}
      {/* 2. THE COMPOSITION: ROBOT + HUMAN WITH 3D EMBEDDED PUZZLE LABELS   */}
      {/* ================================================================= */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          height: "clamp(270px, 34vw, 600px)",
        }}
      >
        {/* LEFT: Robot part - touching left, outer & base feather blend */}
        <div
          className="absolute left-0 bottom-0 h-full flex items-end justify-start z-10 pointer-events-none"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.3) 2%, rgba(0,0,0,0.85) 5%, black 8%, black 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.3) 2%, rgba(0,0,0,0.85) 5%, black 8%, black 100%)",
          }}
        >
          <div className="relative h-full flex items-end">
            <Image
              src="/Robot part.png"
              alt="AI humanoid robot holding jigsaw puzzle piece"
              width={1364}
              height={1153}
              className="h-full w-auto max-w-[43vw] sm:max-w-[46vw] object-contain object-left-bottom drop-shadow-[0_12px_28px_rgba(0,0,0,0.06)]"
              style={{
                maskImage:
                  "linear-gradient(to bottom, black 0%, black 93%, rgba(0,0,0,0.6) 97%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 0%, black 93%, rgba(0,0,0,0.6) 97%, transparent 100%)",
              }}
              priority
            />

            {/* In-Composition Puzzle Face: Software Development (Precisely centered on cube face with 3D perspective) */}
            <div
              className="absolute pointer-events-none select-none flex flex-col items-start justify-center"
              style={{
                left: "76.5%",
                top: "69.5%",
                transform: "translateY(-50%) perspective(500px) rotateY(-8deg) rotateX(2deg)",
                width: "15%",
                maxHeight: "22%",
              }}
            >
              <h4 className="font-brand font-bold text-[#0A0A0C] text-[10.5px] xs:text-[11.5px] sm:text-[13px] md:text-sm lg:text-[15px] tracking-tight leading-[1.12] drop-shadow-[0_1px_0_rgba(255,255,255,0.85)]">
                Software
                <br /> Development
              </h4>
              <p className="font-ui text-[8px] xs:text-[9px] sm:text-[10px] md:text-xs text-neutral-600 leading-snug mt-0.5 sm:mt-1 max-w-[140px] hidden xs:block font-normal">
                Build what your business actually needs.
              </p>
            </div>
          </div>
        </div>

        {/* CENTER: Seamlessly Blended Video Showcase (Between Robot & Human, nestled in upper arch) */}
        <div className="absolute inset-0 flex items-center justify-center z-12 pointer-events-none">
          <div
            className="relative flex flex-col items-center justify-center transition-all duration-500 w-[170px] xs:w-[200px] sm:w-[280px] md:w-[340px] lg:w-[390px] aspect-[16/9] translate-x-[9%] sm:translate-x-0 -translate-y-[26%] sm:-translate-y-[20%]"
          >
            {/* Soft Warm Studio Ambient Glow Behind Phone */}
            <div
              className="absolute inset-[-10%] rounded-full bg-gradient-to-tr from-amber-200/25 via-sky-200/20 to-indigo-200/20 blur-2xl pointer-events-none -z-10"
              aria-hidden="true"
            />

            {/* Seamless Feathered Video Display (Multiply blend + tight feathering dissolves all corners) */}
            <div
              className="relative w-full h-full overflow-hidden flex items-center justify-center select-none"
              style={{
                WebkitMaskImage:
                  "radial-gradient(ellipse 72% 72% at 50% 50%, black 25%, rgba(0,0,0,0.85) 45%, rgba(0,0,0,0.25) 65%, transparent 82%)",
                maskImage:
                  "radial-gradient(ellipse 72% 72% at 50% 50%, black 25%, rgba(0,0,0,0.85) 45%, rgba(0,0,0,0.25) 65%, transparent 82%)",
              }}
            >
              <video
                key={activeService.videoUrl}
                src={activeService.videoUrl}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover pointer-events-none"
                style={{
                  mixBlendMode: "multiply",
                  transform: "translateZ(0)",
                  willChange: "transform",
                }}
              />
            </div>
          </div>
        </div>

        {/* RIGHT: Human part - shifted slightly right as requested */}
        <div
          className="absolute -right-3 sm:-right-6 md:-right-10 lg:-right-14 bottom-0 h-full flex items-end justify-end z-10 pointer-events-none"
          style={{
            maskImage:
              "linear-gradient(to left, transparent 0%, rgba(0,0,0,0.3) 2%, rgba(0,0,0,0.85) 5%, black 8%, black 100%)",
            WebkitMaskImage:
              "linear-gradient(to left, transparent 0%, rgba(0,0,0,0.3) 2%, rgba(0,0,0,0.85) 5%, black 8%, black 100%)",
          }}
        >
          <div className="relative h-full flex items-end">
            <Image
              src="/human part.png"
              alt="Human creator holding matching jigsaw puzzle piece"
              width={1536}
              height={1024}
              className="h-full w-auto max-w-[45vw] sm:max-w-[49vw] object-contain object-right-bottom drop-shadow-[0_12px_28px_rgba(0,0,0,0.06)]"
              style={{
                maskImage:
                  "linear-gradient(to bottom, black 0%, black 93%, rgba(0,0,0,0.6) 97%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 0%, black 93%, rgba(0,0,0,0.6) 97%, transparent 100%)",
              }}
              priority
            />

            {/* In-Composition Puzzle Face: Business Solutions (Aligned with 3D perspective) */}
            <div
              className="absolute pointer-events-none select-none flex flex-col items-start justify-center"
              style={{
                left: "17.5%",
                top: "63.5%",
                transform: "translateY(-50%) perspective(500px) rotateY(8deg) rotateX(2deg)",
                width: "15%",
                maxHeight: "22%",
              }}
            >
              <h4 className="font-brand font-bold text-[#0A0A0C] text-[10.5px] xs:text-[11.5px] sm:text-[13px] md:text-sm lg:text-[15px] tracking-tight leading-[1.12] drop-shadow-[0_1px_0_rgba(255,255,255,0.85)]">
                Business
                <br /> Solutions
              </h4>
              <p className="font-ui text-[8px] xs:text-[9px] sm:text-[10px] md:text-xs text-neutral-600 leading-snug mt-0.5 sm:mt-1 max-w-[140px] hidden xs:block font-normal">
                Connect your people, data &amp; workflows.
              </p>
            </div>
          </div>
        </div>

        {/* Table Surface Horizon Light Line */}
        <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-black/10 to-transparent z-20 pointer-events-none" />
      </div>

      {/* =============================================================== */}
      {/* 3. GLOSSY REFLECTION (Subtle downward mirror)                    */}
      {/* =============================================================== */}
      <div
        className="relative w-full h-[60px] xs:h-[80px] sm:h-[110px] md:h-[135px] overflow-hidden pointer-events-none select-none z-0"
        style={{
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, transparent 95%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, transparent 95%)",
        }}
      >
        <div
          className="absolute inset-x-0 bottom-full w-full opacity-20 blur-[0.6px]"
          style={{
            height: "clamp(270px, 34vw, 600px)",
            transform: "scaleY(-1)",
            transformOrigin: "bottom",
          }}
        >
          {/* Robot reflection */}
          <div
            className="absolute left-0 bottom-0 h-full flex items-end justify-start"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.3) 2%, rgba(0,0,0,0.85) 5%, black 8%, black 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.3) 2%, rgba(0,0,0,0.85) 5%, black 8%, black 100%)",
            }}
          >
            <Image
              src="/Robot part.png"
              alt=""
              width={1364}
              height={1153}
              className="h-full w-auto max-w-[43vw] sm:max-w-[46vw] object-contain object-left-bottom"
              aria-hidden
            />
          </div>

          {/* Center Video reflection */}
          <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
            <div
              className="relative overflow-hidden opacity-15 blur-[0.8px] w-[170px] xs:w-[200px] sm:w-[280px] md:w-[340px] lg:w-[390px] aspect-[16/9] translate-x-[9%] sm:translate-x-0 -translate-y-[26%] sm:-translate-y-[20%]"
              style={{
                WebkitMaskImage:
                  "radial-gradient(ellipse 72% 72% at 50% 50%, rgba(0,0,0,1) 25%, rgba(0,0,0,0.7) 45%, transparent 80%)",
                maskImage:
                  "radial-gradient(ellipse 72% 72% at 50% 50%, rgba(0,0,0,1) 25%, rgba(0,0,0,0.7) 45%, transparent 80%)",
              }}
            >
              <video
                key={"reflect-" + activeService.videoUrl}
                src={activeService.videoUrl}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover"
                style={{
                  mixBlendMode: "multiply",
                  transform: "translateZ(0)",
                  willChange: "transform",
                }}
                aria-hidden
              />
            </div>
          </div>

          {/* Human reflection (also shifted right to match perfectly) */}
          <div
            className="absolute -right-3 sm:-right-6 md:-right-10 lg:-right-14 bottom-0 h-full flex items-end justify-end"
            style={{
              maskImage:
                "linear-gradient(to left, transparent 0%, rgba(0,0,0,0.3) 2%, rgba(0,0,0,0.85) 5%, black 8%, black 100%)",
              WebkitMaskImage:
                "linear-gradient(to left, transparent 0%, rgba(0,0,0,0.3) 2%, rgba(0,0,0,0.85) 5%, black 8%, black 100%)",
            }}
          >
            <Image
              src="/human part.png"
              alt=""
              width={1536}
              height={1024}
              className="h-full w-auto max-w-[45vw] sm:max-w-[49vw] object-contain object-right-bottom"
              aria-hidden
            />
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 4. 10 SERVICE CARDS (3 In A Row On Mobile · Pure Water Glass)     */}
      {/* ================================================================= */}
      <div className="relative max-w-7xl mx-auto px-2 xs:px-3 sm:px-6 lg:px-8 -mt-6 sm:-mt-8 md:-mt-10 lg:-mt-12 z-20">
        <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4 md:gap-5 lg:gap-6">
          {SERVICES_DATA.map((service, index) => {
            const IconComponent = service.icon;
            const isNinthCard = index === 8;
            const isTenthCard = index === 9;

            return (
              <a
                key={service.number}
                id={`service-${service.number}`}
                href={service.href}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`group relative flex flex-col justify-between rounded-xl sm:rounded-2xl md:rounded-[26px] p-2 xs:p-2.5 sm:p-5 md:p-6 lg:p-7 transition-all duration-300 cursor-pointer overflow-hidden select-none hover:-translate-y-1 sm:hover:-translate-y-2 scroll-mt-28 sm:scroll-mt-32 target:ring-2 target:ring-amber-500/50 target:ring-offset-2 target:ring-offset-[#F5F3EF] bg-white/[0.42] hover:bg-white/[0.65] backdrop-blur-2xl backdrop-saturate-[180%] border border-white/80 hover:border-white shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.95),inset_0_-1px_2px_rgba(255,255,255,0.3),inset_1.5px_0_2px_rgba(255,255,255,0.5),0_6px_20px_-4px_rgba(15,23,42,0.05)] sm:shadow-[inset_0_2px_3px_rgba(255,255,255,0.95),inset_0_-2px_3px_rgba(255,255,255,0.3),inset_2px_0_3px_rgba(255,255,255,0.5),0_10px_30px_-6px_rgba(15,23,42,0.05),0_2px_8px_-2px_rgba(15,23,42,0.03)] hover:shadow-[inset_0_2px_3px_rgba(255,255,255,1),inset_0_-2px_3px_rgba(255,255,255,0.4),inset_2px_0_3px_rgba(255,255,255,0.6),0_14px_30px_-6px_rgba(15,23,42,0.08)] sm:hover:shadow-[inset_0_2.5px_4px_rgba(255,255,255,1),inset_0_-2px_4px_rgba(255,255,255,0.4),inset_2px_0_4px_rgba(255,255,255,0.6),0_22px_44px_-10px_rgba(15,23,42,0.08),0_6px_16px_-4px_rgba(15,23,42,0.04)] ${
                  isNinthCard ? "lg:col-start-2" : ""
                } ${
                  isTenthCard ? "col-start-2 lg:col-start-auto" : ""
                }`}
              >
                {/* Diagonal Water Glass Gloss Sheen */}
                <div
                  className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/15 to-transparent pointer-events-none rounded-xl sm:rounded-2xl md:rounded-[26px]"
                  aria-hidden="true"
                />

                {/* Top Specular Water Glint */}
                <div
                  className="absolute top-0 inset-x-4 sm:inset-x-8 h-[1px] sm:h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    {/* Top: Water Droplet Icon Bubble & Frosted Number Pill */}
                    <div className="flex items-center justify-between gap-1">
                      <div className="w-6 h-6 xs:w-7 xs:h-7 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-lg sm:rounded-2xl bg-white/60 group-hover:bg-white/85 backdrop-blur-xl border border-white/90 shadow-[inset_0_1px_1.5px_rgba(255,255,255,1),0_2px_6px_rgba(0,0,0,0.03)] sm:shadow-[inset_0_1.5px_2px_rgba(255,255,255,1),0_4px_12px_rgba(0,0,0,0.04)] flex items-center justify-center text-[#0A0A0C] group-hover:scale-105 transition-all duration-300">
                        <IconComponent className="w-3 h-3 xs:w-3.5 xs:h-3.5 sm:w-5 sm:h-5 text-[#0A0A0C] transition-transform duration-300 group-hover:scale-110" />
                      </div>

                      <div className="inline-flex items-center px-1.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/50 backdrop-blur-md border border-white/70 shadow-[inset_0_0.8px_1px_rgba(255,255,255,0.8)]">
                        <span className="font-mono text-[8px] xs:text-[8.5px] sm:text-[11px] font-bold text-neutral-800 tracking-wider">
                          {service.number}
                        </span>
                      </div>
                    </div>

                    {/* Category Label */}
                    <div className="mt-1.5 sm:mt-4">
                      <span className="font-ui text-[7px] xs:text-[8px] sm:text-[11px] font-semibold tracking-wider uppercase text-neutral-500 line-clamp-1 block">
                        {service.category}
                      </span>
                    </div>

                    {/* Service Title Matching Hero Brand Typography */}
                    <h3 className="font-brand text-[10.5px] xs:text-[11.5px] sm:text-[18px] md:text-[20px] lg:text-[21px] font-bold text-[#0A0A0C] tracking-[-0.02em] sm:tracking-[-0.025em] leading-[1.18] mt-0.5 sm:mt-1.5 group-hover:text-black transition-colors line-clamp-2">
                      {service.title}
                    </h3>

                    {/* Service Description Matching Hero Subtitle Typography */}
                    <p className="font-ui text-[8px] xs:text-[8.5px] sm:text-[13px] md:text-[13.5px] lg:text-[14px] leading-tight sm:leading-[1.6] text-neutral-600 font-normal mt-1 sm:mt-2.5 line-clamp-2 sm:line-clamp-none">
                      {service.description}
                    </p>

                    {/* Deliverables / Capabilities Water Glass Tags */}
                    <div className="flex flex-wrap gap-1 sm:gap-1.5 mt-1.5 sm:mt-5">
                      {service.tags.map((tag, tagIdx) => (
                        <span
                          key={tag}
                          className={`inline-flex items-center px-1 py-0.5 sm:px-2.5 sm:py-1 rounded sm:rounded-lg font-ui text-[7px] xs:text-[7.5px] sm:text-[11px] font-medium bg-white/45 hover:bg-white/60 backdrop-blur-md text-neutral-700 border border-white/65 shadow-[inset_0_0.8px_1px_rgba(255,255,255,0.7)] transition-colors ${
                            tagIdx > 0 ? "hidden sm:inline-flex" : ""
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action CTA Matching Hero Obsidian Circle Button */}
                  <div className="mt-2 sm:mt-6 pt-1.5 sm:pt-4 border-t border-black/[0.05] flex items-center justify-between">
                    <span className="font-ui text-[8px] xs:text-[9px] sm:text-[13px] font-semibold text-neutral-800 group-hover:text-[#0A0A0C] transition-colors hidden xs:inline">
                      Explore
                    </span>
                    <div className="w-5 h-5 xs:w-6 xs:h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white flex items-center justify-center shrink-0 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.3),0_2px_6px_rgba(0,0,0,0.2)] sm:shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.3),0_4px_10px_rgba(0,0,0,0.2)] group-hover:scale-105 sm:group-hover:scale-110 transition-all duration-200 ml-auto xs:ml-0">
                      <ArrowRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-white transition-transform duration-200 group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}




