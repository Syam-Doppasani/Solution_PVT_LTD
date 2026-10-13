"use client";

import React from "react";
import { TestimonialSection, Testimonial } from "@/components/ui/testimonials";

const WHITE_SEA_TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote:
      "WhiteSea Labs automated our shipment dispatch telemetry and invoice reconciliation. We saved 22 hours per operator each week and completely eliminated billing delays.",
    name: "Marcus Vance",
    role: "VP of Logistics & Operations",
    company: "TransLogix Freight Group",
    rating: 5,
    imageSrc:
      "https://cdn.21st.dev/assets/mirror/c9/c9f2bfc1b5fc1ad9a703dc7a3a84633690bb3d0da8c7606caa4d8dfdddc3ecaf.jpg",
  },
  {
    id: 2,
    quote:
      "Their AI document engine extracts structured compliance data from 80+ page medical audits in seconds with zero hallucination. Working with WhiteSea felt like having an elite internal engineering team.",
    name: "Dr. Elena Rostova",
    role: "Head of Product & Compliance",
    company: "Veritas Health Systems",
    rating: 5,
    imageSrc:
      "https://cdn.21st.dev/assets/mirror/74/745e68f049a196dc76df596f440abe803aa3c70fe529bfecfbc25ed29e1c2072.jpg",
  },
  {
    id: 3,
    quote:
      "From our Chrome extension architecture to the infinite visual canvas engine, WhiteSea Labs engineered a rock-solid, browser-native platform that handles thousands of daily power users without a hitch.",
    name: "Devon Reed",
    role: "Co-Founder & CTO",
    company: "Fixyt Workspace",
    rating: 5,
    imageSrc:
      "https://cdn.21st.dev/assets/mirror/ee/ee5dc884ecd5d2542c64b63a4b246c9db7fff2faa43b67b29c0c49f914ab82ae.jpg",
  },
  {
    id: 4,
    quote:
      "WhiteSea Labs engineered our high-throughput transactional API and cloud infrastructure. Deployment cadence improved 4x, latency fell below 40ms, and uptime remained at 99.99%.",
    name: "Samantha Hayes",
    role: "VP of Engineering",
    company: "OmniFlow Systems",
    rating: 5,
    imageSrc:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
  },
];

export default function TestimonialSectionDemo() {
  return (
    <TestimonialSection
      kicker="Verified Client Outcomes"
      title="Engineered for Real Business Impact."
      subtitle="Discover how founders, enterprise leaders, and operators scale their workflows with WhiteSea Labs bespoke software."
      testimonials={WHITE_SEA_TESTIMONIALS}
    />
  );
}
