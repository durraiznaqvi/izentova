import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import GridBackground from "@/components/visualizations/GridBackground";
import Industries from "@/components/sections/Industries";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Technology built for telecommunications, financial services, government, healthcare, energy, retail, enterprise and technology companies.",
};

export default function IndustriesPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border-subtle bg-bg-base pt-40 pb-24 lg:pt-48 lg:pb-32">
        <GridBackground />
        <div className="container-izentova relative">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Industries" }]} />
          <span className="mt-8 block font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
            Industries
          </span>
          <h1 className="text-balance mt-5 max-w-2xl font-display text-[38px] font-medium leading-[1.1] tracking-tight sm:text-[50px] lg:text-[58px]">
            Technology that adapts to the industries shaping tomorrow.
          </h1>
          <p className="text-balance mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">
            Every sector carries its own constraints, regulations and technical debt.
            Our approach adapts to them rather than forcing a single template across
            every client.
          </p>
        </div>
      </section>

      <Industries showIntro={false} />
      <CTASection />
    </>
  );
}
