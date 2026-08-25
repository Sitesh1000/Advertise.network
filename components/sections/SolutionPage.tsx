import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { StepsFlow } from "@/components/sections/StepsFlow";
import { FeatureGrid, type FeatureItem } from "@/components/sections/FeatureGrid";
import { StatsBand } from "@/components/sections/StatsBand";
import { CTASection } from "@/components/sections/CTASection";
import { ImageShowcase } from "@/components/sections/ImageShowcase";
import { SectionBand } from "@/components/ui/SectionBand";

export type SolutionData = {
  role: string;
  tag: "Buyer" | "Seller";
  hero: {
    eyebrow: string;
    title: string;
    accent: string;
    description: string;
    tone: "brand" | "warm" | "mint" | "sky" | "lilac";
  };
  stats: { value: string; label: string }[];
  steps: { label: string; body?: string }[];
  capabilities: FeatureItem[];
  cta: { title: string; primary: { label: string; href: string } };
  showcase?: {
    image: string;
    alt?: string;
    eyebrow?: string;
    title: string;
    body?: string;
    align?: "left" | "center" | "right";
  };
};

export function SolutionPage({ data }: { data: SolutionData }) {
  return (
    <PageShell>
      <PageHero
        eyebrow={data.hero.eyebrow}
        title={data.hero.title}
        titleAccent={data.hero.accent}
        description={data.hero.description}
        primaryCta={{ label: "Get Started", href: "/register" }}
        secondaryCta={{ label: "Explore Marketplace", href: "/marketplace/creators" }}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }, { label: data.role }]}
        tone={data.hero.tone}
      />

      <SectionBand tone="white">
        <StatsBand
          eyebrow={`${data.tag} · ${data.role}`}
          title="The shape of the opportunity"
          stats={data.stats}
        />
      </SectionBand>

      <SectionBand tone="soft" decorate>
        <StepsFlow
          eyebrow={`${data.role} journey`}
          title="Your workflow, end to end"
          steps={data.steps}
        />
      </SectionBand>

      {data.showcase && (
        <ImageShowcase
          image={data.showcase.image}
          alt={data.showcase.alt}
          eyebrow={data.showcase.eyebrow}
          title={data.showcase.title}
          body={data.showcase.body}
          align={data.showcase.align ?? "left"}
          height="md"
        />
      )}

      <SectionBand tone="white">
        <FeatureGrid
          eyebrow="Capabilities"
          title={`What ${data.role.toLowerCase()} get`}
          items={data.capabilities}
        />
      </SectionBand>

      <CTASection title={data.cta.title} primary={data.cta.primary} />
    </PageShell>
  );
}
