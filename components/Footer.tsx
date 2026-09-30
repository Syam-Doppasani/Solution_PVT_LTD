"use client";

import React from "react";
import { ArrowRightIcon } from "./Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0F2747] text-white pt-16 pb-12 border-t border-[#163A63]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-[#163A63]">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#2563EB] text-white flex items-center justify-center font-brand font-bold text-base">
                S
              </div>
              <div className="flex flex-col">
                <span className="font-brand font-bold text-base tracking-tight text-white leading-tight">
                  SOLUTION
                </span>
                <span className="text-[9px] uppercase font-medium tracking-[0.14em] text-[#93C5FD]">
                  PVT LTD
                </span>
              </div>
            </div>

            <p className="text-sm text-[#CBD5E1] leading-relaxed max-w-sm mb-6">
              We build digital products that help businesses work, grow, and compete.
              From modern web applications to AI and workflow automation, we engineer
              technology around your business.
            </p>

            {/* Systems Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0A1B33] border border-[#163A63] text-xs font-mono text-[#93C5FD]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>All Systems Operational · 99.98% Uptime</span>
            </div>
          </div>

          {/* Column 1: Services */}
          <div>
            <h4 className="font-brand text-xs font-bold uppercase tracking-wider text-white mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs text-[#CBD5E1]">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Web Applications
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Business Automation
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  AI & Machine Learning
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Chrome Extensions
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Mobile App Development
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Custom Software Systems
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Cloud & API Architecture
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="font-brand text-xs font-bold uppercase tracking-wider text-white mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs text-[#CBD5E1]">
              <li>
                <a href="#problem-solution" className="hover:text-white transition-colors">
                  Engineering Philosophy
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition-colors">
                  Why Work With Us
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">
                  6-Phase Process
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-white transition-colors">
                  Selected Work
                </a>
              </li>
              <li>
                <a href="#tech-stack" className="hover:text-white transition-colors">
                  Technology Stack
                </a>
              </li>
              <li>
                <a href="#inquiry" className="hover:text-white transition-colors">
                  Start a Project
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Engagement */}
          <div>
            <h4 className="font-brand text-xs font-bold uppercase tracking-wider text-white mb-4">
              Engagement
            </h4>
            <ul className="space-y-2.5 text-xs text-[#CBD5E1]">
              <li>
                <span className="text-[#94A3B8] block text-[11px]">Direct Inquiries:</span>
                <span className="font-mono text-white">contact@solutionpvtltd.com</span>
              </li>
              <li className="pt-2">
                <span className="text-[#94A3B8] block text-[11px]">Models:</span>
                <span>Fixed Scope · Dedicated Team · Retainer</span>
              </li>
              <li className="pt-2">
                <span className="text-[#94A3B8] block text-[11px]">Security:</span>
                <span>Mutual NDA · Zero Data Sharing</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#94A3B8] gap-4">
          <p>
            © {currentYear} Solution PVT LTD. All rights reserved. Precision engineering for modern businesses.
          </p>
          <div className="flex items-center gap-6">
            <a href="#inquiry" className="hover:text-white transition-colors">
              Privacy &amp; Security
            </a>
            <a href="#inquiry" className="hover:text-white transition-colors">
              Terms of Engagement
            </a>
            <a href="#inquiry" className="hover:text-white transition-colors">
              NDA Request
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
