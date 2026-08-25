import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureSplit } from "@/components/sections/FeatureSplit";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { CTASection } from "@/components/sections/CTASection";
import { SectionBand } from "@/components/ui/SectionBand";
import { ImageShowcase } from "@/components/sections/ImageShowcase";

export const metadata = { title: "Content & Creative · Advertise.Network" };

export default function ContentCreativePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Content & creative"
        title="Keep every asset connected"
        titleAccent="to the work"
        description="Brand assets, ad units, validation, moderation, usage rights and version control — one asset story from brief to approval."
        primaryCta={{ label: "Manage Creative", href: "/register" }}
        secondaryCta={{ label: "See How It Works", href: "/platform/how-it-works" }}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Platform", href: "/platform" }, { label: "Content & Creative" }]}
        tone="warm"
      />
      <SectionBand tone="white">
      <FeatureSplit
        blocks={[
          {
            eyebrow: "Brand assets & ad units",
            title: "Structured library, ready for every brief",
            body: "Store brand assets and ad units centrally. Attach them to briefs, deals and campaigns without re-uploading.",
            bullets: ["Brand kits (logo, palette, tone)", "Ad unit templates by channel", "Reusable across every campaign"],
            visual: { tone: "brand", kind: "tags", payload: { title: "Ad units", items: ["Reel 9:16", "Short 9:16", "YT preroll 16:9", "Podcast preroll", "Newsletter feature", "MPU 300×250", "OOH"] } },
          },
          {
            eyebrow: "Validation & moderation",
            title: "Catch issues before the client does",
            body: "Automated validation checks format and brand-safe rules. Moderation flags policy issues before assets go live.",
            visual: { tone: "mint", kind: "list", payload: { title: "Validation checklist", items: [["Aspect ratio", "OK"], ["Brand palette", "OK"], ["Music license", "Warn"], ["Disclosure tag", "OK"], ["Duration", "OK"]] } },
          },
          {
            eyebrow: "Usage rights & versioning",
            title: "Rights and versions, tracked together",
            body: "Every asset carries its usage rights and a version history — so you always know what you can run, where and for how long.",
            visual: { tone: "sky", kind: "list", payload: { title: "Rights", items: [["Territory", "Global"], ["Duration", "12 months"], ["Placements", "Owned + paid"], ["Whitelisting", "Included"]] } },
          },
        ]}
      />
      </SectionBand>
      <ImageShowcase
        image="/images/showcase/photo-1492691527719-9d1e07e534b4.jpg"
        alt="Camera lens on a creative studio table"
        eyebrow="Assets, in context"
        title="Every cut tied back to the brief"
        body="Brand kits, ad units, rights and revisions live with the deal they belong to — so nothing goes live that shouldn't."
        align="right"
        height="md"
      />
      <SectionBand tone="soft" decorate>
      <FeatureGrid
        eyebrow="What's covered"
        title="Every asset touchpoint"
        items={[
          { icon: "palette", title: "Brand assets", body: "Kits, logos, colours and tone — one source of truth." },
          { icon: "layers", title: "Ad units", body: "Reusable templates by format and channel." },
          { icon: "shield", title: "Validation", body: "Automated checks for format and brand rules." },
          { icon: "check-badge", title: "Moderation", body: "Policy review before content goes live." },
          { icon: "lock", title: "Usage rights", body: "Territory, duration, placements — tracked per asset." },
          { icon: "file", title: "Version control", body: "History of every revision, side by side." },
        ]}
      />
      </SectionBand>
      <CTASection title="Bring order to your creative library" primary={{ label: "Manage Creative", href: "/register" }} />
    </PageShell>
  );
}
