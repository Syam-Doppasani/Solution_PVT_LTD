import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import CaseStudies from "@/components/CaseStudies";
import Footer from "@/components/Footer";
import { ArrowRight, Sparkles, ShieldCheck, Cpu } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Work & Flagship Case Studies | WhiteSea Labs",
  description:
    "Explore real-world software, AI automation engines, custom multi-tenant SaaS platforms, and browser intelligence tools engineered by WhiteSea Labs.",
  alternates: {
    canonical: "/our-work",
  },
};

export default function OurWorkPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAF9] text-[#0A0A0C]">
      {/* 1. Buttery Smooth Scrolling Engine (Lenis) */}
      <SmoothScroll />

      {/* 2. Top Navigation */}
      <Navbar />

      {/* 3. Page Header Hero */}
      <section className="relative pt-32 sm:pt-36 md:pt-40 pb-16 sm:pb-20 bg-[#F5F3EF] border-b border-black/[0.06] overflow-hidden select-none">
        {/* Warm Ambient Studio Background Lighting */}
        <div
          className="absolute top-[10%] left-[-8%] w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-amber-100/30 via-orange-50/15 to-transparent blur-[140px] pointer-events-none z-0"
          aria-hidden="true"
        />
        <div
          className="absolute top-[15%] right-[-8%] w-[550px] h-[550px] rounded-full bg-gradient-to-tl from-sky-100/20 via-indigo-50/10 to-transparent blur-[140px] pointer-events-none z-0"
          aria-hidden="true"
        />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center flex flex-col items-center">
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200/90 shadow-xs text-neutral-800 text-[11.5px] font-semibold tracking-wider uppercase mb-5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span>OUR WORK & CASE STUDIES</span>
          </div>

          <h1 className="font-brand font-bold text-[38px] sm:text-[52px] md:text-[62px] lg:text-[70px] leading-[1.04] tracking-[-0.035em] text-[#0A0A0C] max-w-4xl text-balance">
            Ideas engineered into{" "}
            <span className="text-transparent bg-clip-text bg-[length:250%_auto] animate-intelligence-shimmer bg-gradient-to-r from-neutral-400 via-neutral-700 via-neutral-900 to-neutral-400">
              working products.
            </span>
          </h1>

          <p className="mt-4 sm:mt-5 text-[15px] sm:text-[17px] md:text-[18px] leading-[1.58] text-neutral-600 font-normal font-ui max-w-2xl text-balance">
            Explore digital systems, AI automation engines, custom multi-tenant SaaS platforms, and browser intelligence tools we have designed, built, and deployed.
          </p>

          {/* Quick Stats Banner */}
          <div className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 w-full max-w-3xl">
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/90 shadow-xs flex flex-col items-center">
              <span className="font-brand text-xl sm:text-2xl font-bold text-[#0A0A0C]">100%</span>
              <span className="text-[11px] sm:text-xs text-neutral-500 font-medium">IP Code Ownership</span>
            </div>
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/90 shadow-xs flex flex-col items-center">
              <span className="font-brand text-xl sm:text-2xl font-bold text-[#0A0A0C]">99.6%</span>
              <span className="text-[11px] sm:text-xs text-neutral-500 font-medium">AI Extraction Accuracy</span>
            </div>
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/90 shadow-xs flex flex-col items-center col-span-2 sm:col-span-1">
              <span className="font-brand text-xl sm:text-2xl font-bold text-[#0A0A0C]">22 hrs/wk</span>
              <span className="text-[11px] sm:text-xs text-neutral-500 font-medium">Saved Per Operator</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Case Studies Component */}
      <main className="flex-1 w-full">
        <CaseStudies />

        {/* Project Inquiry CTA Banner */}
        <section className="relative py-16 sm:py-20 bg-[#F5F3EF] border-t border-b border-black/[0.06] overflow-hidden">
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
                  href="/#inquiry"
                  className="group relative inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white font-medium text-[15px] shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <span>Schedule Engineering Discovery</span>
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
