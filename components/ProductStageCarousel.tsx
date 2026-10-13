"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Smartphone,
  Code2,
  Bot,
  Cloud,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";

export interface ProductItem {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  tags: string[];
  stat: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  href: string;
}

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: "mobile-app",
    number: "01",
    category: "Mobile App",
    title: "Aura Finance & AI Wallet",
    description:
      "Offline-first native mobile app with biometric auth, balance trend graphs, and predictive AI insights.",
    image: "/products/mobile-app.jpg",
    alt: "Aura Finance mobile app interface showcasing minimalist financial dashboard",
    tags: ["iOS & Android", "Offline Sync", "Biometrics"],
    stat: "4.9★ Rating · 60fps Native",
    icon: Smartphone,
    accentColor: "#0284c7",
    href: "/services#mobile-engineering",
  },
  {
    id: "website",
    number: "02",
    category: "Web Application",
    title: "AnalyticsHQ SaaS Platform",
    description:
      "High-throughput Next.js enterprise platform with multi-tenant isolation, cohort analytics, and sub-100ms loads.",
    image: "/products/website-platform.jpg",
    alt: "AnalyticsHQ web platform interface showing retention curve and SaaS metrics",
    tags: ["Next.js", "Multi-Tenant", "Enterprise BI"],
    stat: "99.99% Uptime · Sub-100ms Load",
    icon: Code2,
    accentColor: "#2563eb",
    href: "/services#software-development",
  },
  {
    id: "automations",
    number: "03",
    category: "AI & Automations",
    title: "CognitiveFlow AI Agent Engine",
    description:
      "Autonomous multi-agent pipelines triggering webhooks, GPT-4 data extraction, and database sync.",
    image: "/products/automations-workflow.jpg",
    alt: "CognitiveFlow AI automation workflow node pipeline interface",
    tags: ["LLM Agents", "Webhook Hub", "Zero Manual Steps"],
    stat: "22 hrs/wk Saved per Operator",
    icon: Bot,
    accentColor: "#4f46e5",
    href: "/services#ai-automation",
  },
  {
    id: "others",
    number: "04",
    category: "Cloud & Systems",
    title: "Vortex Telemetry & Cloud Mesh",
    description:
      "Distributed edge routing mesh and telemetry platform providing multi-region failover and live auditing.",
    image: "/products/cloud-systems.jpg",
    alt: "Vortex cloud telemetry and server cluster health dashboard interface",
    tags: ["Global Mesh", "Edge Routing", "Zero-Trust"],
    stat: "Global Low-Latency · SOC2 Ready",
    icon: Cloud,
    accentColor: "#06b6d4",
    href: "/services#cloud-devops",
  },
];

type ScreenTier = "mobile" | "tablet" | "desktop";

const VISIBLE_OFFSETS = [-2, -1, 0, 1, 2] as const;

const TRANSITION_SPRING = {
  type: "spring",
  stiffness: 220,
  damping: 26,
  mass: 0.75,
} as const;

