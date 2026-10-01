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

  const services: (ServiceItem & { badge: string; accent: "amber" | "sky" | "neutral" })[] = [
    {
      id: "website",
      number: "01",
      category: "web",
      title: "Website Development",
      badge: "Sub-Second Load",
      accent: "amber",
      description:
        "Modern, responsive corporate and product websites designed to build trust, rank on search engines, and convert visitors into paying clients.",
      icon: <WebsiteIcon size={22} className="text-neutral-800" />,
      features: [
        "Corporate & flagship marketing websites",
        "Sub-second Core Web Vitals & technical SEO",
        "Dynamic headless CMS & localization ready",
        "E-commerce & custom booking integrations",
      ],
      techTags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    },
    {
      id: "webapp",
      number: "02",
      category: "web",
      title: "Web Applications",
      badge: "High Concurrency",
      accent: "sky",
      description:
        "Custom web platforms, customer dashboards, internal operations hubs, and multi-tenant SaaS tools engineered with mathematical reliability.",
      icon: <WebAppIcon size={22} className="text-neutral-800" />,
      features: [
        "Multi-tenant SaaS & operational portals",
        "Role-based access control (RBAC) & OAuth",
        "Stripe payments & automated invoice ledger",
        "Real-time telemetry & metrics dashboards",
      ],
      techTags: ["React", "Next.js", "Node.js", "PostgreSQL", "REST APIs"],
    },
    {
      id: "mobile",
      number: "03",
      category: "web",
      title: "Mobile Applications",
      badge: "Cross-Platform",
      accent: "neutral",
      description:
        "High-performance iOS and Android applications with offline-first synchronization and frictionless consumer or enterprise user flows.",
      icon: <MobileAppIcon size={22} className="text-neutral-800" />,
      features: [
        "Native performance with shared TypeScript core",
        "Offline-first SQLite & background synchronization",
        "Instant push notifications & location services",
        "Biometric authentication (FaceID / Fingerprint)",
      ],
      techTags: ["React Native", "Flutter", "iOS", "Android", "Cloud Sync"],
    },
    {
      id: "extensions",
      number: "04",
      category: "automation",
      title: "Chrome Extensions & Tools",
      badge: "In-Browser Speed",
      accent: "amber",
      description:
        "Dedicated browser tools and workflow extensions that automate repetitive data capture, CRM sync, and deep web research in seconds.",
      icon: <ExtensionIcon size={22} className="text-neutral-800" />,
      features: [
        "Active DOM detection & instant data extraction",
        "One-click CRM, spreadsheet & API record sync",
        "In-browser AI summary & lookup overlays",
        "Manifest V3 secure architecture compliance",
      ],
      techTags: ["Manifest V3", "TypeScript", "Chrome API", "Background Workers"],
    },
    {
      id: "ai",
      number: "05",
      category: "automation",
      title: "AI & Machine Learning",
      badge: "Intelligent Systems",
      accent: "sky",
      description:
        "Domain-tuned LLMs, automated document intelligence, computer vision OCR, and RAG knowledge retrieval tailored to your proprietary data.",
      icon: <AiIcon size={22} className="text-neutral-800" />,
      features: [
        "Unstructured PDF & invoice data extraction",
        "Private, HIPAA/SOC2 compliant LLM instances",
        "Automated semantic classification & search (RAG)",
        "Zero data retention & enterprise security",
      ],
      techTags: ["Python", "FastAPI", "OpenAI / Claude API", "pgvector", "PyTorch"],
    },
    {
      id: "automation",
      number: "06",
      category: "automation",
      title: "Business Automation",
      badge: "Zero Manual Errors",
      accent: "amber",
      description:
        "Connect your disparate tools and automate manual handoffs. From form submissions to ERP sync and notifications with zero human error.",
      icon: <AutomationIcon size={22} className="text-neutral-800" />,
      features: [
        "Form → Database → CRM auto-pipelines",
        "Automated PDF contracts & invoices generation",
        "Multi-system webhook queues with retry logic",
        "Slack/Email incident alerts & telemetry",
      ],
      techTags: ["BullMQ", "Redis", "FastAPI", "Webhooks", "Queues"],
    },
    {
      id: "custom-software",
      number: "07",
      category: "web",
      title: "Custom Software Systems",
      badge: "100% Owned IP",
      accent: "neutral",
      description:
        "Purpose-built software systems tailored precisely to complex operational bottlenecks that generic SaaS packages fail to solve.",
      icon: <CustomSoftwareIcon size={22} className="text-neutral-800" />,
      features: [
        "Proprietary workflow management engines",
        "Warehouse, logistics & supply chain portals",
        "Zero ongoing per-seat commercial licensing fees",
        "Complete ownership of source code & database",
      ],
      techTags: ["Custom Architecture", "PostgreSQL", "Docker", "Tailored Logic"],
    },
    {
      id: "cloud-api",
      number: "08",
      category: "infra",
      title: "API & Cloud Architecture",
      badge: "99.98% Uptime",
      accent: "sky",
      description:
        "High-throughput backends, containerized microservices, distributed caching, and automated CI/CD pipelines engineered for mission-critical scale.",
      icon: <CloudApiIcon size={22} className="text-neutral-800" />,
      features: [
        "High-throughput REST & GraphQL API services",
        "ACID relational architecture & query optimization",
        "Automated GitHub Actions CI/CD to AWS/GCP",
        "End-to-end encryption & SOC2 security standards",
      ],
      techTags: ["Docker", "PostgreSQL", "AWS / GCP", "Redis", "Kubernetes"],
    },
  ];

  const filteredServices =
    selectedCategory === "all"
      ? services
      : services.filter((s) => s.category === selectedCategory);

  return (
    <section id="services" className="relative py-20 sm:py-28 md:py-32 bg-[#FAFAF9] border-b border-black/5 overflow-hidden">
      {/* Background Ambient Studio Lighting (Matching Hero Theme) */}
      <div
        className="absolute top-[5%] left-[-8%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-amber-100/25 via-orange-50/10 to-transparent blur-[140px] pointer-events-none -z-0"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-[5%] right-[-8%] w-[520px] h-[520px] rounded-full bg-gradient-to-tl from-sky-100/20 via-indigo-50/10 to-transparent blur-[140px] pointer-events-none -z-0"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200/90 shadow-xs text-neutral-800 text-[11.5px] font-semibold tracking-wider uppercase mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span>CORE DIGITAL SERVICES</span>
          </div>

          <h2 className="font-brand text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-[#0A0A0C] leading-[1.1] mb-4">
            Technology engineered around your{" "}
            <span className="text-transparent bg-clip-text bg-[length:250%_auto] animate-intelligence-shimmer bg-gradient-to-r from-neutral-500 via-neutral-800 via-neutral-950 to-neutral-500">
              business operations.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl">
            From modern web applications and mobile apps to AI pipelines and automated backend systems, we engineer practical digital solutions around your real requirements.
          </p>

          {/* Frosted Floating Category Tab Pills */}
          <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 mt-8 bg-white/80 backdrop-blur-md border border-neutral-200/80 rounded-full shadow-xs">
            {[
              { id: "all", label: "All Capabilities (8)" },
              { id: "web", label: "Web & Mobile Platforms" },
              { id: "automation", label: "AI & Workflow Automation" },
              { id: "infra", label: "Cloud & APIs" },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-[#0A0A0C] text-white shadow-xs"
                    : "text-neutral-700 hover:text-black hover:bg-neutral-100/70"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid: 8 Modular Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-white/85 hover:bg-white backdrop-blur-md rounded-3xl border border-black/5 hover:border-black/15 p-6 sm:p-7 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_-8px_rgba(0,0,0,0.08)] group"
            >
              <div>
                {/* Card Top: Number, Icon & Floating Pill */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-neutral-200/80 flex items-center justify-center transition-all duration-200 group-hover:bg-[#0A0A0C] group-hover:text-white group-hover:scale-105 shadow-2xs">
                    {service.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full border ${
                        service.accent === "amber"
                          ? "bg-amber-50 text-amber-800 border-amber-200/80"
                          : service.accent === "sky"
                          ? "bg-sky-50 text-sky-800 border-sky-200/80"
                          : "bg-neutral-100 text-neutral-700 border-neutral-200"
                      }`}
                    >
                      {service.badge}
                    </span>
                    <span className="font-mono text-xs font-semibold text-neutral-400">
                      {service.number}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-brand text-lg sm:text-[19px] font-bold text-[#0A0A0C] mb-2.5 group-hover:text-neutral-900 transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Feature Checklist */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-neutral-700 leading-snug"
                    >
                      <CheckCircleIcon
                        size={14}
                        className="text-emerald-600 mt-0.5 shrink-0"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Bottom: Tech Stack Chips & Action */}
              <div className="pt-4 border-t border-neutral-100">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {service.techTags.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 bg-neutral-100/70 border border-neutral-200/60 text-neutral-600 text-[11px] font-mono rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href="#inquiry"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A0A0C] hover:text-amber-600 transition-colors cursor-pointer group/link"
                >
                  <span>Discuss this scope</span>
                  <ArrowRightIcon size={13} className="transition-transform group-hover/link:translate-x-1" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
