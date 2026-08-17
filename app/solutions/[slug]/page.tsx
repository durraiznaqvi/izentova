import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceHero from "@/components/sections/ServiceHero";
import ContentSection from "@/components/sections/ContentSection";
import CTASection from "@/components/sections/CTASection";
import { solutions } from "@/data/solutions";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.id }));
}

function getSolution(slug: string) {
  return solutions.find((s) => s.id === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  return {
    title: solution.name,
    description: solution.metaDescription,
  };
}

export default async function SolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  const otherSolutions = solutions.filter((s) => s.id !== solution.id);

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://izentova.com/" },
              { "@type": "ListItem", position: 2, name: "Solutions", item: "https://izentova.com/solutions" },
              { "@type": "ListItem", position: 3, name: solution.name },
            ],
          }),
        }}
      />
      <ServiceHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Solutions", href: "/solutions" },
          { label: solution.name },
        ]}
        label={`Solutions / ${solution.name}`}
        headline={solution.heroHeadline}
        sub={solution.heroSub}
        visual={solution.visual}
      />

      <ContentSection label="Capabilities" heading="What we deliver">
        <ul className="grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {solution.pageCapabilities.map((cap) => (
            <li key={cap} className="flex items-start gap-3 text-[15px] text-text-secondary">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan" />
              {cap}
            </li>
          ))}
        </ul>
      </ContentSection>

      <ContentSection
        label="Approach"
        heading="Engineered, not templated."
        surface="surface-1"
      >
        <p className="max-w-2xl text-lg leading-relaxed text-text-secondary">
          {solution.copy} Every engagement begins with the outcome you need, then works
          backward through architecture, integration and operations to get there —
          built to fit how your organization actually runs, not a generic playbook.
        </p>
      </ContentSection>

      <ContentSection label="Related" heading="Explore other solutions" border={false}>
        <div className="flex flex-wrap gap-3">
          {otherSolutions.map((s) => (
            <a
              key={s.id}
              href={s.slug}
              className="focus-ring rounded-full border border-border-default px-4 py-2 text-sm text-text-secondary transition-colors hover:border-border-accent hover:text-cyan"
            >
              {s.name}
            </a>
          ))}
        </div>
      </ContentSection>

      <CTASection />
    </>
  );
}
