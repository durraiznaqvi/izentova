import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Izentova Solutions.",
};

const sections = [
  {
    title: "1. Overview",
    body: "This page outlines the structure Izentova Solutions will use to explain what information is collected through this website, how it is used, and the choices available to visitors. [Placeholder — replace with counsel-reviewed policy language before launch.]",
  },
  {
    title: "2. Information we collect",
    body: "[Placeholder] Categories such as contact form submissions, analytics data and cookies will be described here once finalized.",
  },
  {
    title: "3. How information is used",
    body: "[Placeholder] Purposes such as responding to inquiries, improving the website and legal compliance will be described here.",
  },
  {
    title: "4. Data sharing",
    body: "[Placeholder] Any third parties information may be shared with (e.g. hosting providers, analytics tools) will be listed here.",
  },
  {
    title: "5. Your rights",
    body: "[Placeholder] Applicable rights under relevant data protection regulations will be described here.",
  },
  {
    title: "6. Contact",
    body: "Questions about this policy can be sent to contact@izentova.com.",
  },
];

export default function PrivacyPage() {
  return (
    <section className="bg-bg-base pt-40 pb-28 lg:pt-48">
      <div className="container-izentova max-w-3xl">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Privacy" }]} />
        <h1 className="mt-8 font-display text-[34px] font-medium tracking-tight sm:text-[42px]">
          Privacy Policy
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
