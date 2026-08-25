import Link from "next/link";
import { AuthShell } from "@/components/site/AuthShell";
import { Icon } from "@/components/ui/Icon";

export const metadata = { title: "Verify · Advertise.Network" };

export default function MfaPage() {
  return (
    <AuthShell
      eyebrow="Verify it's you"
      title="Enter your 6-digit code"
      subtitle="We sent a code to your registered authenticator. It expires in 10 minutes."
      side="lilac"
    >
      <form className="space-y-6">
        <div className="flex items-center gap-2 justify-between">
          {Array.from({ length: 6 }).map((_, i) => (
            <input
              key={i}
              maxLength={1}
              inputMode="numeric"
              className="h-14 w-12 text-center text-2xl font-semibold rounded-xl border border-line bg-white focus:outline-none focus:border-brand focus:shadow-focus-brand"
            />
          ))}
        </div>
        <div className="text-xs text-muted text-center">
          Didn't receive it?{" "}
          <button
            type="button"
            className="text-brand font-semibold hover:underline"
          >
            Resend code
          </button>
        </div>
        <button className="btn-primary w-full justify-center">
          Verify & continue
          <Icon name="arrow-right" className="h-4 w-4" />
        </button>
      </form>
      <p className="mt-6 text-sm text-ink/70">
        Use a different method?{" "}
        <Link href="/login" className="text-brand font-semibold hover:underline">
          Sign in another way
        </Link>
      </p>
    </AuthShell>
  );
}
