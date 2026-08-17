import Breadcrumb, { type Crumb } from "@/components/ui/Breadcrumb";
import Button from "@/components/ui/Button";
import GridBackground from "@/components/visualizations/GridBackground";
import SolutionDiagram from "@/components/visualizations/SolutionDiagram";
import type { Solution } from "@/data/solutions";

export default function ServiceHero({
  crumbs,
  label,
  headline,
  sub,
  visual,
}: {
  crumbs: Crumb[];
  label: string;
  headline: string;
  sub: string;
  visual?: Solution["visual"];
}) {
  return (
    <section className="relative overflow-hidden border-b border-border-subtle bg-bg-base pt-40 pb-24 lg:pt-48 lg:pb-32">
      <GridBackground />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(64,224,255,0.07),transparent_70%)]"
      />
      <div className="container-izentova relative">
        <Breadcrumb items={crumbs} />
        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
              {label}
            </span>
            <h1 className="text-balance mt-5 max-w-2xl font-display text-[38px] font-medium leading-[1.1] tracking-tight sm:text-[50px] lg:text-[58px]">
              {headline}
            </h1>
            <p className="text-balance mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">
              {sub}
            </p>
            <div className="mt-9">
              <Button href="/contact" size="lg">
                Talk to an Expert
              </Button>
            </div>
          </div>
          {visual && (
            <div className="relative hidden h-72 rounded-2xl border border-border-subtle bg-bg-surface-1 p-6 lg:block">
              <SolutionDiagram type={visual} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
