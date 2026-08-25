import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureSplit } from "@/components/sections/FeatureSplit";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { CTASection } from "@/components/sections/CTASection";
import { SectionBand } from "@/components/ui/SectionBand";
import { ImageShowcase } from "@/components/sections/ImageShowcase";

export const metadata = { title: "Payments & Billing · Advertise.Network" };

export default function PaymentsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Payments & billing"
        title="Wallet, invoices, payouts"
        titleAccent="— one ledger"
        description="Billing overview, wallet, transactions, invoices, payment methods, payments, payouts and subscription — all on a single reconciling ledger."
        primaryCta={{ label: "Get Started", href: "/register" }}
        secondaryCta={{ label: "See How It Works", href: "/platform/how-it-works" }}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Platform", href: "/platform" }, { label: "Payments & Billing" }]}
        tone="brand"
      />
      <SectionBand tone="white">
      <FeatureSplit
        blocks={[
          {
            eyebrow: "Wallet & billing overview",
            title: "A single balance you can trust",
            body: "Wallet balance, upcoming charges and payout timing in one place — with every transaction tied back to the deal it belongs to.",
            visual: { tone: "brand", kind: "list", payload: { title: "Wallet — Acme Brands", items: [["Available", "$24,180"], ["Held for approval", "$3,240"], ["Payout scheduled", "$12,600"], ["This month", "$62,400"]] } },
          },
          {
            eyebrow: "Invoices & payments",
            title: "Invoices generated. Payments reconciled.",
            body: "Invoices flow from completed deals. Payments post to the ledger. Reconciliation is automatic — no CSV massaging.",
            bullets: ["Deal-linked invoicing", "Multi-currency support", "Automatic reconciliation"],
            visual: { tone: "warm", kind: "list", payload: { title: "This cycle", items: [["Invoices", "48"], ["Paid", "42"], ["Overdue", "3"], ["Disputed", "0"]] } },
          },
          {
            eyebrow: "Payouts & subscription",
            title: "Sellers get paid. Buyers get billed.",
            body: "Sellers configure payout methods and cadence. Buyers manage payment methods and subscription plans separately.",
            visual: { tone: "mint", kind: "list", payload: { title: "Payout schedule", items: [["Weekly", "Preferred"], ["Bi-weekly", "Available"], ["Monthly", "Available"], ["Minimum threshold", "$50"]] } },
          },
        ]}
      />
      </SectionBand>
      <ImageShowcase
        image="/images/showcase/photo-1554224155-6726b3ff858f.jpg"
        alt="A wallet with cards and receipts"
        eyebrow="One ledger"
        title="Both sides, reconciled"
        body="Wallet, invoices, payments and payouts all flow through the same reconciling ledger — no CSV massaging, no month-end guessing."
        align="left"
        height="md"
        badge={{ value: "1", label: "Ledger of record" }}
      />
      <SectionBand tone="soft" decorate>
      <FeatureGrid
        eyebrow="Every billing surface"
        title="What the module covers"
        items={[
          { icon: "wallet", title: "Billing overview", body: "One dashboard for balance, spend and payouts." },
          { icon: "layers", title: "Wallet", body: "Available and held funds, tied to deals." },
          { icon: "chart", title: "Transactions", body: "Ledger-level view of every movement." },
          { icon: "file", title: "Invoices", body: "Deal-linked, multi-currency, exportable." },
          { icon: "lock", title: "Payment methods", body: "Cards, bank transfers and wallets." },
          { icon: "handshake", title: "Payments & payouts", body: "Both sides on one reconciling ledger." },
          { icon: "check-badge", title: "Subscription", body: "Plan tier and usage, transparent." },
        ]}
      />
      </SectionBand>
      <CTASection title="One ledger. All sides. Reconciled." primary={{ label: "Get Started", href: "/register" }} />
    </PageShell>
  );
}
