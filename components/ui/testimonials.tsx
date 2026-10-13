"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

// TypeScript interface for a single testimonial object
export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  company?: string;
  imageSrc: string;
  rating?: number;
}

// TypeScript interface for the component's props
export interface TestimonialSectionProps {
  title: string;
  subtitle: string;
  kicker?: string;
  testimonials: Testimonial[];
}

/**
 * A responsive section component to display customer testimonials.
 * It features a title, subtitle, and an animated grid of editorial testimonial cards
 * styled seamlessly for WhiteSea Labs.
 */
export const TestimonialSection = ({
  title,
  subtitle,
  kicker = "Client Experiences",
  testimonials,
}: TestimonialSectionProps) => {
  // Animation variants for the container to orchestrate staggered children animations
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.18,
      },
    },
  };

  // Animation variants for each testimonial card
  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section className="relative w-full bg-[#F5F3EF] py-16 sm:py-24 md:py-28 border-b border-black/[0.06] overflow-hidden select-none font-ui">
      {/* ── Ambient Background Radiance ── */}
      <div
        className="absolute top-[15%] left-[-8%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-amber-200/20 via-orange-100/10 to-transparent blur-[130px] pointer-events-none -z-0"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-[10%] right-[-8%] w-[500px] h-[500px] rounded-full bg-gradient-to-bl from-sky-200/15 via-indigo-100/10 to-transparent blur-[130px] pointer-events-none -z-0"
        aria-hidden="true"
      />

      <div className="relative container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10 text-center">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white/90 shadow-xs mb-4">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
            <span className="text-[11px] font-mono tracking-wider uppercase text-neutral-600 font-semibold">
              {kicker}
            </span>
          </div>

          <h2 className="font-brand text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0A0A0C] leading-[1.14]">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-neutral-600 font-ui leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Testimonials Grid (2 in a row on mobile, 4 on desktop) */}
        <motion.div
          className="grid grid-cols-2 gap-2.5 xs:gap-3.5 sm:gap-6 md:gap-8 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              className="group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-neutral-900 border border-white/40 shadow-[0_16px_36px_rgba(0,0,0,0.06)] hover:shadow-[0_28px_60px_rgba(0,0,0,0.14)] hover:-translate-y-1 transition-all duration-500 h-[330px] xs:h-[360px] sm:h-[430px] md:h-[470px] lg:h-[490px] flex flex-col justify-end"
              variants={itemVariants}
            >
              {/* Background Portrait Image */}
              <div className="absolute inset-0 w-full h-full">
                <Image
                  src={testimonial.imageSrc}
                  alt={`${testimonial.name} - ${testimonial.role}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                {/* Multi-layered cinematic gradient overlays for high legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/15" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-transparent" />
              </div>

              {/* Star Rating Badge (Top Right) */}
              <div className="absolute top-2 right-2 xs:top-2.5 xs:right-2.5 sm:top-5 sm:right-5 z-10 flex items-center gap-0.5 sm:gap-1 px-1.5 py-0.5 xs:px-2 xs:py-1 sm:px-3 sm:py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/15">
                {[...Array(testimonial.rating || 5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-2 h-2 xs:w-2.5 xs:h-2.5 sm:w-3 sm:h-3 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                ))}
              </div>

              {/* Content within the card */}
              <div className="relative z-10 p-2.5 xs:p-3.5 sm:p-5 md:p-6 lg:p-6 text-left text-white flex flex-col justify-end">
                <div className="w-6 h-6 xs:w-7 xs:h-7 sm:w-10 sm:h-10 rounded-lg xs:rounded-xl sm:rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-2 xs:mb-2.5 sm:mb-4 text-white/90">
                  <Quote
                    className="h-3 w-3 xs:h-3.5 xs:w-3.5 sm:h-5 sm:w-5 text-amber-300"
                    aria-hidden="true"
                  />
                </div>

                <blockquote className="text-[10px] xs:text-[11px] sm:text-[13px] md:text-[14px] lg:text-[13px] font-medium leading-snug sm:leading-relaxed text-white/95 line-clamp-4 sm:line-clamp-none">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                <figcaption className="mt-2.5 xs:mt-3 sm:mt-5 pt-2 xs:pt-2.5 sm:pt-4 border-t border-white/15 flex items-center justify-between">
                  <div className="min-w-0">
                    <p className="font-brand font-bold text-[11px] xs:text-xs sm:text-sm md:text-base text-white tracking-tight truncate">
                      {testimonial.name}
                    </p>
                    <p className="text-[9px] xs:text-[10px] sm:text-xs text-neutral-300 font-ui font-normal mt-0.5 leading-tight truncate">
                      {testimonial.role}
                      {testimonial.company && (
                        <span className="text-amber-300/90 font-medium hidden sm:inline"> • {testimonial.company}</span>
                      )}
                    </p>
                  </div>
                </figcaption>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
