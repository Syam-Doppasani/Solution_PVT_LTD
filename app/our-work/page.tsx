import type { Metadata } from "next";
import Image from "next/image";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import WorkStageCarousel from "@/components/WorkStageCarousel";
import WorkGallerySection from "@/components/WorkGallerySection";
import Footer from "@/components/Footer";
import { ArrowRight, Sparkles, ShieldCheck, Cpu } from "lucide-react";

export const metadata: Metadata = {
  title: "What We've Built to Date | Flagship Engineering Products",
  description:
    "Explore real-world software, AI automation engines, custom multi-tenant SaaS platforms, and cloud systems engineered to date by WhiteSea Labs.",
  alternates: {
    canonical: "/our-work",
  },
  openGraph: {
    title: "What We've Built to Date | WhiteSea Labs",
    description:
      "Explore real-world software, AI automation engines, custom multi-tenant SaaS platforms, and cloud systems engineered to date by WhiteSea Labs.",
    url: "/our-work",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "WhiteSea Labs Selected Work" }],
  },
};

export default function OurWorkPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F3EF] text-[#0A0A0C]">
      {/* 1. Buttery Smooth Scrolling Engine (Lenis) */}
      <SmoothScroll />

      {/* 2. Top Navigation */}
      <Navbar />

      {/* 3. Page Header Hero with Interactive Work Stage */}
      <section className="relative pt-20 sm:pt-24 md:pt-28 pb-0 bg-[#F5F3EF] border-b border-black/[0.06] overflow-hidden select-none">
        {/* ── Background Layer 1: Ethereal Iridescent Soap Bubble (Matching Hero Section) ── */}
        <div
          className="absolute left-1/2 -translate-x-1/2 pointer-events-none select-none z-0"
          aria-hidden="true"
          style={{
            top: '0%',
            width: 'min(1100px, 95vw)',
            aspectRatio: '1 / 1',
            WebkitMaskImage: 'radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 35%, rgba(0,0,0,0.7) 45%, rgba(0,0,0,0.4) 50%, transparent 56%)',
            maskImage: 'radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 35%, rgba(0,0,0,0.7) 45%, rgba(0,0,0,0.4) 50%, transparent 56%)',
            opacity: 0.65,
          }}
        >
          <Image
            src="/machina-bubble.png"
            alt="Iridescent soap bubble background"
            width={1100}
            height={1100}
            priority
            className="w-full h-full object-contain pointer-events-none select-none"
          />
        </div>

        {/* ── Background Layer 2: Subtle Warm Ambient Studio Lighting (Matching Hero) ── */}
        <div
          className="absolute top-[4%] left-[-6%] w-[520px] h-[520px] rounded-full bg-gradient-to-tr from-amber-100/20 via-orange-50/10 to-transparent blur-[140px] pointer-events-none z-0"
          aria-hidden="true"
        />
        <div
          className="absolute top-[6%] right-[-6%] w-[520px] h-[520px] rounded-full bg-gradient-to-tl from-sky-100/15 via-indigo-50/10 to-transparent blur-[140px] pointer-events-none z-0"
          aria-hidden="true"
        />
        <div
          className="absolute top-[14%] left-1/2 -translate-x-1/2 w-[700px] h-[360px] rounded-full bg-[#F5F3EF]/80 blur-[90px] pointer-events-none z-0"
          aria-hidden="true"
        />

        <div className="relative w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center flex flex-col items-center pt-1 sm:pt-2 md:pt-3 lg:pt-4 mb-1 sm:mb-2 md:mb-12 lg:mb-16 xl:mb-20">
          <h1 className="font-brand font-bold text-[34px] sm:text-[46px] md:text-[50px] lg:text-[56px] xl:text-[60px] leading-[1.08] tracking-[-0.035em] text-[#0A0A0C]">
            What We’ve{" "}
            <span className="text-transparent bg-clip-text bg-[length:250%_auto] animate-intelligence-shimmer bg-gradient-to-r from-neutral-400 via-neutral-700 via-neutral-900 to-neutral-400">
              Built to Date.
            </span>
          </h1>
        </div>

        {/* Full Screen Interactive Robot Hand Cloche Stage Carousel */}
        <WorkStageCarousel />
      </section>

      {/* 4. Detailed Product & Systems Gallery */}
      <WorkGallerySection />

      {/* 5. Project Inquiry CTA Banner */}
      <main className="flex-1 w-full">
        <section className="relative py-16 sm:py-20 bg-[#F5F3EF] border-b border-black/[0.06] overflow-hidden">
          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center">
            <div className="relative rounded-3xl p-8 sm:p-12 bg-white/[0.65] backdrop-blur-2xl border border-white/90 shadow-[inset_0_1.5px_2px_rgba(255,255,255,1),0_20px_40px_-10px_rgba(0,0,0,0.06)] flex flex-col items-center">
              <div className="w-12 h-12 rounded-2xl bg-white/80 border border-white/90 shadow-xs flex items-center justify-center text-[#0A0A0C] mb-4">
                <Cpu className="w-6 h-6 text-[#0A0A0C]" />
              </div>

              <h2 className="font-brand text-2xl sm:text-3xl md:text-4xl font-bold text-[#0A0A0C] tracking-tight">
                Have a complex workflow or system to build?
              </h2>

              <p className="mt-3 text-neutral-600 font-ui text-sm sm:text-base max-w-xl">
                We engineer bespoke web applications, AI automation pipelines, and enterprise tools tailored to your operational requirements.
              </p>

              <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="/book-a-call"
                  className="group relative inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white font-medium text-[15px] shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <span>Book A Call</span>
                  <ArrowRight className="w-4 h-4 text-white transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 5. Footer */}
      <Footer />
    </div>
  );
}
