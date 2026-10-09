"use client";

import * as React from "react";
import { useEffect, useRef, useState, useCallback } from "react";

export type FrameSequenceStep = {
  from: number;
  to: number;
  color: string;
  num: string;
  total: string;
  icon?: React.ReactNode;
  title: string;
  description: string;
  label: string;
};

export type FrameSequenceHeroProps = {
  frameCount: number;
  framePath: (i: number) => string;
  eagerCount?: number;
  scrollHeight?: string;
  brand?: React.ReactNode;
  navLinks?: { label: string; href: string }[];
  ctaLabel?: string;
  ctaHref?: string;
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: string;
  steps: FrameSequenceStep[];
  className?: string;
  isStandaloneHero?: boolean;
};

const cx = (...c: (string | false | null | undefined)[]) =>
  c.filter(Boolean).join(" ");

export function FrameSequenceHero({
  frameCount,
  framePath,
  eagerCount = 80,
  scrollHeight = "320vh",
  brand,
  navLinks = [],
  ctaLabel,
  ctaHref = "#",
  eyebrow,
  title,
  subtitle,
  steps,
  className,
  isStandaloneHero = false,
}: FrameSequenceHeroProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const spacerRef = useRef<HTMLDivElement | null>(null);

  const cacheRef = useRef<HTMLImageElement[]>(new Array(frameCount));
  const loadedRef = useRef(0);
  const targetFrameRef = useRef(0);
  const displayFrameRef = useRef(0);
  const lastShownRef = useRef(-1);
  const rafActiveRef = useRef(false);

  const [loadPct, setLoadPct] = useState(0);
  const [loaderDone, setLoaderDone] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [subHidden, setSubHidden] = useState(false);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [progress, setProgress] = useState(0);
  const [stepLocal, setStepLocal] = useState(0);
  const [currentSrc, setCurrentSrc] = useState<string>(() => framePath(1));

  const showFrame = useCallback(
    (i: number) => {
      if (i === lastShownRef.current) return;
      setCurrentSrc(framePath(i + 1));
      lastShownRef.current = i;
    },
    [framePath]
  );

  const loop = useCallback(() => {
    if (rafActiveRef.current) return;
    rafActiveRef.current = true;
    const tick = () => {
      const diff = targetFrameRef.current - displayFrameRef.current;
      if (Math.abs(diff) < 0.08) {
        displayFrameRef.current = targetFrameRef.current;
      } else {
        displayFrameRef.current += diff * 0.28;
      }
      const idx = Math.max(
        0,
        Math.min(frameCount - 1, Math.round(displayFrameRef.current))
      );
      if (idx !== lastShownRef.current) {
        showFrame(idx);
      }
      if (displayFrameRef.current !== targetFrameRef.current) {
        requestAnimationFrame(tick);
      } else {
        rafActiveRef.current = false;
      }
    };
    requestAnimationFrame(tick);
  }, [frameCount, showFrame]);

  // Preload frames progressively
  useEffect(() => {
    const eager = Math.min(eagerCount, frameCount);
    let cancelled = false;

    const loadOne = (i: number) => {
      const img = new Image();
      img.decoding = "async";
      img.src = framePath(i + 1);
      const onSettle = () => {
        if (cancelled) return;
        loadedRef.current += 1;
        const pct = Math.round((loadedRef.current / frameCount) * 100);
        setLoadPct(pct);
        if (loadedRef.current === eager) {
          setLoaderDone(true);
          for (let j = eager; j < frameCount; j++) {
            loadOne(j);
          }
        }
      };
      img.onload = onSettle;
      img.onerror = onSettle;
      cacheRef.current[i] = img;
    };

    for (let i = 0; i < eager; i++) {
      loadOne(i);
    }

    return () => {
      cancelled = true;
    };
  }, [frameCount, eagerCount, framePath]);

  // Scroll computation with viewport relative bounding rect
  const onScroll = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const totalScrollable = container.offsetHeight - window.innerHeight;
    if (totalScrollable <= 0) return;

    // Relative distance scrolled inside this section
    const scrolled = Math.max(0, -rect.top);
    const p = Math.max(0, Math.min(1, scrolled / totalScrollable));

    targetFrameRef.current = p * (frameCount - 1);
    loop();
    setProgress(p);

    setNavScrolled(p > 0.05);
    setSubHidden(p > 0.1);

    let idx = 0;
    let local = 0;
    for (let i = 0; i < steps.length; i++) {
      const s = steps[i];
      if (p >= s.from && p < s.to) {
        idx = i;
        local = (p - s.from) / (s.to - s.from);
        break;
      }
      if (p >= s.to && i === steps.length - 1) {
        idx = i;
        local = 1;
      }
    }

    setActiveIdx(idx);
    setStepLocal(Math.max(0, Math.min(1, local)));
  }, [frameCount, loop, steps]);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [onScroll]);

  return (
    <div
      ref={containerRef}
      className={cx("relative w-full select-none", className)}
      style={{ minHeight: scrollHeight }}
    >
      {/* Optional Loader Indicator */}
      {!loaderDone && (
        <div
          aria-hidden
          className="pointer-events-none fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full bg-white/80 px-3.5 py-1.5 backdrop-blur-md border border-black/10 shadow-lg text-[11px] font-mono font-medium text-neutral-700 transition-opacity duration-500"
        >
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
          <span>Syncing 3D Experience · {loadPct}%</span>
        </div>
      )}

      {/* Standalone Nav if used as a standalone page hero */}
      {isStandaloneHero && (
        <nav
          className={cx(
            "fixed top-4 inset-x-4 max-w-6xl mx-auto z-40 flex items-center justify-between py-2 px-5 rounded-full bg-white/80 backdrop-blur-xl border border-black/5 shadow-xs transition-all duration-300",
            navScrolled && "shadow-md bg-white/95"
          )}
        >
          <div className="font-brand font-bold text-lg text-[#0A0A0C]">
            {brand}
          </div>
          {navLinks.length > 0 && (
            <div className="hidden sm:flex items-center space-x-6 text-xs font-semibold text-neutral-600">
              {navLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="hover:text-black transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          )}
          {ctaLabel && (
            <a
              href={ctaHref}
              className="px-4 py-1.5 rounded-full bg-[#0A0A0C] text-white text-xs font-semibold hover:bg-neutral-800 transition-colors"
            >
              {ctaLabel}
            </a>
          )}
        </nav>
      )}

      {/* Pinned Stage: Sticky viewport container */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
        {/* Top Header / Copy */}
        <div className="relative z-20 max-w-3xl pt-2 sm:pt-4">
          {eyebrow && <div className="mb-2 sm:mb-3">{eyebrow}</div>}
          <div className="font-brand text-2xl sm:text-3xl md:text-4xl lg:text-[46px] font-bold tracking-tight text-[#0A0A0C] leading-[1.1]">
            {title}
          </div>
          {subtitle && (
            <p
              className={cx(
                "font-ui text-xs sm:text-sm md:text-base text-neutral-600 font-normal leading-relaxed mt-2 transition-all duration-300",
                subHidden && "opacity-60 translate-y-[-2px]"
              )}
            >
              {subtitle}
            </p>
          )}
        </div>

        {/* Center: Frame Canvas Graphic */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="relative w-full max-w-[850px] aspect-[16/9] flex items-center justify-center">
            {/* Soft backdrop ambient blending into #F5F3EF */}
            <div
              className="absolute inset-[-10%] rounded-full bg-gradient-to-tr from-amber-100/30 via-neutral-200/20 to-sky-100/20 blur-3xl pointer-events-none -z-10"
              aria-hidden="true"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentSrc}
              alt="Interactive System Architecture Frame"
              className="w-full h-full object-contain pointer-events-none select-none drop-shadow-[0_20px_40px_rgba(0,0,0,0.08)]"
              draggable={false}
            />
          </div>
        </div>

        {/* Floating Promise Cards (Bottom Right on Desktop / Bottom on Mobile) */}
        <div className="relative z-20 w-full flex justify-end pb-4 sm:pb-6">
          <div className="w-full sm:max-w-md md:max-w-lg">
            {steps.map((s, i) => {
              const isActive = activeIdx === i;
              if (!isActive) return null;

              return (
                <article
                  key={i}
                  className="group relative flex flex-col justify-between rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-7 transition-all duration-300 overflow-hidden bg-white/[0.68] hover:bg-white/[0.85] backdrop-blur-2xl backdrop-saturate-[180%] border border-white/90 shadow-[inset_0_2px_3px_rgba(255,255,255,1),inset_0_-1px_2px_rgba(255,255,255,0.4),0_20px_50px_-10px_rgba(15,23,42,0.1),0_4px_16px_-2px_rgba(15,23,42,0.04)] animate-in fade-in-50 zoom-in-95 duration-200"
                >
                  {/* Diagonal Water Glass Gloss Sheen */}
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-white/70 via-white/20 to-transparent pointer-events-none rounded-2xl sm:rounded-3xl"
                    aria-hidden="true"
                  />

                  {/* Top Specular Water Glint */}
                  <div
                    className="absolute top-0 inset-x-6 sm:inset-x-8 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                      {/* Card Head: Number and Icon */}
                      <div className="flex items-center justify-between mb-3 sm:mb-4">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs sm:text-[13px] font-bold text-neutral-800 tracking-wider">
                            <strong>{s.num}</strong>
                            <span className="text-neutral-400 font-normal"> / {s.total}</span>
                          </span>
                          <span className="font-ui text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/70 backdrop-blur-md text-neutral-700 border border-white/80 shadow-2xs">
                            {s.label}
                          </span>
                        </div>

                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-white/80 backdrop-blur-xl border border-white/90 shadow-[inset_0_1px_1.5px_rgba(255,255,255,1),0_2px_6px_rgba(0,0,0,0.03)] flex items-center justify-center text-[#0A0A0C]">
                          {s.icon ?? "✦"}
                        </div>
                      </div>

                      {/* Card Title & Description */}
                      <h3 className="font-brand text-lg sm:text-xl md:text-[22px] font-bold text-[#0A0A0C] tracking-tight leading-snug mb-1.5 sm:mb-2">
                        {s.title}
                      </h3>
                      <p className="font-ui text-xs sm:text-[13.5px] md:text-[14px] text-neutral-600 leading-relaxed font-normal">
                        {s.description}
                      </p>
                    </div>

                    {/* Card Foot: Progress Ticks */}
                    <div className="mt-4 sm:mt-5 pt-3.5 border-t border-black/[0.06] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5 flex-1">
                        {steps.map((_, j) => {
                          const done = j < activeIdx;
                          const cur = j === activeIdx;
                          return (
                            <div
                              key={j}
                              className="h-1 flex-1 rounded-full bg-neutral-200/80 overflow-hidden"
                            >
                              <span
                                className="block h-full bg-[#0A0A0C] origin-left transition-transform duration-150"
                                style={{
                                  transform: `scaleX(${
                                    done ? 1 : cur ? stepLocal : 0
                                  })`,
                                }}
                              />
                            </div>
                          );
                        })}
                      </div>
                      <span className="font-mono text-[10px] sm:text-[11px] font-semibold text-neutral-500 shrink-0">
                        Scroll to explore
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Global Section Bottom Progress Bar */}
        <div className="relative z-20 w-full h-[2px] bg-black/[0.06] rounded-full overflow-hidden">
          <span
            className="block h-full bg-[#0A0A0C] transition-all duration-100 origin-left"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>

      {/* Scroll Distance Spacer */}
      <div ref={spacerRef} className="w-full" style={{ height: "1px" }} />
    </div>
  );
}

export default FrameSequenceHero;
