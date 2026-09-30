"use client";

import React, { useState } from "react";
import { CpuIcon, DatabaseIcon, CloudApiIcon, WebAppIcon } from "./Icons";

export default function TechStackSection() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Capabilities" },
    { id: "frontend", label: "Frontend & Web" },
    { id: "backend", label: "Backend & APIs" },
    { id: "data", label: "Databases & Storage" },
    { id: "ai", label: "AI & Machine Learning" },
    { id: "cloud", label: "Cloud & DevOps" },
  ];

  const technologies = [
    // Frontend
    { name: "React & Next.js", category: "frontend", role: "SSR, Static & Interactive Web Apps", level: "Primary" },
    { name: "TypeScript", category: "frontend", role: "Type Safety & Robust Architecture", level: "Core Standard" },
    { name: "Tailwind CSS", category: "frontend", role: "Design Systems & Responsive Layouts", level: "Primary" },
    { name: "React Native / Flutter", category: "frontend", role: "Cross-Platform Mobile Apps", level: "Specialized" },
    { name: "WebSockets & SSE", category: "frontend", role: "Real-time Telemetry & Feeds", level: "Integrated" },

    // Backend
    { name: "Node.js & Express", category: "backend", role: "High-Concurrency API Services", level: "Primary" },
    { name: "Python & FastAPI", category: "backend", role: "High-Performance Data Services & ML", level: "Primary" },
    { name: "Django", category: "backend", role: "Rapid Admin & Relational Workflows", level: "Enterprise" },
    { name: "REST & GraphQL", category: "backend", role: "Standardized API Contract Design", level: "Core Standard" },
    { name: "Background Workers", category: "backend", role: "Asynchronous Job Queues (Celery/BullMQ)", level: "Production" },

    // Databases
    { name: "PostgreSQL", category: "data", role: "ACID Relational Core & Complex Queries", level: "Primary DB" },
    { name: "Redis", category: "data", role: "In-Memory Caching & Session Stores", level: "High Speed" },
    { name: "MySQL / MariaDB", category: "data", role: "Enterprise Relational Database", level: "Standard" },
    { name: "MongoDB", category: "data", role: "Document Storage & Dynamic Schemas", level: "NoSQL" },
    { name: "pgvector & Embeddings", category: "data", role: "Vector Search & Retrieval (RAG)", level: "AI Data" },

    // AI & ML
    { name: "PyTorch & Transformers", category: "ai", role: "Custom Model Fine-Tuning & Inference", level: "ML Core" },
    { name: "OpenAI & Anthropic APIs", category: "ai", role: "Generative AI & Agent Workflows", level: "LLM Orchestration" },
    { name: "Tesseract & Vision OCR", category: "ai", role: "Automated Document Digitization", level: "Computer Vision" },
    { name: "Local Open LLMs (Llama/Ollama)", category: "ai", role: "Private, Air-Gapped AI Deployments", level: "Privacy-First" },
    { name: "LangChain / LlamaIndex", category: "ai", role: "RAG & Knowledge Retrieval Systems", level: "Pipelines" },

    // Cloud & DevOps
    { name: "Docker & Containers", category: "cloud", role: "Reproducible Builds & Deployments", level: "Standard" },
    { name: "AWS & Google Cloud", category: "cloud", role: "Scalable Infrastructure & Storage", level: "Cloud Core" },
    { name: "Vercel & Edge Networks", category: "cloud", role: "Global Sub-Second Frontend CDN", level: "Edge Hosting" },
    { name: "GitHub Actions & CI/CD", category: "cloud", role: "Automated Testing & Safe Deploys", level: "Automation" },
    { name: "Prometheus & Datadog", category: "cloud", role: "Uptime Telemetry & Observability", level: "Monitoring" },
  ];

  const filtered =
    activeTab === "all"
      ? technologies
      : technologies.filter((t) => t.category === activeTab);

  return (
    <section id="tech-stack" className="py-24 md:py-32 bg-[#FAFAF9] border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-[12px] font-semibold tracking-eyebrow uppercase mb-4">
            TECH-AGNOSTIC CAPABILITIES
          </div>
          <h2 className="font-brand text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight-custom text-[#0F2747] leading-tight mb-4">
            The right technology for your specific problem.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            We are not married to any single framework or vendor. We choose and configure
            the stack that best meets your business security, speed, and budget needs.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === cat.id
                    ? "bg-[#0F2747] text-white shadow-xs"
                    : "bg-white border border-[#E5E7EB] text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F2747]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[10px] border border-[#E5E7EB] p-4.5 hover:border-[#CBD5E1] transition-all duration-180 shadow-xs flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-brand font-semibold text-[#0F2747] text-sm group-hover:text-[#2563EB] transition-colors">
                    {item.name}
                  </span>
                  <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-[#EFF6FF] text-[#2563EB]">
                    {item.level}
                  </span>
                </div>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Tech Philosophy Box */}
        <div className="mt-12 p-6 rounded-xl bg-white border border-[#E5E7EB] max-w-4xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h4 className="font-brand font-semibold text-base text-[#0F2747]">
              Need a specific technology or legacy stack integration?
            </h4>
            <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
              We frequently integrate with proprietary ERPs, custom SQL databases, and legacy APIs.
            </p>
          </div>
          <a
            href="#inquiry"
            className="shrink-0 px-4.5 py-2.5 rounded-[8px] bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F2747] text-xs font-semibold transition-colors"
          >
            Inquire About Your Stack
          </a>
        </div>
      </div>
    </section>
  );
}
