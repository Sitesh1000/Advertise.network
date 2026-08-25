import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Advertise.Network — The Advertising Marketplace Built for Modern Campaigns",
  description:
    "Plan campaigns, discover creators, manage advertising inventory, collaborate with production partners and measure performance — all in one marketplace.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-white text-ink">{children}</body>
    </html>
  );
}
