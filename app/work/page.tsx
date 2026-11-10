import Image from "next/image";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
export const metadata={title:"Selected work",description:"Explore Fixyt and MyTeGen, selected digital products and technology experiences."};
const projects=[
 {name:"Fixyt",type:"Browser productivity · Digital workspace",description:"A spatial workspace that helps people organize browser tabs, ideas, and project context in one visual canvas.",url:"https://fixyt.in",image:"/works/fixyt-workspace-canvas.webp",alt:"Fixyt workspace interface",action:"Explore Fixyt"},
 {name:"MyTeGen",type:"Education technology · Engineering",description:"A technology and learning ecosystem bringing together technical training, institutional initiatives, and engineering innovation.",url:"https://mytegen.com",image:"/works/mytegen-platform.webp",alt:"MyTeGen platform preview",action:"Explore MyTeGen"}
];
export default function WorkPage(){
 return <>
 <section className="hero"><div className="container"><p className="kicker">Selected work</p><h1 className="display mt-8 max-w-[1080px] text-[clamp(56px,8vw,112px)]">Ideas made <span className="serif text-[#376BCE]">tangible.</span></h1><p className="copy mt-8 max-w-[600px] text-base">A focused selection of products and digital experiences. Different challenges, audiences, and opportunities to make technology useful.</p></div></section>
 <section className="section bg-white"><div className="container grid gap-8 lg:grid-cols-2">{projects.map((project,i)=><article key={project.name} className="project-card"><a href={project.url} target="_blank" rel="noreferrer" className="project-image block"><Image src={project.image} alt={project.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover"/></a><div className="p-7 sm:p-9"><p className="project-meta">0{i+1} / {project.type}</p><h2 className="mt-4 text-3xl font-medium tracking-[-.06em]">{project.name}</h2><p className="copy mt-4 max-w-[520px] text-sm">{project.description}</p><a href={project.url} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 text-xs font-bold">{project.action} <ArrowUpRight size={15}/></a></div></article>)}</div><div className="container mt-10"><p className="max-w-[760px] text-[10px] leading-6 text-[#92969a]">Portfolio descriptions reflect publicly presented products and initiatives. Specific WhiteSea Labs delivery responsibilities, ownership, and outcomes should be attributed only where confirmed.</p></div></section>
 <section className="section-tight"><div className="container"><div className="cta-panel px-7 py-12 sm:px-12 md:py-16"><p className="kicker">Your idea could be next</p><h2 className="display relative z-10 mt-6 max-w-[700px] text-4xl md:text-6xl">Have something worth making?</h2><Link href="/contact" className="button button-dark relative z-10 mt-8">Tell us about it <ArrowUpRight size={15}/></Link></div></div></section>
 </>;
}
