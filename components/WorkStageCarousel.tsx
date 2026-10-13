"use client";

import React from "react";
import Image from "next/image";
import ProductStageCarousel from "@/components/ProductStageCarousel";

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
      <div className="relative w-full min-h-[580px] sm:min-h-[680px] md:min-h-[880px] lg:min-h-[1020px] xl:min-h-[1120px] flex items-center justify-center">

        {/* ── 1. TOP ROBOT ARM & CLOCHE DOME ──
            On Mobile: .stage-robot-mobile keeps exact verified alignment (untouched).
            On Desktop: .stage-robot-desktop is elevated (-top-28 to -top-36) so the cloche dome
            is gracefully lifted high above the product cards, maintaining a wide open theatrical gap. */}
        <div
          className="stage-robot-mobile stage-robot-desktop absolute top-[-10px] sm:top-[-20px] md:-top-16 lg:-top-28 xl:-top-36 shrink-0 pointer-events-none select-none z-10 animate-robot-float"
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

        {/* ── 2. CENTER STAGE: CARDS BETWEEN THE PLATES (Mobile App, Website, Automations, Cloud & Systems) ── */}
        <div className="relative z-30 w-full flex flex-col items-center justify-center translate-y-2 sm:translate-y-3 md:translate-y-5 lg:translate-y-7 my-auto">
          {/* Subtle Warm Amber Glow reflecting in the space between the plates */}
          <div className="absolute w-[260px] sm:w-[380px] md:w-[520px] lg:w-[680px] h-[120px] sm:h-[160px] md:h-[200px] rounded-full bg-gradient-to-t from-amber-300/20 via-orange-300/10 to-transparent blur-[45px] sm:blur-[60px] pointer-events-none -z-10" />

          {/* Connected Product Stage Carousel in Services Card Water-Glass Style */}
          <ProductStageCarousel />
        </div>

        {/* ── 3. BOTTOM HUMAN SUIT ARM & SILVER PLATTER ──
            On Mobile: .stage-plate-mobile keeps exact verified alignment (untouched).
            On Desktop: .stage-plate-desktop scales platter to 80vw-82vw and anchors slightly lower
            so the product cards and tabs sit comfortably above the silver serving plate. */}
        <div
          className="stage-plate-mobile stage-plate-desktop absolute bottom-0 md:-bottom-4 lg:-bottom-6 xl:-bottom-8 shrink-0 pointer-events-none select-none z-10"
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

      </div>
    </section>
  );
}
