import Link from "next/link";
import { AuthShell } from "@/components/site/AuthShell";
import { AuthField } from "@/components/ui/AuthField";
import { Icon } from "@/components/ui/Icon";

export const metadata = { title: "Forgot Password · Advertise.Network" };

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      eyebrow="Forgot password"
      title="Let's get you back in"
      subtitle="Enter your email and we'll send a reset link. Links expire in one hour."
      side="warm"
    >
      <form className="space-y-4">
        <AuthField label="Email" type="email" placeholder="you@company.com" />
        <button className="btn-primary w-full justify-center">
          Send reset link
          <Icon name="arrow-right" className="h-4 w-4" />
        </button>
      </form>
      <p className="mt-6 text-sm text-ink/70">
        Remembered it?{" "}
        <Link href="/login" className="text-brand font-semibold hover:underline">
          Back to sign in
        </Link>
      </p>
    </AuthShell>
  );
}
