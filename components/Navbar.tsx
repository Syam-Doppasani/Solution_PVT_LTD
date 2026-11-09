"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "What we do", href: "/services" },
  { label: "Selected work", href: "/our-work" },
  { label: "The studio", href: "/about" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container-shell flex h-[76px] items-center justify-between">
        <Link href="/" aria-label="WhiteSea Labs home" className="flex items-center">
          <Image
            src="/whitesea-logo.png"
            alt="WhiteSea Labs"
            width={154}
            height={48}
            priority
            className="h-auto w-[138px] object-contain"
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
          {navigation.map((item) => (
            <Link className="nav-link" href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link href="/book-a-call" className="btn-primary nav-cta !min-h-[43px] !px-5">
            Let’s talk <ArrowUpRight size={15} />
          </Link>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
          className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] bg-white/70 text-[var(--ink)] md:hidden"
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile navigation" className="border-t border-[var(--line)] bg-[var(--paper)] px-5 py-6 md:hidden">
          <div className="mx-auto flex max-w-[620px] flex-col gap-5">
            {navigation.map((item) => (
              <Link
                className="nav-link text-base"
                href={item.href}
                key={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/book-a-call"
              className="btn-primary mt-1 w-full"
              onClick={() => setMenuOpen(false)}
            >
              Let’s talk <ArrowUpRight size={16} />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
