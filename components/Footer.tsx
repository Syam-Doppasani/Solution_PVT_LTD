import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const footerLinks = [
  { label: "Services", href: "/services" },
  { label: "Selected work", href: "/our-work" },
  { label: "About the studio", href: "/about" },
  { label: "Our approach", href: "/why-us" },
  { label: "Start a project", href: "/book-a-call" },
];

export default function Footer() {
  return (
    <footer className="bg-[#14171C] text-white">
      <div className="container-shell py-16 md:py-20">
        <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-[1.35fr_.75fr_.9fr]">
          <div>
            <Image src="/whitesea-logo.png" alt="WhiteSea Labs" width={160} height={50} className="h-auto w-[145px] brightness-0 invert"/>
            <p className="mt-6 max-w-sm text-sm leading-7 text-white/60">Technology that moves business forward. Digital engineering for businesses.</p>
            <p className="mt-5 text-[10px] font-semibold uppercase tracking-[.15em] text-[#A8BFE8]">AI · Software · Automation</p>
          </div>
          <div><p className="mb-5 text-[10px] font-bold uppercase tracking-[.18em] text-[#A8BFE8]">Explore</p><div className="flex flex-col gap-3.5">{footerLinks.map((item)=><Link href={item.href} className="footer-link" key={item.href}>{item.label}</Link>)}</div></div>
          <div>
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[.18em] text-[#A8BFE8]">Start a conversation</p>
            <a className="footer-link flex items-center gap-2" href="mailto:contact@whitesealabs.com">contact@whitesealabs.com <ArrowUpRight size={13}/></a>
            <a className="footer-link mt-4 inline-flex items-center gap-2" href="https://www.instagram.com/whitesealabs/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13}/></a>
            <a className="footer-link mt-4 inline-flex items-center gap-2" href="https://www.linkedin.com/company/whitesea-labs" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13}/></a>
            <a className="footer-link mt-4 inline-flex items-center gap-2" href="https://www.facebook.com/whitesealabs" target="_blank" rel="noreferrer">Facebook <ArrowUpRight size={13}/></a>
            <Link className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#C7D8F8]" href="/book-a-call">Tell us what you’re building <ArrowUpRight size={15}/></Link>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-7 text-[11px] text-white/45 sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} WhiteSea Labs. All rights reserved.</span><span>Thoughtfully designed. Carefully engineered.</span></div>
      </div>
    </footer>
  );
}
