import { PageShell } from "@/components/site/PageShell";
import { Hero } from "@/components/home/Hero";
import { Ecosystem } from "@/components/home/Ecosystem";
import { CapabilitiesBento } from "@/components/home/CapabilitiesBento";
import { CreatorShowcase } from "@/components/home/CreatorShowcase";
import { SolutionsSplit } from "@/components/home/SolutionsSplit";
import { Trust } from "@/components/home/Trust";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <Ecosystem />
      <CapabilitiesBento />
      <CreatorShowcase />
      <SolutionsSplit />
      <Trust />
      <CTASection />
    </PageShell>
  );
}
