"use client";
import Image from "next/image";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useState} from "react";
import {ArrowUpRight,Menu,X} from "lucide-react";
const links=[{label:"Services",href:"/services"},{label:"Our work",href:"/work"},{label:"About",href:"/about"}];
export default function SiteHeader(){
 const pathname=usePathname();const [open,setOpen]=useState(false);
 return <header className="header mobbin-header"><div className="mobbin-nav">
 <Link href="/" aria-label="WhiteSea Labs home" onClick={()=>setOpen(false)} className="mobbin-brand"><Image src="/whitesea-logo.png" alt="WhiteSea Labs" width={176} height={54} priority/><span>WhiteSea Labs</span></Link>
 <nav aria-label="Main navigation" className="mobbin-nav-links">{links.map(x=><Link key={x.href} href={x.href} className="nav-link" aria-current={pathname===x.href?"page":undefined}>{x.label}</Link>)}</nav>
 <div className="mobbin-nav-right"><a href="https://www.linkedin.com/company/whitesealabs/" aria-label="LinkedIn" target="_blank" rel="noreferrer"><span className="social-text social-linkedin">in</span></a><a href="https://www.instagram.com/whitesealabs/" aria-label="Instagram" target="_blank" rel="noreferrer"><span className="social-text social-instagram">◎</span></a><span className="mobbin-nav-divider"/><Link href="/contact" className="mobbin-login">Contact</Link><Link href="/contact" className="mobbin-pill dark mobbin-nav-cta">Start a project <ArrowUpRight size={13}/></Link></div>
 <button type="button" className="mobbin-menu" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?<X size={19}/>:<Menu size={19}/>}</button>
 </div>{open&&<nav aria-label="Mobile navigation" className="mobbin-mobile-menu">{[...links,{label:"Contact",href:"/contact"}].map(x=><Link key={x.href} href={x.href} onClick={()=>setOpen(false)}>{x.label}</Link>)}<Link href="/contact" className="mobbin-pill dark" onClick={()=>setOpen(false)}>Start a project <ArrowUpRight size={14}/></Link></nav>}</header>;
}