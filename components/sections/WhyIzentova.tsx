import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/motion/Reveal";
import { differentiators } from "@/data/solutions";

export default function WhyIzentova() {
  return (
    <section className="relative border-t border-border-subtle bg-bg-surface-1 py-28 lg:py-36">
      <div className="container-izentova">
        <Reveal>
          <SectionLabel>04 / Why Izentova</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-balance mt-6 max-w-xl font-display text-[32px] font-medium leading-[1.15] tracking-tight sm:text-[42px] lg:text-[46px]">
            Complex technology.
            <br />
            Made strategically simple.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border-subtle bg-border-subtle md:grid-cols-2">
          {differentiators.map((d, i) => (
            <Reveal key={d.index} delay={i * 0.08}>
              <div className="group relative h-full bg-bg-surface-2 p-8 transition-colors duration-300 hover:bg-bg-surface-3 lg:p-10">
                <div
                  aria-hidden="true"
                  className="absolute right-8 top-8 font-mono text-4xl text-white/[0.05] transition-colors duration-300 group-hover:text-cyan/10 lg:text-5xl"
                >
                  {d.index}
                </div>
                <h3 className="font-display text-xl font-medium tracking-tight">{d.title}</h3>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-secondary">
                  {d.copy}
                </p>
                <div className="mt-8 h-px w-12 bg-gradient-to-r from-cyan to-transparent transition-all duration-300 group-hover:w-20" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
