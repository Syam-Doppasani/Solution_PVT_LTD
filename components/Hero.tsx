"use client";

import React from "react";
import Image from "next/image";
import { Play, ArrowRight, Lightbulb, Users, ChartBar, Target, Cpu, Cloud, Code, Database } from "lucide-react";
import ScrollFramePlayer from "@/components/ScrollFramePlayer";

/* ─────────────────────────────────────────────────────────────────────────────
   🎛️ MANUAL SIZE & POSITION CONTROLS (Preserved as requested):
   Adjust these values directly to fine-tune the hands and middle video
   ───────────────────────────────────────────────────────────────────────────── */

/** 1. HAND SIZES (% of screen width) */
export const HUMAN_HAND_SIZE = 48;
export const ROBOT_HAND_SIZE = 52;

/** 2. VERTICAL POSITIONS (% from top of visual zone):
 * - HUMAN_HAND_TOP: ~32-36% (Below navbar, reaching down in giving gesture)
 * - ROBOT_HAND_TOP: ~68-74% (Lower-right, reaching up in taking gesture, below video)
 */
export const HUMAN_HAND_TOP = 34;
export const ROBOT_HAND_TOP = 72;

/** 3. CENTER VIDEO DIMENSIONS (in pixels on desktop) */
export const VIDEO_WIDTH = 500;
export const VIDEO_HEIGHT = 281;

