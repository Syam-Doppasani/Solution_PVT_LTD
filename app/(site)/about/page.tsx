import Link from "next/link";
import { ArrowUpRight, Compass, Layers3, ShieldCheck, Workflow } from "lucide-react";

export const metadata = {
  title: "About WhiteSea Labs",
  description: "Learn how WhiteSea Labs approaches digital engineering, AI integration, software development, and business automation.",
};

const principles = [
  { icon: Compass, title: "Understand before building", copy: "We begin with the people, processes, and business outcomes behind the requirement." },
  { icon: Layers3, title: "Design the whole experience", copy: "We consider the interface, the system behind it, and the details that connect the two." },
  { icon: ShieldCheck, title: "Engineer for the real world", copy: "We value maintainability, security, usability, and dependable implementation." },
  { icon: Workflow, title: "Improve with purpose", copy: "We help solutions evolve as teams, workflows, and business requirements change." },
];

const steps = [
  ["01","Discover","Understand the business, users, current systems, challenges, and desired outcomes."],
  ["02","Define","Agree on the problem, priorities, scope, architecture, and delivery approach."],
  ["03","Design","Shape the user experience, technical structure, and implementation plan."],
  ["04","Engineer","Build, integrate, test, and refine the solution with care."],
  ["05","Evolve","Deploy, monitor, optimize, and support the product as it grows."],
];

export default function AboutPage() {
  return (
    <>
      <section className="hero-surface section-pad-sm">
        <div className="container-shell">
          <p className="eyebrow">The studio</p>
          <h1 className="display-title mt-6 max-w-[1050px] text-[clamp(3.3rem,7vw,6.8rem)]">Engineering with purpose.<br/><span className="text-[#376BCE]">Innovation with direction.</span></h1>
          <p className="body-copy mt-8 max-w-[650px] text-base md:text-lg">WhiteSea Labs is a digital engineering studio helping businesses turn complex requirements into intelligent, useful, and scalable digital solutions.</p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell grid gap-10 md:grid-cols-[.85fr_1.15fr]">
          <div><p className="eyebrow">What we believe</p><h2 className="display-title mt-5 text-4xl md:text-6xl">Technology should make work better.</h2></div>
          <div><p className="body-copy text-base">Good technology starts with understanding. Before choosing a framework, model, or automation tool, we work to understand what the business needs to achieve and what is getting in the way.</p><p className="body-copy mt-5 text-base">We bring product thinking, thoughtful design, software engineering, and practical AI together to create solutions that fit the real world—not technology for its own sake.</p><p className="body-copy mt-5 text-base">Our work spans AI integration, intelligent agents, business automation, web application engineering, and mobile experiences.</p></div>
        </div>
      </section>
      <section className="section-pad bg-[#F4F4F2]">
        <div className="container-shell"><p className="eyebrow">Our principles</p><h2 className="display-title mt-5 max-w-[760px] text-4xl md:text-6xl">A little more thought in every decision.</h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">{principles.map((item,index)=>{const Icon=item.icon;return <article key={item.title} className="soft-panel p-7 sm:p-8"><span className="number-mark">0{index+1}</span><Icon size={23} strokeWidth={1.6} className="mt-8 text-[#376BCE]"/><h3 className="mt-5 font-[var(--font-display)] text-xl font-semibold tracking-[-.04em]">{item.title}</h3><p className="body-copy mt-3 text-sm">{item.copy}</p></article>;})}</div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell"><div className="grid gap-8 md:grid-cols-[.8fr_1.2fr]"><div><p className="eyebrow">Our approach</p><h2 className="display-title mt-5 text-4xl md:text-6xl">From a business challenge to a working solution.</h2></div><p className="body-copy max-w-[540px] text-base md:justify-self-end">A transparent process keeps the work focused and collaborative. We make decisions visible, validate assumptions, and keep the intended outcome at the centre.</p></div>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">{steps.map(([number,title,copy])=><div key={number} className="border-t border-[#E5E5E5] pt-5"><span className="section-kicker">{number}</span><h3 className="mt-5 font-[var(--font-display)] text-xl font-semibold">{title}</h3><p className="body-copy mt-3 text-sm">{copy}</p></div>)}</div>
        </div>
      </section>
      <section className="pb-20 md:pb-28"><div className="container-shell rounded-[24px] bg-[#14171C] p-8 text-white sm:p-12 md:flex md:items-end md:justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.17em] text-[#A8BFE8]">Good work starts with a conversation</p><h2 className="display-title mt-5 max-w-[680px] text-3xl md:text-5xl">Tell us what you’re trying to make possible.</h2></div><Link href="/book-a-call" className="btn-secondary mt-8 border-white/20 bg-white text-[#141414] md:mt-0">Get in touch <ArrowUpRight size={16}/></Link></div></section>
    </>
  );
}
