"use client";
import Image from "next/image";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useState} from "react";
import {ArrowUpRight,Menu,X} from "lucide-react";
const links=[{label:"Services",href:"/services"},{label:"Our work",href:"/work"},{label:"About",href:"/about"}];
export default function SiteHeader(){
 const pathname=usePathname();const [open,setOpen]=useState(false);
 return <header className="header"><div className="container flex h-[78px] items-center justify-between">
 <Link href="/" aria-label="WhiteSea Labs home" onClick={()=>setOpen(false)}><Image src="/whitesea-logo.png" alt="WhiteSea Labs" width={176} height={54} priority className="h-auto w-[148px] object-contain"/></Link>
 <nav aria-label="Main navigation" className="hidden items-center gap-10 md:flex">{links.map(x=><Link key={x.href} href={x.href} className="nav-link" aria-current={pathname===x.href?"page":undefined}>{x.label}</Link>)}<Link href="/contact" className="nav-link" aria-current={pathname==="/contact"?"page":undefined}>Contact</Link></nav>
 <div className="hidden md:block"><Link href="/contact" className="button button-dark !min-h-[43px] !px-5">Start a project <ArrowUpRight size={15}/></Link></div>
 <button type="button" className="grid h-10 w-10 place-items-center border border-[var(--line)] bg-white md:hidden" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?<X size={18}/>:<Menu size={18}/>}</button>
 </div>{open&&<nav aria-label="Mobile navigation" className="border-t border-[var(--line)] bg-[var(--paper)] px-5 py-6 md:hidden"><div className="mx-auto flex max-w-[620px] flex-col gap-6">{[...links,{label:"Contact",href:"/contact"}].map(x=><Link key={x.href} href={x.href} onClick={()=>setOpen(false)} className="text-base font-semibold">{x.label}</Link>)}<Link href="/contact" onClick={()=>setOpen(false)} className="button button-dark w-full">Start a project <ArrowUpRight size={15}/></Link></div></nav>}</header>;
}
