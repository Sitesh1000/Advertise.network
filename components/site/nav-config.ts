export type MegaGroup = {
  heading: string;
  items: {
    label: string;
    href: string;
    desc?: string;
    icon?: string;
  }[];
};

export type NavItem = {
  label: string;
  href?: string;
  mega?: {
    columns: MegaGroup[];
    feature?: {
      eyebrow: string;
      title: string;
      body: string;
      href: string;
      cta: string;
      tone: "brand" | "accent" | "mint";
    };
  };
};

export const NAV: NavItem[] = [
  { label: "Creators", href: "/marketplace/creators" },
  { label: "Vendors", href: "/marketplace/vendors" },
  { label: "Features", href: "/platform" },
  {
    label: "Solutions",
    mega: {
      columns: [
        {
          heading: "For Buyers",
          items: [
            { label: "For Advertisers", href: "/solutions/advertisers", desc: "Brands running campaigns", icon: "megaphone" },
            { label: "For Agencies", href: "/solutions/agencies", desc: "Multi-client campaign teams", icon: "briefcase" },
          ],
        },
        {
          heading: "For Sellers",
          items: [
            { label: "For Influencers", href: "/solutions/influencers", desc: "Creators monetising channels", icon: "star" },
            { label: "For Publishers", href: "/solutions/publishers", desc: "Sell your ad inventory", icon: "video" },
            { label: "For Vendors", href: "/solutions/vendors", desc: "Production & services", icon: "camera" },
          ],
        },
      ],
      feature: {
        eyebrow: "Built for every side",
        title: "One workspace, every activity mode",
        body: "Switch modes to change your workspace: Advertiser, Agency, Creator, Publisher or Vendor.",
        href: "/platform",
        cta: "Explore the platform",
        tone: "accent",
      },
    },
  },
  {
    label: "Resources",
    mega: {
      columns: [
        {
          heading: "Learn",
          items: [
            { label: "Blog", href: "/blog", desc: "Stories & updates", icon: "book" },
            { label: "FAQ", href: "/faq", desc: "Answers by role", icon: "help" },
          ],
        },
      ],
    },
  },
  { label: "Pricing", href: "/pricing" },
];

export const FOOTER = {
  brand:
    "The advertising marketplace built for modern campaigns — planning, discovery, delivery and measurement in one platform.",
  columns: [
    {
      title: "Browse",
      links: [
        { label: "Creators", href: "/marketplace/creators" },
        { label: "Vendors", href: "/marketplace/vendors" },
        { label: "Features", href: "/platform" },
      ],
    },
    {
      title: "Solutions",
      links: [
        { label: "Advertisers", href: "/solutions/advertisers" },
        { label: "Agencies", href: "/solutions/agencies" },
        { label: "Influencers", href: "/solutions/influencers" },
        { label: "Publishers", href: "/solutions/publishers" },
        { label: "Vendors", href: "/solutions/vendors" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Blog", href: "/blog" },
        { label: "FAQ", href: "/faq" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
        { label: "Pricing", href: "/pricing" },
      ],
    },
    {
      title: "Account",
      links: [
        { label: "Sign In", href: "/login" },
        { label: "Get Started", href: "/register" },
      ],
    },
  ],
  legal: [
    { label: "Privacy", href: "/legal/privacy" },
    { label: "Terms", href: "/legal/terms" },
    { label: "Compliance", href: "/legal/compliance" },
  ],
};
