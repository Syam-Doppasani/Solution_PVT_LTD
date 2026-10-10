"use client";

// A portfolio index built as a 3D vertical drum wheel you turn.
//
// The card at the front lies flat, upright, and full size. The ones above and below
// rotate away into smooth 3D perspective and melt into the top and bottom of the frame.
// Scroll or drag to turn the drum to the next Why Choose Us card.

import * as React from "react";
import { ArrowRight, ArrowDown, ArrowUp } from "lucide-react";

import { cn } from "@/lib/utils";

export interface WorksWheelItem {
  /** Optional number pill (e.g. "01", "02"). */
  number?: string;
  /** Category tagline (e.g. "Legal & IP Security"). */
  category?: string;
  /** Main question or title. */
  title: string;
  /** Description or answer text. */
  description?: string;
  /** Lucide icon component. */
  icon?: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  /** Capability / Deliverables tags. */
  tags?: string[];
  /** Cover art src fallback. */
  image?: string;
  /** Where the card links to. Omit for a wheel that only browses. */
  href?: string;
}

export interface WorksWheelProps extends Omit<
  React.ComponentPropsWithoutRef<"section">,
  "children"
> {
  items: WorksWheelItem[];
  /** Sits in the middle of the ring. @default undefined */
  label?: string;
  /** Label on the card's hover affordance. Omit to drop it. @default undefined */
  action?: string;
}

/* Geometry. Sized against the stage container. */
const CARD_H = 0.68; // front card height, fraction of stage height
const CARD_MAX_W = 0.76; // max width fraction of stage width
const CARD_RATIO = 0.85; // card width / height aspect ratio
const STEP = 36; // degrees between cards on the drum
const DRUM = 1.7; // drum radius, in card heights
const LENS = 2.4; // perspective distance
const BOW = 1.3; // subtle lateral curve radius

/** Scroll & Drag Sensitivity */
const WHEEL_UNITS = 900;
const DRAG_UNITS = 420;
const SETTLE = 140;
const EASE = 0.12;

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));

type Stage = { w: number; h: number };

const rad = (deg: number) => (deg * Math.PI) / 180;

/** Lateral shift for cards turned off-center */
const bowAt = (drumDeg: number, bow: number) =>
  -bow * (1 - Math.cos(rad(drumDeg)));

function place(
  drumDeg: number,
  drumR: number,
  bow: number,
) {
  return (
    `translateX(${bowAt(drumDeg, bow)}px)` +
    ` rotateX(${drumDeg}deg) translateZ(${drumR}px)`
  );
}

