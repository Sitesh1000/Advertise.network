import Link from "next/link";
import { AuthCard } from "@/components/auth/AuthCard";
import { Logo } from "@/components/ui/Logo";
import GalleryTunnel from "@/components/effects/GalleryTunnel";

export const metadata = { title: "Register · Advertise.Network" };

export default function RegisterPage() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center px-4 py-10 overflow-hidden bg-black">
      <div aria-hidden className="absolute inset-0 z-0">
        <GalleryTunnel label={false} />
      </div>

      <div aria-hidden className="absolute inset-0 z-10 bg-black/70" />
      <div
        aria-hidden
        className="absolute inset-0 z-10 bg-gradient-to-b from-black/40 via-black/30 to-black/80"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 [background:radial-gradient(60%_50%_at_50%_50%,transparent_0%,rgba(0,0,0,0.55)_60%,rgba(0,0,0,0.85)_100%)]"
      />

      <div className="relative z-20 w-full flex flex-col items-center">
        <div className="mb-6">
          <Logo invert />
        </div>

        <AuthCard initialMode="signup" />

        <p className="mt-6 text-center text-[11px] text-white/60">
          By continuing you agree to our{" "}
          <Link href="/legal/terms" className="text-white hover:underline">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/legal/privacy" className="text-white hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
