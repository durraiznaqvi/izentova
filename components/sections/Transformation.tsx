import { ArrowDown } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/motion/Reveal";
import GridBackground from "@/components/visualizations/GridBackground";
import { transformationLayers } from "@/data/solutions";

const descriptions: Record<string, string> = {
  CONNECT: "Establish the networks and integrations that let systems communicate.",
  MODERNIZE: "Replace legacy constraints with resilient, cloud-ready foundations.",
  SECURE: "Engineer protection into architecture, identity and data.",
  AUTOMATE: "Remove repetitive work from critical operational paths.",
  INTELLIGENCE: "Turn infrastructure into systems that reason and adapt.",
};

export default function Transformation() {
  return (
    <section className="relative overflow-hidden border-t border-border-subtle bg-bg-surface-1 py-28 lg:py-36">
      <GridBackground className="opacity-40" />
      <div className="container-izentova relative">
        <Reveal>
          <SectionLabel>06 / Transformation</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-balance mt-6 max-w-xl font-display text-[32px] font-medium leading-[1.15] tracking-tight sm:text-[42px] lg:text-[46px]">
            From infrastructure to intelligence.
          </h2>
        </Reveal>

        <div className="mx-auto mt-16 flex max-w-2xl flex-col items-stretch">
          {transformationLayers.map((layer, i) => (
            <div key={layer}>
              <Reveal delay={i * 0.1}>
                <div className="flex items-center gap-6 rounded-xl border border-border-subtle bg-bg-base/60 px-6 py-5 backdrop-blur-sm">
                  <span className="font-mono text-xs text-cyan">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1">
                    <p className="font-display text-lg font-medium tracking-wide">{layer}</p>
                    <p className="mt-1 text-sm text-text-secondary">{descriptions[layer]}</p>
                  </div>
                </div>
              </Reveal>
              {i < transformationLayers.length - 1 && (
                <div className="flex justify-center py-2">
                  <ArrowDown className="h-4 w-4 text-text-faint" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
