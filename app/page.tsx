import Link from "next/link";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, ArrowRight, Boxes, Workflow, Code2, Smartphone, Cloud, Palette, ShieldCheck, Database, Globe2 } from "lucide-react";

const services = [
  ["01","Websites & Digital Experiences","Clear, considered websites that establish trust and turn interest into meaningful conversations."],
  ["02","Web Applications & Platforms","Purpose-built portals, dashboards and products shaped around the way your teams work."],
  ["03","AI & Intelligent Automation","Practical AI systems and connected workflows that remove repetitive operational work."],
  ["04","Mobile Applications","Useful, beautifully considered mobile experiences for customers and teams."],
  ["05","Custom Business Software","Software designed around the gaps that off-the-shelf tools cannot solve."],
  ["06","Cloud, Data & Integrations","Reliable foundations that connect your systems and make information work harder."]
];
const principles = [
  ["01","Understand first","We start with your people, processes and commercial goals—not a technology trend."],
  ["02","Design with intent","Every interaction has a purpose. Every screen earns its place."],
  ["03","Engineer for ownership","Maintainable systems, clear handover and control over the product you commission."]
];
export default function Home() {
 return <main>
  <section className="relative overflow-hidden pt-20 md:pt-28 pb-20 md:pb-28">
   <div className="absolute inset-0 soft-grid opacity-65 pointer-events-none [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"/>
   <div className="container-shell relative">
    <div className="max-w-[850px] animate-rise">
     <div className="flex items-center gap-3 mb-8"><span className="w-8 h-px bg-[var(--clay)]"/><p className="eyebrow">Independent digital engineering studio</p></div>
     <h1 className="display-title text-[clamp(3.5rem,8vw,7.4rem)] max-w-[850px]">Thoughtful technology.<br/><span className="text-[var(--sage)]">Meaningful progress.</span></h1>
     <div className="mt-9 flex flex-col sm:flex-row sm:items-end gap-8 justify-between">
      <p className="body-copy text-base md:text-lg max-w-[470px]">We design and build digital products, intelligent systems and business software that make work simpler and help good businesses move forward.</p>
      <div className="flex flex-wrap gap-3"><Link className="btn-primary" href="/book-a-call">Discuss a project <ArrowUpRight size={16}/></Link><Link className="btn-secondary" href="/our-work">Explore our work <ArrowDownRight size={16}/></Link></div>
     </div>
    </div>
    <div className="mt-20 grid grid-cols-1 lg:grid-cols-[1.35fr_.65fr] gap-5">
     <div className="relative min-h-[300px] md:min-h-[410px] overflow-hidden rounded-xl bg-[#e7e9e4]">
      <Image src="/work-stage-robot-v2.png" alt="WhiteSea Labs interactive product engineering visual" fill priority className="object-cover object-center"/>
      <div className="absolute inset-0 bg-gradient-to-t from-[#182e3c]/65 via-transparent to-transparent"/>
      <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 text-white max-w-md"><p className="text-[10px] tracking-[.17em] font-semibold uppercase text-white/70">The WhiteSea approach</p><p className="font-[var(--font-brand)] text-2xl md:text-3xl leading-tight mt-3 tracking-tight">A better way to turn complex ideas into working systems.</p></div>
     </div>
     <div className="panel p-7 md:p-9 flex flex-col justify-between">
      <div><p className="eyebrow">What we believe</p><p className="font-[var(--font-brand)] font-semibold text-[26px] leading-[1.2] tracking-[-.04em] mt-5">Good engineering begins with a clear understanding of the problem.</p><p className="body-copy text-sm mt-5">We bring product thinking, thoughtful design and disciplined engineering together—so the result works in the real world.</p></div>
      <div className="pt-8 mt-10 border-t rule flex justify-between items-end"><span className="text-xs text-[var(--ink-muted)]">Clarity · Craft · Ownership</span><span className="text-[var(--clay)]"><ArrowUpRight size={22}/></span></div>
     </div>
    </div>
   </div>
  </section>
  <section className="bg-white border-y rule py-7">
   <div className="container-shell flex flex-wrap justify-between gap-5 text-[11px] tracking-[.12em] uppercase font-semibold text-[#89948d]"><span>Digital products</span><span>Business systems</span><span>AI & automation</span><span>Product design</span><span>Cloud engineering</span></div>
  </section>
  <section className="section-space">
   <div className="container-shell grid lg:grid-cols-[.7fr_1.3fr] gap-14">
    <div><p className="eyebrow">Capabilities</p><h2 className="display-title text-4xl md:text-5xl mt-5">Technology built around your business.</h2><p className="body-copy text-sm mt-6 max-w-sm">From a focused digital experience to a complete operational platform, we bring the right people and technology to the work.</p><Link href="/services" className="inline-flex items-center gap-2 mt-8 text-sm font-semibold text-[var(--navy)]">Explore all services <ArrowUpRight size={16}/></Link></div>
    <div>{services.map(([n,t,d])=><div className="service-row" key={n}><span className="service-number">{n}</span><h3 className="service-name">{t}</h3><p className="service-description">{d}</p><ArrowUpRight size={18} className="text-[var(--clay)]"/></div>)}</div>
   </div>
  </section>
  <section className="section-space bg-[#eef0eb]">
   <div className="container-shell">
    <div className="max-w-2xl"><p className="eyebrow">How we work</p><h2 className="display-title text-4xl md:text-5xl mt-5">Clear at every step.<br/>Considered in every detail.</h2></div>
    <div className="grid md:grid-cols-3 gap-4 mt-14">{principles.map(([n,t,d])=><article className="bg-white/80 border border-[#dfe3dc] rounded-lg p-7 md:p-8" key={n}><span className="text-xs text-[var(--clay)] font-semibold">{n}</span><h3 className="font-[var(--font-brand)] text-xl font-semibold mt-8 tracking-tight">{t}</h3><p className="body-copy text-sm mt-3">{d}</p></article>)}</div>
   </div>
  </section>
  <section className="section-space">
   <div className="container-shell">
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-7"><div><p className="eyebrow">Selected work</p><h2 className="display-title text-4xl md:text-5xl mt-5">Ideas made tangible.</h2><p className="body-copy text-sm mt-4 max-w-lg">A selection of products and platforms shaped through practical engineering and thoughtful design.</p></div><Link href="/our-work" className="btn-secondary">View our work <ArrowUpRight size={16}/></Link></div>
    <div className="grid md:grid-cols-2 gap-5 mt-12">
     <Link href="/our-work" className="group"><Image className="work-image transition-transform duration-500 group-hover:scale-[.99]" src="/works/whitesealabs-platform.webp" alt="WhiteSea Labs platform" width={900} height={570}/><div className="flex justify-between mt-4"><div><p className="font-semibold text-sm">WhiteSea Labs Platform</p><p className="text-xs text-[var(--ink-muted)] mt-1">Digital experience · Product engineering</p></div><ArrowUpRight size={18}/></div></Link>
     <Link href="/our-work" className="group"><Image className="work-image transition-transform duration-500 group-hover:scale-[.99]" src="/works/fixyt-workspace-canvas.webp" alt="Fixyt workspace canvas" width={900} height={570}/><div className="flex justify-between mt-4"><div><p className="font-semibold text-sm">Fixyt Workspace</p><p className="text-xs text-[var(--ink-muted)] mt-1">Browser tools · Workflow design</p></div><ArrowUpRight size={18}/></div></Link>
    </div>
   </div>
  </section>
  <section className="pb-24">
   <div className="container-shell bg-[var(--navy)] rounded-xl px-7 py-14 md:px-14 md:py-16 text-white relative overflow-hidden">
    <div className="absolute right-0 top-0 w-[340px] h-[340px] rounded-full border border-white/10 translate-x-1/3 -translate-y-1/3"/><div className="absolute right-16 top-14 w-[210px] h-[210px] rounded-full border border-white/10"/>
    <div className="relative max-w-2xl"><p className="text-xs font-semibold tracking-[.16em] uppercase text-[#c3cdbf]">Start a conversation</p><h2 className="display-title text-4xl md:text-6xl mt-5">Have a challenge worth solving?</h2><p className="text-white/70 text-sm md:text-base leading-7 mt-5 max-w-lg">Tell us what you are working towards. We will help you find a practical way to move it forward.</p><Link className="inline-flex items-center gap-3 bg-[#f3f2ec] text-[var(--navy)] rounded-md px-6 py-4 text-sm font-semibold mt-8 hover:bg-white transition" href="/book-a-call">Talk to our team <ArrowUpRight size={16}/></Link></div>
   </div>
  </section>
 </main>
}
