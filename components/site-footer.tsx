import Image from "next/image";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
const pages=[["Services","/services"],["Our work","/work"],["About","/about"],["Contact","/contact"]];
export default function SiteFooter(){
 return <footer className="footer"><div className="container py-16 md:py-20">
 <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-[1.3fr_.7fr_1fr]">
 <div><Image src="/whitesea-logo.png" alt="WhiteSea Labs" width={176} height={54} className="h-auto w-[150px] brightness-0 invert"/><p className="mt-7 max-w-[390px] text-sm leading-7 text-white/55">We bring AI, software engineering and automation together to help businesses move forward.</p><p className="mt-6 text-[9px] font-bold uppercase tracking-[.18em] text-[#9eb9e8]">Technology that moves business forward.</p></div>
 <div><p className="mb-6 text-[9px] font-bold uppercase tracking-[.18em] text-[#9eb9e8]">Explore</p><div className="flex flex-col gap-4">{pages.map(([label,href])=><Link className="footer-link" href={href} key={href}>{label}</Link>)}</div></div>
 <div><p className="mb-6 text-[9px] font-bold uppercase tracking-[.18em] text-[#9eb9e8]">Start a conversation</p><a className="footer-link inline-flex items-center gap-2" href="mailto:contact@whitesealabs.com">contact@whitesealabs.com <ArrowUpRight size={13}/></a><div className="mt-5 flex flex-col gap-4"><a className="footer-link inline-flex items-center gap-2" href="https://www.linkedin.com/company/whitesea-labs" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13}/></a><a className="footer-link inline-flex items-center gap-2" href="https://www.instagram.com/whitesealabs/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13}/></a><a className="footer-link inline-flex items-center gap-2" href="https://www.facebook.com/whitesealabs" target="_blank" rel="noreferrer">Facebook <ArrowUpRight size={13}/></a></div></div>
 </div><div className="flex flex-col gap-3 pt-7 text-[10px] text-white/40 sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} WhiteSea Labs. All rights reserved.</span><span>Digital engineering for businesses.</span></div>
 </div></footer>;
}
