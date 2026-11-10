import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Bot, BrainCircuit, Code2, Smartphone, Workflow, Database, Cloud } from "lucide-react";

const offerings = [
  {
    id: "ai-integration", index: "01", title: "Artificial intelligence & AI integration",
    summary: "Make artificial intelligence a practical part of your business.",
    detail: "We integrate intelligent capabilities into your products, information systems, and day-to-day operations. The focus is on useful outcomes: better access to knowledge, faster information handling, and more capable customer and employee experiences.",
    capabilities: ["Custom AI applications", "LLM and RAG systems", "AI assistants", "Document intelligence", "Computer vision", "Predictive workflows"],
    image: "/products/automations-workflow.jpg", icon: BrainCircuit,
  },
  {
    id: "automation", index: "02", title: "AI agents & business automation",
    summary: "Connect tools, automate workflows, and give your team time back.",
    detail: "We design automated workflows and AI agents that coordinate tasks across the tools your business already uses. Every workflow is scoped around its real inputs, decisions, approvals, and exceptions.",
    capabilities: ["AI agent workflows", "Process automation", "CRM and lead workflows", "API integrations", "Automated reporting", "Notifications and orchestration"],
    image: "/products/cloud-systems.jpg", icon: Workflow,
  },
  {
    id: "web-engineering", index: "03", title: "Web application engineering",
    summary: "Purpose-built platforms, portals, dashboards, and business systems.",
    detail: "We design and engineer web applications around the people and processes they serve, from customer-facing platforms to internal tools and operational dashboards.",
    capabilities: ["SaaS applications", "Business dashboards", "Customer portals", "Booking platforms", "Backend and database systems", "System integrations"],
    image: "/products/website-platform.jpg", icon: Code2,
  },
  {
    id: "mobile-apps", index: "04", title: "Mobile application development",
    summary: "Useful mobile experiences for customers and teams.",
    detail: "We build mobile products that connect people to the services and information they need, with considered interfaces and dependable backend integrations.",
    capabilities: ["Android applications", "iOS applications", "Cross-platform apps", "Business applications", "Push notifications", "Secure API integration"],
    image: "/products/mobile-app.jpg", icon: Smartphone,
  },
];

export const metadata = {
  title: "Services",
  description: "AI integration, intelligent agents, business automation, custom web applications, and mobile engineering from WhiteSea Labs.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="hero-surface section-pad-sm">
        <div className="container-shell">
          <p className="eyebrow">What we do</p>
          <h1 className="display-title mt-6 max-w-[1000px] text-[clamp(3.3rem,7vw,6.8rem)]">The right technology.<br/><span className="text-[#376BCE]">For the real problem.</span></h1>
          <div className="mt-8 grid gap-6 md:grid-cols-[1fr_.7fr] md:items-end">
            <p className="body-copy max-w-[560px] text-base md:text-lg">From intelligent automation to custom digital platforms, we engineer practical solutions around your business, your people, and the way work gets done.</p>
            <Link href="/book-a-call" className="btn-primary justify-self-start md:justify-self-end">Talk through an idea <ArrowUpRight size={16}/></Link>
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell">
          <div className="mb-12 max-w-[650px]"><p className="eyebrow">Our capabilities</p><h2 className="display-title mt-5 text-4xl md:text-6xl">Four ways to move your business forward.</h2></div>
          <div className="space-y-6">
            {offerings.map((item) => { const Icon=item.icon; return <article id={item.id} key={item.id} className="scroll-mt-28 grid overflow-hidden rounded-[20px] border border-[#EAEAEA] bg-white md:grid-cols-[.82fr_1.18fr]">
              <div className="relative min-h-[250px] bg-[#F4F4F2] md:min-h-[370px]"><Image src={item.image} alt={item.title} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover"/></div>
              <div className="flex flex-col justify-between p-7 sm:p-10">
                <div><div className="flex items-center justify-between"><span className="number-mark">{item.index}</span><Icon size={21} strokeWidth={1.6} className="text-[#376BCE]"/></div>
                  <h2 className="mt-8 max-w-[560px] font-[var(--font-display)] text-2xl font-semibold tracking-[-.05em] sm:text-3xl">{item.title}</h2>
                  <p className="mt-3 max-w-[550px] text-base font-semibold leading-7 text-[#292929]">{item.summary}</p>
                  <p className="body-copy mt-4 max-w-[570px] text-sm">{item.detail}</p>
                  <div className="mt-6 flex flex-wrap gap-2">{item.capabilities.map((cap)=> <span key={cap} className="rounded-full border border-[#EAEAEA] bg-[#FAFAF8] px-3 py-2 text-[10px] font-medium text-[#555]">{cap}</span>)}</div>
                </div>
                <Link href="/book-a-call" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#2858B5]">Discuss this capability <ArrowUpRight size={16}/></Link>
              </div>
            </article>; })}
          </div>
        </div>
      </section>
      <section className="section-pad-sm bg-[#F4F4F2]">
        <div className="container-shell grid gap-8 md:grid-cols-[.8fr_1.2fr] md:items-center">
          <div><p className="eyebrow">Supporting capabilities</p><h2 className="display-title mt-5 text-4xl md:text-5xl">The systems behind the experience.</h2></div>
          <div><p className="body-copy max-w-[620px] text-base">Strong products need more than a polished interface. We bring together the supporting disciplines needed to make digital solutions reliable and useful.</p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">{[[Database,"Backend and database engineering"],[Cloud,"Cloud infrastructure and deployment"],[Workflow,"API and system integration"],[Code2,"Product design and technical consulting"]].map(([Icon,label])=>{const I=Icon as typeof Database;return <div key={label as string} className="flex items-center gap-3 border-t border-[#DCDCDC] py-4"><I size={18} className="text-[#376BCE]"/><span className="text-sm font-medium">{label as string}</span></div>;})}</div>
          </div>
        </div>
      </section>
      <section className="section-pad"><div className="container-shell rounded-[24px] bg-[#14171C] px-7 py-12 text-white sm:px-12 md:py-16"><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#A8BFE8]">Start with the outcome</p><div className="mt-5 flex flex-col gap-7 md:flex-row md:items-end md:justify-between"><div><h2 className="display-title max-w-[690px] text-3xl md:text-5xl">You don't need the whole brief yet.</h2><p className="mt-4 max-w-[560px] text-sm leading-7 text-white/65">Tell us what feels difficult, what you want to improve, or what you have been imagining. We’ll help you find a sensible next step.</p></div><Link href="/book-a-call" className="btn-secondary shrink-0 border-white/20 bg-white text-[#141414]">Start a conversation <ArrowUpRight size={16}/></Link></div></div></section>
    </>
  );
}
