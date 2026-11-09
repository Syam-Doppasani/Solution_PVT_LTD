import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1e303c] text-white pt-16 pb-8">
      <div className="container-shell">
        <div className="grid md:grid-cols-[1.4fr_.7fr_.7fr_1fr] gap-12 pb-14 border-b border-white/15">
          <div>
            <Image
              src="/whitesea-logo.png"
              alt="WhiteSea Labs"
              width={150}
              height={44}
              className="w-[142px] h-auto brightness-0 invert"
            />
            <p className="text-white/60 text-sm leading-7 max-w-xs mt-6">
              Digital engineering for businesses. Thoughtful products, practical systems and technology built to last.
            </p>
          </div>
          <div>
            <p className="text-xs text-[#c2cbbf] tracking-widest uppercase font-semibold mb-5">Explore</p>
            <div className="flex flex-col gap-4">
              {[
                ["Services", "/services"],
                ["Our work", "/our-work"],
                ["About us", "/about"],
                ["Why WhiteSea", "/why-us"],
              ].map(([title, href]) => (
                <Link className="footer-link" href={href} key={href}>{title}</Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-[#c2cbbf] tracking-widest uppercase font-semibold mb-5">Connect</p>
            <div className="flex flex-col gap-4">
              <a className="footer-link" href="https://www.linkedin.com/company/whitesea-labs" target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRight className="inline" size={13} />
              </a>
              <a className="footer-link" href="https://www.instagram.com/whitesealabs" target="_blank" rel="noreferrer">
                Instagram <ArrowUpRight className="inline" size={13} />
              </a>
              <a className="footer-link" href="https://github.com/Syam-Doppasani">
                GitHub <ArrowUpRight className="inline" size={13} />
              </a>
            </div>
          </div>
          <div>
            <p className="text-xs text-[#c2cbbf] tracking-widest uppercase font-semibold mb-5">Start a conversation</p>
            <a className="footer-link flex gap-2 items-center mb-4" href="mailto:contact@whitesealabs.com">
              <Mail size={14} /> contact@whitesealabs.com
            </a>
            <a className="footer-link flex gap-2 items-center" href="https://wa.me/919493344485">
              <Phone size={14} /> +91 94933 44485
            </a>
            <Link className="inline-flex items-center gap-2 text-sm font-semibold text-white mt-7" href="/book-a-call">
              Book a discovery call <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <div className="pt-7 flex flex-col sm:flex-row gap-3 justify-between text-[11px] text-white/45">
          <span>© {new Date().getFullYear()} WhiteSea Labs. All rights reserved.</span>
          <span>Clear thinking. Precise engineering. Real business outcomes.</span>
        </div>
      </div>
    </footer>
  );
}
