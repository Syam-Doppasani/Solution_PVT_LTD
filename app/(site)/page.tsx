import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Code2,
  Layers3,
  Smartphone,
  Workflow,
} from "lucide-react";

const capabilities = [
  {
    number: "01",
    title: "Digital products",
    copy: "Websites, platforms and applications that feel effortless to use and clear to understand.",
    image: "/products/website-platform.jpg",
    alt: "Digital product interface",
    tone: "bg-[#e9efeb]",
  },
  {
    number: "02",
    title: "AI & automation",
    copy: "Useful intelligence and connected workflows that give people more time for meaningful work.",
    image: "/products/automations-workflow.jpg",
    alt: "Automation workflow visual",
    tone: "bg-[#edf0e8]",
  },
  {
    number: "03",
    title: "Mobile experiences",
    copy: "Considered mobile experiences for the moments when your product needs to be close at hand.",
    image: "/products/mobile-app.jpg",
    alt: "Mobile application visual",
    tone: "bg-[#eaf0f2]",
  },
  {
    number: "04",
    title: "Business systems",
    copy: "Connected tools, cloud foundations and software shaped around how your business really works.",
    image: "/products/cloud-systems.jpg",
    alt: "Cloud systems visual",
    tone: "bg-[#efeee8]",
  },
];

