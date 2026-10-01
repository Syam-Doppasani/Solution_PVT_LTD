"use client";

import React, { useState, useEffect } from "react";
import { Search, ArrowRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Services", href: "#services" },
    { name: "Solutions", href: "#problem-solution" },
    { name: "Why Us", href: "#why-us" },
    { name: "Process", href: "#process" },
    { name: "Work", href: "#work" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#F5F3EF]/90 backdrop-blur-md border-b border-black/5 py-3 shadow-xs"
          : "bg-transparent py-4 sm:py-5"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo - MachinaFusion */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-black rounded-md shrink-0"
            aria-label="MachinaFusion Home"
          >
            {/* Organic Fluid Dual-Droplet / Wave Logo Mark */}
            <div className="w-7 h-7 flex items-center justify-center shrink-0">
              <svg
                viewBox="0 0 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7 text-[#0A0A0C]"
                aria-hidden="true"
              >
                <path
                  d="M6.5 8C4.01472 8 2 10.0147 2 12.5C2 14.9853 4.01472 17 6.5 17C9.5 17 11.5 11 14.5 11C17.5 11 19.5 17 22.5 17C24.9853 17 27 14.9853 27 12.5C27 10.0147 24.9853 8 22.5 8C19.5 8 17.5 14 14.5 14C11.5 14 9.5 8 6.5 8Z"
                  fill="currentColor"
                />
                <circle cx="7" cy="12.5" r="3.5" fill="currentColor" />
                <circle cx="21" cy="12.5" r="3.5" fill="currentColor" />
              </svg>
            </div>
            <span className="font-brand font-bold text-[20px] sm:text-[21px] tracking-[-0.03em] text-[#0A0A0C]">
              MachinaFusion
            </span>
          </a>

          {/* Desktop Floating Pill Menu */}
          <nav className="hidden md:flex items-center gap-1 bg-white/85 hover:bg-white/95 backdrop-blur-md border border-neutral-200/80 rounded-full p-1.5 shadow-[0_2px_16px_-2px_rgba(0,0,0,0.06)] transition-all">
            {navLinks.map((link) => {
              const isActive = activeTab === link.name;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setActiveTab(link.name)}
                  className={`px-4 lg:px-5 py-1.5 rounded-full text-[13.5px] font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-[#0A0A0C] text-white shadow-xs"
                      : "text-neutral-700 hover:text-black hover:bg-neutral-100/70"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {/* Circular Search Button */}
            <a
              href="#problem-solution"
              aria-label="Search solutions"
              className="w-10 h-10 rounded-full bg-white/80 hover:bg-white backdrop-blur-md border border-neutral-200/80 flex items-center justify-center text-neutral-800 shadow-xs hover:shadow-sm transition-all hover:scale-105 cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </a>

            {/* Get Started Pill Button */}
            <a
              href="#inquiry"
              className="group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] border border-white/20 text-white font-medium text-[13.5px] tracking-[-0.01em] shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.35),0_6px_16px_-2px_rgba(0,0,0,0.3)] hover:shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.5),0_10px_20px_-2px_rgba(0,0,0,0.4)] hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5 text-white transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center md:hidden gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-full bg-white/80 hover:bg-white backdrop-blur-md border border-neutral-200 text-neutral-900 shadow-xs transition-all cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-neutral-200/80 px-6 pt-4 pb-6 space-y-2 shadow-xl">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => {
                  setActiveTab(link.name);
                  setMobileMenuOpen(false);
                }}
                className={`px-4 py-2.5 rounded-xl text-[15px] font-medium transition-colors ${
                  activeTab === link.name
                    ? "bg-[#0A0A0C] text-white"
                    : "text-neutral-800 hover:bg-neutral-100"
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2">
              <a
                href="#inquiry"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-gradient-to-b from-[#2C2C31] via-[#1B1B1E] to-[#0A0A0C] text-white text-[14px] font-medium shadow-md"
              >
                <span>Get Started</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
