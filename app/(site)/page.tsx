import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bot, Code2, Smartphone, Workflow, Database, Sparkles } from "lucide-react";
import HeroVisual from "@/components/HeroVisual";

const services = [
  { number: "01", title: "AI integration", summary: "Make artificial intelligence a practical part of your business.", tags: "LLMs · RAG · AI assistants · Document intelligence", icon: Bot, href: "/services#ai-integration" },
  { number: "02", title: "AI agents & automation", summary: "Connect tools, automate workflows, and give your team time back.", tags: "AI agents · Workflow automation · API integrations", icon: Workflow, href: "/services#automation" },
  { number: "03", title: "Web application engineering", summary: "Purpose-built platforms, portals, dashboards, and business systems.", tags: "SaaS · Dashboards · Portals · Custom software", icon: Code2, href: "/services#web-engineering" },
  { number: "04", title: "Mobile application development", summary: "Useful mobile experiences for customers and teams.", tags: "Android · iOS · Cross-platform · Integrations", icon: Smartphone, href: "/services#mobile-apps" },
];

const projects = [
  { name: "Fixyt", category: "Browser productivity · Digital workspace", description: "A spatial workspace that helps people organize browser tabs, ideas, and project context in one visual canvas.", image: "/works/fixyt-workspace-canvas.webp", alt: "Fixyt spatial browser workspace interface", href: "https://fixyt.in", label: "Explore Fixyt" },
  { name: "MyTeGen", category: "Education technology · Engineering", description: "A technology and learning ecosystem bringing together technical training, institutional initiatives, and engineering innovation.", image: "/works/mytegen-platform.webp", alt: "MyTeGen website and platform preview", href: "https://mytegen.com", label: "Explore MyTeGen" },
];

const principles = [
  ["01", "Understand first", "We learn how your business works, where friction exists, and what a better outcome looks like."],
  ["02", "Choose with intention", "We define the right scope, experience, architecture, and technology before building."],
  ["03", "Engineer carefully", "We build, integrate, test, and refine with usability, security, and maintainability in mind."],
  ["04", "Keep improving", "We support the launch and help the solution evolve as your business changes."],
];

