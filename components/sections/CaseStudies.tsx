import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/motion/Reveal";
import { caseStudies } from "@/data/solutions";

export default function CaseStudies() {
  return (
    <section className="relative border-t border-border-subtle bg-bg-base py-28 lg:py-36">
      <div className="container-izentova">
        <Reveal>
          <SectionLabel>07 / Selected Impact</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-balance mt-6 max-w-xl font-display text-[32px] font-medium leading-[1.15] tracking-tight sm:text-[42px] lg:text-[46px]">
            Selected Impact
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {caseStudies.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="group flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-bg-surface-1 p-7 transition-colors hover:border-border-accent">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-cyan">
                    {c.category}
                  </p>
                  <h3 className="mt-4 font-display text-lg font-medium leading-snug tracking-tight">
                    {c.title}
                  </h3>
                </div>
                <p className="mt-8 text-xs italic text-text-faint">{c.summary}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
