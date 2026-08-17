import type { ReactNode } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export default function ContentSection({
  label,
  heading,
  children,
  className,
  border = true,
  surface = "base",
}: {
  label?: string;
  heading?: string;
  children: ReactNode;
  className?: string;
  border?: boolean;
  surface?: "base" | "surface-1";
}) {
  return (
    <section
      className={cn(
        "relative py-20 lg:py-28",
        border && "border-t border-border-subtle",
        surface === "surface-1" ? "bg-bg-surface-1" : "bg-bg-base",
        className
      )}
    >
      <div className="container-izentova">
        {label && (
          <Reveal>
            <SectionLabel>{label}</SectionLabel>
          </Reveal>
        )}
        {heading && (
          <Reveal delay={0.05}>
            <h2 className="text-balance mt-6 max-w-2xl font-display text-[30px] font-medium leading-[1.15] tracking-tight sm:text-[38px] lg:text-[42px]">
              {heading}
            </h2>
          </Reveal>
        )}
        <Reveal delay={0.1} className="mt-10">
          {children}
        </Reveal>
      </div>
    </section>
  );
}
