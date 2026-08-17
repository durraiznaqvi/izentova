"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/motion/Reveal";
import SolutionDiagram from "@/components/visualizations/SolutionDiagram";
import LinkArrow from "@/components/ui/LinkArrow";
import { solutions } from "@/data/solutions";
import { cn } from "@/lib/utils";

export default function SolutionsExplorer() {
  const [active, setActive] = useState(0);
  const current = solutions[active];

  return (
    <section className="relative border-t border-border-subtle bg-bg-surface-1 py-28 lg:py-36">
      <div className="container-izentova">
        <Reveal>
          <SectionLabel>02 / Capabilities</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-balance mt-6 max-w-2xl font-display text-[32px] font-medium leading-[1.15] tracking-tight sm:text-[42px] lg:text-[46px]">
            Technology engineered around your ambition.
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <div className="grid grid-cols-1 gap-10 rounded-2xl border border-border-subtle bg-bg-surface-2 p-2 lg:grid-cols-[0.9fr_1.1fr] lg:p-3">
            <div className="flex flex-col divide-y divide-border-subtle">
              {solutions.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setActive(i)}
                  className={cn(
                    "focus-ring group flex items-center justify-between gap-4 px-6 py-5 text-left transition-colors",
                    active === i ? "bg-white/[0.03]" : "hover:bg-white/[0.015]"
                  )}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "font-mono text-xs",
                          active === i ? "text-cyan" : "text-text-faint"
                        )}
                      >
                        {s.index}
                      </span>
                      <span
                        className={cn(
                          "font-display text-lg font-medium tracking-tight transition-colors",
                          active === i ? "text-text-primary" : "text-text-muted group-hover:text-text-secondary"
                        )}
                      >
                        {s.name}
                      </span>
                    </div>
                    {active === i && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="mt-2 max-w-md text-sm leading-relaxed text-text-secondary"
                      >
                        {s.copy}
                      </motion.p>
                    )}
                  </div>
                  <span
                    className={cn(
                      "h-2 w-2 shrink-0 rounded-full transition-colors",
                      active === i ? "bg-cyan" : "bg-border-strong"
                    )}
                  />
                </button>
              ))}
            </div>

            <div className="relative min-h-[360px] overflow-hidden rounded-xl border border-border-subtle bg-bg-base p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_40%,rgba(64,224,255,0.06),transparent_70%)]"
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative flex h-full flex-col"
                >
                  <div className="h-52 w-full">
                    <SolutionDiagram type={current.visual} />
                  </div>
                  <div className="mt-6 flex flex-1 flex-col justify-between gap-6">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.15em] text-cyan">
                        {current.tagline}
                      </p>
                      <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5">
                        {current.capabilities.map((cap) => (
                          <li key={cap} className="flex items-center gap-2 text-sm text-text-secondary">
                            <span className="h-1 w-1 rounded-full bg-border-strong" />
                            {cap}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <LinkArrow href={current.slug}>Explore {current.name}</LinkArrow>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
