"use client";

import { useState } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/motion/Reveal";
import { industries } from "@/data/solutions";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";

export default function Industries({ showIntro = true }: { showIntro?: boolean }) {
  const [open, setOpen] = useState(0);

  return (
    <section className="relative border-t border-border-subtle bg-bg-base py-28 lg:py-36">
      <div className="container-izentova">
        {showIntro && (
          <>
            <Reveal>
              <SectionLabel>05 / Industries</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="text-balance mt-6 max-w-2xl font-display text-[32px] font-medium leading-[1.15] tracking-tight sm:text-[42px] lg:text-[46px]">
                Technology that adapts to the industries shaping tomorrow.
              </h2>
            </Reveal>
          </>
        )}

        <Reveal delay={0.1} className="mt-14 divide-y divide-border-subtle border-y border-border-subtle">
          {industries.map((ind, i) => {
            const isOpen = open === i;
            return (
              <div key={ind.name}>
                <button
                  className="focus-ring flex w-full items-center justify-between gap-6 py-6 text-left"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-5">
                    <span className="font-mono text-xs text-text-faint">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "font-display text-xl font-medium tracking-tight transition-colors sm:text-2xl",
                        isOpen ? "text-cyan" : "text-text-primary"
                      )}
                    >
                      {ind.name}
                    </span>
                  </span>
                  <Plus
                    className={cn(
                      "h-5 w-5 shrink-0 text-text-muted transition-transform duration-300 ease-[var(--ease-out)]",
                      isOpen && "rotate-45 text-cyan"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid overflow-hidden transition-all duration-400 ease-[var(--ease-out)]",
                    isOpen ? "grid-rows-[1fr] pb-8 opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="min-h-0">
                    <div className="grid grid-cols-1 gap-6 pl-0 sm:grid-cols-2 sm:pl-10">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-text-faint">
                          Challenge
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                          {ind.challenge}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-text-faint">
                          Capability
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                          {ind.capability}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
