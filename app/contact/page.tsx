import type {Metadata} from "next";
import Link from "next/link";
import {ArrowUpRight,Mail} from "lucide-react";
import ContactForm from "@/components/contact-form";
export const metadata:Metadata={title:"Start a project",description:"Tell WhiteSea Labs about the product, AI system, or business workflow you want to move forward.",alternates:{canonical:"/contact"}};
export default function ContactPage(){
 return <section className="hero"><div className="container grid items-start gap-12 lg:grid-cols-[.78fr_1.22fr]">
  <div className="lg:sticky lg:top-32"><p className="kicker">Start a conversation</p><h1 className="display mt-8 text-[clamp(52px,7vw,92px)]">Let’s make the next move <span className="serif text-[#376BCE]">count.</span></h1><p className="copy mt-8 max-w-[430px] text-base">You don’t need a perfect brief. Tell us what’s not working, what you’re imagining, or where you want to go next.</p><a href="mailto:contact@whitesealabs.com" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold"><Mail size={16} className="text-[#376BCE]"/> contact@whitesealabs.com <ArrowUpRight size={14}/></a><div className="mt-14 border-t border-[var(--line-dark)] pt-6"><p className="text-[9px] font-bold uppercase tracking-[.17em] text-[#858a8f]">A good first conversation</p><p className="mt-3 max-w-[350px] text-sm leading-7">We’ll listen, ask the right questions, and help identify a practical next step. No pressure to have everything figured out.</p></div><Link href="/services" className="mt-7 inline-flex items-center gap-2 text-xs font-bold text-[#2858B5]">Explore our capabilities <ArrowUpRight size={14}/></Link></div>
  <ContactForm/>
 </div></section>;
}
