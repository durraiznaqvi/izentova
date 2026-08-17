import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import GridBackground from "@/components/visualizations/GridBackground";
import ContentSection from "@/components/sections/ContentSection";
import Reveal from "@/components/motion/Reveal";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Izentova Solutions exists to simplify complex technology transformation across telecommunications, AI, IT and cybersecurity.",
};

const principles = [
  {
    title: "Why we exist",
    copy: "Technology transformation is usually fragmented — a network vendor here, a security consultant there, an AI pilot that never connects to production infrastructure. Izentova exists to close those gaps: one partner accountable across strategy, engineering, infrastructure and operations.",
  },
  {
    title: "How we think",
    copy: "We start from the outcome an organization needs, not the technology that's currently trending. Architecture decisions are made to be defensible five years out, not just to ship a demo.",
  },
  {
    title: "How we work",
    copy: "Engagements are built around the client's operating reality — existing systems, existing teams, existing constraints — rather than a fixed methodology applied regardless of context.",
  },
  {
    title: "Engineering principles",
    copy: "Systems are designed to be observable, resilient and maintainable by the teams who inherit them, not just functional at handoff.",
  },
  {
    title: "Security philosophy",
    copy: "Security is treated as an architectural property, engineered in from the first design decision, rather than a control layer bolted on before launch.",
  },
  {
    title: "Global mindset",
    copy: "Telecommunications, financial services, government and enterprise clients operate under different regulatory and infrastructure realities. Our approach is built to adapt to that variation rather than assume a single global default.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border-subtle bg-bg-base pt-40 pb-24 lg:pt-48 lg:pb-32">
        <GridBackground />
        <div className="container-izentova relative">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Company" }]} />
          <span className="mt-8 block font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
            Company
          </span>
          <h1 className="text-balance mt-5 max-w-2xl font-display text-[38px] font-medium leading-[1.1] tracking-tight sm:text-[50px] lg:text-[58px]">
            Izentova exists to simplify complex technology transformation.
          </h1>
          <p className="text-balance mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">
            We are a technology company built around one belief: organizations
            shouldn&apos;t have to stitch together five vendors to get one coherent
            system.
          </p>
        </div>
      </section>

      <ContentSection border={false}>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border-subtle bg-border-subtle md:grid-cols-2">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={Math.min(i * 0.06, 0.3)}>
              <div className="h-full bg-bg-surface-1 p-8 lg:p-10">
                <h3 className="font-display text-lg font-medium tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                  {p.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </ContentSection>

      <CTASection />
    </>
  );
}
