import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ShieldCheck,
  CheckCircle2,
  Cpu,
  ArrowRight,
  Workflow,
  Sparkles,
  Layers,
  Code2,
  Lock,
  Globe2,
  Building2,
  Clock,
  Zap,
  TrendingUp,
  FileCheck2,
  Compass,
  Laptop,
  Users2,
  Server,
  BarChart3,
  Bot,
  Scale,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Engineered Software & Corporate Philosophy",
  description:
    "Learn about WhiteSea Labs (Solution Pvt. Ltd.), our founding philosophy, 10 engineering disciplines, zero-compromise production standards, and 100% client IP ownership model.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us | WhiteSea Labs",
    description:
      "Learn about WhiteSea Labs (Solution Pvt. Ltd.), our founding philosophy, 10 engineering disciplines, zero-compromise production standards, and 100% client IP ownership model.",
    url: "/about",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "About WhiteSea Labs" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | WhiteSea Labs",
    description:
      "Learn about WhiteSea Labs (Solution Pvt. Ltd.), our founding philosophy, 10 engineering disciplines, zero-compromise production standards, and 100% client IP ownership model.",
    images: ["/og-image.jpg"],
  },
};

const STATS = [
  {
    value: "99.98%",
    label: "Cloud Uptime SLA",
    detail: "High-availability multi-region cluster reliability.",
  },
  {
    value: "10",
    label: "Core Disciplines",
    detail: "Full-stack, AI, Mobile, DevOps, Security & Big Data.",
  },
  {
    value: "14–21d",
    label: "MVP Delivery Speed",
    detail: "From architecture blueprint to live clickable staging.",
  },
  {
    value: "100%",
    label: "Code & IP Transfer",
    detail: "Full repository, schema, and legal ownership transferred.",
  },
];

const PILLARS = [
  {
    icon: Workflow,
    title: "01. Business-First Architecture",
    headline: "We solve the operational problem before writing a single line of code.",
    description:
      "Most software failures stem from jumping into technical implementation before understanding how a business actually creates value. We audit your existing workflows, identify where operational revenue or team hours are leaking, and determine whether a custom web application, an automated pipeline, a Chrome extension, or a mobile client is the most effective solution.",
    bullets: [
      "Deep workflow bottleneck discovery",
      "No unnecessary technical over-engineering",
      "Technology chosen for business ROI, not fleeting trends",
    ],
  },
  {
    icon: ShieldCheck,
    title: "02. 100% Client IP Ownership",
    headline: "You own every single commit, repository, schema, and patent from day one.",
    description:
      "Unlike agencies that hide behind proprietary frameworks or SaaS vendors that charge escalating per-seat fees, WhiteSea Labs transfers 100% legal ownership of all source code, database architectures, and infrastructure configurations to your organization upon delivery. Zero vendor lock-in, zero ongoing proprietary licensing fees.",
    bullets: [
      "Full Git repository and commit history transfer",
      "Clear, perpetual, unencumbered commercial license",
      "Independent deployment capability on your own cloud accounts",
    ],
  },
  {
    icon: Code2,
    title: "03. Production Rigor, Not Prototypes",
    headline: "Every system is built to sustain real transactional traffic with zero bloat.",
    description:
      "We write zero placeholder code, zero stubs, and zero brittle hacks. Every line of code shipped adheres to strict TypeScript typing, deterministic error boundaries, structured logging, and automated CI/CD validation. The systems we deliver are built to operate reliably at enterprise scale under peak traffic conditions.",
    bullets: [
      "Strict TypeScript 5 with zero unvalidated 'any' types",
      "Automated test coverage for mission-critical paths",
      "Sub-second response times and optimized bundle payloads",
    ],
  },
  {
    icon: Users2,
    title: "04. Direct Senior Engineering Access",
    headline: "Collaborate directly with principal architects and lead developers.",
    description:
      "We eliminate junior account managers and bureaucratic telephone games. When you partner with WhiteSea Labs, you communicate directly with senior software architects and lead engineers who make authoritative decisions and write production code. You receive weekly clickable staging builds and continuous transparency.",
    bullets: [
      "Weekly live clickable staging environments",
      "Direct Slack / Teams communication channel",
      "Transparent milestone burn-down and task visibility",
    ],
  },
];

