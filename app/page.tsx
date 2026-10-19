import type { Metadata } from "next";
import dynamic from "next/dynamic";
import SmoothScroll from "../components/SmoothScroll";
import Preloader from "../components/Preloader";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TrustedBy from "../components/TrustedBy";
import AboutUs from "../components/AboutUs";
import TestimonialSectionDemo from "@/components/ui/testimonials-demo";
import ServicesSection from "../components/ServicesSection";

export const metadata: Metadata = {
  title: "WhiteSea Labs | Engineered Software, AI Solutions & Cloud Architecture",
  description:
    "We engineer custom digital solutions for modern businesses. From custom web and mobile applications to autonomous AI systems, workflow automation, and browser tools, we craft technology around your operations.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "WhiteSea Labs | Engineered Software, AI Solutions & Cloud Architecture",
    description:
      "Clear thinking. Precise engineering. Real business outcomes. Custom digital products tailored to business workflows.",
    url: "/",
    siteName: "WhiteSea Labs",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "WhiteSea Labs — Engineered Software & AI Solutions",
      },
    ],
  },
};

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

        {/* 3. About WhiteSea Labs (Philosophy, Team & Metrics) */}
        <AboutUs />

        {/* 4. Core Services (Immediate Load) */}
        <ServicesSection />

        {/* 5. Verified Client Testimonials */}
        <TestimonialSectionDemo />

        {/* 6. Why Choose Us */}
        <WhyChooseUs />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
