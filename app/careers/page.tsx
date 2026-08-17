import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import GridBackground from "@/components/visualizations/GridBackground";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Careers",
  description: "Careers at Izentova Solutions — building intelligent, secure and connected technology systems.",
};

const values = [
  {
    title: "Depth over breadth",
    copy: "We'd rather have people who go deep on their discipline than generalists who skim every layer of the stack.",
  },
  {
    title: "Ownership",
    copy: "Engagements are handed to people who see them through, not passed between disconnected teams.",
  },
  {
    title: "Direct communication",
    copy: "Technical disagreement is expected and welcomed — decisions are made on the merits of the argument.",
  },
];

export default function CareersPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border-subtle bg-bg-base pt-40 pb-24 lg:pt-48 lg:pb-32">
        <GridBackground />
        <div className="container-izentova relative">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Careers" }]} />
          <span className="mt-8 block font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
            Careers
          </span>
          <h1 className="text-balance mt-5 max-w-2xl font-display text-[38px] font-medium leading-[1.1] tracking-tight sm:text-[50px] lg:text-[58px]">
            Build the systems that run the next decade.
          </h1>
          <p className="text-balance mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">
            We don&apos;t have open roles listed at the moment. If you work in
            telecommunications, AI, IT infrastructure or cybersecurity and think you&apos;d
            be a strong fit, we&apos;d still like to hear from you.
          </p>
          <div className="mt-9">
            <Button href="/contact" size="lg">
              Get in Touch
            </Button>
          </div>
        </div>
      </section>

      <section className="relative bg-bg-base py-24 lg:py-32">
        <div className="container-izentova">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-muted">
              How we work
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-border-subtle bg-bg-surface-1 p-8">
                  <h2 className="font-display text-lg font-medium tracking-tight">
                    {v.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                    {v.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