const SECTORS = [
  {
    icon: Sparkles,
    stage: "Startups & Founders",
    title: "Idea to Traction",
    description:
      "Transforming raw concepts into market-ready MVPs with rapid iteration and zero architectural bloat. Built on scalable foundations ready for venture capital diligence.",
    focus: ["14–21 Day Rapid MVP Staging", "Stripe Metered Billing Integration", "Scalable Multi-Tenant Architecture"],
  },
  {
    icon: Laptop,
    stage: "Small Businesses",
    title: "Eliminating Friction",
    description:
      "Replacing tedious spreadsheets, manual email steps, and paper intake forms with smooth digital systems that pay for themselves within months.",
    focus: ["Automated Customer Intake", "Form-to-Database Sync", "High-Converting Web Experiences"],
  },
  {
    icon: Building2,
    stage: "Growing Mid-Market",
    title: "Scaling Operations",
    description:
      "Building custom internal portals, CRM dashboards, and operational telemetry hubs as organizations outgrow off-the-shelf software subscriptions.",
    focus: ["Custom CRM / ERP Portals", "Role-Based Access Control (RBAC)", "Multi-Department Telemetry"],
  },
  {
    icon: Server,
    stage: "Enterprise Operators",
    title: "Modernization & AI",
    description:
      "Developing private on-prem or cloud AI document pipelines, zero-trust microservices, and high-security bridges for legacy database infrastructure.",
    focus: ["Air-Gapped Private LLM Deployments", "SOC2 / HIPAA Compliance Architecture", "Zero-Trust Microservices"],
  },
];

const METHODOLOGY_STEPS = [
  {
    step: "01",
    title: "Technical Discovery & Blueprint",
    timeline: "Days 1–5",
    description:
      "We audit your operational bottlenecks, evaluate existing software stacks, and produce an unambiguous architectural blueprint covering data schemas, API contracts, security bounds, and milestones.",
  },
  {
    step: "02",
    title: "Prototype & Architecture Foundation",
    timeline: "Days 6–10",
    description:
      "We provision core cloud infrastructure, database models, authentication baselines, and an interactive Figma prototype for rapid stakeholder validation before full-scale engineering.",
  },
  {
    step: "03",
    title: "Rapid Sprint Engineering",
    timeline: "Days 11–21+",
    description:
      "Bi-weekly production deployments backed by rigorous automated test suites, clean modular code, and zero technical debt compromises. Clickable staging access provided continuously.",
  },
  {
    step: "04",
    title: "Production SLA & Zero-Downtime Handoff",
    timeline: "Launch & Beyond",
    description:
      "Full security auditing, penetration testing, automated CI/CD pipeline handoff, complete repository and credential transfer, and optional post-launch SLA maintenance retainers.",
  },
];

const ENGAGEMENT_MODELS = [
  {
    title: "Fixed-Scope Project",
    badge: "Guaranteed Timeline",
    idealFor: "Clearly defined digital products, MVPs, websites, or specific workflow automations.",
    structure: "Fixed requirements blueprint, defined milestone schedule, and guaranteed completion date.",
    terms: "Milestone-based billing linked to verified deliveries with zero cost surprises.",
  },
  {
    title: "Dedicated Engineering Pod",
    badge: "Agile Scale",
    idealFor: "Scaling companies requiring dedicated senior engineering capacity and architectural guidance.",
    structure: "Dedicated senior engineers, bi-weekly sprints, backlog execution, and direct Slack integration.",
    terms: "Predictable monthly sprint retainer based on engineering pod sizing.",
  },
  {
    title: "Technical Advisory & SLA Retainer",
    badge: "Continuous Operations",
    idealFor: "Live production platforms requiring 99.98% SLA monitoring, security updates, and enhancements.",
    structure: "Guaranteed SLA response times, proactive infrastructure tuning, and emergency on-call support.",
    terms: "Monthly retainer covering dedicated support hours and priority incident response.",
  },
];

