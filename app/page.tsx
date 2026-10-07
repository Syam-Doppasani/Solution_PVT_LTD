import Preloader from "../components/Preloader";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ServicesSection from "../components/ServicesSection";
import ProblemSolutionMatrix from "../components/ProblemSolutionMatrix";
import WhyChooseUs from "../components/WhyChooseUs";
import ProcessSection from "../components/ProcessSection";
import CaseStudies from "../components/CaseStudies";
import TechStackSection from "../components/TechStackSection";
import WhoWeServe from "../components/WhoWeServe";
import ProjectInquiryForm from "../components/ProjectInquiryForm";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAF9] text-[#0A0A0C]">
      {/* Cinematic White Background Preloader */}
      <Preloader />

      {/* Top Fixed Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1 w-full">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Core Services */}
        <ServicesSection />

        {/* 3. Why Choose Us / Principles & Comparison */}
        <WhyChooseUs />

        {/* 4. Problem -> Solution Transformation Matrix */}
        <ProblemSolutionMatrix />

        {/* 5. 6-Phase Engineering Process */}
        <ProcessSection />

        {/* 6. Selected Work & Case Studies */}
        <CaseStudies />

        {/* 7. Technology-Agnostic Stack Capabilities */}
        <TechStackSection />

        {/* 8. Who We Serve */}
        <WhoWeServe />

        {/* 9. Interactive Project Inquiry System */}
        <ProjectInquiryForm />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
