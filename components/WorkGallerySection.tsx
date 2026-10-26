"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ExternalLink,
  Maximize2,
  X,
  Layers,
  Sparkles,
  ArrowRight,
  Monitor,
  Puzzle,
  CheckCircle2,
} from "lucide-react";

interface ProductItem {
  id: string;
  title: string;
  category: "all" | "web" | "extensions";
  categoryLabel: string;
  badgeIcon: "chrome" | "web";
  headline: string;
  description: string;
  imageSrc: string;
  originalSrc: string;
  highlights: string[];
  techStack: string[];
  liveUrl?: string;
}

const PRODUCTS: ProductItem[] = [
  {
    id: "fixyt-canvas",
    title: "Fixyt — Visual Browser Workspace",
    category: "extensions",
    categoryLabel: "Chrome Extension · Productivity",
    badgeIcon: "chrome",
    headline: "Turn tab overload into a visual workspace you can return to.",
    description:
      "Fixyt reimagines browser tabs as a spatial canvas. Save and restore workspaces, arrange related pages into visual groups, and connect tabs to map the context behind a task or research project—all without relying on a crowded horizontal tab strip.",
    imageSrc: "/works/fixyt-workspace-canvas.webp",
    originalSrc: "/our works/fixyt mockup two.png",
    highlights: ["Spatial 2D Canvas", "Save & Restore Workspaces", "Visual Tab Connections"],
    techStack: ["Chrome Extension", "Manifest V3", "Visual Workspaces"],
    liveUrl: "https://fixyt.in/",
  },
  {
    id: "mytegen",
    title: "MyTeGen — Education & Engineering Website",
    category: "web",
    categoryLabel: "EdTech · Training & Institutional Programs",
    badgeIcon: "web",
    headline: "A digital home for hands-on learning and engineering education.",
    description:
      "We built the MyTeGen website to present its education and engineering programs in one place—from technology training, internships and workshops to faculty development and academic partnerships. The experience helps students and institutions explore opportunities, understand the offerings, and take the next step.",
    imageSrc: "/works/mytegen-platform.webp",
    originalSrc: "/our works/Mytegen Website.png",
    highlights: ["Training & Internship Programs", "Workshops & FDPs", "Institutional Partnerships"],
    techStack: ["Responsive Web Design", "Program Discovery", "Contact & Enquiry Journeys"],
    liveUrl: "https://mytegen.com/",
  },
  {
    id: "whitesealabs",
    title: "WhiteSea Labs Core Platform",
    category: "web",
    categoryLabel: "Flagship Agency & AI Architecture",
    badgeIcon: "web",
    headline: "Enterprise software engineering & bespoke AI systems ecosystem.",
    description:
      "The flagship digital experience for WhiteSea Labs, integrating interactive 3D product theaters, real-time client booking pipelines, CRM telemetry, and bespoke AI engineering presentation engines.",
    imageSrc: "/works/whitesealabs-platform.webp",
    originalSrc: "/our works/Whitesealabs mockup.png",
    highlights: ["Interactive 3D Stage", "Lenis Smooth Motion", "Serverless Infrastructure"],
    techStack: ["Next.js App Router", "Tailwind CSS", "TypeScript", "Vercel Edge"],
  },
];

