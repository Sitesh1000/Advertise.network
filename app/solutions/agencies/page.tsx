import { SolutionPage } from "@/components/sections/SolutionPage";

export const metadata = { title: "For Agencies · Advertise.Network" };

export default function Page() {
  return (
    <SolutionPage
      data={{
        role: "Agencies",
        tag: "Buyer",
        hero: {
          eyebrow: "For agencies",
          title: "Manage many clients,",
          accent: "one workspace",
          description: "Client workspaces, team roles, cross-client insights, margins and billing — plus every buyer capability advertisers get.",
          tone: "warm",
        },
        stats: [
          { value: "∞", label: "Client workspaces" },
          { value: "Roles", label: "Team permissions" },
          { value: "Margins", label: "Configurable" },
          { value: "1", label: "Consolidated billing" },
        ],
        steps: [
          { label: "Agency profile", body: "Brand identity & billing entity." },
          { label: "Clients", body: "Add workspaces & permissions." },
          { label: "Team", body: "Invite roles & seat management." },
          { label: "Campaigns", body: "Run per-client or shared." },
          { label: "Creators", body: "Shared shortlists across clients." },
          { label: "Vendors", body: "Preferred production partners." },
          { label: "Margins & billing", body: "Cross-client billing insights." },
        ],
        capabilities: [
          { icon: "briefcase", title: "Client workspaces", body: "Every client isolated, with your team overlaid." },
          { icon: "users", title: "Team & roles", body: "Fine-grained roles, invites and seat control." },
          { icon: "handshake", title: "Vendor network", body: "Preferred production partners across clients." },
          { icon: "wallet", title: "Margins", body: "Configurable markups per client and campaign." },
          { icon: "chart", title: "Cross-client insights", body: "Portfolio view across every workspace." },
          { icon: "file", title: "Consolidated billing", body: "One invoice cycle across every client." },
        ],
        cta: { title: "Run every client from one place", primary: { label: "Get Started", href: "/register" } },
        showcase: {
          image: "/images/showcase/photo-1600880292203-757bb62b4baf.jpg",
          alt: "An agency team huddled around a laptop",
          eyebrow: "Multi-client",
          title: "One agency, every client's brand",
          body: "Client rooms, team seats, shared vendors and consolidated billing — with per-client compliance and reporting kept clean.",
          align: "right",
        },
      }}
    />
  );
}
