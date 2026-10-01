"use client";

import React from "react";
import { ArrowRightIcon } from "./Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0A0C] text-white pt-16 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <a href="#hero" className="flex items-center gap-2.5 mb-4 group" aria-label="MachinaFusion">
              <div className="w-7 h-7 flex items-center justify-center shrink-0">
                <svg
                  viewBox="0 0 28 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-7 h-7 text-white"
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
              <div className="flex flex-col">
                <span className="font-brand font-bold text-lg tracking-tight text-white leading-tight">
                  MachinaFusion
                </span>
                <span className="text-[10px] uppercase font-medium tracking-[0.14em] text-neutral-400">
                  Intelligence that feels human
                </span>
              </div>
            </a>

            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm mb-6">
              We build digital products that help businesses work, grow, and compete.
              From modern web applications to AI and workflow automation, we engineer
              technology around your business.
            </p>

            {/* Systems Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-neutral-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>All Systems Operational · 99.98% Uptime</span>
            </div>
          </div>

          {/* Column 1: Services */}
          <div>
            <h4 className="font-brand text-xs font-bold uppercase tracking-wider text-white mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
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
                  AI &amp; Machine Learning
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
                  Cloud &amp; API Architecture
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="font-brand text-xs font-bold uppercase tracking-wider text-white mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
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
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li>
                <span className="text-neutral-500 block text-[11px]">Direct Inquiries:</span>
                <span className="font-mono text-white">contact@machinafusion.com</span>
              </li>
              <li className="pt-2">
                <span className="text-neutral-500 block text-[11px]">Models:</span>
                <span className="text-neutral-300">Fixed Scope · Dedicated Team · Retainer</span>
              </li>
              <li className="pt-2">
                <span className="text-neutral-500 block text-[11px]">Security:</span>
                <span className="text-neutral-300">Mutual NDA · Zero Data Sharing</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
          <p>
            © {currentYear} MachinaFusion. All rights reserved. Intelligence that feels human.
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
