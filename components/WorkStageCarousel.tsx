"use client";

import React from "react";
import Image from "next/image";

export default function WorkStageCarousel() {
  return (
    <section className="relative w-full select-none overflow-hidden font-ui py-2 sm:py-4 md:py-6">
      {/* ═══════════════════════════════════════════════════════════════════
          EXPANSIVE THEATER PRESENTATION STAGE
          1. Top: Cybernetic Robot Arm holding silver dome cloche lid above
          2. Bottom: Businessman Arm in black suit holding silver platter below
          3. Mobile: 100% isolated via .stage-robot-mobile & .stage-plate-mobile (Untouched)
          4. Desktop: Increased robot hand size (62-63vw), perfectly centered over
             the platter (co-axial at 50vw), with generous vertical breathing room.
          ═══════════════════════════════════════════════════════════════════ */}
      <div className="relative w-full min-h-[580px] sm:min-h-[680px] md:min-h-[780px] lg:min-h-[920px] xl:min-h-[980px] flex items-center justify-center">

        {/* ── 1. TOP ROBOT ARM & CLOCHE DOME ──
            On Desktop: Scaled to 62-63vw so the arm has substantial presence, and the
            dome center (at 18.4% of image width) aligns directly at 50vw over the plate. */}
        <div
          className="stage-robot-mobile absolute top-[-10px] sm:top-[-20px] md:top-[-20px] lg:-top-6 xl:-top-10 shrink-0 pointer-events-none select-none z-10 animate-robot-float md:-right-[1.5vw] lg:-right-[1.5vw] md:left-auto md:w-[68vw] lg:w-[63vw] xl:w-[62vw] max-w-[1320px]"
        >
          <div className="w-full h-auto">
            <Image
              src="/work-stage-robot-v2.png"
              alt="Futuristic cybernetic robotic hand holding silver dome cloche lid"
              width={1124}
              height={637}
              priority
              className="w-full h-auto object-contain object-right drop-shadow-[0_24px_48px_rgba(0,0,0,0.12)] pointer-events-none select-none"
              sizes="(max-width: 768px) 120vw, 63vw"
            />
          </div>
        </div>

        {/* ── 2. CENTER STAGE: AMBIENT REFLECTION GLOW IN THE OPEN GAP ── */}
        <div className="relative z-20 w-full flex flex-col items-center justify-center pointer-events-none my-auto">
          {/* Subtle Warm Amber Glow reflecting in the space between the plates */}
          <div className="w-[260px] sm:w-[380px] md:w-[520px] lg:w-[660px] h-[120px] sm:h-[160px] md:h-[200px] rounded-full bg-gradient-to-t from-amber-300/20 via-orange-300/10 to-transparent blur-[45px] sm:blur-[60px] pointer-events-none" />
        </div>

        {/* ── 3. BOTTOM HUMAN SUIT ARM & SILVER PLATTER ──
            On Desktop: Scaled to 73-75vw so the platter center (at 66.1% of image width)
            aligns directly at 50vw under the dome. */}
        <div
          className="stage-plate-mobile absolute bottom-0 md:bottom-0 lg:-bottom-2 xl:-bottom-4 shrink-0 pointer-events-none select-none z-10 md:-left-[1vw] lg:-left-[1vw] md:w-[82vw] lg:w-[75vw] xl:w-[73vw] max-w-[1450px]"
        >
          <div className="w-full h-auto">
            <Image
              src="/work-stage-plate.png"
              alt="Human businessman hand in black suit holding silver platter plate"
              width={1021}
              height={365}
              priority
              className="w-full h-auto object-contain object-left drop-shadow-[0_28px_56px_rgba(0,0,0,0.15)] pointer-events-none select-none"
              sizes="(max-width: 768px) 128vw, 75vw"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