export default function ProductStageCarousel({
  autoPlayInterval = 6000,
}: {
  autoPlayInterval?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const elapsedRef = useRef<number>(0);

  const [page, setPage] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [tier, setTier] = useState<ScreenTier>("desktop");
  const [viewportWidth, setViewportWidth] = useState<number>(1200);

  const total = PRODUCTS_DATA.length;
  const activeIndex = ((page % total) + total) % total;

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setViewportWidth(width);
      if (width < 768) {
        setTier("mobile");
      } else if (width < 1120) {
        setTier("tablet");
      } else {
        setTier("desktop");
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Autoplay progression with hover pause
  useEffect(() => {
    if (isHovered) {
      lastTimeRef.current = null;
      return;
    }

    const step = (timestamp: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = timestamp;
      }

      const delta = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;
      elapsedRef.current += delta;

      if (elapsedRef.current >= autoPlayInterval) {
        elapsedRef.current = 0;
        lastTimeRef.current = null;
        setProgress(0);
        setPage((curr) => curr + 1);
        return;
      }

      setProgress(Math.min((elapsedRef.current / autoPlayInterval) * 100, 100));
      animationFrameRef.current = requestAnimationFrame(step);
    };

    animationFrameRef.current = requestAnimationFrame(step);

    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      lastTimeRef.current = null;
    };
  }, [page, isHovered, autoPlayInterval]);

  const handlePrev = useCallback(() => {
    elapsedRef.current = 0;
    lastTimeRef.current = null;
    setProgress(0);
    setPage((curr) => curr - 1);
  }, []);

  const handleNext = useCallback(() => {
    elapsedRef.current = 0;
    lastTimeRef.current = null;
    setProgress(0);
    setPage((curr) => curr + 1);
  }, []);

  const handleSelectTab = (targetIdx: number) => {
    let diff = targetIdx - activeIndex;
    if (diff > total / 2) diff -= total;
    else if (diff < -total / 2) diff += total;

    elapsedRef.current = 0;
    lastTimeRef.current = null;
    setProgress(0);
    setPage((curr) => curr + diff);
  };

  const handleCardClick = (offset: number) => {
    if (offset !== 0) {
      elapsedRef.current = 0;
      lastTimeRef.current = null;
      setProgress(0);
      setPage((curr) => curr + offset);
    }
  };

  // Dimensions precisely calibrated to fit harmoniously between the lifted cloche and silver platter
  const dimensions = {
    desktop: { width: 648, height: 276 },
    tablet: { width: 550, height: 255 },
    mobile: { width: Math.min(312, viewportWidth - 36), height: 196 },
  }[tier];

  return (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Products Showcase"
      tabIndex={0}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") handlePrev();
        if (e.key === "ArrowRight") handleNext();
      }}
      className="relative w-full max-w-[1100px] mx-auto flex flex-col items-center select-none outline-none py-1 pointer-events-auto"
    >
      {/* ── Carousel View Panel ── */}
      <div
        id="product-stage-carousel-panel"
        role="tabpanel"
        aria-live="polite"
        className="relative w-full flex items-center justify-center"
        style={{ height: dimensions.height + (tier === "mobile" ? 8 : 16) }}
      >
        {VISIBLE_OFFSETS.map((offset) => {
          const virtualIndex = page + offset;
          const itemIndex = ((virtualIndex % total) + total) % total;
          const item = PRODUCTS_DATA[itemIndex];
          const isActive = offset === 0;
          const IconComp = item.icon;

          const getVariant = () => {
            const activeW = dimensions.width;
            const activeH = dimensions.height;

            if (tier === "mobile") {
              const gap = 8;
              const peekW = Math.min(24, Math.max(14, Math.floor((viewportWidth - activeW - 16) / 2)));
              const peekH = 170;

              if (offset === 0) {
                return {
                  x: -activeW / 2,
                  y: -activeH / 2,
                  width: activeW,
                  height: activeH,
                  opacity: 1,
                  zIndex: 30,
                  pointerEvents: "auto" as const,
                };
              }

              if (offset === -1) {
                return {
                  x: -activeW / 2 - gap - peekW,
                  y: -peekH / 2,
                  width: peekW,
                  height: peekH,
                  opacity: 0.65,
                  zIndex: 20,
                  pointerEvents: "auto" as const,
                };
              }

              if (offset === 1) {
                return {
                  x: activeW / 2 + gap,
                  y: -peekH / 2,
                  width: peekW,
                  height: peekH,
                  opacity: 0.65,
                  zIndex: 20,
                  pointerEvents: "auto" as const,
                };
              }

              return {
                x: offset < 0 ? -activeW / 2 - 80 : activeW / 2 + 80,
                y: -peekH / 2,
                width: peekW,
                height: peekH,
                opacity: 0,
                zIndex: 0,
                pointerEvents: "none" as const,
              };
            }

            // Desktop & Tablet
            const gap = tier === "tablet" ? 15 : 18;
            const sideW = tier === "tablet" ? 116 : 136;
            const sideH = tier === "tablet" ? 194 : 216;

            switch (offset) {
              case 0:
                return {
                  x: -activeW / 2,
                  y: -activeH / 2,
                  width: activeW,
                  height: activeH,
                  opacity: 1,
                  zIndex: 30,
                  pointerEvents: "auto" as const,
                };
              case -1:
                return {
                  x: -activeW / 2 - gap - sideW,
                  y: -sideH / 2,
                  width: sideW,
                  height: sideH,
                  opacity: 0.82,
                  zIndex: 20,
                  pointerEvents: "auto" as const,
                };
              case 1:
                return {
                  x: activeW / 2 + gap,
                  y: -sideH / 2,
                  width: sideW,
                  height: sideH,
                  opacity: 0.82,
                  zIndex: 20,
                  pointerEvents: "auto" as const,
                };
              default:
                return {
                  x: offset < 0 ? -activeW / 2 - sideW - 100 : activeW / 2 + sideW + 100,
                  y: -sideH / 2,
                  width: sideW,
                  height: sideH,
                  opacity: 0,
                  zIndex: 0,
                  pointerEvents: "none" as const,
                };
            }
          };

          return (
            <motion.div
              key={virtualIndex}
              onClick={() => handleCardClick(offset)}
              initial={false}
              animate={getVariant()}
              transition={TRANSITION_SPRING}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                willChange: "transform",
              }}
              className={`rounded-2xl sm:rounded-[22px] md:rounded-[24px] bg-white/[0.48] hover:bg-white/[0.7] backdrop-blur-2xl backdrop-saturate-[180%] border border-white/85 hover:border-white shadow-[inset_0_2px_3px_rgba(255,255,255,0.95),inset_0_-2px_3px_rgba(255,255,255,0.3),inset_2px_0_3px_rgba(255,255,255,0.5),0_12px_32px_-6px_rgba(15,23,42,0.08),0_2px_8px_-2px_rgba(15,23,42,0.03)] hover:shadow-[inset_0_2px_3px_rgba(255,255,255,1),inset_0_-2px_3px_rgba(255,255,255,0.4),inset_2px_0_3px_rgba(255,255,255,0.6),0_16px_36px_-8px_rgba(15,23,42,0.1)] transition-all duration-300 overflow-hidden ${
                !isActive ? "cursor-pointer" : ""
              }`}
            >
              {/* Pure Water Glass Diagonal Sheen (Exact Services Card Specification) */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/15 to-transparent pointer-events-none rounded-[inherit]"
                aria-hidden="true"
              />

              {/* Top Specular Water Glint */}
              <div
                className="absolute top-0 inset-x-4 sm:inset-x-8 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none"
                aria-hidden="true"
              />

              {/* ── SIDE CARD PREVIEW (When inactive) ── */}
              {!isActive && (
                <div className="size-full p-1.5 flex flex-col items-center justify-between relative">
                  <div className="size-full rounded-xl overflow-hidden relative border border-white/90 shadow-[inset_0_1.5px_2px_rgba(255,255,255,1),0_4px_12px_rgba(0,0,0,0.04)] bg-white/20">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="140px"
                      className="size-full object-cover opacity-85 saturate-[120%] contrast-[1.08]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/20 to-transparent" />
                    <div className="absolute bottom-1.5 inset-x-1.5 flex items-center justify-between">
                      <span className="font-mono text-[9px] font-bold text-neutral-800 px-1.5 py-0.5 rounded-full bg-white/70 backdrop-blur-md">
                        {item.number}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* ── ACTIVE CARD BODY (In Exact Services Card Style) ── */}
              {isActive && (
                <div className="size-full relative p-3 sm:p-4 md:p-4.5 flex flex-col justify-between z-10">
                  {tier === "mobile" ? (
                    // MOBILE COMPACT STACK LAYOUT
                    <div className="flex flex-col h-full justify-between">
                      <div>
                        {/* Top Row: Icon Droplet & Number Pill */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <div className="w-6.5 h-6.5 rounded-lg bg-white/70 backdrop-blur-xl border border-white/90 shadow-[inset_0_1px_1.5px_rgba(255,255,255,1),0_2px_6px_rgba(0,0,0,0.03)] flex items-center justify-center text-[#0A0A0C]">
                              <IconComp className="w-3.5 h-3.5 text-[#0A0A0C]" />
                            </div>
                            <span className="font-ui text-[8px] font-semibold tracking-wider uppercase text-neutral-500">
                              {item.category}
                            </span>
                          </div>

                          <div className="inline-flex items-center px-2 py-0.5 rounded-full bg-white/60 backdrop-blur-md border border-white/80 shadow-[inset_0_0.8px_1px_rgba(255,255,255,0.8)]">
                            <span className="font-mono text-[8.5px] font-bold text-neutral-800 tracking-wider">
                              {item.number}
                            </span>
                          </div>
                        </div>

                        {/* Middle Content: Title, Description & Image Thumbnail */}
                        <div className="mt-1.5 flex gap-2 items-center">
                          <div className="flex-1 min-w-0">
                            <h3 className="font-brand text-[13px] font-bold text-[#0A0A0C] tracking-tight leading-tight line-clamp-1">
                              {item.title}
                            </h3>
                            <p className="font-ui text-[9.5px] text-neutral-600 leading-snug line-clamp-2 mt-0.5">
                              {item.description}
                            </p>
                          </div>

                          {/* Encased Image Thumbnail on Mobile */}
                          <div className="relative w-18 h-14 rounded-lg overflow-hidden shrink-0 border border-white/90 shadow-[inset_0_1.5px_2px_rgba(255,255,255,1),0_4px_12px_rgba(0,0,0,0.06)]">
                            <Image
                              src={item.image}
                              alt={item.alt}
                              fill
                              sizes="75px"
                              className="size-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-white/30 via-transparent to-white/10 pointer-events-none" />
                          </div>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1 mt-1.5">
                          {item.tags.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center px-1.5 py-0.5 rounded font-ui text-[7.5px] font-medium bg-white/55 backdrop-blur-md text-neutral-700 border border-white/70 shadow-[inset_0_0.8px_1px_rgba(255,255,255,0.7)]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Action CTA */}
                      <div className="pt-1.5 border-t border-black/[0.05] flex items-center justify-between">
                        <span className="font-ui text-[9.5px] font-semibold text-neutral-800">
                          Explore Product
                        </span>
                        <div className="w-5.5 h-5.5 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white flex items-center justify-center shrink-0 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.3),0_2px_6px_rgba(0,0,0,0.2)]">
                          <ArrowRight className="w-2.5 h-2.5 text-white" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    // DESKTOP & TABLET TWO-COLUMN SPLIT LAYOUT
                    <div className="flex h-full gap-3.5 md:gap-4.5">
                      {/* Left Column: Services Card Content */}
                      <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                        <div>
                          {/* Top Row: Icon Bubble & Number Pill */}
                          <div className="flex items-center justify-between">
                            <div className="w-8 h-8 sm:w-8.5 sm:h-8.5 md:w-9 md:h-9 rounded-xl bg-white/60 group-hover:bg-white/85 backdrop-blur-xl border border-white/90 shadow-[inset_0_1.5px_2px_rgba(255,255,255,1),0_4px_12px_rgba(0,0,0,0.04)] flex items-center justify-center text-[#0A0A0C] transition-all duration-300">
                              <IconComp className="w-4 h-4 md:w-4.5 md:h-4.5 text-[#0A0A0C]" />
                            </div>

                            <div className="inline-flex items-center px-2 py-0.5 sm:px-2.5 sm:py-0.5 rounded-full bg-white/50 backdrop-blur-md border border-white/70 shadow-[inset_0_0.8px_1px_rgba(255,255,255,0.8)]">
                              <span className="font-mono text-[8.5px] sm:text-[10px] md:text-[10.5px] font-bold text-neutral-800 tracking-wider">
                                {item.number}
                              </span>
                            </div>
                          </div>

                          {/* Category Label */}
                          <div className="mt-1.5 sm:mt-2">
                            <span className="font-ui text-[7.5px] sm:text-[9px] md:text-[9.5px] font-semibold tracking-wider uppercase text-neutral-500 line-clamp-1 block">
                              {item.category}
                            </span>
                          </div>

                          {/* Product Title Matching Services Card Brand Typography */}
                          <h3 className="font-brand text-[14px] sm:text-[16.5px] md:text-[18px] font-bold text-[#0A0A0C] tracking-tight leading-[1.2] mt-0.5 group-hover:text-black transition-colors line-clamp-1">
                            {item.title}
                          </h3>

                          {/* Product Description */}
                          <p className="font-ui text-[10px] sm:text-[11px] md:text-[12px] leading-snug text-neutral-600 font-normal mt-1 sm:mt-1.5 line-clamp-2">
                            {item.description}
                          </p>

                          {/* Capabilities Water Glass Tags */}
                          <div className="flex flex-wrap gap-1 sm:gap-1.5 mt-1.5 sm:mt-2.5">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="inline-flex items-center px-1.5 py-0.5 rounded sm:rounded-md font-ui text-[7.5px] sm:text-[9px] md:text-[9.5px] font-medium bg-white/50 hover:bg-white/65 backdrop-blur-md text-neutral-700 border border-white/70 shadow-[inset_0_0.8px_1px_rgba(255,255,255,0.7)] transition-colors"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Bottom Action CTA Matching Hero Obsidian Circle Button */}
                        <div className="pt-1.5 sm:pt-2 border-t border-black/[0.05] flex items-center justify-between">
                          <span className="font-ui text-[9.5px] sm:text-[11px] md:text-[11.5px] font-semibold text-neutral-800 group-hover:text-[#0A0A0C] transition-colors">
                            Explore Product
                          </span>
                          <div className="w-5.5 h-5.5 sm:w-6.5 sm:h-6.5 md:w-7 md:h-7 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white flex items-center justify-center shrink-0 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.3),0_2px_6px_rgba(0,0,0,0.2)] group-hover:scale-105 transition-all duration-200">
                            <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5 text-white transition-transform duration-200 group-hover:translate-x-0.5" />
                          </div>
                        </div>
                      </div>

                      {/* Right Column: Encased Water Glass Product Image Lens */}
                      <div className="relative w-[170px] sm:w-[200px] md:w-[230px] h-full rounded-xl sm:rounded-2xl overflow-hidden shrink-0 border border-white/95 shadow-[inset_0_2px_3px_rgba(255,255,255,1),inset_0_-1px_2px_rgba(255,255,255,0.4),0_8px_24px_rgba(0,0,0,0.08)] bg-white/30 backdrop-blur-xl">
                        <Image
                          src={item.image}
                          alt={item.alt}
                          fill
                          sizes="(max-width: 768px) 170px, 230px"
                          className="size-full object-cover contrast-[1.04] brightness-[1.01]"
                          priority
                        />

                        {/* Water Glass Morphic Lens Sheen */}
                        <div
                          className="absolute inset-0 bg-gradient-to-tr from-white/35 via-transparent to-white/20 pointer-events-none z-10"
                          aria-hidden="true"
                        />

                        {/* Top Specular Glint along Image Upper Bevel */}
                        <div
                          className="absolute top-0 inset-x-2 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none z-10"
                          aria-hidden="true"
                        />

                        {/* Liquid Bottom Refraction Glow */}
                        <div
                          className="absolute bottom-0 inset-x-0 h-1/4 bg-gradient-to-t from-white/30 via-white/5 to-transparent pointer-events-none z-10"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* ── Bottom Controls: Frosted Pill Navigation Tabs with Autoplay Progress ── */}
      <div className="flex items-center gap-1.5 sm:gap-2 mt-2 sm:mt-2.5 z-30">
        {/* Left Arrow (Desktop / Tablet) */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous product"
          className="hidden sm:flex w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/70 hover:bg-white/95 backdrop-blur-xl border border-white/90 shadow-[inset_0_1px_1.5px_rgba(255,255,255,1),0_2px_6px_rgba(0,0,0,0.04)] items-center justify-center text-neutral-700 hover:text-black transition-all cursor-pointer"
        >
          <ChevronLeft className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
        </button>

        {/* 4 Product Tabs */}
        <div
          role="tablist"
          aria-label="Product categories"
          className="inline-flex items-center gap-1 p-0.5 sm:p-1 rounded-full bg-white/60 backdrop-blur-xl border border-white/80 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.9),0_4px_16px_rgba(0,0,0,0.03)]"
        >
          {PRODUCTS_DATA.map((item, idx) => {
            const isSelected = idx === activeIndex;

            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`product-tab-${idx}`}
                aria-controls="product-stage-carousel-panel"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => handleSelectTab(idx)}
                className={`relative group flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 md:px-3.5 py-0.5 sm:py-1 rounded-full font-ui text-[8.5px] sm:text-[10px] md:text-[10.5px] font-semibold transition-all duration-300 cursor-pointer overflow-hidden outline-none ${
                  isSelected
                    ? "text-[#0A0A0C] bg-white shadow-[inset_0_1px_1.5px_rgba(255,255,255,1),0_2px_8px_rgba(0,0,0,0.06)]"
                    : "text-neutral-500 hover:text-neutral-800 hover:bg-white/40"
                }`}
              >
                <span className="font-mono text-[7.5px] sm:text-[9px] opacity-60">
                  {item.number}
                </span>
                <span className="whitespace-nowrap">{item.category}</span>

                {/* Autoplay Active Progress Bar */}
                {isSelected && (
                  <div
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-neutral-900/80"
                    style={{
                      transformOrigin: "0% 50%",
                      transform: `scaleX(${progress / 100})`,
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Arrow (Desktop / Tablet) */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next product"
          className="hidden sm:flex w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/70 hover:bg-white/95 backdrop-blur-xl border border-white/90 shadow-[inset_0_1px_1.5px_rgba(255,255,255,1),0_2px_6px_rgba(0,0,0,0.04)] items-center justify-center text-neutral-700 hover:text-black transition-all cursor-pointer"
        >
          <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
        </button>
      </div>
    </div>
  );
}