export default function HomePage() {
  return (
    <>
      <section className="hero-surface pb-20 pt-16 md:pb-28 md:pt-24">
        <div className="container-shell">
          <div className="grid items-center gap-12 lg:grid-cols-[.95fr_1.05fr]">
            <div className="fade-up">
              <p className="eyebrow">Digital engineering studio</p>
              <h1 className="display-title text-balance mt-7 max-w-[720px] text-[clamp(3.5rem,7.1vw,6.9rem)]">
                Technology that moves your business <span className="text-[#376BCE]">forward.</span>
              </h1>
              <p className="body-copy mt-8 max-w-[510px] text-base md:text-lg">
                We engineer intelligent software, AI-powered experiences, and business automation that help ambitious companies operate better and grow with confidence.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/book-a-call" className="btn-primary">Let’s talk about your project <ArrowUpRight size={16} /></Link>
                <Link href="/our-work" className="btn-secondary">Explore our work <ArrowRight size={16} /></Link>
              </div>
              <p className="mt-8 text-[10px] font-semibold uppercase tracking-[.15em] text-[#858585]">AI integration <span className="mx-2 text-[#C7C7C7]">/</span> Software engineering <span className="mx-2 text-[#C7C7C7]">/</span> Automation</p>
            </div>
            <div className="fade-up" style={{ animationDelay: "100ms" }}>
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#EAEAEA] bg-white py-5">
        <div className="container-shell flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-[10px] font-bold uppercase tracking-[.15em] text-[#777] sm:text-[11px]">
          <span>Business-first thinking</span><span>Practical AI</span><span>Thoughtful design</span><span>Precise engineering</span>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell grid gap-9 md:grid-cols-[.85fr_1.15fr] md:items-end">
          <div><p className="eyebrow">The way we think</p><h2 className="display-title mt-5 max-w-[570px] text-4xl md:text-6xl">Technology is only valuable when it solves the right problem.</h2></div>
          <p className="body-copy max-w-[570px] text-base md:justify-self-end">Every business has its own challenges. We start by understanding those challenges, then bring together product thinking, design, software engineering, and intelligent systems to build a solution that earns its place.</p>
        </div>
        <div className="container-shell mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map(([n,title,copy]) => <article key={n} className="border-t border-[#E3E3E3] pt-5"><span className="section-kicker">{n}</span><h3 className="mt-5 font-[var(--font-display)] text-xl font-semibold tracking-[-.04em]">{title}</h3><p className="body-copy mt-3 text-sm">{copy}</p></article>)}
        </div>
      </section>

      <section className="section-pad bg-[#F4F4F2]">
        <div className="container-shell">
          <div className="grid gap-8 md:grid-cols-[.9fr_1.1fr] md:items-end">
            <div><p className="eyebrow">What we do</p><h2 className="display-title mt-5 max-w-[540px] text-4xl md:text-6xl">The engineering behind better business.</h2></div>
            <div className="md:justify-self-end"><p className="body-copy max-w-[470px] text-sm md:text-base">From intelligent automation to custom digital platforms, we build technology around real business needs.</p><Link href="/services" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#2858B5]">Explore all services <ArrowUpRight size={16}/></Link></div>
          </div>
          <div className="mt-12">
            {services.map((item) => { const Icon = item.icon; return <Link href={item.href} key={item.number} className="service-row group">
              <span className="number-mark">{item.number}</span>
              <div><div className="flex items-center gap-3"><Icon size={19} strokeWidth={1.6} className="text-[#376BCE]"/><h3 className="font-[var(--font-display)] text-[22px] font-semibold tracking-[-.045em] md:text-[26px]">{item.title}</h3></div><p className="body-copy mt-2 text-sm md:hidden">{item.summary}</p></div>
              <div className="service-summary"><p className="body-copy text-sm">{item.summary}</p><p className="mt-3 text-[10px] font-semibold uppercase tracking-[.1em] text-[#8A8A8A]">{item.tags}</p></div>
              <ArrowUpRight className="service-arrow text-[#777] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#376BCE]" size={20}/>
            </Link>; })}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div><p className="eyebrow">Intelligent automation</p><h2 className="display-title mt-5 text-4xl md:text-6xl">Turn everyday operations into intelligent workflows.</h2><p className="body-copy mt-6 max-w-[480px] text-base">We connect the tools and processes your business relies on. From incoming inquiries to internal operations, automation can make work flow with less friction.</p><Link href="/services#automation" className="btn-primary mt-8">Explore automation solutions <ArrowUpRight size={16}/></Link></div>
          <div className="workflow-panel p-6 sm:p-9">
            <div className="flex items-center justify-between border-b border-white/10 pb-5"><div><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#A9B9D4]">Workflow concept</p><h3 className="mt-2 text-lg font-semibold tracking-[-.03em]">From inquiry to follow-up</h3></div><span className="rounded-full border border-[#6D94D7]/40 bg-[#376BCE]/15 px-3 py-1 text-[10px] font-semibold text-[#BBD0F5]">Connected</span></div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[["01","Customer inquiry","New request received"],["02","AI classification","Intent and priority"],["03","CRM update","Record and assign"],["04","Team notification","Notify the right person"],["05","Follow-up","Prepare next action"],["06","Human review","Approve when needed"]].map(([n,t,d],i)=><div key={n} className={"workflow-node "+(i===1||i===4?"active":"")}><div className="flex items-center justify-between"><span className="text-[9px] font-bold tracking-[.12em] text-[#8EA8D4]">{n}</span><span className="h-1.5 w-1.5 rounded-full bg-[#719DEB]"/></div><p className="mt-3 text-sm font-semibold">{t}</p><p className="mt-1 text-[10px] text-white/50">{d}</p></div>)}
            </div>
            <p className="mt-6 text-[10px] leading-5 text-white/40">Illustrative workflow. Actual steps and integrations are defined around each business requirement.</p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#F4F4F2]">
        <div className="container-shell">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"><div><p className="eyebrow">Selected work</p><h2 className="display-title mt-5 text-4xl md:text-6xl">Real products. Real-world ideas.</h2><p className="body-copy mt-5 max-w-[520px] text-sm md:text-base">A focused selection of products and digital experiences associated with WhiteSea Labs.</p></div><Link href="/our-work" className="btn-secondary self-start">Explore selected work <ArrowUpRight size={16}/></Link></div>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {projects.map((project,index)=><article className="work-card" key={project.name}>
              <a href={project.href} target="_blank" rel="noreferrer" className="block"><div className="work-image-wrap aspect-[1.55]"><Image src={project.image} alt={project.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover"/></div></a>
              <div className="p-6 sm:p-8"><p className="section-kicker">0{index+1} / {project.category}</p><h3 className="mt-3 font-[var(--font-display)] text-2xl font-semibold tracking-[-.045em]">{project.name}</h3><p className="body-copy mt-3 max-w-[540px] text-sm">{project.description}</p><a href={project.href} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#141414]">{project.label} <ArrowUpRight size={16}/></a></div>
            </article>)}
          </div>
          <p className="mt-6 text-[11px] leading-5 text-[#858585]">Project descriptions reflect publicly presented products and initiatives. Specific WhiteSea Labs delivery scope should be confirmed before making detailed attribution claims.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr]"><div><p className="eyebrow">Our approach</p><h2 className="display-title mt-5 text-4xl md:text-6xl">Good engineering starts with understanding.</h2></div><p className="body-copy max-w-[540px] text-base md:justify-self-end">A clear process helps turn a broad idea into a useful, dependable solution. We keep decisions visible and work closely with the people who know the business best.</p></div>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{principles.map(([n,title,copy])=><div key={n} className="border-t border-[#E5E5E5] pt-5"><span className="section-kicker">{n}</span><h3 className="mt-5 font-[var(--font-display)] text-xl font-semibold">{title}</h3><p className="body-copy mt-3 text-sm">{copy}</p></div>)}</div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-shell"><div className="relative overflow-hidden rounded-[26px] bg-[#14171C] px-7 py-14 text-white sm:px-12 md:py-20">
          <div className="pointer-events-none absolute -right-24 -top-40 h-[520px] w-[520px] rounded-full border border-white/10"/><div className="pointer-events-none absolute -right-2 -top-20 h-[360px] w-[360px] rounded-full border border-white/10"/>
          <div className="relative max-w-[760px]"><p className="text-[10px] font-bold uppercase tracking-[.17em] text-[#A8BFE8]">Let's build together</p><h2 className="display-title mt-5 text-balance text-4xl sm:text-5xl md:text-7xl">Have a challenge worth solving?</h2><p className="mt-6 max-w-[520px] text-sm leading-7 text-white/65 md:text-base">Tell us what you’re building, improving, or trying to automate. Let’s explore a practical way forward.</p><Link href="/book-a-call" className="mt-8 inline-flex min-h-[50px] items-center gap-3 rounded-full bg-white px-6 text-sm font-semibold text-[#141414] transition hover:-translate-y-0.5 hover:bg-[#EDF3FF]">Start a project <ArrowRight size={16}/></Link></div>
        </div></div>
      </section>
    </>
  );
}