export function WorksWheel({
  items,
  label = "Why Choose Us",
  action = "Explore",
  className,
  ...props
}: WorksWheelProps) {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const wheelRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<(HTMLElement | null)[]>([]);

  // Start directly in DRUM mode (turn = 1) so Card 0 is flat, upright, and front-facing
  const turn = React.useRef(1);
  const target = React.useRef(1);
  const [active, setActive] = React.useState(0);
  const [stage, setStage] = React.useState<Stage>({ w: 0, h: 0 });

  const count = items.length;
  const last = Math.max(count - 1, 0);

  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setReduced(query.matches);
    read();
    query.addEventListener("change", read);
    return () => query.removeEventListener("change", read);
  }, []);

  React.useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const read = () => setStage({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const metrics = React.useMemo(() => {
    const { w, h } = stage;
    const cardW = Math.min(h * CARD_H * CARD_RATIO, w * CARD_MAX_W);
    const cardH = cardW / CARD_RATIO;
    const drumR = cardH * DRUM;
    return {
      cardW,
      cardH,
      drumR,
      bow: cardH * BOW,
      depth: cardH * LENS,
    };
  }, [stage]);

  // One pass per frame: ease toward target, write 3D transforms to DOM
  React.useEffect(() => {
    if (!stage.h) return;
    let frame = 0;
    const { drumR, bow } = metrics;

    const draw = () => {
      frame = requestAnimationFrame(draw);
      const gap = target.current - turn.current;
      if (Math.abs(gap) < 0.0005) turn.current = target.current;
      else turn.current += gap * (reduced ? 1 : EASE);

      const t = turn.current;
      const pos = Math.max(0, t - 1); // 0 at turn=1, 1 at turn=2...

      if (wheelRef.current) {
        wheelRef.current.style.transform = `translateZ(${-drumR}px)`;
      }

      for (let i = 0; i < count; i++) {
        const d = i - pos;
        const drumDeg = d * STEP;
        const card = cardRefs.current[i];
        if (card) {
          card.style.transform = place(drumDeg, drumR, bow);
          // Fades smoothly as cards rotate away above and below
          const dist = Math.abs(d);
          const opacity = clamp(1 - (dist - 0.5) * 1.1, 0, 1);
          card.style.opacity = String(opacity);
          card.style.pointerEvents = dist < 0.5 ? "auto" : "none";
          card.style.zIndex = String(Math.round(100 - dist * 10));
        }
      }

      const near = clamp(Math.round(pos), 0, last);
      setActive((prev) => (prev === near ? prev : near));
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [metrics, stage.h, count, last, reduced]);

  const to = React.useCallback(
    (next: number) => {
      // Clamp between 1 (Card 0) and count (Last Card)
      target.current = clamp(next, 1, count);
    },
    [count],
  );

  const isHovered = React.useRef(false);
  const userInteractedAt = React.useRef(0);

  // Automatic Wheel Auto-scroll (Rotates cards every 3.8s, pauses on user interaction)
  React.useEffect(() => {
    const AUTO_INTERVAL = 3800;
    const timer = setInterval(() => {
      const now = Date.now();
      if (!isHovered.current && drag.current === null && now - userInteractedAt.current > 4000) {
        const currentCard = Math.round(target.current);
        const nextCard = currentCard >= count ? 1 : currentCard + 1;
        to(nextCard);
      }
    }, AUTO_INTERVAL);

    return () => clearInterval(timer);
  }, [to, count]);

  // Optional mouse wheel step turn over card stage
  React.useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const onWheel = (event: WheelEvent) => {
      // Turn card wheel when mouse is hovering over the card stage
      userInteractedAt.current = Date.now();
      const isDown = event.deltaY > 0;
      const isUp = event.deltaY < 0;
      const currentCard = Math.round(target.current);

      if ((isDown && currentCard < count) || (isUp && currentCard > 1)) {
        event.preventDefault();
        const next = isDown ? currentCard + 1 : currentCard - 1;
        to(next);
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [to, count]);

  const drag = React.useRef<number | null>(null);
  const settling = React.useRef(0);

  return (
    <section
      aria-label={label}
      className={cn(
        "bg-transparent text-foreground relative h-full min-h-[26rem] w-full overflow-hidden select-none",
        className,
      )}
      {...props}
    >
      {/* 3D Stage with Top & Bottom Soft Blend Feathering Mask */}
      <div
        ref={stageRef}
        tabIndex={0}
        role="listbox"
        aria-label={label}
        aria-activedescendant={`works-wheel-${active}`}
        className="focus-visible:outline-foreground absolute inset-0 cursor-grab touch-pan-x outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 active:cursor-grabbing"
        style={{
          perspective: `${metrics.depth}px`,
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 4%, black 12%, black 88%, rgba(0,0,0,0.4) 96%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 4%, black 12%, black 88%, rgba(0,0,0,0.4) 96%, transparent 100%)",
        }}
        onMouseEnter={() => {
          isHovered.current = true;
        }}
        onMouseLeave={() => {
          isHovered.current = false;
        }}
        onPointerDown={(event) => {
          userInteractedAt.current = Date.now();
          drag.current = event.clientY;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (drag.current === null) return;
          to(target.current + (drag.current - event.clientY) / DRAG_UNITS);
          drag.current = event.clientY;
        }}
        onPointerUp={() => {
          drag.current = null;
          to(Math.round(target.current));
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") to(Math.round(target.current) + 1);
          else if (event.key === "ArrowUp") to(Math.round(target.current) - 1);
          else return;
          event.preventDefault();
        }}
      >
        <div
          ref={wheelRef}
          className="absolute top-1/2 left-1/2 [transform-style:preserve-3d]"
        >
          {items.map((item, i) => {
            const Tag = (item.href ? "a" : "div") as "a";
            const IconComponent = item.icon;

            return (
              <React.Fragment key={item.title + i}>
                <Tag
                  id={`works-wheel-${i}`}
                  role="option"
                  aria-selected={i === active}
                  href={item.href}
                  ref={(node: HTMLElement | null) => {
                    cardRefs.current[i] = node;
                  }}
                  className="group absolute [backface-visibility:hidden]"
                  style={{
                    width: metrics.cardW,
                    height: metrics.cardH,
                    marginLeft: -metrics.cardW / 2,
                    marginTop: -metrics.cardH / 2,
                  }}
                >
                  {/* Pure Water Glass Card (Matching Services Section Aesthetic & Seamlessly Blended) */}
                  <div className="relative flex flex-col justify-between size-full rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-7 bg-white/[0.58] group-hover:bg-white/[0.78] backdrop-blur-2xl backdrop-saturate-[180%] border border-white/85 group-hover:border-white shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.95),inset_0_-1px_2px_rgba(255,255,255,0.3),0_10px_30px_-6px_rgba(15,23,42,0.06)] group-hover:shadow-[inset_0_2px_3px_rgba(255,255,255,1),0_16px_36px_-8px_rgba(15,23,42,0.09)] transition-all duration-300 overflow-hidden select-none">
                    {/* Diagonal Water Glass Gloss Sheen */}
                    <div
                      className="absolute inset-0 bg-gradient-to-br from-white/65 via-white/15 to-transparent pointer-events-none rounded-2xl sm:rounded-3xl"
                      aria-hidden="true"
                    />

                    {/* Top Specular Water Glint */}
                    <div
                      className="absolute top-0 inset-x-6 sm:inset-x-8 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none"
                      aria-hidden="true"
                    />

                    <div className="relative z-10 flex flex-col h-full justify-between">
                      <div>
                        {/* Top: Water Droplet Icon Bubble & Frosted Number Pill */}
                        <div className="flex items-center justify-between gap-2">
                          {IconComponent ? (
                            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-13 md:h-13 rounded-2xl bg-white/65 group-hover:bg-white/90 backdrop-blur-xl border border-white/90 shadow-[inset_0_1.5px_2px_rgba(255,255,255,1),0_4px_12px_rgba(0,0,0,0.04)] flex items-center justify-center text-[#0A0A0C] group-hover:scale-105 transition-all duration-300">
                              <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-[#0A0A0C] transition-transform duration-300 group-hover:scale-110" />
                            </div>
                          ) : item.image ? (
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl overflow-hidden border border-white/90 shadow-xs">
                              <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          ) : null}

                          {item.number ? (
                            <div className="inline-flex items-center px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/55 backdrop-blur-md border border-white/75 shadow-[inset_0_0.8px_1px_rgba(255,255,255,0.8)]">
                              <span className="font-mono text-xs sm:text-sm font-bold text-neutral-800 tracking-wider">
                                {item.number}
                              </span>
                            </div>
                          ) : null}
                        </div>

                        {/* Category Tagline */}
                        {item.category ? (
                          <div className="mt-3.5 sm:mt-4">
                            <span className="font-ui text-[11px] sm:text-[12px] font-semibold tracking-wider uppercase text-neutral-500 line-clamp-1 block">
                              {item.category}
                            </span>
                          </div>
                        ) : null}

                        {/* Question Title (Hero Brand Typography) */}
                        <h3 className="font-brand text-[17px] sm:text-[20px] md:text-[22px] lg:text-[23px] font-bold text-[#0A0A0C] tracking-[-0.025em] leading-[1.2] mt-1.5 sm:mt-2 group-hover:text-black transition-colors line-clamp-2">
                          {item.title}
                        </h3>

                        {/* Description / Answer (Hero Subtitle Typography) */}
                        {item.description ? (
                          <p className="font-ui text-[13px] sm:text-[14.5px] leading-[1.55] text-neutral-600 font-normal mt-2 sm:mt-3 line-clamp-3 sm:line-clamp-4">
                            {item.description}
                          </p>
                        ) : null}

                        {/* Deliverables / Capabilities Water Glass Tags */}
                        {item.tags && item.tags.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-3 sm:mt-4">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="inline-flex items-center px-2.5 py-1 sm:px-3 sm:py-1 rounded-lg font-ui text-[10.5px] sm:text-[11.5px] font-medium bg-white/55 hover:bg-white/75 backdrop-blur-md text-neutral-700 border border-white/75 shadow-[inset_0_0.8px_1px_rgba(255,255,255,0.8)] transition-colors"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>

                      {/* Bottom Action CTA (Hero Obsidian Circle Button) */}
                      <div className="mt-4 sm:mt-5 pt-3 sm:pt-4 border-t border-black/[0.06] flex items-center justify-between">
                        <span className="font-ui text-[12.5px] sm:text-[13.5px] font-semibold text-neutral-800 group-hover:text-[#0A0A0C] transition-colors">
                          {action || "Explore"}
                        </span>
                        <div className="w-7.5 h-7.5 sm:w-8.5 sm:h-8.5 md:w-9 md:h-9 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white flex items-center justify-center shrink-0 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.3),0_4px_12px_rgba(0,0,0,0.2)] group-hover:scale-105 transition-all duration-200">
                          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white transition-transform duration-200 group-hover:translate-x-0.5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Tag>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Sleek Interactive Up & Down Navigation Control Cluster */}
      <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 flex items-center gap-2 select-none">
        {/* Card Counter Pill */}
        <div className="px-3 py-1.5 rounded-full bg-white/75 backdrop-blur-xl border border-white/90 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_4px_14px_rgba(0,0,0,0.06)] font-mono text-xs font-bold text-neutral-800">
          {active + 1} / {count}
        </div>

        {/* Up Arrow Button */}
        <button
          type="button"
          onClick={() => {
            userInteractedAt.current = Date.now();
            to(Math.max(1, Math.round(target.current) - 1));
          }}
          disabled={active === 0}
          aria-label="Previous card"
          className="w-8.5 h-8.5 sm:w-9.5 sm:h-9.5 rounded-full bg-white/75 hover:bg-white/95 backdrop-blur-xl border border-white/90 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_4px_14px_rgba(0,0,0,0.08)] flex items-center justify-center text-[#0A0A0C] transition-all duration-200 active:scale-95 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ArrowUp className="w-4 h-4 text-[#0A0A0C]" />
        </button>

        {/* Down Arrow Button */}
        <button
          type="button"
          onClick={() => {
            userInteractedAt.current = Date.now();
            to(Math.min(count, Math.round(target.current) + 1));
          }}
          disabled={active === count - 1}
          aria-label="Next card"
          className="w-8.5 h-8.5 sm:w-9.5 sm:h-9.5 rounded-full bg-white/75 hover:bg-white/95 backdrop-blur-xl border border-white/90 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_4px_14px_rgba(0,0,0,0.08)] flex items-center justify-center text-[#0A0A0C] transition-all duration-200 active:scale-95 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ArrowDown className="w-4 h-4 text-[#0A0A0C]" />
        </button>
      </div>
    </section>
  );
}

export default WorksWheel;
