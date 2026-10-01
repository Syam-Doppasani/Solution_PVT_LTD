"use client";

import React from "react";
import Image from "next/image";
import {
  Play,
  ArrowRight,
  Sparkles,
  Lightbulb,
  Users,
  TrendingUp,
  Target,
  Cpu,
  Cloud,
  Code,
  BarChart3,
} from "lucide-react";
import ScrollFramePlayer from "@/components/ScrollFramePlayer";

/* ─────────────────────────────── Constants ─────────────────────────────── */

const TRUSTED_PARTNERS = [
  { name: "Microsoft", logo: "microsoft" },
  { name: "Google", logo: "google" },
  { name: "NVIDIA", logo: "nvidia" },
  { name: "Meta", logo: "meta" },
  { name: "OpenAI", logo: "openai" },
  { name: "Amazon", logo: "amazon" },
] as const;

/* ─────────────────────────── Partner Logo SVGs ─────────────────────────── */

function MicrosoftLogo() {
  return (
    <svg viewBox="0 0 23 23" className="w-4 h-4 mr-1.5" aria-hidden="true">
      <rect x="0" y="0" width="10.5" height="10.5" fill="#F25022" />
      <rect x="12.5" y="0" width="10.5" height="10.5" fill="#7FBA00" />
      <rect x="0" y="12.5" width="10.5" height="10.5" fill="#00A4EF" />
      <rect x="12.5" y="12.5" width="10.5" height="10.5" fill="#FFB900" />
    </svg>
  );
}

function GoogleLogo() {
  return (
    <span className="font-brand font-semibold text-[18px] sm:text-[20px] tracking-[-0.02em] text-neutral-700">
      Google
    </span>
  );
}

function NvidiaLogo() {
  return (
    <span className="flex items-center gap-1 font-bold text-[18px] sm:text-[20px] tracking-[-0.02em] text-neutral-700 uppercase">
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
        <path d="M8.948 8.798V6.96c.186-.012.372-.018.564-.018 3.636-.006 5.862 2.868 5.862 2.868s-2.514 3.264-5.196 3.264c-.444 0-.87-.078-1.23-.228V9.186c1.596.168 1.92.81 2.886 2.262l2.148-1.818s-1.476-1.698-3.75-1.698a6.62 6.62 0 0 0-1.284.132v-.266zm0-4.8V2.376A12.3 12.3 0 0 1 10.122 2C15.6 2 19.566 5.784 19.566 5.784s-4.458 5.1-8.568 5.1c-.72 0-1.392-.12-2.05-.312V6.96c2.904.144 4.932-2.298 4.932-2.298S11.85 2.298 8.948 3.998zm0 11.286v1.152c-.42-.156-.84-.282-1.284-.282-2.34 0-4.626 2.064-4.626 2.064s1.602 1.704 4.32 1.704c.552 0 1.08-.084 1.59-.24v.276S6.93 22 3.702 19.29c-1.116-.936-1.74-1.596-1.74-1.596S4.2 14.814 8.948 15.284zm0-6.098v3.612c-4.02-.558-5.376 2.544-5.376 2.544s1.386 2.34 4.092 2.34c.444 0 .87-.06 1.284-.186v.276l-.288.102c-2.988.912-5.55-.96-5.55-.96-1.692-1.314-2.868-3.06-2.868-3.06s2.466-3.546 6.432-3.546c.768 0 1.506.12 2.274.378v-.5z" />
      </svg>
      NVIDIA
    </span>
  );
}

function MetaLogo() {
  return (
    <span className="flex items-center gap-1.5 font-semibold text-[18px] sm:text-[20px] tracking-[-0.01em] text-neutral-700">
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
        <path d="M6.915 4.03c-1.968 0-3.541 1.627-4.423 3.32-.882 1.693-1.412 3.813-1.412 5.656 0 .893.122 1.737.424 2.486.302.75.78 1.399 1.474 1.792.42.239.949.37 1.509.37 1.027 0 1.946-.473 2.787-1.18.842-.708 1.608-1.698 2.336-2.857l.591-.94c.945-1.503 2.032-3.231 3.394-4.443C14.867 7.085 16.19 6.434 17.596 6.434c1.677 0 3.008.673 3.893 1.823.885 1.149 1.346 2.73 1.346 4.575 0 1.678-.419 3.482-1.203 5.06-.783 1.577-1.925 2.926-3.42 3.693l-.656-.998c1.26-.68 2.268-1.863 2.972-3.266.704-1.403 1.078-3.01 1.078-4.49 0-1.603-.388-2.885-1.088-3.793-.7-.908-1.725-1.376-3.022-1.376-1.207 0-2.375.59-3.597 1.71-1.041.956-2.073 2.259-3.058 3.623l-.515.819c-.755 1.2-1.554 2.276-2.437 3.025-.884.749-1.819 1.158-2.83 1.158-.4 0-.78-.095-1.113-.264-.498-.251-.878-.653-1.13-1.173-.254-.52-.385-1.165-.385-1.895 0-1.663.47-3.577 1.26-5.13.793-1.558 1.96-2.839 3.417-2.839.414 0 .808.08 1.179.234l-.411 1.131a2.034 2.034 0 0 0-.768-.137z" />
      </svg>
      Meta
    </span>
  );
}

