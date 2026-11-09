"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
const links=[["Services","/services"],["Our work","/our-work"],["About","/about"],["Why WhiteSea","/why-us"]];
export default function Navbar(){
 const [open,setOpen]=useState(false);
 return <header className="site-header">
  <div className="container-shell h-[76px] flex items-center justify-between">
   <Link href="/" className="flex items-center gap-3" onClick={()=>setOpen(false)}><Image src="/whitesea-logo.png" alt="WhiteSea Labs" width={142} height={42} priority className="w-[132px] h-auto object-contain"/></Link>
   <nav className="hidden md:flex items-center gap-9">{links.map(([label,href])=><Link className="nav-link" href={href} key={href}>{label}</Link>)}</nav>
   <div className="hidden md:block"><Link className="btn-primary !min-h-[42px] !px-5" href="/book-a-call">Start a project <ArrowUpRight size={15}/></Link></div>
   <button aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(!open)} className="md:hidden p-2 text-[var(--navy)]">{open?<X/>:<Menu/>}</button>
  </div>
  {open&&<nav className="md:hidden bg-[var(--paper)] border-t rule px-5 py-5 flex flex-col gap-5">{links.map(([label,href])=><Link className="nav-link text-base" onClick={()=>setOpen(false)} href={href} key={href}>{label}</Link>)}<Link className="btn-primary" onClick={()=>setOpen(false)} href="/book-a-call">Start a project <ArrowUpRight size={15}/></Link></nav>}
 </header>
}