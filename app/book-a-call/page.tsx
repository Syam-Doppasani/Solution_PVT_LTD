import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import { Bookademo4 } from "@/components/ui/book-a-demo-1";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Book A Call | Schedule Engineering Discovery | WhiteSea Labs",
  description:
    "Schedule a 30-minute discovery call with senior software architects at WhiteSea Labs to map your custom software development and AI automation roadmap.",
  alternates: {
    canonical: "/book-a-call",
  },
};

export default function BookACallPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAF9] text-[#0A0A0C]">
      {/* 1. Buttery Smooth Scrolling Engine (Lenis) */}
      <SmoothScroll />

      {/* 2. Top Navigation */}
      <Navbar />

      {/* 3. Main Content: Book A Call Form Section */}
      <main className="flex-1 w-full pt-20 sm:pt-24 md:pt-28">
        <Bookademo4 />
      </main>

      {/* 4. Footer */}
      <Footer />
    </div>
  );
}
