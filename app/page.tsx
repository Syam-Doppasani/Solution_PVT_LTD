import dynamic from "next/dynamic";
import SmoothScroll from "../components/SmoothScroll";
import Preloader from "../components/Preloader";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TrustedBy from "../components/TrustedBy";
import TestimonialSectionDemo from "@/components/ui/testimonials-demo";
import ServicesSection from "../components/ServicesSection";

// Dynamically lazy-load below-the-fold sections to minimize initial JS bundle & memory
const WhyChooseUs = dynamic(() => import("../components/WhyChooseUs"), {
  loading: () => <div className="min-h-[500px] w-full" />,
});

const Footer = dynamic(() => import("../components/Footer"), {
  loading: () => <div className="min-h-[300px] w-full bg-[#0A0A0C]" />,
});

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAF9] text-[#0A0A0C]">
      {/* 1. Buttery Smooth Scrolling Engine (Lenis) */}
      <SmoothScroll />

      {/* 2. Cinematic White Background Preloader */}
      <Preloader />

      {/* 3. Top Fixed Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1 w-full">
        {/* 1. Hero Section (Immediate Above-The-Fold Load) */}
        <Hero />

        {/* 2. Trusted By Companies Ticker */}
        <TrustedBy />

        {/* 3. Verified Client Testimonials */}
        <TestimonialSectionDemo />

        {/* 4. Core Services (Immediate Load) */}
        <ServicesSection />

        {/* 3. Why Choose Us */}
        <WhyChooseUs />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
