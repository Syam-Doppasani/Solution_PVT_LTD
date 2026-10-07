"use client";

import React from "react";
import Image from "next/image";


export default function ServicesSection() {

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
      {/* 1. SECTION TITLE: "Our Services" (Typography matching Hero Tagline) */}
      {/* ================================================================= */}
      <div className="relative max-w-5xl w-full mx-auto px-4 sm:px-6 md:px-8 flex flex-col items-center text-center mb-6 sm:mb-8 md:mb-12 z-20">
        <h2 className="font-brand font-bold text-[34px] sm:text-[44px] md:text-[52px] lg:text-[60px] leading-[1.06] tracking-[-0.035em] text-[#0A0A0C]">
          Our{" "}
          <span className="text-transparent bg-clip-text bg-[length:250%_auto] animate-intelligence-shimmer bg-gradient-to-r from-neutral-400 via-neutral-700 via-neutral-900 to-neutral-400">
            Services
          </span>
        </h2>
      </div>

      {/* ================================================================= */}
      {/* 2. THE COMPOSITION: ROBOT + HUMAN (FEATHER BLENDED & UNCROPPED)   */}
      {/* ================================================================= */}
      <div
        className="relative w-full overflow-hidden h-[260px] xs:h-[310px] sm:h-[375px] md:h-[435px] lg:h-[495px] xl:h-[555px] 2xl:h-[605px]"
        style={{
          height: "clamp(250px, 32vw, 600px)",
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
          <Image
            src="/Robot part.png"
            alt="AI humanoid robot holding jigsaw puzzle piece"
            width={1364}
            height={1153}
            className="h-full w-auto max-w-[46vw] object-contain object-left-bottom drop-shadow-[0_12px_28px_rgba(0,0,0,0.06)]"
            style={{
              maskImage:
                "linear-gradient(to bottom, black 0%, black 93%, rgba(0,0,0,0.6) 97%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 0%, black 93%, rgba(0,0,0,0.6) 97%, transparent 100%)",
            }}
            priority
          />
        </div>

        {/* RIGHT: Human part - touching right, outer & base feather blend */}
        <div
          className="absolute right-0 bottom-0 h-full flex items-end justify-end z-10 pointer-events-none"
          style={{
            maskImage:
              "linear-gradient(to left, transparent 0%, rgba(0,0,0,0.3) 2%, rgba(0,0,0,0.85) 5%, black 8%, black 100%)",
            WebkitMaskImage:
              "linear-gradient(to left, transparent 0%, rgba(0,0,0,0.3) 2%, rgba(0,0,0,0.85) 5%, black 8%, black 100%)",
          }}
        >
          <Image
            src="/human part.png"
            alt="Human creator holding matching jigsaw puzzle piece"
            width={1536}
            height={1024}
            className="h-full w-auto max-w-[49vw] object-contain object-right-bottom drop-shadow-[0_12px_28px_rgba(0,0,0,0.06)]"
            style={{
              maskImage:
                "linear-gradient(to bottom, black 0%, black 93%, rgba(0,0,0,0.6) 97%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 0%, black 93%, rgba(0,0,0,0.6) 97%, transparent 100%)",
            }}
            priority
          />
        </div>

        {/* Table Surface Horizon Light Line */}
        <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-black/10 to-transparent z-20 pointer-events-none" />
      </div>

      {/* =============================================================== */}
      {/* 3. GLOSSY REFLECTION (Uncropped mirror downward)                 */}
      {/* =============================================================== */}
      <div
        className="relative w-full h-[90px] xs:h-[120px] sm:h-[150px] md:h-[185px] lg:h-[215px] xl:h-[245px] overflow-hidden pointer-events-none select-none z-0"
        style={{
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, transparent 95%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, transparent 95%)",
        }}
      >
        <div
          className="absolute inset-x-0 bottom-full w-full opacity-25 blur-[0.6px]"
          style={{
            height: "clamp(250px, 32vw, 600px)",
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
              className="h-full w-auto max-w-[46vw] object-contain object-left-bottom"
              aria-hidden
            />
          </div>
          {/* Human reflection */}
          <div
            className="absolute right-0 bottom-0 h-full flex items-end justify-end"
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
              className="h-full w-auto max-w-[49vw] object-contain object-right-bottom"
              aria-hidden
            />
          </div>
        </div>
      </div>
    </section>
  );
}
