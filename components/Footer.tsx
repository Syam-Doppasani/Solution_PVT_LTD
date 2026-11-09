import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const footerLinks = [
  { label: "What we do", href: "/services" },
  { label: "Selected work", href: "/our-work" },
  { label: "The studio", href: "/about" },
  { label: "Our approach", href: "/why-us" },
];

export default function Footer() {
  return (
    <footer className="bg-[#17231d] text-white">
      <div className="container-shell py-16 md:py-20">
        <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-[1.4fr_.7fr_.9fr]">
          <div>
            <Image
              src="/whitesea-logo.png"
              alt="WhiteSea Labs"
              width={160}
              height={50}
              className="h-auto w-[145px] brightness-0 invert"
            />
            <p className="mt-6 max-w-sm text-sm leading-7 text-white/60">
              A digital engineering studio for people building what comes next.
            </p>
          </div>

          <div>
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[.18em] text-[#b7c9b6]">Explore</p>
            <div className="flex flex-col gap-3.5">
              {footerLinks.map((item) => (
                <Link href={item.href} className="footer-link" key={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[.18em] text-[#b7c9b6]">Start somewhere</p>
            <a className="footer-link flex items-center gap-2" href="mailto:contact@whitesealabs.com">
              contact@whitesealabs.com <ArrowUpRight size={13} />
            </a>
            <a className="footer-link mt-4 inline-flex items-center gap-2" href="https://www.linkedin.com/company/whitesea-labs" target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={13} />
            </a>
            <Link className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#c8d8c5]" href="/book-a-call">
              Tell us what you’re making <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-7 text-[11px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} WhiteSea Labs. All rights reserved.</span>
          <span>Thoughtfully made. Carefully built.</span>
        </div>
      </div>
    </footer>
  );
}
