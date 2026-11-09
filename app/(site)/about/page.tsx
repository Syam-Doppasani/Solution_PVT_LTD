import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, HeartHandshake, Layers3 } from "lucide-react";

export const metadata = {
  title: "The studio",
  description: "Meet WhiteSea Labs, an independent digital engineering studio focused on clarity, craft and useful technology.",
};

const principles = [
  {
    icon: Compass,
    title: "Start with understanding",
    copy: "Good work begins by listening to the people who will use it and understanding the problem behind the request.",
  },
  {
    icon: Layers3,
    title: "Make every detail count",
    copy: "A calm interface, a clear flow and a dependable system all come from the same thoughtful decisions.",
  },
  {
    icon: HeartHandshake,
    title: "Build with people",
    copy: "We believe collaboration should feel open, practical and respectful of the people doing the work.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="hero-surface section-pad-sm">
        <div className="container-shell">
          <p className="eyebrow">The studio</p>
          <h1 className="display-title mt-6 max-w-[1050px] text-[clamp(3.3rem,7vw,6.8rem)]">
            Technology is
            <br />
            <span className="text-[var(--green)]">a human thing.</span>
          </h1>
          <p className="body-copy mt-8 max-w-[590px] text-base md:text-lg">
            WhiteSea Labs is an independent digital engineering studio. We bring people, design and technology together to make useful things for the real world.
          </p>
        </div>
      </section>

      <section className="section-pad-sm">
        <div className="container-shell grid gap-5 md:grid-cols-[1.05fr_.95fr]">
          <div className="relative min-h-[360px] overflow-hidden rounded-[24px] sm:min-h-[520px]">
            <Image src="/about-studio.jpg" alt="WhiteSea Labs studio environment" fill sizes="(max-width: 768px) 100vw, 52vw" className="object-cover" />
          </div>
          <div className="relative min-h-[360px] overflow-hidden rounded-[24px] sm:min-h-[520px]">
            <Image src="/about-team.jpg" alt="WhiteSea Labs team at work" fill sizes="(max-width: 768px) 100vw, 48vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section-pad-sm bg-[var(--paper-2)]">
        <div className="container-shell grid gap-9 md:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow">What guides us</p>
            <h2 className="display-title mt-5 text-4xl md:text-5xl">Clarity over complexity.</h2>
          </div>
          <div>
            <p className="body-copy text-base">
              We are drawn to the space where good design meets useful engineering. The work should be thoughtful without feeling precious, capable without feeling complicated and distinctive without getting in the way.
            </p>
            <p className="body-copy mt-5 text-base">
              That means asking better questions, making fewer assumptions and caring about the entire experience — not just the part that looks good in a presentation.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <p className="eyebrow">Our principles</p>
          <h2 className="display-title mt-5 max-w-[720px] text-4xl md:text-6xl">A little more thought in every step.</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {principles.map((item, index) => {
              const Icon = item.icon;
              return (
                <article className="soft-panel p-7 sm:p-8" key={item.title}>
                  <span className="number-mark">0{index + 1}</span>
                  <Icon size={23} strokeWidth={1.6} className="mt-9 text-[var(--green)]" />
                  <h3 className="mt-5 font-[var(--font-display)] text-xl font-semibold tracking-[-.04em]">{item.title}</h3>
                  <p className="body-copy mt-3 text-sm">{item.copy}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-shell flex flex-col gap-6 rounded-[26px] bg-[#20372a] p-8 text-white sm:p-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#bfd0c0]">Good work starts with a conversation</p>
            <h2 className="display-title mt-5 max-w-[650px] text-3xl md:text-5xl">Tell us what you’re trying to make possible.</h2>
          </div>
          <Link href="/book-a-call" className="btn-secondary shrink-0 border-white/25 bg-white text-[var(--ink)]">Get in touch <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
