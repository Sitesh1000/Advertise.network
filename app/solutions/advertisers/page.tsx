import { SolutionPage } from "@/components/sections/SolutionPage";

export const metadata = { title: "For Advertisers · Advertise.Network" };

export default function Page() {
  return (
    <SolutionPage
      data={{
        role: "Advertisers",
        tag: "Buyer",
        hero: {
          eyebrow: "For advertisers",
          title: "Run modern campaigns —",
          accent: "goal to measurement",
          description: "Set goals, define audiences, budget across channels, discover creators, brief them and measure attributed performance in one workspace.",
          tone: "brand",
        },
        stats: [
          { value: "1", label: "Workspace" },
          { value: "5+", label: "Trading routes" },
          { value: "3×", label: "Revision cap" },
          { value: "ROI", label: "Measured, not estimated" },
        ],
        steps: [
          { label: "Business profile", body: "Brand identity & workspace setup." },
          { label: "Campaign goals", body: "Objectives, KPIs & timing." },
          { label: "Audience", body: "Target demographics & interests." },
          { label: "Budget", body: "Multi-channel allocation." },
          { label: "Creator discovery", body: "Audience-first shortlist." },
          { label: "Brief & delivery", body: "Assign, approve, measure." },
          { label: "Analytics & ROI", body: "Attributed measured spend." },
        ],
        capabilities: [
          { icon: "megaphone", title: "Media planning", body: "Structured plans across channels and audiences." },
          { icon: "search", title: "Creator discovery", body: "Audience-first search, fit scoring and lookalikes." },
          { icon: "file", title: "Briefs & contracts", body: "Structured briefs and contract-first deals." },
          { icon: "check-badge", title: "Approvals", body: "Universal review flow with capped revisions." },
          { icon: "chart", title: "Analytics", body: "Clicks, conversions, attribution, ROI." },
          { icon: "wallet", title: "Billing", body: "Wallet, invoices, payment methods, reconciliation." },
        ],
        cta: { title: "Ready to run your next campaign?", primary: { label: "Start a Campaign", href: "/register" } },
        showcase: {
          image: "/images/showcase/photo-1533750349088-cd871a92f312.jpg",
          alt: "A billboard advertisement lit up in a city street",
          eyebrow: "Campaigns that ship",
          title: "From boardroom brief to booked media",
          body: "Take a quarter's plan and turn it into structured line items, briefs and creator deals — all tracked through one delivery flow.",
          align: "left",
        },
      }}
    />
  );
}
