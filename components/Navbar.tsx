"use client";

import React, { useState, useEffect } from "react";
import { ArrowRightIcon } from "./Icons";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Solutions", href: "#problem-solution" },
    { label: "Why Us", href: "#why-us" },
    { label: "Process", href: "#process" },
    { label: "Work", href: "#work" },
    { label: "Tech Stack", href: "#tech-stack" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E5E7EB] shadow-subtle py-3"
          : "bg-[#FAFAF9]/90 backdrop-blur-sm border-b border-[#E5E7EB]/60 py-4.5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#"
            className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40 rounded-md py-1"
          >
            <div className="w-9 h-9 rounded-lg bg-[#0F2747] text-white flex items-center justify-center font-brand font-bold text-lg tracking-tight group-hover:bg-[#0A1B33] transition-colors shadow-sm">
              <span className="text-[#3B82F6]">S</span>
            </div>
            <div className="flex flex-col">
              <span className="font-brand font-bold text-[17px] tracking-tight text-[#0F2747] leading-tight">
                SOLUTION
              </span>
              <span className="text-[10px] uppercase font-medium tracking-[0.14em] text-[#64748B]">
                PVT LTD
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3.5 py-2 text-[14px] font-medium text-[#475569] hover:text-[#0F2747] rounded-md transition-colors hover:bg-[#F1F5F9]/70"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#inquiry"
              className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-[8px] bg-[#0F2747] hover:bg-[#0A1B33] text-white text-[14px] font-semibold transition-all duration-180 shadow-subtle group hover:translate-y-[-1px] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/50"
            >
              <span>Start a Project</span>
              <ArrowRightIcon
                size={15}
                className="transition-transform duration-180 group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden gap-2">
            <a
              href="#inquiry"
              className="px-3 py-1.5 rounded-[6px] bg-[#0F2747] text-white text-[13px] font-semibold"
            >
              Start
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#334155] hover:text-[#0F2747] hover:bg-[#F1F5F9] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#E5E7EB] px-4 pt-3 pb-6 space-y-2 shadow-lg animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-md text-[15px] font-medium text-[#334155] hover:text-[#0F2747] hover:bg-[#F8FAFC]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-[#E5E7EB]">
            <a
              href="#inquiry"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-[8px] bg-[#0F2747] text-white text-[15px] font-semibold"
            >
              <span>Start a Project</span>
              <ArrowRightIcon size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
