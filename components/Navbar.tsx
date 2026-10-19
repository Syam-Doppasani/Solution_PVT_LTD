"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  ArrowRight,
  Menu,
  X,
  Smartphone,
  Layers,
  Cpu,
  Workflow,
  Bot,
  Compass,
  FileText,
  Target,
  Sparkles,
  ShieldCheck,
  Rocket,
  Activity,
  CalendarCheck,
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
      id: 0,
      label: "Home",
      link: "/",
    },
    {
      id: 1,
      label: "Our Work",
      link: "/our-work",
      footer: {
        label: "View All 4 Products",
        description: "Interactive 3D presentation stage & products showcase",
        href: "/our-work",
      },
      subMenus: [
        {
          title: "Flagship Products",
          items: [
            {
              label: "Aura Finance & AI Wallet",
              description: "Cross-platform mobile banking & autonomous AI agent",
              icon: Smartphone,
              href: "/our-work",
            },
            {
              label: "AnalyticsHQ SaaS Platform",
              description: "Real-time analytics engine & multi-tenant SaaS dashboard",
              icon: BarChart3,
              href: "/our-work",
            },
            {
              label: "CognitiveFlow AI Engine",
              description: "Autonomous LLM pipelines & multi-agent workflow automations",
              icon: Bot,
              href: "/our-work",
            },
            {
              label: "Vortex Telemetry & Cloud Mesh",
              description: "Distributed telemetry, edge routing & zero-trust security",
              icon: Cloud,
              href: "/our-work",
            },
          ],
        },
      ],
    },
    {
      id: 2,
      label: "Services",
      link: "/services",
      footer: {
        label: "View All 10 Engineering Services",
        description: "Full engineering capabilities, architectures & tech stack",
        href: "/services",
      },
      subMenus: [
        {
          title: "Core Engineering & AI",
          items: [
            {
              label: "Software Development",
              description: "High-performance web apps & scalable cloud platforms",
              icon: Code2,
              href: "/services#software-development",
            },
            {
              label: "AI & Automation",
              description: "Autonomous agents, LLM pipelines & smart workflows",
              icon: Bot,
              href: "/services#ai-automation",
            },
            {
              label: "Business Solutions",
              description: "Custom ERP/CRM systems, internal tools & data hubs",
              icon: Database,
              href: "/services#business-solutions",
            },
            {
              label: "Digital Products",
              description: "Rapid MVPs, prototypes & scalable SaaS architectures",
              icon: Rocket,
              href: "/services#digital-products",
            },
          ],
        },
        {
          title: "Platforms & Systems",
          items: [
            {
              label: "Mobile App Engineering",
              description: "Fluid iOS & Android apps with offline-first sync",
              icon: Smartphone,
              href: "/services#mobile-engineering",
            },
            {
              label: "Cloud Architecture & DevOps",
              description: "CI/CD pipelines, Kubernetes & high-availability infra",
              icon: Cloud,
              href: "/services#cloud-devops",
            },
            {
              label: "UI/UX & Product Design",
              description: "Interactive prototypes, design systems & polished UX",
              icon: Palette,
              href: "/services#design-systems",
            },
            {
              label: "API & System Integration",
              description: "REST/GraphQL APIs, webhook hubs & data synchronization",
              icon: Workflow,
              href: "/services#api-integrations",
            },
          ],
        },
      ],
    },
    {
      id: 3,
      label: "About Us",
      link: "/about",
    },
    {
      id: 4,
      label: "Why Choose Us",
      link: "/why-us",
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
          <Link
            href="/"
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
          </Link>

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
            <Link
              href="/services"
              aria-label="Explore engineering services"
              className={`hidden sm:flex rounded-full bg-neutral-100/90 hover:bg-neutral-200/80 items-center justify-center text-neutral-700 hover:text-black transition-all hover:scale-105 cursor-pointer ${
                isSqueezed ? "w-8.5 h-8.5 sm:w-9 sm:h-9" : "w-9 h-9 sm:w-10 sm:h-10"
              }`}
            >
              <Search className={isSqueezed ? "w-3.5 h-3.5" : "w-4 h-4"} />
            </Link>

            {/* Book A Call Pill Button */}
            <Link
              href="/book-a-call"
              className={`group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white font-medium tracking-[-0.01em] shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.35),0_4px_12px_-2px_rgba(0,0,0,0.3)] hover:shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.5),0_8px_18px_-2px_rgba(0,0,0,0.4)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 cursor-pointer ${
                isSqueezed
                  ? "px-3.5 sm:px-4 py-1.5 sm:py-2 text-[12px] sm:text-[12.5px]"
                  : "px-4 sm:px-5 py-2 sm:py-2.5 text-[12.5px] sm:text-[13px] md:text-[13.5px]"
              }`}
            >
              <span>Book A Call</span>
              <ArrowRight className="w-3.5 h-3.5 text-white transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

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

        {/* Mobile Drawer - Direct Page Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden pointer-events-auto mt-2 w-full max-w-[1340px] bg-white/98 backdrop-blur-2xl border border-neutral-200/90 rounded-3xl p-4 sm:p-6 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex flex-col space-y-2.5">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-400 px-2 pt-1">
                Direct Pages
              </span>

              {/* 1. Home Direct Page Link */}
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-2xl hover:bg-neutral-100/80 active:bg-neutral-200/70 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-900 group-hover:bg-[#0A0A0C] group-hover:text-white transition-colors">
                    <Rocket className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-[#0A0A0C]">Home</p>
                    <p className="text-[11.5px] text-neutral-500">Main portal & high-level overview</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-black group-hover:translate-x-0.5 transition-all" />
              </Link>

              {/* 2. Our Work Direct Page Link */}
              <Link
                href="/our-work"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-2xl hover:bg-neutral-100/80 active:bg-neutral-200/70 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-colors">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-[14px] font-semibold text-[#0A0A0C]">Our Work</p>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold">
                        4 Products
                      </span>
                    </div>
                    <p className="text-[11.5px] text-neutral-500">Interactive 3D cloche presentation stage</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-black group-hover:translate-x-0.5 transition-all" />
              </Link>

              {/* 3. Services Direct Page Link */}
              <Link
                href="/services"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-2xl hover:bg-neutral-100/80 active:bg-neutral-200/70 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-[14px] font-semibold text-[#0A0A0C]">Services</p>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 font-semibold">
                        10 Capabilities
                      </span>
                    </div>
                    <p className="text-[11.5px] text-neutral-500">Full engineering disciplines & architectures</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-black group-hover:translate-x-0.5 transition-all" />
              </Link>

              {/* 4. About Us Direct Page Link */}
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-2xl hover:bg-neutral-100/80 active:bg-neutral-200/70 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-colors">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-[14px] font-semibold text-[#0A0A0C]">About Us</p>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold">
                        Identity
                      </span>
                    </div>
                    <p className="text-[11.5px] text-neutral-500">Corporate manifesto, studio & proven metrics</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-black group-hover:translate-x-0.5 transition-all" />
              </Link>

              {/* 5. Why Choose Us Direct Page Link */}
              <Link
                href="/why-us"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-2xl hover:bg-neutral-100/80 active:bg-neutral-200/70 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-[14px] font-semibold text-[#0A0A0C]">Why Choose Us</p>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
                        Standard
                      </span>
                    </div>
                    <p className="text-[11.5px] text-neutral-500">Global telemetry, metrics & senior standards</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-black group-hover:translate-x-0.5 transition-all" />
              </Link>

              {/* 5. Book A Call Direct Page Link */}
              <Link
                href="/book-a-call"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-2xl hover:bg-neutral-100/80 active:bg-neutral-200/70 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-violet-50 text-violet-700 flex items-center justify-center group-hover:bg-violet-600 group-hover:text-white transition-colors">
                    <CalendarCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-[14px] font-semibold text-[#0A0A0C]">Book A Call</p>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-violet-100 text-violet-800 font-semibold">
                        Discovery
                      </span>
                    </div>
                    <p className="text-[11.5px] text-neutral-500">Schedule a direct engineering consultation</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-black group-hover:translate-x-0.5 transition-all" />
              </Link>

              {/* Large CTA Button */}
              <div className="pt-3 border-t border-neutral-100">
                <Link
                  href="/book-a-call"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] text-white text-[14px] font-medium shadow-md active:scale-[0.98] transition-all"
                >
                  <span>Schedule Discovery Call</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
