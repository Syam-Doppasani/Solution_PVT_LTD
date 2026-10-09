import dynamic from "next/dynamic";
import SmoothScroll from "../components/SmoothScroll";
import Preloader from "../components/Preloader";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ServicesSection from "../components/ServicesSection";
import LazySection from "../components/LazySection";

// Dynamically lazy-load below-the-fold sections to minimize initial JS bundle & memory
const WhyChooseUs = dynamic(() => import("../components/WhyChooseUs"), {
  loading: () => <div className="min-h-[500px] w-full" />,
});

const ProblemSolutionMatrix = dynamic(
  () => import("../components/ProblemSolutionMatrix"),
  {
    loading: () => <div className="min-h-[500px] w-full" />,
  }
);

const ProcessSection = dynamic(() => import("../components/ProcessSection"), {
  loading: () => <div className="min-h-[500px] w-full" />,
});

const CaseStudies = dynamic(() => import("../components/CaseStudies"), {
  loading: () => <div className="min-h-[500px] w-full" />,
});

const TechStackSection = dynamic(
  () => import("../components/TechStackSection"),
  {
    loading: () => <div className="min-h-[400px] w-full" />,
  }
);

const WhoWeServe = dynamic(() => import("../components/WhoWeServe"), {
  loading: () => <div className="min-h-[400px] w-full" />,
});

const ProjectInquiryForm = dynamic(
  () => import("../components/ProjectInquiryForm"),
  {
    loading: () => <div className="min-h-[500px] w-full" />,
  }
);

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

        {/* 2. Core Services (Immediate Load) */}
        <ServicesSection />

        {/* 3. Why Choose Us (Lazy Loaded on Scroll) */}
        <LazySection id="why-us" minHeight="min-h-[600px]">
          <WhyChooseUs />
        </LazySection>

        {/* 4. Problem -> Solution Transformation Matrix (Lazy Loaded on Scroll) */}
        <LazySection id="problem-solution" minHeight="min-h-[600px]">
          <ProblemSolutionMatrix />
        </LazySection>

        {/* 5. 6-Phase Engineering Process (Lazy Loaded on Scroll) */}
        <LazySection id="process" minHeight="min-h-[600px]">
          <ProcessSection />
        </LazySection>

        {/* 6. Selected Work & Case Studies (Lazy Loaded on Scroll) */}
        <LazySection id="work" minHeight="min-h-[600px]">
          <CaseStudies />
        </LazySection>

        {/* 7. Technology-Agnostic Stack Capabilities (Lazy Loaded on Scroll) */}
        <LazySection id="tech-stack" minHeight="min-h-[500px]">
          <TechStackSection />
        </LazySection>

        {/* 8. Who We Serve (Lazy Loaded on Scroll) */}
        <LazySection id="who-we-serve" minHeight="min-h-[500px]">
          <WhoWeServe />
        </LazySection>

        {/* 9. Interactive Project Inquiry System (Lazy Loaded on Scroll) */}
        <LazySection id="inquiry" minHeight="min-h-[600px]">
          <ProjectInquiryForm />
        </LazySection>
      </main>

      {/* Footer (Lazy Loaded on Scroll) */}
      <LazySection minHeight="min-h-[300px]">
        <Footer />
      </LazySection>
    </div>
  );
}
