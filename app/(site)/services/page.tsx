import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bot, Code2, Layers3, Smartphone, Workflow } from "lucide-react";

const offerings = [
  {
    index: "01",
    title: "Digital products & platforms",
    summary: "Websites, apps and platforms that make the important things feel simple.",
    detail: "From a focused website to a full product experience, we bring structure to the idea, clarity to the interface and care to the details.",
    image: "/products/website-platform.jpg",
    icon: Code2,
  },
  {
    index: "02",
    title: "AI & intelligent workflows",
    summary: "Practical intelligence that helps people spend less time on repetitive work.",
    detail: "We connect tools, information and AI capabilities into useful workflows that fit the way your team already operates.",
    image: "/products/automations-workflow.jpg",
    icon: Bot,
  },
  {
    index: "03",
    title: "Mobile experiences",
    summary: "Clear, intuitive products designed for the way people use their phones.",
    detail: "We shape the complete mobile journey, from interaction and visual language to the systems that make the experience dependable.",
    image: "/products/mobile-app.jpg",
    icon: Smartphone,
  },
  {
    index: "04",
    title: "Business systems & integrations",
    summary: "Connected systems that help information move and work flow.",
    detail: "We build internal tools, dashboards, integrations and cloud foundations around the real shape of your business.",
    image: "/products/cloud-systems.jpg",
    icon: Workflow,
  },
];

export const metadata = {
  title: "What we do",
  description: "Digital products, intelligent workflows, mobile experiences and connected business systems by WhiteSea Labs.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="hero-surface section-pad-sm">
        <div className="container-shell">
          <p className="eyebrow">What we do</p>
          <h1 className="display-title mt-6 max-w-[900px] text-[clamp(3.3rem,7vw,6.8rem)]">
            The right tools.
            <br />
            <span className="text-[var(--green)]">Made with care.</span>
          </h1>
          <div className="mt-8 grid gap-6 md:grid-cols-[1fr_.7fr] md:items-end">
            <p className="body-copy max-w-[520px] text-base md:text-lg">
              We bring product thinking, thoughtful design and engineering together to make technology that earns its place in your day.
            </p>
            <Link href="/book-a-call" className="btn-primary justify-self-start md:justify-self-end">
              Talk through an idea <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <div className="mb-11 flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Our capabilities</p>
              <h2 className="display-title mt-5 text-3xl md:text-5xl">A connected set of skills.</h2>
            </div>
            <p className="hidden max-w-[310px] text-sm leading-7 text-[var(--muted)] md:block">
              One clear outcome, supported by all the right disciplines.
            </p>
          </div>
          <div className="space-y-5">
            {offerings.map((item) => {
              const Icon = item.icon;
              return (
                <article className="grid overflow-hidden rounded-[24px] border border-[var(--line)] bg-white md:grid-cols-[.82fr_1.18fr]" key={item.index}>
                  <div className="relative min-h-[245px] bg-[var(--paper-2)] md:min-h-[330px]">
                    <Image src={item.image} alt={item.title} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
                  </div>
                  <div className="flex flex-col justify-between p-7 sm:p-10">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="number-mark">{item.index}</span>
                        <Icon size={20} strokeWidth={1.6} className="text-[var(--green)]" />
                      </div>
                      <h3 className="mt-8 font-[var(--font-display)] text-2xl font-semibold tracking-[-.045em] sm:text-3xl">{item.title}</h3>
                      <p className="mt-3 max-w-[520px] text-base font-semibold leading-7 text-[var(--ink)]">{item.summary}</p>
                      <p className="body-copy mt-4 max-w-[560px] text-sm">{item.detail}</p>
                    </div>
                    <Link href="/book-a-call" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[var(--green-dark)]">
                      Explore this with us <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad-sm bg-[var(--paper-2)]">
        <div className="container-shell grid gap-8 md:grid-cols-[.8fr_1.2fr] md:items-center">
          <div>
            <p className="eyebrow">Start with the outcome</p>
            <h2 className="display-title mt-5 text-4xl md:text-5xl">You don’t need the whole brief yet.</h2>
          </div>
          <div>
            <p className="body-copy max-w-[620px] text-base">
              A conversation is a good place to start. Tell us what feels difficult, what you would like to improve or what you have been imagining. We’ll help you find a sensible next step.
            </p>
            <Link className="btn-primary mt-7" href="/book-a-call">Let’s talk <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
