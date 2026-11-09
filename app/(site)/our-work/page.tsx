import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    name: "WhiteSea Labs",
    type: "Studio / Digital experience",
    image: "/works/whitesealabs-platform.webp",
    alt: "WhiteSea Labs website and digital experience",
    note: "A clearer expression of what we do and how we think.",
  },
  {
    name: "Fixyt",
    type: "Product / Browser workspace",
    image: "/works/fixyt-workspace-canvas.webp",
    alt: "Fixyt workspace canvas product interface",
    note: "A focused workspace built around useful browser tools.",
  },
  {
    name: "MyTeGen",
    type: "Product / Platform",
    image: "/works/mytegen-platform.webp",
    alt: "MyTeGen product platform interface",
    note: "A digital platform shaped around a specific product idea.",
  },
];

export const metadata = {
  title: "Selected work",
  description: "A small collection of digital products and experiences from WhiteSea Labs.",
};

export default function OurWorkPage() {
  return (
    <>
      <section className="hero-surface section-pad-sm">
        <div className="container-shell">
          <p className="eyebrow">Selected work</p>
          <h1 className="display-title mt-6 max-w-[1000px] text-[clamp(3.3rem,7vw,6.8rem)]">
            Ideas, made
            <br />
            <span className="text-[var(--green)]">tangible.</span>
          </h1>
          <p className="body-copy mt-8 max-w-[560px] text-base md:text-lg">
            A few things we’ve been shaping. Different challenges, different forms — connected by the same care for the details.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project, index) => (
              <article className={"work-card " + (index === 0 ? "lg:col-span-2" : "")} key={project.name}>
                <div className={"work-image-wrap " + (index === 0 ? "aspect-[1.85] sm:aspect-[2.1]" : "")}>
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes={index === 0 ? "100vw" : "(max-width: 1024px) 100vw, 50vw"}
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[var(--green)]">{project.type}</p>
                    <h2 className="mt-2 font-[var(--font-display)] text-2xl font-semibold tracking-[-.045em] sm:text-3xl">{project.name}</h2>
                    <p className="body-copy mt-2 max-w-[470px] text-sm">{project.note}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
                    View project <ArrowUpRight size={16} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-shell rounded-[26px] bg-[var(--green-pale)] px-7 py-12 sm:px-12 md:py-16">
          <p className="eyebrow">Have something in mind?</p>
          <div className="mt-5 flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <h2 className="display-title max-w-[650px] text-3xl md:text-5xl">The next case study could start with your idea.</h2>
            <Link href="/book-a-call" className="btn-primary shrink-0">Start a conversation <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
