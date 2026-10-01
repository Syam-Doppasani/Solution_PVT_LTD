"use client";

import React, { useState, useEffect } from "react";
import {
  MotionNavigationMenu,
  MotionNavigationMenuContent,
  MotionNavigationMenuItem,
  MotionNavigationMenuLink,
  MotionNavigationMenuList,
  MotionNavigationMenuTrigger,
} from "@/components/ui/motion-navigation-menu";
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  ChartNoAxesColumn,
  Code2,
  Cpu,
  Layers,
  Palette,
  Rocket,
  Sparkles,
  Users,
} from "lucide-react";

const PRODUCTS = [
  { title: "UI/UX Design", desc: "Digital products & interactive design systems." },
  { title: "Web Development", desc: "Next.js & full-stack web applications." },
  { title: "AI Integration", desc: "Custom AI models, RAG & automation." },
  { title: "Brand Strategy", desc: "Positioning, messaging & identity." },
];

const SOLUTIONS = [
  {
    title: "Startups",
    desc: "Launch MVP & scale fast with zero bloat.",
    icon: Rocket,
  },
  {
    title: "Agencies",
    desc: "White-label engineering & design support.",
    icon: Users,
  },
  {
    title: "Enterprise",
    desc: "Custom platforms, SLAs, and dedicated teams.",
    icon: Building2,
  },
];

const RESOURCES = [
  { title: "Case Studies", desc: "Real client transformations." },
  { title: "Engineering Blog", desc: "Insights & best practices." },
  { title: "Design System", desc: "Our production guidelines." },
];

