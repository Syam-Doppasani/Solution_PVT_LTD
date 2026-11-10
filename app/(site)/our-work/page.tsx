import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    name: "Fixyt",
    type: "Browser productivity / Digital workspace",
    image: "/works/fixyt-workspace-canvas.webp",
    alt: "Fixyt spatial browser workspace interface",
    note: "A spatial workspace that helps people organize browser tabs, ideas, and project context in one visual canvas.",
    href: "https://fixyt.in",
    action: "Explore Fixyt",
  },
  {
    name: "MyTeGen",
    type: "Education technology / Engineering",
    image: "/works/mytegen-platform.webp",
    alt: "MyTeGen website and platform",
    note: "A technology and learning ecosystem bringing together technical training, institutional initiatives, and engineering innovation.",
    href: "https://mytegen.com",
    action: "Explore MyTeGen",
  },
];

export const metadata = {
  title: "Selected work",
  description: "Explore Fixyt and MyTeGen, selected digital products and technology experiences associated with WhiteSea Labs.",
};

export default function OurWorkPage() {
  return (
    <>
      <section className="hero-surface section-pad-sm">
        <div className="container-shell">
          <p className="eyebrow">Selected work</p>
          <h1 className="display-title mt-6 max-w-[1000px] text-[clamp(3.3rem,7vw,6.8rem)]">Real products.<br/><span className="text-[#376BCE]">Thoughtful engineering.</span></h1>
          <p className="body-copy mt-8 max-w-[600px] text-base md:text-lg">A focused selection of products and digital experiences. Each one starts with a distinct problem, audience, and purpose.</p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell grid gap-7 lg:grid-cols-2">
          {projects.map((project,index)=><article className="work-card" key={project.name}>
            <a href={project.href} target="_blank" rel="noreferrer" className="block"><div className="work-image-wrap aspect-[1.45]"><Image src={project.image} alt={project.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover"/></div></a>
            <div className="p-6 sm:p-8"><p className="section-kicker">0{index+1} / {project.type}</p><h2 className="mt-3 font-[var(--font-display)] text-3xl font-semibold tracking-[-.05em]">{project.name}</h2><p className="body-copy mt-3 max-w-[520px] text-sm">{project.note}</p><a href={project.href} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">{project.action} <ArrowUpRight size={16}/></a></div>
          </article>)}
        </div>
        <div className="container-shell mt-16 rounded-[22px] bg-[#F4F4F2] px-7 py-12 sm:px-12 md:py-16"><p className="eyebrow">Have something in mind?</p><div className="mt-5 flex flex-col gap-7 md:flex-row md:items-end md:justify-between"><h2 className="display-title max-w-[650px] text-3xl md:text-5xl">The next meaningful product could start with your idea.</h2><Link href="/book-a-call" className="btn-primary shrink-0">Start a conversation <ArrowUpRight size={16}/></Link></div></div>
      </section>
      <section className="container-shell pb-16"><p className="max-w-3xl text-[11px] leading-6 text-[#858585]">Portfolio descriptions reflect publicly presented products and initiatives. Detailed delivery responsibilities, ownership, and project outcomes should be stated only where confirmed.</p></section>
    </>
  );
}
