import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import GridBackground from "@/components/visualizations/GridBackground";
import Reveal from "@/components/motion/Reveal";
import CTASection from "@/components/sections/CTASection";
import { caseStudies } from "@/data/solutions";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Selected impact from Izentova Solutions across AI, telecommunications and cybersecurity engagements.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border-subtle bg-bg-base pt-40 pb-24 lg:pt-48 lg:pb-32">
        <GridBackground />
        <div className="container-izentova relative">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Case Studies" }]} />
          <span className="mt-8 block font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
            Selected Impact
          </span>
          <h1 className="text-balance mt-5 max-w-2xl font-display text-[38px] font-medium leading-[1.1] tracking-tight sm:text-[50px] lg:text-[58px]">
            Work engineered across the technology stack.
          </h1>
          <p className="text-balance mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">
            Detailed case studies are shared directly with prospective clients under
            the appropriate confidentiality terms. The categories below reflect the
            kind of engagements we take on.
          </p>
        </div>
      </section>

      <section className="relative bg-bg-base py-24 lg:py-32">
        <div className="container-izentova">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {caseStudies.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-bg-surface-1 p-7">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-cyan">
                      {c.category}
                    </p>
                    <h2 className="mt-4 font-display text-lg font-medium leading-snug tracking-tight">
                      {c.title}
                    </h2>
                  </div>
                  <p className="mt-8 text-xs italic text-text-faint">{c.summary}</p>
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
