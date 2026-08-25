import { SolutionPage } from "@/components/sections/SolutionPage";

export const metadata = { title: "For Vendors · Advertise.Network" };

export default function Page() {
  return (
    <SolutionPage
      data={{
        role: "Vendors",
        tag: "Seller",
        hero: {
          eyebrow: "For production vendors",
          title: "Turn your craft",
          accent: "into pipeline",
          description: "Publish services and portfolio, set pricing and availability. Find work through the marketplace and deliver against structured contracts.",
          tone: "lilac",
        },
        stats: [
          { value: "Any", label: "Service type" },
          { value: "Portfolio", label: "Showcase-ready" },
          { value: "Bids", label: "Structured deals" },
          { value: "Weekly", label: "Payout cadence" },
        ],
        steps: [
          { label: "Business profile", body: "Studio identity & verification." },
          { label: "Services", body: "Everything you offer, categorised." },
          { label: "Portfolio", body: "Case studies and past work." },
          { label: "Pricing", body: "Fixed and estimate-driven." },
          { label: "Availability", body: "When you can start." },
          { label: "Find work", body: "Bids and vendor hires." },
          { label: "Deliverables & invoices", body: "Deliver, invoice, get paid." },
        ],
        capabilities: [
          { icon: "camera", title: "Services", body: "Any production service — photo, video, motion, edit." },
          { icon: "layers", title: "Portfolio & case studies", body: "Showcase past work with results." },
          { icon: "wallet", title: "Pricing", body: "Fixed, estimate-driven or milestone-based." },
          { icon: "clock", title: "Availability", body: "Say when you can start." },
          { icon: "handshake", title: "Vendor hire deals", body: "Structured contracts and subcontracts." },
          { icon: "file", title: "Invoices & payments", body: "Per-deal invoicing on one ledger." },
        ],
        cta: { title: "Fill your production pipeline", primary: { label: "Get Started", href: "/register" } },
        showcase: {
          image: "/images/showcase/photo-1478720568477-152d9b164e26.jpg",
          alt: "A film production camera on a rig",
          eyebrow: "Studio-ready",
          title: "Briefs, milestones and payment — one workspace",
          body: "Publish services, quote SOWs, ship milestones and get paid through the same ledger the buyer already trusts.",
          align: "left",
        },
      }}
    />
  );
}
