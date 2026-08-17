"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import NetworkCanvas from "@/components/visualizations/NetworkCanvas";
import GridBackground from "@/components/visualizations/GridBackground";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.7, ease: EASE_OUT },
  }),
};

export default function Hero() {
  return (
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden bg-bg-base pt-18">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-aurora-animated" />
      <GridBackground />
      <NetworkCanvas className="absolute inset-0 h-full w-full" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg-base to-transparent"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 hidden -translate-y-1/2 opacity-[0.14] blur-[1px] lg:block xl:-right-10"
      >
        <Logo variant="mark" className="h-[560px] w-auto drop-shadow-[0_0_120px_rgba(64,224,255,0.35)]" />
      </div>

      <div className="container-izentova relative py-32">
        <div className="max-w-4xl">
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border-default bg-white/[0.02] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary">
              {"// Technology Without Limits"}
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="text-balance mt-7 font-display text-[44px] font-medium leading-[1.05] tracking-tight text-text-primary sm:text-[60px] lg:text-[76px]"
          >
            Engineering the{" "}
            <span className="bg-gradient-to-r from-cyan to-violet bg-clip-text text-transparent">
              Intelligent Future.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="text-balance mt-7 max-w-2xl text-lg leading-relaxed text-text-secondary sm:text-xl"
          >
            Izentova Solutions engineers intelligent, secure and connected technology
            systems across telecommunications, artificial intelligence, IT infrastructure
            and cybersecurity.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Button href="/solutions" size="lg">
              Explore Our Solutions →
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Talk to an Expert
            </Button>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={4}
          className="mt-20 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-border-subtle pt-8 font-mono text-[11px] uppercase tracking-[0.15em] text-text-faint"
        >
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-aqua" /> Network Status / Active
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" /> AI Systems / Ready
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-violet" /> Security / Monitored
          </span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-text-faint md:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce motion-reduce:animate-none" />
      </motion.div>
    </section>
  );
}
