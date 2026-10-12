"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { HTMLAttributes, MouseEvent, KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

export interface CarouselItem {
  id: string | number;
  stat: string;
  quote: string;
  author: string;
  role: string;
  defaultImage: string;
  selectedImage: string;
  alt?: string;
}

export interface CalendlyCarouselProps extends HTMLAttributes<HTMLDivElement> {
  items: CarouselItem[];
  autoPlayInterval?: number;
  pauseOnHover?: boolean;
}

type ScreenTier = "mobile" | "tablet" | "desktop";

const VISIBLE_OFFSETS = [-4, -3, -2, -1, 0, 1, 2, 3, 4] as const;

const TRANSITION_SPRING = {
  type: "spring",
  stiffness: 220,
  damping: 26,
  mass: 0.75,
} as const;

export function CalendlyCarousel({
  items,
  autoPlayInterval = 6000,
  pauseOnHover = false,
  className,
  ...props
}: CalendlyCarouselProps) {
  // Refs
  const containerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const elapsedRef = useRef<number>(0);

  // State
  const [page, setPage] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [tier, setTier] = useState<ScreenTier>("desktop");
  const [viewportWidth, setViewportWidth] = useState<number>(1200);

  // Global State/Hooks
  const total = items.length;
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

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (pauseOnHover && isHovered) {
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
  }, [page, pauseOnHover, isHovered, autoPlayInterval]);

  // Handlers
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

  const handleSelectTab = (event: MouseEvent<HTMLButtonElement>) => {
    const indexStr = event.currentTarget.dataset.index;

    if (indexStr !== undefined) {
      const targetIdx = Number.parseInt(indexStr, 10);
      let diff = targetIdx - activeIndex;

      if (diff > total / 2) {
        diff -= total;
      } else if (diff < -total / 2) {
        diff += total;
      }

      elapsedRef.current = 0;
      lastTimeRef.current = null;
      setProgress(0);
      setPage((curr) => curr + diff);
    }
  };

  const handleSelectCard = (event: MouseEvent<HTMLDivElement>) => {
    const offsetStr = event.currentTarget.dataset.offset;

    if (offsetStr !== undefined) {
      const offset = Number.parseInt(offsetStr, 10);

      if (offset !== 0) {
        elapsedRef.current = 0;
        lastTimeRef.current = null;
        setProgress(0);
        setPage((curr) => curr + offset);
      }
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      handlePrev();
    } else if (event.key === "ArrowRight") {
      handleNext();
    }
  };

  // Compact dimensions precisely calibrated to nestle between cloche lid and serving plate
  const activeDimensions = {
    desktop: { width: 490, height: 295 },
    tablet: { width: 410, height: 260 },
    mobile: { width: Math.min(304, viewportWidth - 54), height: 185 },
  }[tier];

  return (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Customer stories"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative w-full max-w-[940px] mx-auto flex flex-col items-center select-none outline-none py-1 overflow-hidden",
        className
      )}
      {...props}
    >
      <div
        id="carousel-view-panel"
        role="tabpanel"
        aria-live="polite"
        className="relative w-full flex items-center justify-center"
        style={{ height: activeDimensions.height }}
      >
        {VISIBLE_OFFSETS.map((offset) => {
          const virtualIndex = page + offset;
          const itemIndex = ((virtualIndex % total) + total) % total;
          const item = items[itemIndex];
          const isActive = offset === 0;

          const getVariant = () => {
            if (tier === "mobile") {
              const activeW = activeDimensions.width;
              const activeH = activeDimensions.height;
              const gap = 8;
              const peekW = Math.min(28, Math.max(18, Math.floor((viewportWidth - activeW - 20) / 2)));
              const peekH = 145;

              if (offset === 0) {
                return {
                  x: -activeW / 2,
                  y: -activeH / 2,
                  width: activeW,
                  height: activeH,
                  opacity: 1,
                  zIndex: 0,
                  pointerEvents: "auto" as const,
                };
              }

              if (offset === -1) {
                return {
                  x: -activeW / 2 - gap - peekW,
                  y: -peekH / 2,
                  width: peekW,
                  height: peekH,
                  opacity: 1,
                  zIndex: 100,
                  pointerEvents: "auto" as const,
                };
              }

              if (offset === 1) {
                return {
                  x: activeW / 2 + gap,
                  y: -peekH / 2,
                  width: peekW,
                  height: peekH,
                  opacity: 1,
                  zIndex: 100,
                  pointerEvents: "auto" as const,
                };
              }

              return {
                x: offset < 0 ? -activeW / 2 - 120 : activeW / 2 + 120,
                y: -peekH / 2,
                width: peekW,
                height: peekH,
                opacity: 0,
                zIndex: 0,
                pointerEvents: "none" as const,
              };
            }

            if (tier === "tablet") {
              const activeW = 410;
              const activeH = 260;
              const gap = 12;
              const sideW = 58;
              const sideH = 190;

              if (offset === 0) {
                return {
                  x: -activeW / 2,
                  y: -activeH / 2,
                  width: activeW,
                  height: activeH,
                  opacity: 1,
                  zIndex: 0,
                  pointerEvents: "auto" as const,
                };
              }

              if (offset === -1) {
                return {
                  x: -activeW / 2 - gap - sideW,
                  y: -sideH / 2,
                  width: sideW,
                  height: sideH,
                  opacity: 1,
                  zIndex: 100,
                  pointerEvents: "auto" as const,
                };
              }

              if (offset === 1) {
                return {
                  x: activeW / 2 + gap,
                  y: -sideH / 2,
                  width: sideW,
                  height: sideH,
                  opacity: 1,
                  zIndex: 100,
                  pointerEvents: "auto" as const,
                };
              }

              return {
                x: offset < 0 ? -activeW / 2 - 180 : activeW / 2 + 180,
                y: -sideH / 2,
                width: 44,
                height: 130,
                opacity: 0,
                zIndex: 0,
                pointerEvents: "none" as const,
              };
            }

            // Desktop Sizing
            const activeW = 490;
            const activeH = 295;
            const gap = 12;
            const sideW = 68;
            const sideH = 210;
            const side2W = 46;
            const side2H = 140;

            switch (offset) {
              case 0:
                return {
                  x: -activeW / 2,
                  y: -activeH / 2,
                  width: activeW,
                  height: activeH,
                  opacity: 1,
                  zIndex: 0,
                  pointerEvents: "auto" as const,
                };
              case -1:
                return {
                  x: -activeW / 2 - gap - sideW,
                  y: -sideH / 2,
                  width: sideW,
                  height: sideH,
                  opacity: 1,
                  zIndex: 100,
                  pointerEvents: "auto" as const,
                };
              case 1:
                return {
                  x: activeW / 2 + gap,
                  y: -sideH / 2,
                  width: sideW,
                  height: sideH,
                  opacity: 1,
                  zIndex: 100,
                  pointerEvents: "auto" as const,
                };
              case -2:
                return {
                  x: -activeW / 2 - gap - sideW - 8 - side2W,
                  y: -side2H / 2,
                  width: side2W,
                  height: side2H,
                  opacity: 1,
                  zIndex: 100,
                  pointerEvents: "auto" as const,
                };
              case 2:
                return {
                  x: activeW / 2 + gap + sideW + 8,
                  y: -side2H / 2,
                  width: side2W,
                  height: side2H,
                  opacity: 1,
                  zIndex: 100,
                  pointerEvents: "auto" as const,
                };
              case -3:
                return {
                  x: -activeW / 2 - gap - sideW - 8 - side2W - 60,
                  y: -side2H / 2,
                  width: side2W,
                  height: side2H,
                  opacity: 0,
                  zIndex: 0,
                  pointerEvents: "none" as const,
                };
              case 3:
                return {
                  x: activeW / 2 + gap + sideW + 8 + side2W + 60,
                  y: -side2H / 2,
                  width: side2W,
                  height: side2H,
                  opacity: 0,
                  zIndex: 0,
                  pointerEvents: "none" as const,
                };
              default:
                return {
                  x: offset < 0 ? -activeW / 2 - 320 : activeW / 2 + 320,
                  y: -side2H / 2,
                  width: side2W,
                  height: side2H,
                  opacity: 0,
                  zIndex: 0,
                  pointerEvents: "none" as const,
                };
            }
          };

          return (
            <motion.div
              key={virtualIndex}
              data-offset={offset}
              onClick={handleSelectCard}
              initial={false}
              animate={getVariant()}
              transition={TRANSITION_SPRING}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                willChange: "transform",
              }}
              className={cn(
                "rounded-[18px] sm:rounded-[22px] md:rounded-[24px] bg-white/[0.38] hover:bg-white/[0.55] backdrop-blur-2xl backdrop-saturate-[200%] border border-white/90 shadow-[inset_0_2px_3px_rgba(255,255,255,1),inset_0_-2px_3px_rgba(255,255,255,0.35),inset_2px_0_3px_rgba(255,255,255,0.6),0_16px_40px_-8px_rgba(15,23,42,0.12),0_4px_12px_rgba(15,23,42,0.04)] transition-all duration-300 overflow-visible",
                !isActive && "cursor-pointer"
              )}
            >
              {/* Pure Water Glass Diagonal Sheen */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-white/70 via-white/10 to-transparent pointer-events-none rounded-[inherit]"
                aria-hidden="true"
              />

              {/* Water Glass Prismatic Caustic Highlight Corner */}
              <div
                className="absolute -top-12 -left-12 w-32 h-32 rounded-full bg-gradient-to-br from-white/80 via-sky-200/20 to-transparent blur-xl pointer-events-none"
                aria-hidden="true"
              />

              {/* Top Specular Water Glint (Curved Glass Edge) */}
              <div
                className="absolute top-0 inset-x-3 sm:inset-x-6 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none"
                aria-hidden="true"
              />

              {/* Puzzle Connectors - Pure Frosted Glass Tabs */}
              {offset === -1 && (
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 flex items-center text-white/80 pointer-events-none z-[100] drop-shadow-[0_2px_4px_rgba(0,0,0,0.06)]"
                  style={{
                    width: tier === "mobile" ? 14 : 18,
                    height: tier === "mobile" ? 26 : 34,
                    margin: "auto 0",
                    left: "calc(100% - 1px)",
                  }}
                >
                  <svg
                    viewBox="0 0 20 37.3338"
                    preserveAspectRatio="none"
                    className="size-full fill-current overflow-visible block"
                  >
                    <path d="M0 0C0 0 1.2422 13.5759 10 13.5759C18.7578 13.5759 20 0 20 0V37.3338C20 37.3338 18.7578 23.7578 10 23.7578C1.2422 23.7578 0 37.3338 0 37.3338V0Z" />
                  </svg>
                </div>
              )}

              {offset === 1 && (
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 flex items-center text-white/80 pointer-events-none z-[100] drop-shadow-[0_2px_4px_rgba(0,0,0,0.06)]"
                  style={{
                    width: tier === "mobile" ? 14 : 18,
                    height: tier === "mobile" ? 26 : 34,
                    margin: "auto 0",
                    right: "calc(100% - 1px)",
                  }}
                >
                  <svg
                    viewBox="0 0 20 37.3338"
                    preserveAspectRatio="none"
                    className="size-full fill-current overflow-visible block"
                  >
                    <path d="M0 0C0 0 1.2422 13.5759 10 13.5759C18.7578 13.5759 20 0 20 0V37.3338C20 37.3338 18.7578 23.7578 10 23.7578C1.2422 23.7578 0 37.3338 0 37.3338V0Z" />
                  </svg>
                </div>
              )}

              {offset === -2 && tier === "desktop" && (
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 flex items-center text-white/80 pointer-events-none z-[100] drop-shadow-[0_2px_4px_rgba(0,0,0,0.06)]"
                  style={{
                    width: 15,
                    height: 24,
                    margin: "auto 0",
                    left: "calc(100% - 1px)",
                  }}
                >
                  <svg
                    viewBox="0 0 16 28"
                    preserveAspectRatio="none"
                    className="size-full fill-current overflow-visible block"
                  >
                    <path d="M0 0C0 0 0.993759 10.1818 8 10.1818C15.0062 10.1818 16 0 16 0V28C16 28 15.0062 17.8182 8 17.8182C0.993759 17.8182 0 28 0 28V0Z" />
                  </svg>
                </div>
              )}

              {offset === 2 && tier === "desktop" && (
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 flex items-center text-white/80 pointer-events-none z-[100] drop-shadow-[0_2px_4px_rgba(0,0,0,0.06)]"
                  style={{
                    width: 15,
                    height: 24,
                    margin: "auto 0",
                    right: "calc(100% - 1px)",
                  }}
                >
                  <svg
                    viewBox="0 0 16 28"
                    preserveAspectRatio="none"
                    className="size-full fill-current overflow-visible block"
                  >
                    <path d="M0 0C0 0 0.993759 10.1818 8 10.1818C15.0062 10.1818 16 0 16 0V28C16 28 15.0062 17.8182 8 17.8182C0.993759 17.8182 0 28 0 28V0Z" />
                  </svg>
                </div>
              )}

              <div
                className="size-full overflow-hidden relative"
                style={{ borderRadius: "inherit" }}
              >
                {/* Side Card Preview Image (When Inactive) - Pure Floating Water Glass Prism */}
                <motion.div
                  initial={false}
                  animate={{ opacity: isActive ? 0 : 1 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className={cn(
                    "absolute inset-0 p-1 sm:p-1.5",
                    isActive && "pointer-events-none"
                  )}
                >
                  <div className="size-full rounded-[14px] sm:rounded-[18px] overflow-hidden relative border border-white/90 shadow-[inset_0_2px_3px_rgba(255,255,255,1),inset_0_-1px_2px_rgba(255,255,255,0.4),0_6px_18px_rgba(0,0,0,0.06)] bg-white/20 backdrop-blur-2xl">
                    <Image
                      alt={item.alt || item.author}
                      src={item.defaultImage}
                      fill
                      unoptimized
                      draggable={false}
                      style={{ objectFit: "cover" }}
                      className="size-full object-cover opacity-85 saturate-[125%] contrast-[1.1]"
                    />
                    {/* Liquid Glass Sheen Overlay on side preview */}
                    <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/10 to-white/40 pointer-events-none z-10" />
                    <div className="absolute top-0 inset-x-1 h-[1.5px] bg-white pointer-events-none z-10" />
                  </div>
                </motion.div>

                {/* Active Card Body Content - Horizontal Layout with Pure Water Glass Morphism */}
                <div
                  className="absolute"
                  style={{
                    left: "50%",
                    top: "50%",
                    width: activeDimensions.width,
                    height: activeDimensions.height,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      x: isActive ? 0 : offset < 0 ? -520 : 520,
                    }}
                    transition={TRANSITION_SPRING}
                    className={cn(
                      "size-full flex flex-row p-2.5 sm:p-3.5 md:p-4 gap-2 sm:gap-3",
                      !isActive && "pointer-events-none"
                    )}
                  >
                    {/* Left Column: Stat Headline & Testimonial Quote */}
                    <div className="flex-1 min-w-0 flex flex-col items-start text-left justify-between py-0.5 gap-1 sm:gap-1.5">
                      <h3
                        title={item.stat}
                        className="text-[12px] sm:text-base md:text-lg font-bold tracking-tight text-neutral-900 leading-snug w-full line-clamp-2 drop-shadow-xs"
                      >
                        {item.stat}
                      </h3>

                      <div className="relative w-full min-w-0 my-auto py-0.5">
                        <span
                          aria-hidden="true"
                          className="font-serif text-lg sm:text-xl lg:text-2xl text-neutral-400 absolute right-full top-0 pr-0.5 select-none pointer-events-none hidden sm:inline"
                        >
                          “
                        </span>

                        <p className="font-serif text-[10px] sm:text-xs md:text-[12.5px] text-neutral-800 leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-3">
                          “{item.quote}”
                        </p>
                      </div>

                      {/* Author & Role Badges in Water Glass Pills */}
                      <div className="flex min-w-0 w-full max-w-full overflow-hidden items-start justify-start">
                        <div className="flex flex-col items-start min-w-0 max-w-full gap-0.5 sm:gap-1">
                          <span className="w-fit inline-flex items-center justify-center rounded-md font-medium py-0.5 px-2 text-[9px] sm:text-[11px] bg-white/70 hover:bg-white/90 backdrop-blur-xl text-neutral-900 border border-white/95 shadow-[inset_0_1px_1.5px_rgba(255,255,255,1),0_2px_6px_rgba(0,0,0,0.03)] shrink-0 select-none">
                            <span className="whitespace-nowrap font-semibold">
                              {item.author}
                            </span>
                          </span>

                          <span className="w-fit inline-flex items-center justify-center rounded-md font-medium py-0.5 px-2 text-[8px] sm:text-[10px] bg-white/50 backdrop-blur-lg text-neutral-600 border border-white/75 shadow-[inset_0_0.8px_1px_rgba(255,255,255,0.8)] max-w-full select-none">
                            <span title={item.role} className="truncate">
                              {item.role}
                            </span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Encased Water Glass Photo Lens */}
                    <div className="relative shrink-0 overflow-hidden rounded-xl sm:rounded-2xl w-[90px] sm:w-[130px] md:w-[clamp(120px,36%,175px)] h-full border border-white/95 shadow-[inset_0_2px_4px_rgba(255,255,255,1),inset_0_-2px_4px_rgba(255,255,255,0.4),0_6px_20px_rgba(0,0,0,0.08)] backdrop-blur-xl">
                      <Image
                        alt={item.alt || item.author}
                        src={item.selectedImage}
                        fill
                        unoptimized
                        draggable={false}
                        style={{ objectFit: "cover" }}
                        className="size-full object-cover contrast-[1.05] brightness-[1.02]"
                      />

                      {/* Water Glass Morphic Lens Curved Sheen */}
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
                        className="absolute bottom-0 inset-x-0 h-1/4 bg-gradient-to-t from-white/25 via-white/5 to-transparent pointer-events-none z-10"
                        aria-hidden="true"
                      />
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom Progress Tabs in Frosted Glass Finish */}
      <div
        role="tablist"
        aria-label="Use cases"
        className="flex items-center gap-1.5 mt-2.5 sm:mt-3.5"
      >
        {items.map((item, idx) => {
          const isSelected = idx === activeIndex;

          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              data-index={idx}
              id={`carousel-tab-${idx}`}
              aria-controls="carousel-view-panel"
              onClick={handleSelectTab}
              aria-selected={isSelected}
              aria-label={`Use case ${idx + 1}`}
              tabIndex={isSelected ? 0 : -1}
              className={cn(
                "h-[4.5px] sm:h-[6px] rounded-[3px] overflow-hidden border border-white/60 p-0 cursor-pointer transition-[width] duration-300 ease-out outline-none focus-visible:ring-2 focus-visible:ring-ring backdrop-blur-md",
                isSelected
                  ? "w-[42px] sm:w-[60px] bg-white/60 shadow-xs"
                  : "w-[4.5px] sm:w-[6px] bg-white/40 hover:bg-white/60"
              )}
            >
              {isSelected && (
                <div
                  className="h-full rounded-[3px] bg-neutral-900"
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
    </div>
  );
}
