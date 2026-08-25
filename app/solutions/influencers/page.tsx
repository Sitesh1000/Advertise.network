import { SolutionPage } from "@/components/sections/SolutionPage";

export const metadata = { title: "For Influencers · Advertise.Network" };

export default function Page() {
  return (
    <SolutionPage
      data={{
        role: "Influencers",
        tag: "Seller",
        hero: {
          eyebrow: "For influencers & creators",
          title: "One media kit,",
          accent: "one inbox, clean payouts",
          description: "Publish a public media kit, list rate cards, receive briefs, deliver work through a structured flow and get paid on a schedule you set.",
          tone: "mint",
        },
        stats: [
          { value: "1", label: "Public media kit" },
          { value: "3", label: "Trading routes to sell through" },
          { value: "3×", label: "Revision cap" },
          { value: "Weekly", label: "Payout cadence" },
        ],
        steps: [
          { label: "Profile", body: "Bio, verification, brand safety." },
          { label: "Channels", body: "Connect your platforms." },
          { label: "Audience", body: "Audience data & demographics." },
          { label: "Rate cards", body: "Per format and channel." },
          { label: "Media kit", body: "Public URL to share with brands." },
          { label: "Listings & opportunities", body: "Sell inventory & availability." },
          { label: "Delivery & earnings", body: "Deliver, get paid, repeat." },
        ],
        capabilities: [
          { icon: "star", title: "Public media kit", body: "Shareable profile with channels, audience and rates." },
          { icon: "layers", title: "Rate cards", body: "Publish rates per format and channel." },
          { icon: "target", title: "Listings & opportunities", body: "Sell inventory and publish availability." },
          { icon: "handshake", title: "Deal chat", body: "One thread per deal — attachments, creative, activity." },
          { icon: "check-badge", title: "Structured delivery", body: "Universal review flow protects both sides." },
          { icon: "wallet", title: "Earnings & payouts", body: "Choose your payout cadence and method." },
        ],
        cta: { title: "Turn your channels into a business", primary: { label: "Create Your Media Kit", href: "/register" } },
        showcase: {
          image: "/images/showcase/photo-1517245386807-bb43f82c33c4.jpg",
          alt: "A creator filming a video with ring light",
          eyebrow: "Your media kit, live",
          title: "Bookings that come to you",
          body: "Rate cards, availability windows and audience insights in one profile — brands can shortlist and brief you without a DM chase.",
          align: "left",
        },
      }}
    />
  );
}