const work = [
  {
    title: "WhiteSea Labs",
    type: "Digital experience",
    image: "/works/whitesealabs-platform.webp",
    alt: "WhiteSea Labs digital experience",
  },
  {
    title: "Fixyt",
    type: "Browser tools & workspace",
    image: "/works/fixyt-workspace-canvas.webp",
    alt: "Fixyt workspace canvas",
  },
  {
    title: "MyTeGen",
    type: "Product platform",
    image: "/works/mytegen-platform.webp",
    alt: "MyTeGen product platform",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero-surface pb-16 pt-16 md:pb-24 md:pt-24">
        <div className="container-shell">
          <div className="fade-up max-w-[920px]">
            <p className="eyebrow">Independent digital engineering studio</p>
            <h1 className="display-title text-balance mt-7 max-w-[920px] text-[clamp(3.8rem,8.5vw,8.2rem)]">
              Make room for
              <br />
              <span className="text-[var(--green)]">better work.</span>
            </h1>
            <div className="mt-8 flex flex-col gap-7 md:mt-10 md:flex-row md:items-end md:justify-between">
              <p className="body-copy max-w-[490px] text-base md:text-lg">
                We turn ambitious ideas into clear, useful digital products — from the first sketch to the final detail.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/book-a-call" className="btn-primary">
                  Start a conversation <ArrowUpRight size={16} />
                </Link>
                <Link href="/our-work" className="btn-secondary">
                  Explore selected work <ArrowDownRight size={16} />
                </Link>
              </div>
            </div>
          </div>

          <div className="hero-visual mt-14 aspect-[1.15/1] sm:mt-16 sm:aspect-[1.8/1] lg:aspect-[2.1/1]">
            <Image
              src="/work-stage-robot-v2.png"
              alt="A sculptural robotic hand exploring the relationship between people and technology"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 1240px"
              className="object-cover object-center"
            />
            <div className="hero-float orbit-dot hidden items-center gap-3 sm:flex">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--green-pale)] text-[var(--green)]">
                <Workflow size={16} />
              </span>
              <span>
                <span className="block text-[10px] font-bold uppercase tracking-[.12em] text-[var(--muted)]">Our focus</span>
                <span className="mt-0.5 block text-xs font-semibold text-[var(--ink)]">Make technology useful</span>
              </span>
            </div>
            <div className="hero-caption max-w-[560px]">
              <p className="text-[10px] font-bold uppercase tracking-[.19em] text-white/70">Clarity, translated into craft</p>
              <p className="mt-3 font-[var(--font-display)] text-2xl font-semibold leading-tight tracking-[-.04em] sm:text-4xl">
                Thoughtful by design.
                <br />
                Useful by nature.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-white/65 py-6">
        <div className="container-shell flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-[10px] font-bold uppercase tracking-[.16em] text-[#77827a] sm:text-[11px]">
          <span>Digital products</span>
          <span>Thoughtful design</span>
          <span>Intelligent systems</span>
          <span>Precise engineering</span>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr] md:items-end">
            <div>
              <p className="eyebrow">What we make</p>
              <h2 className="display-title mt-5 max-w-[510px] text-4xl md:text-6xl">
                Good ideas deserve good execution.
              </h2>
            </div>
            <div className="md:justify-self-end">
              <p className="body-copy max-w-[480px] text-sm md:text-base">
                The right solution is rarely just a screen or a line of code. It is the experience, the system behind it and the care that connects the two.
              </p>
              <Link href="/services" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[var(--green-dark)]">
                See what we do <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {capabilities.map((item) => (
              <article className="service-card" key={item.number}>
                <div className={"relative h-[188px] overflow-hidden " + item.tone}>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 300px"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <span className="number-mark">{item.number}</span>
                    {item.number === "01" && <Code2 className="text-[var(--green)]" size={19} />}
                    {item.number === "02" && <Bot className="text-[var(--green)]" size={19} />}
                    {item.number === "03" && <Smartphone className="text-[var(--green)]" size={19} />}
                    {item.number === "04" && <Layers3 className="text-[var(--green)]" size={19} />}
                  </div>
                  <h3 className="mt-6 font-[var(--font-display)] text-xl font-semibold tracking-[-.035em]">{item.title}</h3>
                  <p className="body-copy mt-3 text-sm">{item.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad-sm bg-[var(--paper-2)]">
        <div className="container-shell grid gap-9 md:grid-cols-[1fr_1fr] md:items-center">
          <div className="relative min-h-[340px] overflow-hidden rounded-[24px] sm:min-h-[480px]">
            <Image
              src="/about-studio.jpg"
              alt="A glimpse into the WhiteSea Labs studio"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="md:pl-8 lg:pl-14">
            <p className="eyebrow">A considered way of working</p>
            <h2 className="display-title mt-5 text-4xl md:text-6xl">Less noise. More intention.</h2>
            <p className="body-copy mt-6 max-w-[500px] text-sm md:text-base">
              We believe the best digital work comes from listening carefully, making thoughtful choices and sweating the details that people actually notice.
            </p>
            <div className="mt-8 space-y-4">
              {[
                "Understand the people and the problem.",
                "Design a clear path from idea to experience.",
                "Build carefully, then keep making it better.",
              ].map((line, index) => (
                <div className="flex items-center gap-3 border-b border-[var(--line-strong)] pb-4" key={line}>
                  <span className="text-[10px] font-bold tracking-[.12em] text-[var(--green)]">0{index + 1}</span>
                  <span className="text-sm font-semibold text-[var(--ink)]">{line}</span>
                </div>
              ))}
            </div>
            <Link href="/about" className="btn-secondary mt-8">
              Meet the studio <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 className="display-title mt-5 text-4xl md:text-6xl">A little of what we make.</h2>
            </div>
            <Link href="/our-work" className="btn-secondary self-start md:self-auto">
              View all work <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {work.map((item, index) => (
              <Link className="work-card group" href="/our-work" key={item.title}>
                <div className="work-image-wrap">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between p-5 sm:p-6">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[var(--green)]">0{index + 1} / {item.type}</p>
                    <h3 className="mt-2 font-[var(--font-display)] text-xl font-semibold tracking-[-.04em]">{item.title}</h3>
                  </div>
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-[var(--line)] transition group-hover:border-[var(--green)] group-hover:bg-[var(--green-pale)]">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-shell">
          <div className="relative overflow-hidden rounded-[28px] bg-[#20372a] px-7 py-14 text-white sm:px-12 md:py-20">
            <div className="pointer-events-none absolute -right-20 -top-28 h-[420px] w-[420px] rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-5 -top-12 h-[290px] w-[290px] rounded-full border border-white/10" />
            <div className="relative max-w-[700px]">
              <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#bfd0c0]">The next good thing starts somewhere</p>
              <h2 className="display-title mt-5 text-4xl text-balance sm:text-5xl md:text-7xl">
                Let’s make something that matters.
              </h2>
              <p className="mt-6 max-w-[480px] text-sm leading-7 text-white/70 md:text-base">
                Bring us a question, a rough idea or a challenge you have been thinking about. We’ll take it from there, together.
              </p>
              <Link href="/book-a-call" className="mt-8 inline-flex min-h-[50px] items-center gap-3 rounded-full bg-white px-6 text-sm font-bold text-[#20372a] transition hover:-translate-y-0.5 hover:bg-[#edf3eb]">
                Start a conversation <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
