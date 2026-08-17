import {
  BrainCircuit, Cloud, ShieldCheck, Network, Radio, Workflow,
  Database, LayoutGrid, Server, Plug, GitBranch, Activity,
} from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/motion/Reveal";
import { techCategories } from "@/data/solutions";

const icons: Record<string, React.ElementType> = {
  "AI / ML": BrainCircuit,
  Cloud: Cloud,
  Cybersecurity: ShieldCheck,
  Networking: Network,
  Telecommunications: Radio,
  Automation: Workflow,
  Data: Database,
  "Enterprise Applications": LayoutGrid,
  Infrastructure: Server,
  APIs: Plug,
  DevOps: GitBranch,
  Observability: Activity,
};

export default function TechEcosystem() {
  return (
    <section className="relative border-t border-border-subtle bg-bg-base py-28 lg:py-36">
      <div className="container-izentova">
        <Reveal>
          <SectionLabel>03 / Technology</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-balance mt-6 max-w-xl font-display text-[32px] font-medium leading-[1.15] tracking-tight sm:text-[42px] lg:text-[46px]">
            Built across the modern technology stack.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border-subtle bg-border-subtle sm:grid-cols-3 lg:grid-cols-6">
          {techCategories.map((cat, i) => {
            const Icon = icons[cat] ?? Server;
            return (
              <Reveal key={cat} delay={Math.min(i * 0.04, 0.3)}>
                <div className="group flex h-full flex-col items-start gap-4 bg-bg-surface-1 px-6 py-8 transition-colors hover:bg-bg-surface-2">
                  <Icon className="h-5 w-5 text-cyan transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.5} />
                  <span className="text-sm text-text-secondary">{cat}</span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
