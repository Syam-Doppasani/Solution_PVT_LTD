import Link from "next/link";
import { ArrowUpRight, Eye, Handshake, Ruler } from "lucide-react";

const values = [
  {
    icon: Eye,
    title: "We pay attention",
    copy: "We take time to understand the context, notice the small things and keep the experience in view from beginning to end.",
  },
  {
    icon: Ruler,
    title: "We keep things considered",
    copy: "We value clear decisions, appropriate technology and systems that are easy to understand and maintain.",
  },
  {
    icon: Handshake,
    title: "We work openly",
    copy: "We prefer direct conversations, visible progress and thoughtful collaboration over process for process’s sake.",
  },
];

export const metadata = {
  title: "Our approach",
  description: "A practical, thoughtful way to shape and build digital products with WhiteSea Labs.",
};

export default function WhyUsPage() {
  return (
    <>
      <section className="hero-surface section-pad-sm">
        <div className="container-shell">
          <p className="eyebrow">Our approach</p>
          <h1 className="display-title mt-6 max-w-[960px] text-[clamp(3.3rem,7vw,6.8rem)]">
            Less theatre.
            <br />
            <span className="text-[var(--green)]">More craft.</span>
          </h1>
          <p className="body-copy mt-8 max-w-[570px] text-base md:text-lg">
            We keep the work grounded: understand what matters, make the experience clear and build with care.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <div className="grid gap-4 md:grid-cols-3">
            {values.map((item, index) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="soft-panel p-7 sm:p-9">
                  <span className="number-mark">0{index + 1}</span>
                  <Icon className="mt-9 text-[var(--green)]" size={25} strokeWidth={1.6} />
                  <h2 className="mt-6 font-[var(--font-display)] text-2xl font-semibold tracking-[-.04em]">{item.title}</h2>
                  <p className="body-copy mt-4 text-sm">{item.copy}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad-sm bg-[var(--paper-2)]">
        <div className="container-shell">
          <p className="eyebrow">A simple rhythm</p>
          <h2 className="display-title mt-5 max-w-[700px] text-4xl md:text-5xl">A clear path from first thought to finished work.</h2>
          <div className="mt-12 grid gap-0 md:grid-cols-3">
            {[
              ["01", "Listen", "We start with the purpose, the people and the friction you want to remove."],
              ["02", "Shape", "We bring structure to the idea and work through the right experience and technical approach."],
              ["03", "Make", "We build, refine and hand over work that is ready to be used and improved."],
            ].map(([number, title, copy]) => (
              <div className="border-t border-[var(--line-strong)] py-7 md:mr-7" key={number}>
                <span className="text-xs font-bold tracking-[.15em] text-[var(--green)]">{number}</span>
                <h3 className="mt-6 font-[var(--font-display)] text-2xl font-semibold tracking-[-.04em]">{title}</h3>
                <p className="body-copy mt-3 max-w-[330px] text-sm">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-shell">
          <div className="rounded-[26px] bg-[#20372a] px-8 py-12 text-white sm:px-12 md:py-16">
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#bfd0c0]">When you’re ready</p>
            <div className="mt-5 flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
              <h2 className="display-title max-w-[620px] text-3xl md:text-5xl">Bring the problem. We’ll bring a point of view.</h2>
              <Link href="/book-a-call" className="btn-secondary shrink-0 border-white/25 bg-white text-[var(--ink)]">Start a conversation <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