const highlightClassName = "dark:bg-accent bg-foreground/[0.06] rounded-lg";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [timeString, setTimeString] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Live clock formatted e.g. 6:30pm · 23 June, 2026
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const ampm = hours >= 12 ? "pm" : "am";
      const formattedHours = hours % 12 || 12;
      const day = now.getDate();
      const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
      ];
      const month = monthNames[now.getMonth()];
      const year = now.getFullYear();
      setTimeString(`${formattedHours}:${minutes}${ampm} · ${day} ${month}, ${year}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#DFE3E7]/90 backdrop-blur-md border-b border-black/5 py-3 shadow-xs"
          : "bg-transparent py-5 sm:py-6"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo - Zenrixa */}
          <a
            href="#"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-black rounded-md shrink-0"
            aria-label="Zenrixa Home"
          >
            {/* Geometric Folded Diamond / Cube Logo Mark */}
            <div className="w-6 h-6 text-black flex items-center justify-center shrink-0">
              <svg
                viewBox="0 0 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 text-black"
                aria-hidden="true"
              >
                <path
                  d="M14 2L26 8.5V20.5L14 27L2 20.5V8.5L14 2Z"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <path
                  d="M14 2V14.5M26 8.5L14 14.5M2 8.5L14 14.5"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <circle cx="14" cy="14.5" r="2.5" fill="currentColor" />
              </svg>
            </div>
            <span className="font-brand font-bold text-[21px] tracking-[-0.03em] text-[#0A0A0C]">
              Zenrixa
            </span>
          </a>

          {/* Desktop Motion Navigation Menu */}
          <div className="hidden md:flex items-center justify-center flex-1">
            <MotionNavigationMenu
              viewportClassName="bg-white/95 border border-black/10 backdrop-blur-xl rounded-2xl shadow-xl ring-0"
            >
              <MotionNavigationMenuList>

                {/* Services / Products Dropdown */}
                <MotionNavigationMenuItem value="services">
                  <MotionNavigationMenuTrigger className="text-neutral-800 hover:text-black font-medium text-[14px]">
                    Services
                  </MotionNavigationMenuTrigger>
                  <MotionNavigationMenuContent
                    highlightClassName={highlightClassName}
                  >
                    <div className="grid w-[520px] grid-cols-[1fr_1.25fr] gap-2 p-1">
                      <MotionNavigationMenuLink
                        href="#services"
                        className="bg-neutral-900 text-white rounded-xl min-h-48 justify-between p-5 group hover:bg-black transition-colors"
                      >
                        <span className="bg-white/10 flex size-10 items-center justify-center rounded-lg border border-white/20">
                          <Layers className="size-5 text-orange-400" />
                        </span>
                        <span className="space-y-1">
                          <span className="block text-sm font-bold text-white">
                            Digital Engineering
                          </span>
                          <span className="text-neutral-400 block text-xs leading-relaxed">
                            We start from zero, building high-impact software & products.
                          </span>
                        </span>
                      </MotionNavigationMenuLink>
                      <div className="grid grid-cols-2 gap-1">
                        {PRODUCTS.map((product) => (
                          <MotionNavigationMenuLink key={product.title} href="#services">
                            <span className="flex items-center justify-between gap-2 text-sm font-semibold text-neutral-900">
                              {product.title}
                              <ArrowUpRight className="size-3 text-neutral-500" />
                            </span>
                            <span className="text-neutral-500 text-xs leading-normal">
                              {product.desc}
                            </span>
                          </MotionNavigationMenuLink>
                        ))}
                      </div>
                    </div>
                  </MotionNavigationMenuContent>
                </MotionNavigationMenuItem>

                {/* Solutions Dropdown */}
                <MotionNavigationMenuItem value="solutions">
                  <MotionNavigationMenuTrigger className="text-neutral-800 hover:text-black font-medium text-[14px]">
                    Solutions
                  </MotionNavigationMenuTrigger>
                  <MotionNavigationMenuContent
                    highlightClassName={highlightClassName}
                  >
                    <div className="w-[390px] space-y-1 p-1">
                      <div className="text-neutral-400 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider">
                        Tailored Expertise
                      </div>
                      {SOLUTIONS.map((solution) => (
                        <MotionNavigationMenuLink
                          key={solution.title}
                          href="#why-us"
                          className="grid grid-cols-[auto_1fr_auto] items-center gap-3"
                        >
                          <span className="bg-neutral-100 flex size-8 items-center justify-center rounded-lg">
                            <solution.icon className="size-4 text-neutral-900" />
                          </span>
                          <span className="space-y-0.5">
                            <span className="block text-sm font-semibold text-neutral-900">
                              For {solution.title.toLowerCase()}
                            </span>
                            <span className="text-neutral-500 block text-xs">
                              {solution.desc}
                            </span>
                          </span>
                          <span className="bg-neutral-100 text-neutral-900 font-medium rounded-md px-2 py-0.5 text-xs">
                            Explore
                          </span>
                        </MotionNavigationMenuLink>
                      ))}
                    </div>
                  </MotionNavigationMenuContent>
                </MotionNavigationMenuItem>

                {/* Resources Dropdown */}
                <MotionNavigationMenuItem value="resources">
                  <MotionNavigationMenuTrigger className="text-neutral-800 hover:text-black font-medium text-[14px]">
                    Resources
                  </MotionNavigationMenuTrigger>
                  <MotionNavigationMenuContent
                    highlightClassName={highlightClassName}
                  >
                    <div className="grid w-[460px] grid-cols-2 gap-2 p-1">
                      <div className="space-y-0.5">
                        {RESOURCES.map((resource) => (
                          <MotionNavigationMenuLink key={resource.title} href="#case-studies">
                            <span className="flex items-center gap-2 text-sm font-semibold text-neutral-900">
                              <BookOpen className="size-3.5 text-orange-500" />
                              {resource.title}
                            </span>
                            <span className="text-neutral-500 text-xs">
                              {resource.desc}
                            </span>
                          </MotionNavigationMenuLink>
                        ))}
                      </div>
                      <MotionNavigationMenuLink
                        href="#case-studies"
                        className="bg-neutral-100 min-h-44 justify-between p-4 rounded-xl border border-neutral-200"
                      >
                        <span className="flex items-center gap-2 text-sm font-bold text-neutral-900">
                          <Sparkles className="size-4 text-orange-500" />
                          Featured Works
                        </span>
                        <span className="text-neutral-600 text-xs leading-relaxed">
                          Explore our latest client case studies and digital showcase.
                        </span>
                        <span className="text-xs font-semibold text-black underline underline-offset-2">
                          View Work →
                        </span>
                      </MotionNavigationMenuLink>
                    </div>
                  </MotionNavigationMenuContent>
                </MotionNavigationMenuItem>

                {/* Direct Links */}
                <MotionNavigationMenuItem>
                  <MotionNavigationMenuLink
                    href="#process"
                    className="flex h-9 items-center px-4 py-2 text-sm font-medium text-neutral-800 hover:text-black"
                  >
                    Process
                  </MotionNavigationMenuLink>
                </MotionNavigationMenuItem>

                <MotionNavigationMenuItem>
                  <MotionNavigationMenuLink
                    href="#inquiry"
                    className="flex h-9 items-center px-4 py-2 text-sm font-medium text-neutral-800 hover:text-black"
                  >
                    Contact
                  </MotionNavigationMenuLink>
                </MotionNavigationMenuItem>

              </MotionNavigationMenuList>
            </MotionNavigationMenu>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center md:hidden gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-full bg-white/60 hover:bg-white/80 backdrop-blur-md border border-white/60 text-neutral-900 transition-all cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#DFE3E7]/95 backdrop-blur-2xl border-b border-black/10 px-6 pt-4 pb-6 space-y-2 shadow-xl">
          <div className="flex flex-col space-y-1">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-lg text-[15px] font-medium text-neutral-800 hover:bg-white/50 transition-colors"
            >
              Services
            </a>
            <a
              href="#why-us"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-lg text-[15px] font-medium text-neutral-800 hover:bg-white/50 transition-colors"
            >
              Solutions
            </a>
            <a
              href="#case-studies"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-lg text-[15px] font-medium text-neutral-800 hover:bg-white/50 transition-colors"
            >
              Resources
            </a>
            <a
              href="#process"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-lg text-[15px] font-medium text-neutral-800 hover:bg-white/50 transition-colors"
            >
              Process
            </a>
            <a
              href="#inquiry"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-lg text-[15px] font-medium text-neutral-800 hover:bg-white/50 transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
