import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/motion/Reveal";
import { ArrowUpRight } from "lucide-react";
import GridBackground from "@/components/visualizations/GridBackground";
import SolutionDiagram from "@/components/visualizations/SolutionDiagram";
import CTASection from "@/components/sections/CTASection";
import { solutions } from "@/data/solutions";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Telecommunications, artificial intelligence, IT solutions, cybersecurity and technology consulting from Izentova Solutions.",
};

export default function SolutionsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border-subtle bg-bg-base pt-40 pb-24 lg:pt-48 lg:pb-32">
        <GridBackground />
        <div className="container-izentova relative">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Solutions" }]} />
          <span className="mt-8 block font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
            Capabilities
          </span>
          <h1 className="text-balance mt-5 max-w-2xl font-display text-[38px] font-medium leading-[1.1] tracking-tight sm:text-[50px] lg:text-[58px]">
            Technology engineered around your ambition.
          </h1>
          <p className="text-balance mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">
            Five disciplines, one integrated technology partner — from network
            infrastructure to artificial intelligence, IT, cybersecurity and strategy.
          </p>
        </div>
      </section>

      <section className="relative bg-bg-base py-24 lg:py-32">
        <div className="container-izentova">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {solutions.map((s, i) => (
              <Reveal key={s.id} delay={Math.min(i * 0.08, 0.3)}>
                <Link
                  href={s.slug}
                  className="focus-ring group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-bg-surface-1 p-8 transition-colors hover:border-border-accent"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-cyan">{s.index}</span>
                      <div className="h-28 w-28 opacity-80 transition-opacity group-hover:opacity-100">
                        <SolutionDiagram type={s.visual} />
                      </div>
                    </div>
                    <h2 className="mt-6 font-display text-2xl font-medium tracking-tight">
                      {s.name}
                    </h2>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-text-secondary">
                      {s.copy}
                    </p>
                  </div>
                  <div className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-text-primary">
                    <span className="link-underline">Explore {s.name}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-cyan transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