export default function WorkGallerySection() {
  const [activeFilter, setActiveFilter] = useState<"all" | "web" | "extensions">("all");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const filteredProducts =
    activeFilter === "all"
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeFilter);

  return (
    <section className="relative w-full py-16 sm:py-24 md:py-28 bg-[#F5F3EF] border-b border-black/[0.06] overflow-hidden font-ui">
      {/* ── Ambient Background Lighting (Soft Warm Tone) ── */}
      <div
        className="absolute top-[10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-amber-100/25 via-orange-50/15 to-transparent blur-[140px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-[10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-sky-100/20 via-indigo-50/10 to-transparent blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* ── Section Header ── */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white/90 shadow-xs mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            <span className="text-[11px] font-mono tracking-wider uppercase text-neutral-600 font-semibold">
              Shipped Products & Platforms
            </span>
          </div>

          <h2 className="font-brand font-bold text-3xl sm:text-4xl md:text-5xl text-[#0A0A0C] tracking-tight leading-[1.12]">
            Detailed Product Gallery
          </h2>

          <p className="mt-3.5 sm:mt-4 text-neutral-600 text-sm sm:text-base md:text-lg leading-relaxed">
            A comprehensive look at our flagship browser extensions, web applications, and custom digital systems engineered for real-world production.
          </p>

          {/* ── Filter Tabs ── */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => setActiveFilter("all")}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeFilter === "all"
                  ? "bg-[#0A0A0C] text-white shadow-md shadow-black/10"
                  : "bg-white/70 hover:bg-white text-neutral-600 hover:text-neutral-900 border border-white/80"
              }`}
            >
              All Products ({PRODUCTS.length})
            </button>
            <button
              onClick={() => setActiveFilter("extensions")}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeFilter === "extensions"
                  ? "bg-[#0A0A0C] text-white shadow-md shadow-black/10"
                  : "bg-white/70 hover:bg-white text-neutral-600 hover:text-neutral-900 border border-white/80"
              }`}
            >
              Browser Extensions (1)
            </button>
            <button
              onClick={() => setActiveFilter("web")}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeFilter === "web"
                  ? "bg-[#0A0A0C] text-white shadow-md shadow-black/10"
                  : "bg-white/70 hover:bg-white text-neutral-600 hover:text-neutral-900 border border-white/80"
              }`}
            >
              Web Platforms (2)
            </button>
          </div>
        </div>

        {/* ── 2-Column Responsive Product Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group relative rounded-3xl p-5 sm:p-7 md:p-8 bg-white/[0.65] backdrop-blur-2xl border border-white/90 shadow-[inset_0_1.5px_2px_rgba(255,255,255,1),0_20px_40px_-15px_rgba(0,0,0,0.06)] hover:shadow-[inset_0_1.5px_2px_rgba(255,255,255,1),0_28px_56px_-12px_rgba(0,0,0,0.1)] transition-all duration-500 flex flex-col justify-between"
            >
              {/* Top Meta Header */}
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-white/90 shadow-2xs text-[11px] font-medium text-neutral-700">
                    {product.badgeIcon === "chrome" ? (
                      <Puzzle className="w-3.5 h-3.5 text-sky-600" />
                    ) : (
                      <Monitor className="w-3.5 h-3.5 text-indigo-600" />
                    )}
                    <span>{product.categoryLabel}</span>
                  </div>

                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-900 font-medium transition-colors cursor-pointer"
                    aria-label={`View full resolution mockup of ${product.title}`}
                  >
                    <span>Full View</span>
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <h3 className="font-brand font-bold text-xl sm:text-2xl text-[#0A0A0C] tracking-tight">
                  {product.title}
                </h3>

                <p className="mt-1 text-sm sm:text-[15px] font-medium text-neutral-800 leading-snug">
                  {product.headline}
                </p>

                <p className="mt-2.5 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Product Mockup Showcase Card */}
              <div
                onClick={() => setSelectedProduct(product)}
                className="relative mt-6 rounded-2xl overflow-hidden bg-neutral-100/60 border border-black/[0.06] aspect-[16/10] cursor-pointer group/image"
              >
                <Image
                  src={product.imageSrc}
                  alt={`${product.title} production mockup screenshot`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover/image:scale-[1.03]"
                />

                {/* Hover Overlay Hint */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 text-[#0A0A0C] text-xs font-semibold backdrop-blur-md shadow-md">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Click to Expand High-Res</span>
                  </span>
                </div>
              </div>

              {/* Bottom Feature Badges & Action */}
              <div className="mt-6 pt-5 border-t border-black/[0.06]">
                <div className="flex flex-wrap items-center gap-1.5 mb-4">
                  {product.highlights.map((feat, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/70 border border-white/90 text-[11px] font-medium text-neutral-700"
                    >
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                      <span>{feat}</span>
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap items-center gap-1">
                    {product.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-200/50 text-neutral-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    {product.liveUrl && (
                      <a href={product.liveUrl} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-700 hover:text-black transition-colors"
                        aria-label={`Visit ${product.title} website`}>
                        <span>Visit live site</span><ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a href="/book-a-call"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A0A0C] hover:text-neutral-600 transition-colors shrink-0 group/link">
                      <span>Build Similar</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── High-Resolution Lightbox Modal ── */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xl animate-fade-in"
          onClick={() => setSelectedProduct(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-5xl max-h-[92vh] rounded-3xl bg-[#F5F3EF] border border-white/60 shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-black/[0.06] bg-white/80 backdrop-blur-md">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 font-semibold">
                  {selectedProduct.categoryLabel}
                </span>
                <h3 className="font-brand font-bold text-lg sm:text-xl text-[#0A0A0C]">
                  {selectedProduct.title}
                </h3>
              </div>

              <button
                onClick={() => setSelectedProduct(null)}
                className="w-9 h-9 rounded-full bg-white hover:bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-700 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Image View */}
            <div className="relative flex-1 w-full min-h-[300px] sm:min-h-[460px] md:min-h-[560px] bg-neutral-900/5 flex items-center justify-center p-2 sm:p-4 overflow-auto">
              <div className="relative w-full h-full min-h-[300px] sm:min-h-[460px] md:min-h-[560px]">
                <Image
                  src={selectedProduct.imageSrc}
                  alt={`${selectedProduct.title} high resolution mockup`}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1280px) 100vw, 1200px"
                  priority
                />
              </div>
            </div>

            {/* Modal Footer Description */}
            <div className="px-6 py-4 bg-white/80 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-neutral-600 max-w-2xl">
                {selectedProduct.description}
              </p>

              <div className="flex items-center gap-3">
                {selectedProduct.liveUrl && (
                  <a href={selectedProduct.liveUrl} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 h-10 px-4 rounded-full border border-neutral-300 text-neutral-800 text-xs sm:text-sm font-medium hover:bg-white transition-all">
                    <span>Visit live site</span><ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <a
                  href="/book-a-call"
                  className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[#0A0A0C] text-white text-xs sm:text-sm font-medium hover:bg-neutral-800 transition-all cursor-pointer shadow-sm"
                >
                  <span>Inquire About Similar Architecture</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
