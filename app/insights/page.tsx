import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import GridBackground from "@/components/visualizations/GridBackground";
import Reveal from "@/components/motion/Reveal";
import CTASection from "@/components/sections/CTASection";
import { techCategories } from "@/data/solutions";

export const metadata: Metadata = {
  title: "Insights",
  description: "Perspectives from Izentova Solutions on telecommunications, AI, IT infrastructure and cybersecurity.",
};

export default function InsightsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border-subtle bg-bg-base pt-40 pb-24 lg:pt-48 lg:pb-32">
        <GridBackground />
        <div className="container-izentova relative">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Insights" }]} />
          <span className="mt-8 block font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
            Insights
          </span>
          <h1 className="text-balance mt-5 max-w-2xl font-display text-[38px] font-medium leading-[1.1] tracking-tight sm:text-[50px] lg:text-[58px]">
            Perspective on where technology is heading.
          </h1>
          <p className="text-balance mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">
            Our insights program is in development. Coverage will span the disciplines
            below as articles are published.
          </p>
        </div>
      </section>

      <section className="relative bg-bg-base py-24 lg:py-32">
        <div className="container-izentova">
          <Reveal>
            <div className="rounded-2xl border border-border-subtle bg-bg-surface-1 p-10 text-center lg:p-16">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-faint">
                Coming Soon
              </p>
              <h2 className="mt-4 font-display text-2xl font-medium tracking-tight lg:text-3xl">
                No published insights yet.
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-text-secondary">
                We&apos;ll be sharing analysis and technical perspective across the
                topics below as our editorial program launches.
              </p>
              <div className="mx-auto mt-8 flex max-w-xl flex-wrap justify-center gap-2">
                {techCategories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full border border-border-default px-3.5 py-1.5 text-xs text-text-secondary"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
