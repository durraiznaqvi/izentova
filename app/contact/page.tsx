import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import GridBackground from "@/components/visualizations/GridBackground";
import ContactForm from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Izentova Solutions to discuss telecommunications, AI, IT, cybersecurity or consulting.",
};

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-bg-base pt-40 pb-28 lg:pt-48 lg:pb-36">
      <GridBackground />
      <div className="container-izentova relative">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />

        <div className="mt-10 grid grid-cols-1 gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
              Let&apos;s Talk
            </span>
            <h1 className="text-balance mt-5 font-display text-[36px] font-medium leading-[1.1] tracking-tight sm:text-[46px]">
              Let&apos;s engineer what&apos;s next.
            </h1>
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-text-secondary">
              Tell us about the problem you&apos;re solving. A specialist from the
              relevant discipline will follow up.
            </p>

            <div className="mt-12 space-y-6 border-t border-border-subtle pt-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-text-faint">
                  Email
                </p>
                <a
                  href="mailto:contact@izentova.com"
                  className="focus-ring mt-1 block text-sm text-text-secondary hover:text-cyan"
                >
                  contact@izentova.com
                </a>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-text-faint">
                  Response time
                </p>
                <p className="mt-1 text-sm text-text-secondary">
                  Typically within one business day.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border-subtle bg-bg-surface-1 p-8 lg:p-10">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
