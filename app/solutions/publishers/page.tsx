import { SolutionPage } from "@/components/sections/SolutionPage";

export const metadata = { title: "For Publishers · Advertise.Network" };

export default function Page() {
  return (
    <SolutionPage
      data={{
        role: "Publishers",
        tag: "Seller",
        hero: {
          eyebrow: "For publishers",
          title: "Monetise your inventory —",
          accent: "on your terms",
          description: "Publish inventory, set rates and availability and package it up. Take direct deals, marketplace bids or seasonal bookings.",
          tone: "sky",
        },
        stats: [
          { value: "All", label: "Inventory types" },
          { value: "Rates", label: "Per-format" },
          { value: "Packages", label: "Bundle to buy" },
          { value: "1", label: "Reconciling ledger" },
        ],
        steps: [
          { label: "Profile", body: "Publication identity & brand safety." },
          { label: "Channels", body: "Podcasts, newsletters, sites, streaming." },
          { label: "Inventory", body: "List every unit and format." },
          { label: "Rates", body: "Per unit, per format, per season." },
          { label: "Availability", body: "Publish open windows." },
          { label: "Marketplace & packages", body: "Bundle & sell." },
          { label: "Deals & earnings", body: "Contracts, delivery, payout." },
        ],
        capabilities: [
          { icon: "layers", title: "Inventory management", body: "Every unit, every format, one directory." },
          { icon: "wallet", title: "Rate cards", body: "Per unit, per format, per season." },
          { icon: "clock", title: "Availability windows", body: "Publish open slots for direct booking." },
          { icon: "handshake", title: "Packages", body: "Bundle inventory into fixed-scope buys." },
          { icon: "check-badge", title: "Deals & delivery", body: "Contract-first, dispute-safe delivery flow." },
          { icon: "chart", title: "Earnings & reporting", body: "Reconciling ledger with per-deal invoicing." },
        ],
        cta: { title: "Sell your inventory smarter", primary: { label: "Get Started", href: "/register" } },
        showcase: {
          image: "/images/showcase/photo-1521737604893-d14cc237f11d.jpg",
          alt: "A podcast studio with microphone and headphones",
          eyebrow: "Yield up",
          title: "Every slot, every format — biddable"
,
          body: "Podcast pre-rolls, newsletter features, OOH and streaming inventory listed side by side, with contract-first bidding built in.",
          align: "right",
        },
      }}
    />
  );
}
