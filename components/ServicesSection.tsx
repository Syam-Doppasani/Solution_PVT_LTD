"use client";

import React, { useState } from "react";
import {
  WebsiteIcon,
  WebAppIcon,
  MobileAppIcon,
  ExtensionIcon,
  AiIcon,
  AutomationIcon,
  CustomSoftwareIcon,
  CloudApiIcon,
  CheckCircleIcon,
  ArrowRightIcon,
} from "./Icons";

interface ServiceItem {
  id: string;
  number: string;
  category: "web" | "automation" | "infra";
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  techTags: string[];
}

export default function ServicesSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const services: ServiceItem[] = [
    {
      id: "website",
      number: "01",
      category: "web",
      title: "Website Development",
      description:
        "Modern, responsive websites designed to build credibility, attract customers, and support business growth with top-tier performance.",
      icon: <WebsiteIcon size={24} className="text-[#2563EB]" />,
      features: [
        "Corporate & marketing websites",
        "SEO-friendly & accessible architecture",
        "Sub-second load times & Core Web Vitals",
        "E-commerce & booking integrations",
      ],
      techTags: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Vercel"],
    },
    {
      id: "webapp",
      number: "02",
      category: "web",
      title: "Web Applications",
      description:
        "Scalable web platforms, dashboards, customer portals, and internal management systems built around your unique business workflows.",
      icon: <WebAppIcon size={24} className="text-[#2563EB]" />,
      features: [
        "SaaS platforms & client portals",
        "Role-based access control & auth",
        "Payment gateways & automated billing",
        "Real-time analytics & reporting dashboards",
      ],
      techTags: ["React", "Next.js", "Node.js", "PostgreSQL", "REST APIs"],
    },
    {
      id: "mobile",
      number: "03",
      category: "web",
      title: "Mobile Applications",
      description:
        "User-focused mobile applications that turn business ideas into useful, high-retention digital experiences across iOS and Android.",
      icon: <MobileAppIcon size={24} className="text-[#2563EB]" />,
      features: [
        "Native & cross-platform apps",
        "Offline-first sync capabilities",
        "Real-time push notifications",
        "Enterprise employee & customer tools",
      ],
      techTags: ["React Native", "Flutter", "iOS", "Android", "Cloud Sync"],
    },
    {
      id: "extensions",
      number: "04",
      category: "automation",
      title: "Chrome Extensions & Browser Tools",
      description:
        "Browser tools and extensions that simplify repetitive tasks, extract high-value data, and improve everyday team productivity.",
      icon: <ExtensionIcon size={24} className="text-[#2563EB]" />,
      features: [
        "Automated data extraction & scrapers",
        "One-click CRM & internal tool sync",
        "In-browser AI assistants & summaries",
        "Manifest V3 compliant & secure",
      ],
      techTags: ["Manifest V3", "TypeScript", "Chrome API", "WebWorkers"],
    },
    {
      id: "ai",
      number: "05",
      category: "automation",
      title: "AI & Machine Learning",
      description:
        "Practical AI systems that automate processes, analyze unstructured information, and create measurable business leverage.",
      icon: <AiIcon size={24} className="text-[#2563EB]" />,
      features: [
        "Intelligent document processing & OCR",
        "Domain-tuned AI chatbots & assistants",
        "Automated classification & recommendation",
        "Private local or cloud AI pipelines",
      ],
      techTags: ["Python", "OpenAI / Claude API", "PyTorch", "Embeddings"],
    },
    {
      id: "automation",
      number: "06",
      category: "automation",
      title: "Business Automation",
      description:
        "Connect your disparate tools and automate repetitive workflows so your team can focus on high-value business operations.",
      icon: <AutomationIcon size={24} className="text-[#2563EB]" />,
      features: [
        "Form → Database → CRM auto-pipelines",
        "Automated PDF & invoice generation",
        "Multi-system webhook orchestration",
        "Error alerting & fallback handling",
      ],
      techTags: ["Background Workers", "Webhooks", "FastAPI", "Integrations"],
    },
    {
      id: "custom-software",
      number: "07",
      category: "web",
      title: "Custom Software",
      description:
        "Purpose-built software designed from the ground up for business requirements that off-the-shelf software packages cannot solve.",
      icon: <CustomSoftwareIcon size={24} className="text-[#2563EB]" />,
      features: [
        "Proprietary workflow management",
        "Inventory, logistics & warehouse systems",
        "Custom ERP & school administration",
        "Complete intellectual property ownership",
      ],
      techTags: ["Custom Architecture", "PostgreSQL", "Docker", "Secure APIs"],
    },
    {
      id: "cloud-api",
      number: "08",
      category: "infra",
      title: "API & Cloud Solutions",
      description:
        "Secure backend systems, integrations, REST/GraphQL APIs, databases, and cloud infrastructure engineered for 99.9% uptime.",
      icon: <CloudApiIcon size={24} className="text-[#2563EB]" />,
      features: [
        "High-throughput REST & GraphQL APIs",
        "Robust database architecture & indexing",
        "CI/CD deployment pipelines & Docker",
        "Telemetry, monitoring & automated backups",
      ],
      techTags: ["PostgreSQL", "Docker", "AWS / GCP", "Redis", "CI/CD"],
    },
  ];

  const filteredServices =
    selectedCategory === "all"
      ? services
      : services.filter((s) => s.category === selectedCategory);

  return (
    <section id="services" className="py-16 sm:py-24 md:py-28 bg-[#FFFFFF] border-b border-neutral-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200/80 shadow-xs text-neutral-800 text-[11.5px] font-semibold tracking-wider uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
            <span>Our Digital Services</span>
          </div>
          <h2 className="font-brand text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#0A0A0C] leading-tight mb-4">
            Technology built around your business.
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            From a simple website to a complete business platform, we build
            practical digital solutions around your goals, workflows, and
            customers.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mt-8">
            {[
              { id: "all", label: "All Services (8)" },
              { id: "web", label: "Web & Mobile Platforms" },
              { id: "automation", label: "AI & Workflow Automation" },
              { id: "infra", label: "Backend & Cloud Infrastructure" },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-[#0A0A0C] text-white shadow-xs"
                    : "bg-white/80 border border-neutral-200/80 text-neutral-600 hover:text-black hover:bg-neutral-100/70"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-white/90 backdrop-blur-sm rounded-2xl border border-black/5 hover:border-black/10 p-6 sm:p-7 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_36px_-6px_rgba(0,0,0,0.08)] group"
            >
              <div>
                {/* Card Top: Number & Icon */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-neutral-50 border border-neutral-200/70 flex items-center justify-center transition-colors group-hover:bg-[#0A0A0C] group-hover:text-white">
                    {service.icon}
                  </div>
                  <span className="font-mono text-xs font-semibold text-neutral-400">
                    {service.number}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-brand text-lg font-bold text-[#0A0A0C] mb-2.5 group-hover:text-sky-600 transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-neutral-600 leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Feature Checklist */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-neutral-700 leading-normal"
                    >
                      <CheckCircleIcon
                        size={14}
                        className="text-sky-600 mt-0.5 shrink-0"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom: Tags & Action */}
              <div className="pt-4 border-t border-neutral-100">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {service.techTags.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 bg-neutral-50 border border-neutral-200/60 text-neutral-600 text-[11px] font-mono rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href="#inquiry"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A0A0C] hover:text-sky-600 transition-colors group-hover:translate-x-0.5"
                >
                  <span>Discuss this scope</span>
                  <ArrowRightIcon size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
