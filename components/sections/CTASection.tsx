import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import GridBackground from "@/components/visualizations/GridBackground";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden border-t border-border-subtle bg-bg-surface-1 py-28 text-center lg:py-40">
      <GridBackground />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-aurora" />
      <div className="container-izentova relative">
        <Reveal className="flex flex-col items-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
            Let&apos;s Build What&apos;s Next
          </span>
          <h2 className="text-balance mt-6 max-w-2xl font-display text-[32px] font-medium leading-[1.15] tracking-tight sm:text-[42px] lg:text-[52px]">
            Your next technology advantage starts here.
          </h2>
          <p className="text-balance mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">
            Whether you&apos;re modernizing infrastructure, deploying AI, strengthening
            security or transforming enterprise operations, our specialists can help
            design the path forward.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <Button href="/contact" size="lg">
              Start a Conversation →
            </Button>
            <a
              href="mailto:contact@izentova.com"
              className="focus-ring text-sm text-text-secondary transition-colors hover:text-cyan"
            >
              contact@izentova.com
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
