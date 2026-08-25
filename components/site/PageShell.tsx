import { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { SmoothScroll } from "./SmoothScroll";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <Header />
      <main className="bg-ink">{children}</main>
      <Footer />
    </SmoothScroll>
  );
}
