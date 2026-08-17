import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/motion/Reveal";
import GridBackground from "@/components/visualizations/GridBackground";

export default function Positioning() {
  return (
    <section className="relative border-t border-border-subtle bg-bg-base py-28 lg:py-36">
      <GridBackground className="opacity-50" />
      <div className="container-izentova relative">
        <Reveal>
          <SectionLabel>01 / Izentova</SectionLabel>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal delay={0.05}>
            <h2 className="text-balance font-display text-[32px] font-medium leading-[1.15] tracking-tight sm:text-[42px] lg:text-[48px]">
              One technology partner.
              <br />
              Every layer of transformation.
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="text-balance text-lg leading-relaxed text-text-secondary">
              Izentova Solutions brings together telecommunications, artificial
              intelligence, enterprise IT, cybersecurity and strategic consulting to
              help organizations build faster, operate smarter and stay secure.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-border-subtle pt-8 sm:grid-cols-4 lg:grid-cols-2">
              {[
                ["05", "Core disciplines"],
                ["01", "Integrated partner"],
                ["24/7", "Systems mindset"],
                ["∞", "Long-term architecture"],
              ].map(([value, label]) => (
                <div key={label}>
                  <div className="font-mono text-2xl text-cyan">{value}</div>
                  <div className="mt-1 text-xs text-text-muted">{label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