/* ─────────────────────────── Hero Component ────────────────────────────── */

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="WhiteSea Labs — Engineered Software & AI Solutions"
      className="relative overflow-hidden bg-[#F5F3EF] flex flex-col select-none md:min-h-screen"
    >
      {/* ── Background Layer 1: Ethereal Iridescent Soap Bubble ── */}
      <div
        className="absolute left-1/2 -translate-x-1/2 pointer-events-none select-none z-0"
        aria-hidden="true"
        style={{
          top: '1%',
          width: 'min(1000px, 90vw)',
          aspectRatio: '1 / 1',
          WebkitMaskImage: 'radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 35%, rgba(0,0,0,0.7) 45%, rgba(0,0,0,0.4) 50%, transparent 56%)',
          maskImage: 'radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 35%, rgba(0,0,0,0.7) 45%, rgba(0,0,0,0.4) 50%, transparent 56%)',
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

      {/* ── Background Layer 2: Subtle Warm Ambient Studio Lighting ── */}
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

      {/* ══════════════════════════════════════════════════════════════
          SECTION 1: Headline Text (On Top of Bubble)
      ══════════════════════════════════════════════════════════════ */}
      <div className="relative z-30 flex flex-col items-center px-4 sm:px-6 md:px-8 max-w-5xl mx-auto pt-16 sm:pt-24 lg:pt-28 text-center">
        <h1 className="max-w-[950px] mx-auto text-balance">
          <span className="block font-brand font-bold text-[44px] sm:text-[58px] md:text-[70px] lg:text-[78px] xl:text-[84px] leading-[1.04] tracking-[-0.035em] text-[#0A0A0C]">
            What can we build
          </span>
          <span className="block mt-0.5 sm:mt-1.5">
            <span className="font-brand font-bold text-[44px] sm:text-[58px] md:text-[70px] lg:text-[78px] xl:text-[84px] leading-[1.04] tracking-[-0.035em] text-[#0A0A0C] pr-2 sm:pr-3">
              for your
            </span>
            <span className="font-brand font-bold text-[44px] sm:text-[58px] md:text-[70px] lg:text-[78px] xl:text-[84px] leading-[1.04] tracking-[-0.035em] text-transparent bg-clip-text bg-[length:250%_auto] animate-intelligence-shimmer bg-gradient-to-r from-neutral-400 via-neutral-700 via-neutral-900 to-neutral-400">
              business?
            </span>
          </span>
        </h1>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 2: Visual Zone — Hands + Video (Centered in Bubble)
      ══════════════════════════════════════════════════════════════ */}
      <div className="relative w-full overflow-hidden flex items-center justify-center min-h-[250px] sm:min-h-[320px] md:min-h-[360px] lg:min-h-[400px] xl:min-h-[420px] z-10 -mt-4 sm:-mt-6">
        {/* ── Glowing Animated Circuit Lines (Matching Reference Image) ── */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none select-none z-10 hidden md:block"
          viewBox="0 0 1200 500"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="amberCircuit" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.5" />
              <stop offset="60%" stopColor="#FB923C" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#F97316" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="skyCircuit" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.5" />
              <stop offset="60%" stopColor="#38BDF8" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.05" />
            </linearGradient>
            <filter id="circuitGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Left Circuit Traces (Amber/Orange - Businessman Hand) */}
          <path d="M 220 50 C 260 100, 310 120, 420 180" fill="none" stroke="url(#amberCircuit)" strokeWidth="1.5" className="animate-energy-left" filter="url(#circuitGlow)" />
          <path d="M 100 130 C 180 140, 260 170, 400 200" fill="none" stroke="url(#amberCircuit)" strokeWidth="1.5" className="animate-energy-left" filter="url(#circuitGlow)" />
          <path d="M 380 90 C 400 120, 420 150, 450 190" fill="none" stroke="url(#amberCircuit)" strokeWidth="1.5" className="animate-energy-left" filter="url(#circuitGlow)" />
          <path d="M 240 430 C 280 380, 340 320, 430 250" fill="none" stroke="url(#amberCircuit)" strokeWidth="1.5" className="animate-energy-left" filter="url(#circuitGlow)" />

          {/* Right Circuit Traces (Sky/Cyan - Robotic Hand) */}
          <path d="M 980 50 C 940 100, 890 140, 780 220" fill="none" stroke="url(#skyCircuit)" strokeWidth="1.5" className="animate-energy-right" filter="url(#circuitGlow)" />
          <path d="M 1100 100 C 1020 130, 930 190, 800 250" fill="none" stroke="url(#skyCircuit)" strokeWidth="1.5" className="animate-energy-right" filter="url(#circuitGlow)" />
          <path d="M 1120 180 C 1040 220, 940 280, 820 310" fill="none" stroke="url(#skyCircuit)" strokeWidth="1.5" className="animate-energy-right" filter="url(#circuitGlow)" />
          <path d="M 980 430 C 930 380, 870 340, 780 320" fill="none" stroke="url(#skyCircuit)" strokeWidth="1.5" className="animate-energy-right" filter="url(#circuitGlow)" />

          {/* Circuit Connection Node Dots */}
          <circle cx="220" cy="50" r="3" fill="#F59E0B" opacity="0.8" />
          <circle cx="100" cy="130" r="3" fill="#F59E0B" opacity="0.8" />
          <circle cx="380" cy="90" r="3" fill="#F59E0B" opacity="0.8" />
          <circle cx="240" cy="430" r="3" fill="#F59E0B" opacity="0.8" />
          <circle cx="980" cy="50" r="3" fill="#0EA5E9" opacity="0.8" />
          <circle cx="1100" cy="100" r="3" fill="#0EA5E9" opacity="0.8" />
          <circle cx="1120" cy="180" r="3" fill="#0EA5E9" opacity="0.8" />
          <circle cx="980" cy="430" r="3" fill="#0EA5E9" opacity="0.8" />
        </svg>

        {/* ── Left Side Floating Badges: Businessman Hand (Matching Reference) ── */}
        {/* 1. Clients */}
        <div className="absolute top-[6%] sm:top-[7%] left-[10%] sm:left-[14%] md:left-[17%] z-20 pointer-events-auto select-none animate-hero-badge-1 hidden sm:inline-flex">
          <div className="group inline-flex items-center gap-2 sm:gap-2.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-amber-200/80 shadow-[0_4px_16px_-2px_rgba(245,158,11,0.22)] hover:shadow-[0_8px_24px_-2px_rgba(245,158,11,0.38)] hover:scale-105 transition-all duration-300 cursor-default">
            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-orange-100/90 flex items-center justify-center text-orange-600 shadow-xs group-hover:scale-110 transition-transform duration-200">
              <Users className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </span>
            <span className="font-semibold text-[11px] sm:text-[13px] text-neutral-800 tracking-tight">Clients</span>
          </div>
        </div>

        {/* 2. Ideas */}
        <div className="absolute top-[20%] sm:top-[24%] left-[2%] sm:left-[3%] md:left-[5%] z-20 pointer-events-auto select-none animate-hero-badge-2">
          <div className="group inline-flex items-center gap-1.5 sm:gap-2.5 px-2.5 py-1 sm:px-4 sm:py-2 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-amber-200/80 shadow-[0_4px_16px_-2px_rgba(245,158,11,0.22)] hover:shadow-[0_8px_24px_-2px_rgba(245,158,11,0.38)] hover:scale-105 transition-all duration-300 cursor-default">
            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-amber-100/90 flex items-center justify-center text-amber-600 shadow-xs group-hover:scale-110 transition-transform duration-200">
              <Lightbulb className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </span>
            <span className="font-semibold text-[10.5px] sm:text-[13px] text-neutral-800 tracking-tight">Ideas</span>
          </div>
        </div>

        {/* 3. Growth */}
        <div className="absolute top-[11%] sm:top-[14%] left-[24%] sm:left-[28%] md:left-[30%] z-20 pointer-events-auto select-none animate-hero-badge-3 hidden sm:inline-flex">
          <div className="group inline-flex items-center gap-2 sm:gap-2.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-amber-200/80 shadow-[0_4px_16px_-2px_rgba(245,158,11,0.22)] hover:shadow-[0_8px_24px_-2px_rgba(245,158,11,0.38)] hover:scale-105 transition-all duration-300 cursor-default">
            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-orange-100/90 flex items-center justify-center text-orange-600 shadow-xs group-hover:scale-110 transition-transform duration-200">
              <ChartBar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </span>
            <span className="font-semibold text-[11px] sm:text-[13px] text-neutral-800 tracking-tight">Growth</span>
          </div>
        </div>

        {/* 4. Goals */}
        <div className="absolute bottom-[8%] sm:bottom-[12%] left-[6%] sm:left-[12%] md:left-[16%] z-20 pointer-events-auto select-none animate-hero-badge-4">
          <div className="group inline-flex items-center gap-1.5 sm:gap-2.5 px-2.5 py-1 sm:px-4 sm:py-2 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-amber-200/80 shadow-[0_4px_16px_-2px_rgba(245,158,11,0.22)] hover:shadow-[0_8px_24px_-2px_rgba(245,158,11,0.38)] hover:scale-105 transition-all duration-300 cursor-default">
            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-rose-100/90 flex items-center justify-center text-rose-600 shadow-xs group-hover:scale-110 transition-transform duration-200">
              <Target className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </span>
            <span className="font-semibold text-[10.5px] sm:text-[13px] text-neutral-800 tracking-tight">Goals</span>
          </div>
        </div>

        {/* ── Right Side Floating Badges: Robotic Hand (Matching Reference) ── */}
        {/* 1. AI & Automation */}
        <div className="absolute top-[6%] sm:top-[7%] right-[4%] sm:right-[14%] md:right-[18%] z-20 pointer-events-auto select-none animate-hero-badge-1">
          <div className="group inline-flex items-center gap-1.5 sm:gap-2.5 px-2.5 py-1 sm:px-4 sm:py-2 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-sky-200/80 shadow-[0_4px_16px_-2px_rgba(14,165,233,0.22)] hover:shadow-[0_8px_24px_-2px_rgba(14,165,233,0.38)] hover:scale-105 transition-all duration-300 cursor-default">
            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-sky-100/90 flex items-center justify-center text-sky-600 shadow-xs group-hover:scale-110 transition-transform duration-200">
              <Cpu className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </span>
            <span className="font-semibold text-[10.5px] sm:text-[13px] text-neutral-800 tracking-tight">AI & Automation</span>
          </div>
        </div>

        {/* 2. Cloud Solutions */}
        <div className="absolute top-[16%] sm:top-[17%] right-[2%] sm:right-[4%] md:right-[6%] z-20 pointer-events-auto select-none animate-hero-badge-2 hidden sm:inline-flex">
          <div className="group inline-flex items-center gap-2 sm:gap-2.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-sky-200/80 shadow-[0_4px_16px_-2px_rgba(14,165,233,0.22)] hover:shadow-[0_8px_24px_-2px_rgba(14,165,233,0.38)] hover:scale-105 transition-all duration-300 cursor-default">
            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-blue-100/90 flex items-center justify-center text-blue-600 shadow-xs group-hover:scale-110 transition-transform duration-200">
              <Cloud className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </span>
            <span className="font-semibold text-[11px] sm:text-[13px] text-neutral-800 tracking-tight">Cloud Solutions</span>
          </div>
        </div>

        {/* 3. Custom Development */}
        <div className="absolute top-[28%] sm:top-[32%] right-[1%] sm:right-[2%] md:right-[4%] z-20 pointer-events-auto select-none animate-hero-badge-3">
          <div className="group inline-flex items-center gap-1.5 sm:gap-2.5 px-2.5 py-1 sm:px-4 sm:py-2 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-sky-200/80 shadow-[0_4px_16px_-2px_rgba(14,165,233,0.22)] hover:shadow-[0_8px_24px_-2px_rgba(14,165,233,0.38)] hover:scale-105 transition-all duration-300 cursor-default">
            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-indigo-100/90 flex items-center justify-center text-indigo-600 shadow-xs group-hover:scale-110 transition-transform duration-200">
              <Code className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </span>
            <span className="font-semibold text-[10.5px] sm:text-[13px] text-neutral-800 tracking-tight">Custom Development</span>
          </div>
        </div>

        {/* 4. Data & Analytics */}
        <div className="absolute bottom-[8%] sm:bottom-[12%] right-[6%] sm:right-[12%] md:right-[15%] z-20 pointer-events-auto select-none animate-hero-badge-4 hidden sm:inline-flex">
          <div className="group inline-flex items-center gap-2 sm:gap-2.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-sky-200/80 shadow-[0_4px_16px_-2px_rgba(14,165,233,0.22)] hover:shadow-[0_8px_24px_-2px_rgba(14,165,233,0.38)] hover:scale-105 transition-all duration-300 cursor-default">
            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-cyan-100/90 flex items-center justify-center text-cyan-600 shadow-xs group-hover:scale-110 transition-transform duration-200">
              <Database className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </span>
            <span className="font-semibold text-[11px] sm:text-[13px] text-neutral-800 tracking-tight">Data & Analytics</span>
          </div>
        </div>
        {/* Left: Businessman Hand */}
        <div
          className="absolute left-0 shrink-0 flex justify-start items-center transition-all duration-300 pointer-events-none select-none z-10"
          style={{
            width: `${HUMAN_HAND_SIZE}%`,
            maxWidth: "1050px",
            top: `${HUMAN_HAND_TOP}%`,
            transform: "translateY(-50%)",
          }}
        >
          <div className="w-full h-auto animate-hand-float-left">
            <Image
              src="/businessman-hand.png"
              alt="Business owner's hand reaching down in giving gesture"
              width={1376}
              height={768}
              priority
              className="w-full h-auto object-contain object-left pointer-events-none select-none"
              sizes="(max-width: 768px) 55vw, 50vw"
            />
          </div>
        </div>

        {/* Center: Frame Animation Video (Inside the Bubble) */}
        <div
          className="relative z-20 flex flex-col items-center justify-center pointer-events-auto transition-all duration-300"
          style={{
            width: `min(${VIDEO_WIDTH}px, 62vw)`,
            height: `min(${VIDEO_HEIGHT}px, calc(62vw * 9 / 16))`,
          }}
        >
          <div
            className="absolute inset-[-12%] rounded-full bg-gradient-to-tr from-amber-200/20 via-sky-200/25 to-indigo-200/20 blur-2xl pointer-events-none -z-10"
            aria-hidden="true"
          />
          <ScrollFramePlayer
            totalFrames={300}
            fps={30}
            className="w-full h-full"
          />
        </div>

        {/* Right: Robotic Hand */}
        <div
          className="absolute right-[-8%] shrink-0 flex justify-end items-center transition-all duration-300 pointer-events-none select-none z-10"
          style={{
            width: `${ROBOT_HAND_SIZE}%`,
            maxWidth: "1050px",
            top: `${ROBOT_HAND_TOP}%`,
            transform: "translateY(-50%)",
          }}
        >
          <div className="w-full h-auto animate-hand-float-right">
            <Image
              src="/robot-hand-taking.png"
              alt="Robotic hand cupped open reaching up in taking gesture"
              width={667}
              height={219}
              priority
              className="w-full h-auto object-contain object-right pointer-events-none select-none"
              sizes="(max-width: 768px) 55vw, 50vw"
            />
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 3: Subtitle + CTA Buttons (Below Bubble)
      ══════════════════════════════════════════════════════════════ */}
      <div className="relative z-20 flex flex-col items-center px-4 sm:px-6 md:px-8 max-w-5xl mx-auto -mt-2 sm:-mt-4 pb-10 sm:pb-16 lg:pb-20 text-center">
        <p className="max-w-[620px] mx-auto text-[15px] sm:text-[16px] md:text-[17px] leading-[1.58] text-neutral-600 font-normal text-balance">
          From websites and mobile apps to AI, automation,
          and custom software — we engineer technology around
          the way your business actually works.
        </p>

        {/* CTA Buttons */}
        <div className="mt-5 sm:mt-6 md:mt-7 flex flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto">
          {/* Primary CTA — Book A Call → */}
          <a
            href="/book-a-call"
            id="hero-cta-primary"
            className="group relative inline-flex items-center justify-center gap-2 h-12 sm:h-13 px-7 sm:px-8 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white font-medium text-[15px] sm:text-[16px] tracking-[-0.01em] shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.4),0_12px_24px_-4px_rgba(0,0,0,0.35)] hover:shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.5),0_18px_32px_-4px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            <span>Book A Call</span>
            <ArrowRight className="w-4 h-4 text-white ml-0.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </a>

          {/* Secondary CTA — ▶ Watch Video */}
          <a
            href="#services"
            id="hero-cta-secondary"
            className="group relative inline-flex items-center justify-center gap-2.5 h-12 sm:h-13 px-6 sm:px-7 rounded-full bg-white/80 hover:bg-white backdrop-blur-md border border-neutral-300/70 hover:border-neutral-400 text-[#0A0A0C] font-medium text-[15px] sm:text-[16px] tracking-[-0.01em] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_20px_-4px_rgba(0,0,0,0.1)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            <span className="w-6 h-6 rounded-full bg-[#18181B] text-white flex items-center justify-center shrink-0 shadow-xs transition-transform duration-200 group-hover:scale-105">
              <Play className="w-2.5 h-2.5 text-white fill-white ml-0.5" aria-hidden="true" />
            </span>
            <span>Watch Video</span>
          </a>
        </div>
      </div>
    </section>
  );
}
