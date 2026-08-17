import Hero from "@/components/sections/Hero";
import Positioning from "@/components/sections/Positioning";
import SolutionsExplorer from "@/components/sections/SolutionsExplorer";
import TechEcosystem from "@/components/sections/TechEcosystem";
import WhyIzentova from "@/components/sections/WhyIzentova";
import Industries from "@/components/sections/Industries";
import Transformation from "@/components/sections/Transformation";
import CaseStudies from "@/components/sections/CaseStudies";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <Positioning />
      <SolutionsExplorer />
      <TechEcosystem />
      <WhyIzentova />
      <Industries />
      <Transformation />
      <CaseStudies />
      <CTASection />
    </>
  );
}
