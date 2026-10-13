"use client";

import React from "react";
import Image from "next/image";

export default function WorkStageCarousel() {
  return (
    <section className="relative w-full select-none overflow-hidden font-ui py-2 sm:py-4 md:py-6">
      {/* ═══════════════════════════════════════════════════════════════════
          EXPANSIVE THEATER PRESENTATION STAGE
          1. Top: Cybernetic Robot Arm holding silver dome cloche lid above
          2. Middle: Interactive Product Cards in Services style between the plates
          3. Bottom: Businessman Arm in black suit holding silver platter below
          4. Mobile: 100% isolated via .stage-robot-mobile & .stage-plate-mobile (Untouched)
          5. Desktop: Co-axial mathematical alignment at 50vw center
          ═══════════════════════════════════════════════════════════════════ */}
      <div className="relative w-full min-h-[580px] sm:min-h-[680px] md:min-h-[940px] lg:min-h-[1080px] xl:min-h-[1180px] flex items-center justify-center">

        {/* ── 1. TOP ROBOT ARM & CLOCHE DOME ──
            On Mobile: .stage-robot-mobile keeps exact verified alignment (untouched).
            On Desktop: Sits cleanly below 'What We’ve Built to Date.' with generous breathing room,
            while hovering gracefully above the product cards. */}
        <div
          className="stage-robot-mobile stage-robot-desktop absolute top-[-10px] sm:top-[-20px] md:-top-4 lg:-top-6 xl:-top-8 shrink-0 pointer-events-none select-none z-10 animate-robot-float"
        >
          <div className="w-full h-auto">
            <Image
              src="/work-stage-robot-v2.png"
              alt="Futuristic cybernetic robotic hand holding silver dome cloche lid"
              width={1124}
              height={637}
              priority
              className="w-full h-auto object-contain object-right drop-shadow-[0_24px_48px_rgba(0,0,0,0.12)] pointer-events-none select-none"
              sizes="(max-width: 768px) 120vw, (max-width: 1280px) 80vw, 78vw"
            />
          </div>
        </div>

        {/* ── 2. CENTER STAGE: SHOWCASE VIDEO BETWEEN THE PLATES (Floating 3D Glass Showcase Sphere) ── */}
        <div className="relative z-30 w-full flex flex-col items-center justify-center translate-y-0 sm:translate-y-2 md:translate-y-4 lg:translate-y-4 xl:translate-y-4 my-auto px-0 sm:px-4">
          {/* Subtle Warm Amber & Gold Ambient Radiance perfectly centered behind the globe */}
          <div className="absolute w-[320px] sm:w-[340px] md:w-[460px] lg:w-[540px] aspect-square rounded-full bg-gradient-to-t from-amber-300/25 via-orange-200/10 to-transparent blur-[50px] sm:blur-[65px] pointer-events-none -z-10" />

          {/* Seamless Floating Holographic Sphere (Scaled prominently on mobile, refined on desktop) */}
          <div className="relative flex items-center justify-center w-[130vw] max-w-[520px] sm:w-full sm:max-w-[480px] md:max-w-[640px] lg:max-w-[780px] xl:max-w-[860px] aspect-video">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="/product-poster.webp"
              aria-label="WhiteSea engineered digital products showcase animation"
              className="w-full h-full object-contain pointer-events-none select-none"
              style={{
                WebkitMaskImage:
                  "radial-gradient(circle closest-side at 50% 50%, black 0%, black 68%, rgba(0, 0, 0, 0.85) 78%, rgba(0, 0, 0, 0.3) 84%, transparent 89%)",
                maskImage:
                  "radial-gradient(circle closest-side at 50% 50%, black 0%, black 68%, rgba(0, 0, 0, 0.85) 78%, rgba(0, 0, 0, 0.3) 84%, transparent 89%)",
                transform: "translateZ(0)",
              }}
            >
              <source src="/product.webm" type="video/webm" />
              <source src="/product.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        {/* ── 3. BOTTOM HUMAN SUIT ARM & SILVER PLATTER ──
            On Mobile: .stage-plate-mobile keeps exact verified alignment (untouched).
            On Desktop: .stage-plate-desktop scales platter to 80vw-82vw and anchors slightly lower
            so the product cards and tabs sit comfortably above the silver serving plate. */}
        <div
          className="stage-plate-mobile stage-plate-desktop absolute bottom-0 md:-bottom-2 lg:-bottom-4 xl:-bottom-6 shrink-0 pointer-events-none select-none z-10"
        >
          <div className="w-full h-auto">
            <Image
              src="/work-stage-plate.png"
              alt="Human businessman hand in black suit holding silver platter plate"
              width={1021}
              height={365}
              priority
              className="w-full h-auto object-contain object-left drop-shadow-[0_28px_56px_rgba(0,0,0,0.15)] pointer-events-none select-none"
              sizes="(max-width: 768px) 128vw, (max-width: 1280px) 82vw, 80vw"
            />
          </div>
        </div>

        {/* ── 4. NARRATIVE CALLOUT: AI & AUTOMATION (Robot Hand Side) ── */}
        {/* Desktop Card */}
        <div className="hidden md:flex absolute top-[14%] lg:top-[16%] xl:top-[18%] right-6 lg:right-10 xl:right-14 z-20 max-w-[270px] lg:max-w-[300px] flex-col items-end text-right pointer-events-none select-none">
          <div className="relative rounded-2xl p-4 lg:p-5 bg-white/[0.38] backdrop-blur-2xl border border-white/60 shadow-[0_16px_36px_rgba(0,0,0,0.04),inset_0_1px_1px_rgba(255,255,255,0.7)]">
            <div className="flex items-center justify-end gap-1.5 mb-2">
              <span className="text-[11px] font-medium tracking-wide text-neutral-500 uppercase">
                Intelligent Tech
              </span>
              <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse shadow-[0_0_8px_rgba(14,165,233,0.6)]" />
            </div>
            <h3 className="font-brand font-bold text-base lg:text-lg text-[#0A0A0C] tracking-tight">
              AI & Automation
            </h3>
            <p className="mt-1.5 text-xs lg:text-[13px] text-neutral-600 leading-relaxed font-ui">
              Smart systems and automated workflows that run your business operations 24/7 with zero manual effort.
            </p>
          </div>
        </div>

        {/* Mobile Badge (Top Right) */}
        <div className="md:hidden absolute top-1 right-3 z-20 pointer-events-none select-none">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.45] backdrop-blur-xl border border-white/60 shadow-xs text-[11px] font-medium text-neutral-800">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
            <span>AI & Automation</span>
          </div>
        </div>

        {/* ── 5. NARRATIVE CALLOUT: REAL BUSINESS GROWTH (Human Business Hand Side) ── */}
        {/* Desktop Card */}
        <div className="hidden md:flex absolute bottom-[14%] lg:bottom-[16%] xl:bottom-[18%] left-6 lg:left-10 xl:left-14 z-20 max-w-[270px] lg:max-w-[300px] flex-col items-start text-left pointer-events-none select-none">
          <div className="relative rounded-2xl p-4 lg:p-5 bg-white/[0.38] backdrop-blur-2xl border border-white/60 shadow-[0_16px_36px_rgba(0,0,0,0.04),inset_0_1px_1px_rgba(255,255,255,0.7)]">
            <div className="flex items-center justify-start gap-1.5 mb-2">
              <span className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
              <span className="text-[11px] font-medium tracking-wide text-neutral-500 uppercase">
                Commercial Scale
              </span>
            </div>
            <h3 className="font-brand font-bold text-base lg:text-lg text-[#0A0A0C] tracking-tight">
              Real Business Growth
            </h3>
            <p className="mt-1.5 text-xs lg:text-[13px] text-neutral-600 leading-relaxed font-ui">
              Custom software engineered to solve your bottlenecks, save hours of manual work, and scale your revenue.
            </p>
          </div>
        </div>

        {/* Mobile Badge (Bottom Left) */}
        <div className="md:hidden absolute bottom-2 left-3 z-20 pointer-events-none select-none">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.45] backdrop-blur-xl border border-white/60 shadow-xs text-[11px] font-medium text-neutral-800">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <span>Real Business Growth</span>
          </div>
        </div>

      </div>
    </section>
  );
}