function OpenAILogo() {
  return (
    <span className="flex items-center gap-1.5 font-semibold text-[18px] sm:text-[20px] tracking-[-0.01em] text-neutral-700">
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
        <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.896zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.612-1.5z" />
      </svg>
      OpenAI
    </span>
  );
}

function AmazonLogo() {
  return (
    <span className="font-brand font-bold text-[20px] sm:text-[22px] tracking-[-0.03em] text-neutral-700 italic">
      amazon
    </span>
  );
}

/* ────────────────────────── Partner Logo Renderer ──────────────────────── */

function PartnerLogo({ partner }: { partner: (typeof TRUSTED_PARTNERS)[number] }) {
  switch (partner.logo) {
    case "microsoft":
      return (
        <span className="flex items-center font-semibold text-[17px] sm:text-[19px] tracking-[-0.01em] text-neutral-700">
          <MicrosoftLogo />
          Microsoft
        </span>
      );
    case "google":
      return <GoogleLogo />;
    case "nvidia":
      return <NvidiaLogo />;
    case "meta":
      return <MetaLogo />;
    case "openai":
      return <OpenAILogo />;
    case "amazon":
      return <AmazonLogo />;
    default:
      return null;
  }
}
/* ─────────────────────────────────────────────────────────────────────────────
   🎛️ MANUAL SIZE & POSITION CONTROLS:
   Adjust these values directly to fine-tune the hands and middle video:
   ───────────────────────────────────────────────────────────────────────────── */

/** 1. HAND SIZES (% of screen width, e.g. 48, 52, 56). Bigger = larger hands */
export const HUMAN_HAND_SIZE = 48;
export const ROBOT_HAND_SIZE = 52;

/** 2. VERTICAL POSITIONS (% from top of visual zone):
 * - HUMAN_HAND_TOP: ~32-36% (Safely below navbar, reaching down in 'giving' gesture)
 * - ROBOT_HAND_TOP: ~68-74% (Lower-right, reaching up in 'taking' gesture, below video)
 */
export const HUMAN_HAND_TOP = 34;
export const ROBOT_HAND_TOP = 72;

/** 3. CENTER VIDEO DIMENSIONS (in pixels on desktop) */
export const VIDEO_WIDTH = 520;
export const VIDEO_HEIGHT = 292;

/* ─────────────────────────── Floating Chips Data ─────────────────────────── */

const BUSINESS_CHIPS = [
  { icon: Lightbulb, label: "Ideas & Strategy", pos: "top-[26%] left-[3%] xl:left-[5%]" },
  { icon: Users, label: "Client Experience", pos: "top-[12%] left-[16%] xl:left-[19%]" },
  { icon: TrendingUp, label: "Revenue Growth", pos: "top-[22%] left-[30%] xl:left-[33%]" },
  { icon: Target, label: "Clear Goals", pos: "top-[70%] left-[10%] xl:left-[13%]" },
];

const TECH_CHIPS = [
  { icon: Cpu, label: "AI & Automation", pos: "top-[12%] right-[22%] xl:right-[25%]" },
  { icon: Cloud, label: "Cloud Systems", pos: "top-[24%] right-[6%] xl:right-[8%]" },
  { icon: Code, label: "Custom Software", pos: "top-[38%] right-[15%] xl:right-[18%]" },
  { icon: BarChart3, label: "Data & Analytics", pos: "top-[82%] right-[8%] xl:right-[10%]" },
];

