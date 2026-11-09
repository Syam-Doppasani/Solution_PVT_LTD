import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import Bookademo4 from "@/components/ui/book-a-demo-1";

export const metadata: Metadata = {
  title: "Start a conversation",
  description: "Tell WhiteSea Labs about the idea, product or workflow you want to move forward.",
  alternates: { canonical: "/book-a-call" },
};

export default function BookACallPage() {
  return (
    <section className="hero-surface section-pad-sm">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow">Start a conversation</p>
            <h1 className="display-title mt-6 text-[clamp(3.2rem,6.2vw,5.8rem)]">
              What are you
              <br />
              <span className="text-[var(--green)]">thinking about?</span>
            </h1>
            <p className="body-copy mt-7 max-w-[440px] text-base">
              A rough idea is enough to begin. Tell us a little about what you’re trying to solve and we’ll take it from there.
            </p>
            <a className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--green-dark)]" href="mailto:contact@whitesealabs.com">
              <Mail size={16} /> contact@whitesealabs.com <ArrowUpRight size={15} />
            </a>
            <div className="mt-12 border-t border-[var(--line-strong)] pt-6">
              <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[var(--muted)]">A good first step</p>
              <p className="mt-3 max-w-[370px] text-sm leading-7 text-[var(--ink)]">
                Share the outcome you have in mind, what feels difficult today and what a better version could look like.
              </p>
            </div>
          </div>
          <Bookademo4 />
        </div>
      </div>
    </section>
  );
}
