"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Search,
  ArrowRight,
  Menu,
  X,
  Globe,
  Smartphone,
  Layers,
  Cpu,
  Workflow,
  Bot,
  Compass,
  Server,
  Scale,
  FileText,
  Target,
  Sparkles,
  ShieldCheck,
  Rocket,
  Activity,
  CalendarCheck,
  CheckCircle2,
  Code2,
  Cloud,
  Palette,
  BarChart3,
  Database,
} from "lucide-react";
import { DropdownNavigation, NavItem } from "@/components/ui/dropdown-navigation";
import { motion } from "framer-motion";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isSqueezed = scrolled && !isHovered && !mobileMenuOpen;

  const TITAN_NAV_ITEMS: NavItem[] = [
    {
      id: 1,
      label: "Services",
      footer: {
        label: "View All 10 Services",
        description: "Explore all architecture capabilities on page",
        href: "#services",
      },
      subMenus: [
        {
          title: "Core Engineering & AI",
          items: [
            {
              label: "Software Development",
              description: "High-performance web apps & scalable cloud platforms",
              icon: Code2,
              href: "#service-01",
            },
            {
              label: "AI & Automation",
              description: "Autonomous agents, LLM pipelines & smart workflows",
              icon: Bot,
              href: "#service-02",
            },
            {
              label: "Business Solutions",
              description: "Custom ERP/CRM systems, internal tools & data hubs",
              icon: Database,
              href: "#service-03",
            },
            {
              label: "Digital Products",
              description: "Rapid MVPs, prototypes & scalable SaaS architectures",
              icon: Rocket,
              href: "#service-04",
            },
            {
              label: "Cloud & DevOps",
              description: "CI/CD pipelines, Kubernetes & high-availability infra",
              icon: Cloud,
              href: "#service-05",
            },
          ],
        },
        {
          title: "Platforms, Data & Security",
          items: [
            {
              label: "Mobile App Engineering",
              description: "Fluid iOS & Android apps with offline-first sync",
              icon: Smartphone,
              href: "#service-06",
            },
            {
              label: "UI/UX & Product Design",
              description: "Interactive prototypes, design systems & polished UX",
              icon: Palette,
              href: "#service-07",
            },
            {
              label: "Data Engineering",
              description: "ETL data pipelines, warehousing & executive BI dashboards",
              icon: BarChart3,
              href: "#service-08",
            },
            {
              label: "Cybersecurity & Auditing",
              description: "Vulnerability audits, SOC2 readiness & zero-trust security",
              icon: ShieldCheck,
              href: "#service-09",
            },
            {
              label: "API & System Integration",
              description: "REST/GraphQL APIs, webhook hubs & data synchronization",
              icon: Workflow,
              href: "#service-10",
            },
          ],
        },
      ],
    },
    {
      id: 2,
      label: "Why Us",
      subMenus: [
        {
          title: "Core Principles",
          items: [
            {
              label: "Engineering First",
              description: "Type-safe mathematical precision over fragile shortcuts",
              icon: Target,
              href: "#why-us",
            },
            {
              label: "Business Driven",
              description: "Quantified commercial ROI & speed over vanity code",
              icon: Sparkles,
              href: "#why-us",
            },
            {
              label: "Built to Scale",
              description: "Maintainable TypeScript microservices for high throughput",
              icon: Layers,
              href: "#why-us",
            },
            {
              label: "100% Owned IP",
              description: "Complete source code, database & cloud account handoff",
              icon: ShieldCheck,
              href: "#why-us",
            },
          ],
        },
      ],
    },
    {
      id: 3,
      label: "Solutions",
      subMenus: [
        {
          title: "Operational Friction Solved",
          items: [
            {
              label: "Manual Data Entry",
              description: "Eliminate 15+ hours/wk of human spreadsheet overhead",
              icon: Workflow,
              href: "#problem-solution",
            },
            {
              label: "Slow Invoicing & Audits",
              description: "Turn 7-day backlog into 45-second verified approval",
              icon: FileText,
              href: "#problem-solution",
            },
            {
              label: "Commercial SaaS Bloat",
              description: "Save $18k/yr in per-seat fees with custom-fit software",
              icon: Scale,
              href: "#problem-solution",
            },
            {
              label: "Repetitive Browser Research",
              description: "Cut registry verification from 20 mins to 30 seconds",
              icon: Search,
              href: "#problem-solution",
            },
          ],
        },
        {
          title: "Engineered Outcomes",
          items: [
            {
              label: "Deterministic Accuracy",
              description: "ACID transactions & schema validation on every event",
              icon: CheckCircle2,
              href: "#problem-solution",
            },
            {
              label: "100% Enterprise Security",
              description: "Mutual NDA, SOC2 standards & zero data sharing",
              icon: ShieldCheck,
              href: "#problem-solution",
            },
          ],
        },
      ],
    },
    {
      id: 4,
      label: "Process",
      subMenus: [
        {
          title: "Engineering Roadmap",
          items: [
            {
              label: "Phase 01: Discover",
              description: "Deep operational audit, workflow breakdown & constraints",
              icon: Search,
              href: "#process",
            },
            {
              label: "Phase 02: Plan",
              description: "Architecture blueprints, database schema & milestones",
              icon: FileText,
              href: "#process",
            },
            {
              label: "Phase 03: Design",
              description: "Figma interactive clickable prototype & design tokens",
              icon: Layers,
              href: "#process",
            },
          ],
        },
        {
          title: "Execution & Scale",
          items: [
            {
              label: "Phase 04: Build",
              description: "Modular full-stack TypeScript & automated test suites",
              icon: Cpu,
              href: "#process",
            },
            {
              label: "Phase 05: Launch",
              description: "Load testing, CI/CD pipeline & zero-downtime cutover",
              icon: Rocket,
              href: "#process",
            },
            {
              label: "Phase 06: Improve",
              description: "Real-time error telemetry & query performance tuning",
              icon: Activity,
              href: "#process",
            },
          ],
        },
      ],
    },
    {
      id: 5,
      label: "Work",
      subMenus: [
        {
          title: "Flagship Case Studies",
          items: [
            {
              label: "TransLogix Logistics Portal",
              description: "Saved 22 hrs/wk per operator, 97% fewer billing errors",
              icon: Workflow,
              href: "#work",
            },
            {
              label: "Veritas Medical AI Engine",
              description: "8-day backlog reduced to 4 minutes with 99.6% accuracy",
              icon: Bot,
              href: "#work",
            },
            {
              label: "AuraStudio Franchise SaaS",
              description: "Multi-tenant booking & IoT access, $38.4k license savings",
              icon: CalendarCheck,
              href: "#work",
            },
            {
              label: "Commercial Real Estate Tool",
              description: "In-browser 90s deal due diligence with instant municipal sync",
              icon: Compass,
              href: "#work",
            },
          ],
        },
      ],
    },
    {
      id: 6,
      label: "Inquiry",
      link: "#inquiry",
    },
  ];

  return (
    <header className="fixed top-2.5 sm:top-3.5 md:top-4 left-0 right-0 z-50 pointer-events-none px-3 sm:px-6 lg:px-8 transition-all duration-300 flex justify-center">
      <div className="w-full flex flex-col items-center">
        <motion.div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          animate={{
            maxWidth: isSqueezed ? "1020px" : "1340px",
            scale: isSqueezed ? 0.985 : 1,
            y: isSqueezed ? 2 : 0,
          }}
          transition={{
            type: "spring",
            stiffness: 350,
            damping: 28,
            mass: 0.75,
          }}
          className={`pointer-events-auto w-full flex items-center justify-between gap-2.5 sm:gap-4 rounded-full border transition-colors duration-300 ${
            isSqueezed
              ? "py-1.5 sm:py-2 px-3 sm:px-4 md:px-5 bg-white/95 backdrop-blur-2xl border-neutral-300/90 shadow-[0_12px_32px_-4px_rgba(0,0,0,0.12),0_2px_6px_rgba(0,0,0,0.04)]"
              : "py-2 sm:py-2.5 px-3.5 sm:px-5 md:px-6 bg-white/88 hover:bg-white/98 backdrop-blur-xl border-neutral-200/80 shadow-[0_4px_22px_-2px_rgba(0,0,0,0.07)]"
          }`}
        >
          {/* Brand Logo - WhiteSea Labs */}
          <a
            href="#hero"
            className="flex items-center gap-2 sm:gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-black rounded-full shrink-0 pl-1"
            aria-label="WhiteSea Labs Home"
          >
            <Image
              src="/whitesea-logo.png"
              alt="WhiteSea Labs Logo"
              width={56}
              height={40}
              style={{ width: "auto", height: "auto" }}
              className={`object-contain transition-all duration-300 group-hover:scale-105 shrink-0 drop-shadow-xs ${
                isSqueezed
                  ? "h-8 sm:h-8.5 md:h-9 w-auto max-w-[48px]"
                  : "h-9 sm:h-9.5 md:h-10 w-auto max-w-[54px]"
              }`}
              priority
              unoptimized
            />
            <span
              className={`font-brand font-bold tracking-[-0.03em] text-[#0A0A0C] transition-all duration-300 ${
                isSqueezed
                  ? "text-[17px] sm:text-[18px] md:text-[19px]"
                  : "text-[18px] sm:text-[19px] md:text-[20px]"
              }`}
            >
              WhiteSea Labs
            </span>
          </a>

          {/* Desktop Dropdown Navigation Menu */}
          <div className="hidden lg:flex items-center shrink-0">
            <DropdownNavigation
              navItems={TITAN_NAV_ITEMS}
              isNavbarEmbed={true}
            />
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 pr-1">
            {/* Circular Search Button */}
            <a
              href="#problem-solution"
              aria-label="Search solutions"
              className={`hidden sm:flex rounded-full bg-neutral-100/90 hover:bg-neutral-200/80 items-center justify-center text-neutral-700 hover:text-black transition-all hover:scale-105 cursor-pointer ${
                isSqueezed ? "w-8.5 h-8.5 sm:w-9 sm:h-9" : "w-9 h-9 sm:w-10 sm:h-10"
              }`}
            >
              <Search className={isSqueezed ? "w-3.5 h-3.5" : "w-4 h-4"} />
            </a>

            {/* Get Started Pill Button */}
            <a
              href="#inquiry"
              className={`group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white font-medium tracking-[-0.01em] shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.35),0_4px_12px_-2px_rgba(0,0,0,0.3)] hover:shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.5),0_8px_18px_-2px_rgba(0,0,0,0.4)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 cursor-pointer ${
                isSqueezed
                  ? "px-3.5 sm:px-4 py-1.5 sm:py-2 text-[12px] sm:text-[12.5px]"
                  : "px-4 sm:px-5 py-2 sm:py-2.5 text-[12.5px] sm:text-[13px] md:text-[13.5px]"
              }`}
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5 text-white transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-900 transition-all cursor-pointer ${
                isSqueezed ? "p-1.5 sm:p-2" : "p-2 sm:p-2.5"
              }`}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </motion.div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden pointer-events-auto mt-2 w-full max-w-[1340px] bg-white/95 backdrop-blur-2xl border border-neutral-200/90 rounded-3xl p-5 sm:p-6 space-y-4 shadow-2xl max-h-[80vh] overflow-y-auto">
            <div className="flex flex-col space-y-2">
              {TITAN_NAV_ITEMS.map((item) => (
                <div key={item.id} className="border-b border-neutral-100 pb-2">
                  {item.subMenus ? (
                    <div className="py-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 block">
                          {item.label}
                        </span>
                        {item.footer && (
                          <a
                            href={item.footer.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-[11px] font-semibold text-neutral-600 hover:text-amber-600 inline-flex items-center gap-1 transition-colors"
                          >
                            <span>{item.footer.label}</span>
                            <ArrowRight className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-2">
                        {item.subMenus.flatMap((sub) => sub.items).map((subItem) => {
                          const Icon = subItem.icon;
                          return (
                            <a
                              key={subItem.label}
                              href={subItem.href || "#"}
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex items-center gap-2.5 py-1.5 px-2 rounded-lg text-neutral-800 hover:bg-neutral-100 transition-colors"
                            >
                              <div className="w-6 h-6 rounded-md bg-neutral-100 flex items-center justify-center shrink-0">
                                <Icon className="w-3.5 h-3.5 text-neutral-700" />
                              </div>
                              <span className="text-xs font-medium truncate">
                                {subItem.label}
                              </span>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <a
                      href={item.link || "#"}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block text-sm font-semibold text-neutral-900 py-1.5 hover:text-amber-600"
                    >
                      {item.label}
                    </a>
                  )}
                </div>
              ))}

              <div className="pt-3">
                <a
                  href="#inquiry"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] text-white text-[14px] font-medium shadow-md"
                >
                  <span>Schedule Engineering Discovery</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
