import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for Izentova Solutions.",
};

const sections = [
  {
    title: "1. Acceptance of terms",
    body: "[Placeholder — replace with counsel-reviewed terms before launch.] By accessing this website, visitors agree to the terms that will be defined here.",
  },
  {
    title: "2. Use of the website",
    body: "[Placeholder] Permitted and prohibited uses of the website and its content will be described here.",
  },
  {
    title: "3. Intellectual property",
    body: "[Placeholder] Ownership of Izentova Solutions branding, content and trademarks will be described here.",
  },
  {
    title: "4. Disclaimers",
    body: "[Placeholder] Standard disclaimers regarding the accuracy and availability of website content will be described here.",
  },
  {
    title: "5. Limitation of liability",
    body: "[Placeholder] Applicable limitations of liability will be described here.",
  },
  {
    title: "6. Governing law",
    body: "[Placeholder] Governing jurisdiction will be specified here once determined.",
  },
  {
    title: "7. Contact",
    body: "Questions about these terms can be sent to contact@izentova.com.",
  },
];

export default function TermsPage() {
  return (
    <section className="bg-bg-base pt-40 pb-28 lg:pt-48">
      <div className="container-izentova max-w-3xl">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Terms" }]} />
        <h1 className="mt-8 font-display text-[34px] font-medium tracking-tight sm:text-[42px]">
          Terms of Service
        </h1>
        <p className="mt-4 text-sm text-text-faint">
          This is a placeholder structure, not final legal copy. Last updated: unset.
        </p>

        <div className="mt-12 space-y-10 border-t border-border-subtle pt-10">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-display text-lg font-medium tracking-tight">{s.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
