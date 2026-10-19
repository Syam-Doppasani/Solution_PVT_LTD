import type { Metadata } from "next";
import Link from "next/link";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Code2,
  Bot,
  Database,
  Rocket,
  Cloud,
  Smartphone,
  Palette,
  BarChart3,
  ShieldCheck,
  Workflow,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Engineering Services & Architecture",
  description:
    "Enterprise-grade software development, AI automation pipelines, multi-tenant cloud platforms, and mobile apps engineered with production precision by WhiteSea Labs.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Engineering Services & Architecture | WhiteSea Labs",
    description:
      "Enterprise-grade software development, AI automation pipelines, multi-tenant cloud platforms, and mobile apps engineered with production precision by WhiteSea Labs.",
    url: "/services",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "WhiteSea Labs Engineering Services" }],
  },
};

const SERVICES = [
  {
    id: "software-development",
    number: "01",
    category: "Full-Stack & Cloud",
    title: "Software Development",
    description:
      "Mission-critical web applications, high-throughput backend services, and scalable full-stack platforms engineered with Next.js, TypeScript, and Go.",
    icon: Code2,
    badge: "Enterprise Web & SaaS",
    deliverables: [
      "Custom Next.js & React Applications",
      "High-Concurrency REST & GraphQL Backends",
      "Microservices & Event-Driven Systems",
      "Zero-Downtime Database Architecture",
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis"],
  },
  {
    id: "ai-automation",
    number: "02",
    category: "Intelligent Workflows",
    title: "AI & Automation Pipelines",
    description:
      "Autonomous agents, multi-model LLM pipelines, document intelligence engines, and automated business workflows that eliminate manual friction.",
    icon: Bot,
    badge: "Autonomous Agents",
    deliverables: [
      "Multi-Agent Orchestration & Tool Calling",
      "RAG & Semantic Vector Search Engines",
      "Intelligent Document & Data Extraction",
      "Real-Time LLM Streaming & Structured Outputs",
    ],
    tech: ["LangChain", "OpenAI / Claude APIs", "Pinecone", "pgvector", "Python"],
  },
  {
    id: "business-solutions",
    number: "03",
    category: "Operations & Scale",
    title: "Business Solutions & ERP",
    description:
      "Internal operations portals, custom CRM/ERP systems, executive telemetry dashboards, and centralized data hubs designed for enterprise throughput.",
    icon: Database,
    badge: "Operational Efficiency",
    deliverables: [
      "Tailored CRM & Pipeline Management",
      "Automated Billing & Invoice Engines",
      "Role-Based Access Control & Audit Trails",
      "Real-Time Operational Telemetry Dashboards",
    ],
    tech: ["Next.js", "Prisma / Drizzle", "PostgreSQL", "Tailwind CSS"],
  },
  {
    id: "digital-products",
    number: "04",
    category: "SaaS & Innovation",
    title: "Digital Products & MVPs",
    description:
      "High-velocity MVP engineering, commercial SaaS platforms, and browser extensions designed for immediate market traction and rapid monetization.",
    icon: Rocket,
    badge: "Rapid Time-to-Market",
    deliverables: [
      "Production-Ready MVP in 14-21 Days",
      "Multi-Tenant SaaS Architecture & Metered Billing",
      "Cross-Browser Extensions (Chrome, Brave, Edge)",
      "Growth Telemetry & Product Analytics",
    ],
    tech: ["Stripe Billing", "Supabase", "React", "Next.js", "WebExtensions"],
  },
  {
    id: "cloud-devops",
    number: "05",
    category: "Infrastructure & Security",
    title: "Cloud & DevOps Architecture",
    description:
      "Automated CI/CD pipelines, container orchestration, multi-region failover, and high-availability cloud infrastructure with 99.98% SLA.",
    icon: Cloud,
    badge: "High-Availability 99.98%",
    deliverables: [
      "Infrastructure as Code (Terraform & CDK)",
      "Automated Docker & Kubernetes Pipelines",
      "Multi-Region Serverless Edge Routing",
      "Real-Time Logging & Distributed Tracing",
    ],
    tech: ["AWS", "GCP", "Docker", "Kubernetes", "GitHub Actions"],
  },
  {
    id: "mobile-engineering",
    number: "06",
    category: "Cross-Platform Mobile",
    title: "Mobile App Engineering",
    description:
      "Fluid iOS and Android native performance with offline-first synchronization, biometric security, and responsive touch micro-interactions.",
    icon: Smartphone,
    badge: "iOS & Android",
    deliverables: [
      "Cross-Platform React Native Applications",
      "Offline-First SQLite / WatermelonDB Sync",
      "Biometric Authentication & Secure Storage",
      "Automated App Store & Play Store CI/CD",
    ],
    tech: ["React Native", "Expo", "TypeScript", "Tailwind", "SQLite"],
  },
  {
    id: "design-systems",
    number: "07",
    category: "UI/UX & Experience",
    title: "UI/UX & Product Design",
    description:
      "Conversion-optimized user interfaces, interactive component libraries, and polished design systems crafted with obsessive attention to craft.",
    icon: Palette,
    badge: "Design Engineering",
    deliverables: [
      "Interactive Figma Design Systems & Tokens",
      "Conversion Rate Optimization (CRO) UX",
      "Micro-Interactions & Framer Motion Animations",
      "Accessibility (WCAG 2.1 AA) Compliance",
    ],
    tech: ["Figma", "Framer Motion", "Tailwind CSS", "Radix UI"],
  },
  {
    id: "data-engineering",
    number: "08",
    category: "Big Data & Analytics",
    title: "Data Engineering & Pipelines",
    description:
      "Scalable data ingestion pipelines, analytical data warehouses, and real-time streaming architectures capable of processing millions of events.",
    icon: BarChart3,
    badge: "Real-Time Telemetry",
    deliverables: [
      "Real-Time Event Streaming & Kafka Pub/Sub",
      "ClickHouse & Snowflake Analytical Warehousing",
      "Automated ETL Pipelines & Data Cleanliness",
      "Executive KPIs & BI Dashboard Integrations",
    ],
    tech: ["ClickHouse", "PostgreSQL", "Apache Kafka", "Redis", "Python"],
  },
  {
    id: "cyber-security",
    number: "09",
    category: "Security & Compliance",
    title: "Cyber Security & Hardening",
    description:
      "Zero-trust security architecture, penetration audits, OWASP Top 10 hardening, and automated vulnerability scanning for regulatory peace of mind.",
    icon: ShieldCheck,
    badge: "Zero-Trust Architecture",
    deliverables: [
      "Automated SAST & Secret Leak Detection",
      "SOC2 & GDPR Compliance Data Architecture",
      "mTLS & Zero-Trust Microservice Boundary",
      "End-to-End Cryptographic Encryption",
    ],
    tech: ["Vault", "mTLS", "OWASP Standards", "OAuth 2.0", "JWT PKI"],
  },
  {
    id: "api-integrations",
    number: "10",
    category: "Systems & Webhooks",
    title: "API & System Integrations",
    description:
      "Unified integration hubs connecting third-party platforms, ERPs, accounting software, and external webhooks with resilient retry queues.",
    icon: Workflow,
    badge: "Resilient Webhooks",
    deliverables: [
      "Enterprise ERP & CRM Synchronizers",
      "Webhook Hubs with Exponential Backoff",
      "Payment & Gateway Processors (Stripe, Plaid)",
      "Legacy Database Connectors & Modern Wrappers",
    ],
    tech: ["BullMQ", "Redis", "REST / GraphQL", "Webhooks", "Node.js"],
  },
];

const METHODOLOGY_STEPS = [
  {
    step: "01",
    title: "Technical Discovery & Blueprint",
    description:
      "We unpack your business bottlenecks, evaluate existing code, and produce an ironclad architectural specification with defined milestones.",
  },
  {
    step: "02",
    title: "Prototype & Architecture Foundation",
    description:
      "We stand up the core infrastructure, authentication, database schemas, and interactive UI proof-of-concept for rapid stakeholder validation.",
  },
  {
    step: "03",
    title: "Rapid Sprint Engineering",
    description:
      "Bi-weekly production deployments backed by rigorous automated testing, clean modular code, and zero technical debt compromises.",
  },
  {
    step: "04",
    title: "Production SLA & Zero-Downtime Handoff",
    description:
      "Full IP ownership, comprehensive documentation, CI/CD pipelines, and high-availability monitoring handed over to your team.",
  },
];

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F3EF] text-[#0A0A0C]">
      {/* 1. Buttery Smooth Scrolling Engine */}
      <SmoothScroll />

      {/* 2. Top Navigation */}
      <Navbar />

      {/* 3. Hero Header */}
      <section className="relative pt-28 sm:pt-32 md:pt-36 pb-16 sm:pb-20 bg-[#F5F3EF] border-b border-black/[0.06] overflow-hidden">
        {/* Subtle Warm Background Glow */}
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[360px] rounded-full bg-gradient-to-tr from-amber-200/20 via-orange-100/10 to-transparent blur-[120px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-black/[0.08] text-xs font-mono font-semibold uppercase tracking-wider text-neutral-800 shadow-2xs mb-6">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Full-Stack Engineering & AI</span>
          </div>

          <h1 className="font-brand font-bold text-[34px] sm:text-[48px] md:text-[60px] lg:text-[68px] leading-[1.08] tracking-[-0.035em] text-[#0A0A0C]">
            Enterprise capabilities.{" "}
            <span className="text-transparent bg-clip-text bg-[length:250%_auto] animate-intelligence-shimmer bg-gradient-to-r from-neutral-400 via-neutral-700 via-neutral-900 to-neutral-400">
              Zero compromises.
            </span>
          </h1>

          <p className="mt-5 text-neutral-600 font-ui text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed">
            From autonomous AI agents and high-concurrency SaaS to cloud infrastructure and native mobile apps, we engineer systems that power enterprise scale.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/book-a-call"
              className="group inline-flex items-center gap-2 h-12 px-7 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white font-medium text-[15px] shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.98] transition-all"
            >
              <span>Schedule Architecture Call</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/our-work"
              className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-white/80 hover:bg-white border border-neutral-200 text-[#0A0A0C] font-medium text-[15px] transition-all shadow-2xs hover:shadow-sm"
            >
              <span>View Flagship Products</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Complete Services Architecture Grid */}
      <main className="flex-1 w-full py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 sm:mb-16">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 block mb-2">
                Pillar Capabilities
              </span>
              <h2 className="font-brand text-2xl sm:text-3xl md:text-4xl font-bold text-[#0A0A0C] tracking-tight">
                Our 10 Core Engineering Disciplines
              </h2>
            </div>
            <p className="text-neutral-600 text-sm sm:text-base max-w-md">
              Every system is engineered by senior specialists with automated testing, modular patterns, and complete code ownership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {SERVICES.map((srv) => {
              const Icon = srv.icon;
              return (
                <div
                  key={srv.id}
                  id={srv.id}
                  className="group relative rounded-3xl p-6 sm:p-8 bg-white/[0.85] backdrop-blur-xl border border-neutral-200/90 hover:border-black/30 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_-6px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Header: Icon, Number & Badge */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-neutral-900 text-white flex items-center justify-center shadow-xs transition-transform group-hover:scale-105">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-neutral-400">
                          {srv.number}
                        </span>
                        <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-700 border border-neutral-200/80">
                          {srv.badge}
                        </span>
                      </div>
                    </div>

                    <span className="text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 block mb-1">
                      {srv.category}
                    </span>
                    <h3 className="font-brand text-xl sm:text-2xl font-bold text-[#0A0A0C] mb-3 group-hover:text-black">
                      {srv.title}
                    </h3>
                    <p className="text-neutral-600 font-ui text-sm sm:text-base leading-relaxed mb-6">
                      {srv.description}
                    </p>

                    {/* Deliverables List */}
                    <div className="border-t border-neutral-100 pt-5 mb-6 space-y-2.5">
                      <p className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">
                        Key Deliverables
                      </p>
                      {srv.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-700">
                          <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer: Tech Stack Badges & CTA */}
                  <div className="border-t border-neutral-100 pt-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {srv.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-neutral-100/90 text-neutral-600 border border-neutral-200/60"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="/book-a-call"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A0A0C] hover:text-amber-600 transition-colors shrink-0"
                    >
                      <span>Inquire</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 5. Delivery Methodology Section */}
        <section className="mt-20 sm:mt-28 border-t border-b border-black/[0.06] bg-white/70 py-16 sm:py-20 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 block mb-2">
                Execution Model
              </span>
              <h2 className="font-brand text-2xl sm:text-3xl md:text-4xl font-bold text-[#0A0A0C] tracking-tight">
                How We Deliver Production Software
              </h2>
              <p className="mt-3 text-neutral-600 text-sm sm:text-base">
                A battle-tested 4-step framework that turns vague operational pain points into rock-solid software.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {METHODOLOGY_STEPS.map((step) => (
                <div
                  key={step.step}
                  className="rounded-2xl p-6 bg-white border border-neutral-200/80 shadow-2xs flex flex-col justify-between"
                >
                  <div>
                    <span className="text-3xl font-brand font-black text-amber-600/60 block mb-4">
                      {step.step}
                    </span>
                    <h3 className="font-brand text-base sm:text-lg font-bold text-[#0A0A0C] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Call To Action Banner */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24 text-center">
          <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] text-white shadow-2xl relative overflow-hidden flex flex-col items-center">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white mb-4">
              <Cpu className="w-6 h-6 text-amber-400" />
            </div>

            <h2 className="font-brand text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
              Ready to engineer your next platform?
            </h2>

            <p className="mt-3 text-neutral-300 font-ui text-sm sm:text-base max-w-xl">
              Talk directly with senior systems architects. We will evaluate your scope, analyze technical risks, and prepare a concrete execution roadmap.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/book-a-call"
                className="inline-flex items-center gap-2 h-12 px-8 rounded-full bg-white text-[#0A0A0C] font-semibold text-[15px] hover:bg-neutral-100 transition-all shadow-md active:scale-98"
              >
                <span>Book A Discovery Call</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* 7. Footer */}
      <Footer />
    </div>
  );
}