const CLIENT_OUTCOMES = [
  {
    client: "TransLogix Freight Group",
    industry: "Global Logistics & Telemetry",
    metric: "22 hrs/wk",
    label: "Saved per operator",
    result: "Automated shipment dispatch telemetry and invoice reconciliation, eliminating billing delays.",
  },
  {
    client: "Veritas Health Systems",
    industry: "HealthTech Compliance",
    metric: "8d → 4min",
    label: "Audit processing speedup",
    result: "Private AI document engine parsing 80+ page medical compliance audits with 99.6% field accuracy.",
  },
  {
    client: "AuraStudio Wellness",
    industry: "Fitness & Studio Franchise",
    metric: "$38.4k/yr",
    label: "License fees saved",
    result: "Unified scheduling, recurring Stripe billing, and IoT smart lock facility access into one proprietary platform.",
  },
  {
    client: "Apex Commercial Advisory",
    industry: "Commercial Real Estate",
    metric: "90 sec",
    label: "Due diligence turnaround",
    result: "In-browser Chrome extension querying municipal registries and zoning databases via a high-speed proxy API.",
  },
];

const GLOBAL_HUBS = [
  { city: "San Francisco", region: "North America (PST)" },
  { city: "New York", region: "North America (EST)" },
  { city: "London", region: "Europe (GMT)" },
  { city: "Zurich", region: "Europe (CET)" },
  { city: "Dubai", region: "Middle East (GST)" },
  { city: "Singapore", region: "Asia-Pacific (SGT)" },
  { city: "Tokyo", region: "Asia-Pacific (JST)" },
  { city: "Sydney", region: "Asia-Pacific (AEST)" },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F3EF] text-[#0A0A0C]">
      {/* 1. Buttery Smooth Scrolling Engine (Lenis) */}
      <SmoothScroll />

      {/* 2. Top Fixed Navigation */}
      <Navbar />

      {/* ── 3. Master Hero Section ── */}
      <section className="relative pt-28 sm:pt-32 md:pt-40 pb-16 sm:pb-24 bg-[#F5F3EF] border-b border-black/[0.06] overflow-hidden select-none">
        {/* Ambient Warm Studio Lighting */}
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[760px] h-[400px] rounded-full bg-gradient-to-tr from-amber-200/20 via-orange-100/10 to-transparent blur-[140px] pointer-events-none z-0"
          aria-hidden="true"
        />
        <div
          className="absolute top-10 right-[-8%] w-[520px] h-[520px] rounded-full bg-gradient-to-tl from-sky-100/20 via-indigo-50/10 to-transparent blur-[140px] pointer-events-none z-0"
          aria-hidden="true"
        />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center flex flex-col items-center">
          {/* Corporate Kicker */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-black/[0.08] text-xs font-mono font-semibold uppercase tracking-wider text-neutral-800 shadow-2xs mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span>Corporate Overview · Solution Pvt. Ltd.</span>
          </div>

          <h1 className="font-brand font-bold text-[36px] sm:text-[50px] md:text-[62px] lg:text-[72px] leading-[1.08] tracking-[-0.035em] text-[#0A0A0C]">
            Engineering with intent.{" "}
            <span className="text-transparent bg-clip-text bg-[length:250%_auto] animate-intelligence-shimmer bg-gradient-to-r from-neutral-400 via-neutral-700 via-neutral-900 to-neutral-400">
              Built for production.
            </span>
          </h1>

          <p className="mt-6 text-neutral-600 font-ui text-base sm:text-lg md:text-xl max-w-3xl leading-relaxed">
            WhiteSea Labs (operated by Solution Pvt. Ltd.) is a senior software engineering consultancy and custom technology provider. We architect, build, and scale mission-critical web applications, autonomous AI pipelines, mobile products, and cloud infrastructure for ambitious businesses worldwide.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/book-a-call"
              className="group inline-flex items-center gap-2 h-12 px-7 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white font-medium text-[15px] shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.98] transition-all"
            >
              <span>Schedule Architecture Discovery</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/our-work"
              className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-white/80 hover:bg-white border border-neutral-200 text-[#0A0A0C] font-medium text-[15px] transition-all shadow-2xs hover:shadow-sm"
            >
              <span>View Flagship Products</span>
            </Link>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-14 sm:mt-18 w-full max-w-4xl text-left">
            {STATS.map((stat, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl bg-white/80 backdrop-blur-xl border border-neutral-200/90 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <span className="font-brand font-black text-2xl sm:text-3xl text-[#0A0A0C] tracking-tight">
                    {stat.value}
                  </span>
                  <p className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 mt-1">
                    {stat.label}
                  </p>
                </div>
                <p className="text-[11px] text-neutral-500 font-ui mt-2 leading-relaxed">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Main Body Content ── */}
      <main className="flex-1 w-full">
        {/* ── Section A: The Founding Thesis & Studio Reality ── */}
        <section className="py-20 sm:py-28 bg-white border-b border-black/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Column: Thesis Narrative */}
              <div className="lg:col-span-6">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 block mb-2">
                  Our Founding Thesis
                </span>
                <h2 className="font-brand text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-[#0A0A0C] tracking-tight leading-[1.14]">
                  Why WhiteSea Labs was built.
                </h2>

                <div className="mt-6 space-y-4 text-neutral-600 font-ui text-sm sm:text-base leading-relaxed">
                  <p>
                    For years, organizations facing technical bottlenecks were forced to make an unappealing compromise: either hire a bloated traditional agency that bills hundreds of hours with little accountability, or settle for off-the-shelf software subscriptions that force your operations into an unnatural box.
                  </p>
                  <p>
                    <strong className="text-[#0A0A0C] font-semibold">
                      WhiteSea Labs (Solution Pvt. Ltd.) was engineered as the antidote.
                    </strong>{" "}
                    We work with businesses that need senior technical execution but don&apos;t want the massive overhead of hiring, onboarding, and managing an internal 20-person engineering department.
                  </p>
                  <p>
                    Instead of selling fixed software packages, we audit your actual business friction and engineer custom systems around how your team works. Every line of code is production-ready, fully owned by you, and built to scale for years.
                  </p>
                </div>

                {/* Pull Quote */}
                <div className="mt-8 p-6 rounded-2xl bg-[#FAFAF9] border-l-4 border-amber-600 border border-neutral-200/80">
                  <blockquote className="font-editorial italic text-base sm:text-lg text-[#0A0A0C]">
                    &ldquo;Don&apos;t build technology for technology&apos;s sake. Build technology that solves a problem.&rdquo;
                  </blockquote>
                  <p className="text-xs font-mono text-neutral-500 uppercase tracking-wider mt-2">
                    — WhiteSea Labs Engineering Manifesto
                  </p>
                </div>
              </div>

              {/* Right Column: Studio Photo Showcase */}
              <div className="lg:col-span-6 rounded-3xl overflow-hidden bg-neutral-100 border border-neutral-200/90 shadow-lg relative group">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src="/about-studio.jpg"
                    alt="WhiteSea Labs Senior Engineering Studio and Workstation"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                  {/* Badge Overlay */}
                  <div className="absolute top-5 left-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-xl border border-white/80 shadow-md text-xs font-mono font-semibold text-[#0A0A0C]">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>Senior Engineering Studio</span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <p className="text-xs font-mono uppercase tracking-wider text-neutral-300 mb-1">
                      Architectural Rigor
                    </p>
                    <p className="font-brand font-bold text-base sm:text-lg tracking-tight leading-snug drop-shadow-sm">
                      Where complex business challenges become clean, resilient software.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Section B: The 4 Non-Negotiable Engineering Pillars ── */}
        <section className="py-20 sm:py-28 bg-[#FAFAF9] border-b border-black/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14 sm:mb-18">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 block mb-2">
                Core Philosophy
              </span>
              <h2 className="font-brand text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-[#0A0A0C] tracking-tight">
                Our 4 Non-Negotiable Standards
              </h2>
              <p className="mt-3 text-neutral-600 font-ui text-sm sm:text-base leading-relaxed">
                These principles guide every architectural diagram, database schema, and line of code that leaves our workstations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={idx}
                    className="p-8 sm:p-10 rounded-3xl bg-white border border-neutral-200/90 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_32px_-6px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-neutral-900 text-white flex items-center justify-center shadow-xs mb-6">
                        <Icon className="w-6 h-6" />
                      </div>

                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 block mb-1">
                        {pillar.title}
                      </span>
                      <h3 className="font-brand text-xl sm:text-2xl font-bold text-[#0A0A0C] mb-3">
                        {pillar.headline}
                      </h3>
                      <p className="text-neutral-600 font-ui text-sm sm:text-base leading-relaxed mb-6">
                        {pillar.description}
                      </p>

                      <div className="border-t border-neutral-100 pt-5 space-y-2">
                        {pillar.bullets.map((b, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-700">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Section C: Who We Serve Across Business Stages ── */}
        <section className="py-20 sm:py-28 bg-white border-b border-black/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14 sm:mb-18">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 block mb-2">
                Operational Reach
              </span>
              <h2 className="font-brand text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-[#0A0A0C] tracking-tight">
                Engineered for teams at every stage of growth.
              </h2>
              <p className="mt-3 text-neutral-600 font-ui text-sm sm:text-base leading-relaxed">
                Whether you need to ship a venture-ready MVP in 3 weeks or modernize an enterprise legacy cluster, our engineering scales to match your operational context.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SECTORS.map((sec, idx) => {
                const Icon = sec.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 sm:p-7 rounded-2xl bg-[#FAFAF9] border border-neutral-200/80 hover:bg-white hover:border-black/20 hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-white border border-neutral-200/90 flex items-center justify-center text-[#0A0A0C] shadow-2xs mb-4 group-hover:bg-[#0A0A0C] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-mono font-semibold uppercase text-amber-600 tracking-wider block mb-1">
                        {sec.stage}
                      </span>
                      <h3 className="font-brand text-lg sm:text-xl font-bold text-[#0A0A0C] mb-2">
                        {sec.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-6 font-ui">
                        {sec.description}
                      </p>

                      <div className="border-t border-neutral-200/70 pt-4 space-y-2">
                        {sec.focus.map((f, fIdx) => (
                          <div key={fIdx} className="flex items-center gap-2 text-[11.5px] text-neutral-700">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0" />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Section D: Delivery Framework & Collaboration Showcase ── */}
        <section className="py-20 sm:py-28 bg-[#FAFAF9] border-b border-black/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16">
              {/* Left Column: Collaboration Photographic Image */}
              <div className="lg:col-span-6 rounded-3xl overflow-hidden bg-neutral-100 border border-neutral-200/90 shadow-lg relative group">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src="/about-team.jpg"
                    alt="WhiteSea Labs Systems Architects reviewing architecture blueprints"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                  {/* Badge Overlay */}
                  <div className="absolute top-5 left-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-xl border border-white/80 shadow-md text-xs font-mono font-semibold text-[#0A0A0C]">
                    <Layers className="w-3.5 h-3.5 text-blue-600" />
                    <span>Technical Architecture Review</span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <p className="text-xs font-mono uppercase tracking-wider text-neutral-300 mb-1">
                      Direct Senior Collaboration
                    </p>
                    <p className="font-brand font-bold text-base sm:text-lg tracking-tight leading-snug drop-shadow-sm">
                      Blueprint-first architecture sessions that de-risk software delivery.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Framework Narrative */}
              <div className="lg:col-span-6">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 block mb-2">
                  Delivery Framework
                </span>
                <h2 className="font-brand text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-[#0A0A0C] tracking-tight leading-[1.14]">
                  How ideas become working production software.
                </h2>
                <p className="mt-4 text-neutral-600 font-ui text-sm sm:text-base leading-relaxed">
                  Every engagement follows our battle-tested 4-step framework designed to eliminate ambiguity, prevent scope creep, and ensure continuous predictability.
                </p>

                <div className="mt-8 space-y-4">
                  {METHODOLOGY_STEPS.map((step) => (
                    <div
                      key={step.step}
                      className="p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-2xs flex items-start gap-4"
                    >
                      <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 border border-amber-200/60 font-mono font-bold flex items-center justify-center shrink-0">
                        {step.step}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-brand font-bold text-sm sm:text-base text-[#0A0A0C]">
                            {step.title}
                          </h4>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600">
                            {step.timeline}
                          </span>
                        </div>
                        <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed font-ui">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Section E: Verified Client Outcomes ── */}
        <section className="py-20 sm:py-28 bg-white border-b border-black/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14 sm:mb-18">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 block mb-2">
                Proven Impact
              </span>
              <h2 className="font-brand text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-[#0A0A0C] tracking-tight">
                Verified Client Outcomes
              </h2>
              <p className="mt-3 text-neutral-600 font-ui text-sm sm:text-base leading-relaxed">
                Real measurable business impact engineered for founders, logistics leaders, and healthcare compliance directors.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {CLIENT_OUTCOMES.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-7 rounded-3xl bg-[#FAFAF9] border border-neutral-200/90 shadow-2xs flex flex-col justify-between"
                >
                  <div>
                    <span className="font-brand font-black text-2xl sm:text-3xl text-[#0A0A0C] block mb-1">
                      {item.metric}
                    </span>
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 block mb-3">
                      {item.label}
                    </span>

                    <h3 className="font-brand font-bold text-sm sm:text-base text-[#0A0A0C] mb-1">
                      {item.client}
                    </h3>
                    <p className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider mb-4">
                      {item.industry}
                    </p>

                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-ui">
                      {item.result}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Section F: Commercial Engagement Models ── */}
        <section className="py-20 sm:py-28 bg-[#FAFAF9] border-b border-black/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14 sm:mb-18">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 block mb-2">
                Commercial Partnerships
              </span>
              <h2 className="font-brand text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-[#0A0A0C] tracking-tight">
                Engagement Models Tailored to Your Goals
              </h2>
              <p className="mt-3 text-neutral-600 font-ui text-sm sm:text-base leading-relaxed">
                Flexible partnership structures with transparent pricing, zero lock-in, and full intellectual property transfer.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {ENGAGEMENT_MODELS.map((model, idx) => (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-white border border-neutral-200/90 shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-700 border border-neutral-200 inline-block mb-4">
                      {model.badge}
                    </span>
                    <h3 className="font-brand text-xl sm:text-2xl font-bold text-[#0A0A0C] mb-3">
                      {model.title}
                    </h3>

                    <div className="space-y-4 text-xs sm:text-sm text-neutral-600 font-ui leading-relaxed">
                      <div>
                        <strong className="text-[#0A0A0C] block mb-0.5">Ideal For:</strong>
                        <p>{model.idealFor}</p>
                      </div>
                      <div>
                        <strong className="text-[#0A0A0C] block mb-0.5">Structure:</strong>
                        <p>{model.structure}</p>
                      </div>
                      <div>
                        <strong className="text-[#0A0A0C] block mb-0.5">Commercial Terms:</strong>
                        <p>{model.terms}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-neutral-100">
                    <Link
                      href="/book-a-call"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0A0A0C] hover:text-amber-600 transition-colors"
                    >
                      <span>Inquire About Model</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Section G: Global Operating Network ── */}
        <section className="py-20 sm:py-28 bg-white border-b border-black/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12 sm:mb-16">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 block mb-2">
                Worldwide Operations
              </span>
              <h2 className="font-brand text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-[#0A0A0C] tracking-tight">
                Operating Across Global Engineering Hubs
              </h2>
              <p className="mt-3 text-neutral-600 font-ui text-sm sm:text-base leading-relaxed">
                WhiteSea Labs delivers mission-critical software across multiple time zones, ensuring round-the-clock engineering momentum for our clients.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {GLOBAL_HUBS.map((hub, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#FAFAF9] border border-neutral-200/80 flex items-center justify-between"
                >
                  <div>
                    <p className="font-brand font-bold text-sm sm:text-base text-[#0A0A0C]">
                      {hub.city}
                    </p>
                    <p className="text-[11px] font-mono text-neutral-500 mt-0.5">
                      {hub.region}
                    </p>
                  </div>
                  <Globe2 className="w-4 h-4 text-neutral-400" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Section H: Final Call to Action Banner ── */}
        <section className="py-20 sm:py-28 bg-[#F5F3EF]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="rounded-3xl p-8 sm:p-14 bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] text-white shadow-2xl relative overflow-hidden flex flex-col items-center">
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white mb-5 shadow-xs">
                <Cpu className="w-6 h-6 text-amber-400" />
              </div>

              <h2 className="font-brand text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight max-w-2xl">
                Ready to engineer your next business platform?
              </h2>

              <p className="mt-4 text-neutral-300 font-ui text-sm sm:text-base md:text-lg max-w-xl leading-relaxed">
                Talk directly with senior systems architects at WhiteSea Labs. We will audit your operational requirements, identify technical risks, and prepare a concrete execution roadmap.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href="/book-a-call"
                  className="inline-flex items-center gap-2 h-12 px-8 rounded-full bg-white text-[#0A0A0C] font-semibold text-[15px] hover:bg-neutral-100 transition-all shadow-md active:scale-98"
                >
                  <span>Book A Discovery Call</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium text-[15px] transition-all"
                >
                  <span>Explore 10 Services</span>
                </Link>
              </div>

              <p className="mt-6 text-xs font-mono text-neutral-400">
                Direct WhatsApp Hotline: +91 94933 44485 · contact@whitesealabs.com
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* 5. Footer */}
      <Footer />
    </div>
  );
}
