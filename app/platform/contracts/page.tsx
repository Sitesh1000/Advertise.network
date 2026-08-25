import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureSplit } from "@/components/sections/FeatureSplit";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { CTASection } from "@/components/sections/CTASection";
import { SectionBand } from "@/components/ui/SectionBand";
import { ImageShowcase } from "@/components/sections/ImageShowcase";

export const metadata = { title: "Contracts · Advertise.Network" };

export default function ContractsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contracts"
        title="Every deal starts on"
        titleAccent="paper both sides signed"
        description="Templates, contract generation, e-signature, pending / active / expiring states and PDF export — contract-first is the default."
        primaryCta={{ label: "Get Started", href: "/register" }}
        secondaryCta={{ label: "See How It Works", href: "/platform/how-it-works" }}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Platform", href: "/platform" }, { label: "Contracts" }]}
        tone="sky"
      />
      <SectionBand tone="white">
      <FeatureSplit
        blocks={[
          {
            eyebrow: "Templates & generation",
            title: "Reusable templates. Generated per deal.",
            body: "Manage a library of contract templates by deal type. Contracts are generated automatically with the deal's terms baked in.",
            visual: { tone: "brand", kind: "list", payload: { title: "Templates", items: [["Creator sponsorship", "v3"], ["Inventory buy", "v2"], ["Package purchase", "v1"], ["Vendor SOW", "v4"]] } },
          },
          {
            eyebrow: "E-signature flow",
            title: "Sign in the app. No fax machines.",
            body: "Built-in e-signature with signer tracking, per-signer state and a full audit trail — all on-platform.",
            bullets: ["Multi-signer support", "Signer-level audit trail", "PDF export at any state"],
            visual: { tone: "mint", kind: "list", payload: { title: "Signer status", items: [["Buyer", "Signed"], ["Creator", "Pending"], ["Witness", "n/a"]] } },
          },
          {
            eyebrow: "States & lifecycle",
            title: "Pending, active or expiring — always visible",
            body: "Every contract shows a clear state. Expiring contracts alert both sides ahead of time so nothing lapses silently.",
            visual: { tone: "warm", kind: "kanban", payload: { items: [["Pending", "3"], ["Active", "4"], ["Expiring", "2"]] } },
          },
        ]}
      />
      </SectionBand>
      <ImageShowcase
        image="/images/showcase/photo-1450101499163-c8848c66ca85.jpg"
        alt="Contract documents on a desk ready for signature"
        eyebrow="Paper, digitised"
        title="Sign, store, retrieve — on-platform"
        body="Templates generate contracts with the deal terms baked in. Multi-signer flow, audit trail and PDF export are always one click away."
        align="left"
        height="md"
        badge={{ value: "e-sign", label: "Built in" }}
      />
      <SectionBand tone="soft" decorate>
      <FeatureGrid
        eyebrow="Every contract touchpoint"
        title="What the module covers"
        items={[
          { icon: "file", title: "Templates", body: "Reusable, versioned templates per deal type." },
          { icon: "pen", title: "Contract generation", body: "Deal terms baked in automatically." },
          { icon: "check-badge", title: "E-signature", body: "On-platform, multi-signer, audit-trailed." },
          { icon: "clock", title: "Pending signature", body: "Clear waiting-on-who states." },
          { icon: "shield", title: "Active / expiring", body: "Lifecycle visibility for both sides." },
          { icon: "layers", title: "PDF export", body: "Downloadable at any state, always." },
        ]}
      />
      </SectionBand>
      <CTASection title="Start every deal on paper" primary={{ label: "Get Started", href: "/register" }} />
    </PageShell>
  );
}
