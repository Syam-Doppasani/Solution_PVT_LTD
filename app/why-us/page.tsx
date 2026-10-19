import type { Metadata } from "next";
import Link from "next/link";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhyChooseUs from "@/components/WhyChooseUs";
import { ArrowRight, ShieldCheck, Cpu, Sparkles, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Why Choose Us | Enterprise Engineering Standards",
  description:
    "Learn why enterprises and high-growth startups trust WhiteSea Labs for mission-critical software engineering, AI automation, and zero-compromise architectural precision.",
  alternates: {
    canonical: "/why-us",
  },
  openGraph: {
    title: "Why Choose WhiteSea Labs | Enterprise Engineering Standards",
    description:
      "Learn why enterprises and high-growth startups trust WhiteSea Labs for mission-critical software engineering, AI automation, and zero-compromise architectural precision.",
    url: "/why-us",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Why Choose WhiteSea Labs - Engineering Standards" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Choose WhiteSea Labs | Enterprise Engineering Standards",
    description:
      "Learn why enterprises and high-growth startups trust WhiteSea Labs for mission-critical software engineering, AI automation, and zero-compromise architectural precision.",
    images: ["/og-image.jpg"],
  },
};

export default function WhyUsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F3EF] text-[#0A0A0C]">
      {/* 1. Buttery Smooth Scrolling Engine */}
      <SmoothScroll />

      {/* 2. Top Navigation */}
      <Navbar />

      {/* 3. Hero Header */}
      <section className="relative pt-28 sm:pt-32 md:pt-36 pb-12 sm:pb-16 bg-[#F5F3EF] border-b border-black/[0.06] overflow-hidden">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[360px] rounded-full bg-gradient-to-tr from-amber-200/20 via-orange-100/10 to-transparent blur-[120px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-black/[0.08] text-xs font-mono font-semibold uppercase tracking-wider text-neutral-800 shadow-2xs mb-6">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>The WhiteSea Standard</span>
          </div>

          <h1 className="font-brand font-bold text-[34px] sm:text-[48px] md:text-[60px] lg:text-[68px] leading-[1.08] tracking-[-0.035em] text-[#0A0A0C]">
            Engineered for teams who{" "}
            <span className="text-transparent bg-clip-text bg-[length:250%_auto] animate-intelligence-shimmer bg-gradient-to-r from-neutral-400 via-neutral-700 via-neutral-900 to-neutral-400">
              cannot afford failure.
            </span>
          </h1>

          <p className="mt-5 text-neutral-600 font-ui text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed">
            We provide mission-critical software engineering, autonomous AI pipelines, and cloud infrastructure for ambitious businesses all over the world — delivering senior architectural precision wherever you operate.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/book-a-call"
              className="group inline-flex items-center gap-2 h-12 px-7 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white font-medium text-[15px] shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.98] transition-all"
            >
              <span>Book An Engineering Audit</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/our-work"
              className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-white/80 hover:bg-white border border-neutral-200 text-[#0A0A0C] font-medium text-[15px] transition-all shadow-2xs hover:shadow-sm"
            >
              <span>Explore Our Work</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Complete Why Choose Us Interactive Globe & Pillar Grid */}
      <main className="flex-1 w-full">
        <WhyChooseUs />
      </main>

      {/* 5. Footer */}
      <Footer />
    </div>
  );
}
