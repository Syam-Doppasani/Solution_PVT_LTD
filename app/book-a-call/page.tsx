import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import { Bookademo4 } from "@/components/ui/book-a-demo-1";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Schedule Architecture Discovery Call",
  description:
    "Book a 30-minute discovery call with senior software architects at WhiteSea Labs to audit technical bottlenecks, review scope, and map a concrete software delivery roadmap.",
  alternates: {
    canonical: "/book-a-call",
  },
  openGraph: {
    title: "Schedule Architecture Discovery Call | WhiteSea Labs",
    description:
      "Book a 30-minute discovery call with senior software architects at WhiteSea Labs to audit technical bottlenecks, review scope, and map a concrete software delivery roadmap.",
    url: "/book-a-call",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "WhiteSea Labs Architecture Call" }],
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
