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
 <div className="mobbin-nav-right"><a className="mobbin-social-icon" href="https://www.linkedin.com/company/whitesealabs/" aria-label="LinkedIn" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v10M5 5.5v.1M10 19v-5.4c0-2.3 1.2-3.7 3.3-3.7s3.2 1.4 3.2 3.7V19M10 10v9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><circle cx="5" cy="5.5" r="1" fill="currentColor"/></svg></a><a className="mobbin-social-icon" href="https://www.instagram.com/whitesealabs/" aria-label="Instagram" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" fill="none" stroke="currentColor" strokeWidth="1.9"/><circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" strokeWidth="1.9"/><circle cx="17.8" cy="6.4" r="1.15" fill="currentColor"/></svg></a><a className="mobbin-social-icon" href="https://www.facebook.com/profile.php?id=61595934605749" aria-label="Facebook" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.2H7.6V13h2.7v8h3.2Z" fill="currentColor"/></svg></a><span className="mobbin-nav-divider"/><Link href="/contact" className="mobbin-login">Contact</Link><Link href="/contact" className="mobbin-pill dark mobbin-nav-cta">Start a project <ArrowUpRight size={13}/></Link></div>
 <button type="button" className="mobbin-menu" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?<X size={19}/>:<Menu size={19}/>}</button>
 </div>{open&&<nav aria-label="Mobile navigation" className="mobbin-mobile-menu">{[...links,{label:"Contact",href:"/contact"}].map(x=><Link key={x.href} href={x.href} onClick={()=>setOpen(false)}>{x.label}</Link>)}<Link href="/contact" className="mobbin-pill dark" onClick={()=>setOpen(false)}>Start a project <ArrowUpRight size={14}/></Link></nav>}</header>;
}