/* ─────────────────────────── Hero Component ────────────────────────────── */

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Hero — We bridge business and technology"
      className="relative overflow-hidden bg-[#FAFAF9] flex flex-col justify-between pt-20 sm:pt-24 lg:pt-28 min-h-screen"
    >
      {/* ── 1. Visual Zone: Big Hands (Giving from Upper-Left & Taking from Lower-Right) + Centered Video + Side Chips ── */}
      <div className="relative w-full overflow-hidden flex items-center justify-center min-h-[300px] sm:min-h-[340px] md:min-h-[370px] lg:min-h-[400px] xl:min-h-[420px]">
        {/* Left Floating Business Chips (Framing Human Hand) */}
        {BUSINESS_CHIPS.map((chip) => {
          const Icon = chip.icon;
          return (
            <div
              key={chip.label}
              className={`absolute hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200/80 shadow-[0_6px_18px_-4px_rgba(0,0,0,0.06)] text-[12px] font-semibold text-neutral-800 transition-all duration-300 hover:scale-105 hover:bg-white hover:shadow-md cursor-default select-none z-20 ${chip.pos}`}
            >
              <span className="w-5 h-5 rounded-full bg-amber-50 text-amber-600 border border-amber-200/60 flex items-center justify-center">
                <Icon className="w-3 h-3" />
              </span>
              <span>{chip.label}</span>
            </div>
          );
        })}

        {/* Right Floating Technology Chips (Framing Robot Hand) */}
        {TECH_CHIPS.map((chip) => {
          const Icon = chip.icon;
          return (
            <div
              key={chip.label}
              className={`absolute hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200/80 shadow-[0_6px_18px_-4px_rgba(0,0,0,0.06)] text-[12px] font-semibold text-neutral-800 transition-all duration-300 hover:scale-105 hover:bg-white hover:shadow-md cursor-default select-none z-20 ${chip.pos}`}
            >
              <span className="w-5 h-5 rounded-full bg-sky-50 text-sky-600 border border-sky-200/60 flex items-center justify-center">
                <Icon className="w-3 h-3" />
              </span>
              <span>{chip.label}</span>
            </div>
          );
        })}

        {/* Left: Businessman hand (Business Owner - GIVING gesture from UPPER-LEFT) */}
        <div
          className="absolute left-0 shrink-0 flex justify-start items-center transition-all duration-300 pointer-events-none select-none z-10"
          style={{
            width: `${HUMAN_HAND_SIZE}%`,
            maxWidth: "1050px",
            top: `${HUMAN_HAND_TOP}%`,
            transform: "translateY(-50%)",
          }}
        >
          <Image
            src="/businessman-hand.png"
            alt="Business owner's hand reaching down from upper-left in giving gesture"
            width={1376}
            height={768}
            priority
            className="w-full h-auto object-contain object-left pointer-events-none select-none drop-shadow-sm"
            sizes="(max-width: 768px) 55vw, 50vw"
          />
        </div>

        {/* Center: Frame animation video (Feathered 3D Floating Mockup) */}
        <div
          className="relative z-20 flex flex-col items-center justify-center pointer-events-auto transition-all duration-300"
          style={{
            width: `min(${VIDEO_WIDTH}px, 62vw)`,
            height: `min(${VIDEO_HEIGHT}px, calc(62vw * 9 / 16))`,
          }}
        >
          {/* Soft ambient aura so it blends like a 3D hologram rather than a video player */}
          <div
            className="absolute inset-[-14%] rounded-full bg-gradient-to-tr from-amber-200/20 via-sky-200/25 to-indigo-200/20 blur-2xl pointer-events-none -z-10"
            aria-hidden="true"
          />
          <ScrollFramePlayer
            totalFrames={300}
            fps={30}
            className="w-full h-full"
          />
        </div>

        {/* Right: Robot hand (Technology - TAKING/RECEIVING gesture from LOWER-RIGHT) */}
        <div
          className="absolute right-0 shrink-0 flex justify-end items-center transition-all duration-300 pointer-events-none select-none z-10"
          style={{
            width: `${ROBOT_HAND_SIZE}%`,
            maxWidth: "1050px",
            top: `${ROBOT_HAND_TOP}%`,
            transform: "translateY(-50%)",
          }}
        >
          <Image
            src="/robot-hand-taking.png"
            alt="Robotic hand cupped open reaching up from lower-right in taking gesture"
            width={667}
            height={219}
            priority
            className="w-full h-auto object-contain object-right pointer-events-none select-none drop-shadow-sm"
            sizes="(max-width: 768px) 55vw, 50vw"
          />
        </div>
      </div>

      {/* ── 2. Text Content Zone (Compact & Centered directly below visuals) ── */}
      <div className="relative z-10 flex flex-col items-center px-4 sm:px-6 md:px-10 -mt-1 sm:-mt-2">
        {/* Eyebrow Tag */}
        <div className="mb-2 sm:mb-2.5">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-neutral-200 shadow-sm text-[12px] sm:text-[13px] font-medium text-neutral-600 select-none">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
            Engineering · AI · Automation · Digital Products
          </span>
        </div>

        {/* Display Headline */}
        <h1 className="text-center max-w-[850px]">
          <span className="block font-brand font-extrabold text-[28px] sm:text-[36px] md:text-[44px] lg:text-[50px] xl:text-[54px] leading-[1.08] tracking-[-0.03em] text-[#0A0A0C]">
            Your Business Problem.
          </span>
          <span className="block mt-0.5 sm:mt-1">
            <span className="font-brand font-extrabold text-[28px] sm:text-[36px] md:text-[44px] lg:text-[50px] xl:text-[54px] leading-[1.08] tracking-[-0.03em] text-transparent bg-clip-text bg-gradient-to-r from-[#6b6b6b] via-[#8a8a8a] to-[#6b6b6b] italic">
              Our Digital
            </span>
            <span className="font-brand font-extrabold text-[28px] sm:text-[36px] md:text-[44px] lg:text-[50px] xl:text-[54px] leading-[1.08] tracking-[-0.03em] text-[#0A0A0C]">
              {" "}Solution.
            </span>
          </span>
        </h1>

        {/* Supporting Subtitle */}
        <p className="mt-2.5 sm:mt-3 text-center max-w-[580px] text-[13px] sm:text-[14px] md:text-[15px] leading-relaxed text-neutral-500 font-medium">
          From websites and mobile apps to AI, automation,
          <br className="hidden sm:block" />
          and custom software — we engineer technology around
          <br className="hidden sm:block" />
          the way your business actually works.
        </p>

        {/* CTA Buttons */}
        <div className="mt-4 sm:mt-5 flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3.5">
          {/* Primary CTA — Start a Project */}
          <a
            href="#inquiry"
            id="hero-cta-primary"
            className="group inline-flex items-center gap-2.5 pl-6 pr-4 py-2.5 rounded-full bg-[#0A0A0C] hover:bg-neutral-800 text-white font-semibold text-[14px] sm:text-[15px] transition-all duration-200 shadow-md hover:shadow-lg active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            <span>Start a Project</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>

          {/* Secondary CTA — Explore Services */}
          <a
            href="#services"
            id="hero-cta-secondary"
            className="group inline-flex items-center gap-2.5 pl-4 pr-6 py-2.5 rounded-full bg-white hover:bg-neutral-50 border border-neutral-200 text-neutral-900 font-semibold text-[14px] sm:text-[15px] transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            <span className="w-6 h-6 rounded-full bg-neutral-100 flex items-center justify-center transition-colors group-hover:bg-neutral-200">
              <Play className="w-3 h-3 text-neutral-700 fill-neutral-700" aria-hidden="true" />
            </span>
            <span>Explore Services</span>
          </a>
        </div>
      </div>

      {/* ── 3. Trusted By Partner Logos Bar ── */}
      <div className="relative z-10 w-full pb-4 sm:pb-6 pt-5 sm:pt-6">
        {/* Divider Line */}
        <div className="max-w-5xl mx-auto px-6 sm:px-10">
          <div className="h-px bg-neutral-200 mb-3.5 sm:mb-4" aria-hidden="true" />
        </div>

        {/* Label */}
        <p className="text-center text-[10px] sm:text-[11px] font-semibold text-neutral-400 uppercase tracking-[0.2em] mb-3 sm:mb-4 select-none">
          Built with technologies trusted worldwide
        </p>

        {/* Partner Logos Row */}
        <div className="max-w-6xl mx-auto px-6 sm:px-10">
          <div className="flex items-center justify-center gap-6 sm:gap-8 md:gap-10 lg:gap-12 flex-wrap select-none">
            {TRUSTED_PARTNERS.map((partner, index) => (
              <React.Fragment key={partner.name}>
                <div
                  className="flex items-center opacity-50 hover:opacity-100 transition-opacity duration-200 cursor-default"
                  title={partner.name}
                >
                  <PartnerLogo partner={partner} />
                </div>
                {index < TRUSTED_PARTNERS.length - 1 && (
                  <div
                    className="hidden sm:block w-px h-6 bg-neutral-200"
                    aria-hidden="true"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
