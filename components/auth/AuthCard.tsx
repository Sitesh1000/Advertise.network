"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  GlassCard,
  GlassCardHeader,
  GlassCardTitle,
  GlassCardDescription,
  GlassCardAction,
  GlassCardContent,
  GlassCardFooter,
} from "@/components/ui/GlassCard";
import { GlassField } from "@/components/ui/GlassField";
import { Icon } from "@/components/ui/Icon";

type Mode = "signin" | "signup";

const roles = [
  { key: "advertiser", label: "Advertiser", icon: "megaphone", desc: "Run campaigns" },
  { key: "agency", label: "Agency", icon: "briefcase", desc: "Manage clients" },
  { key: "influencer", label: "Creator", icon: "star", desc: "Publish media kit" },
  { key: "publisher", label: "Publisher", icon: "video", desc: "Sell inventory" },
  { key: "vendor", label: "Vendor", icon: "camera", desc: "Offer services" },
];

const collapse = {
  initial: { opacity: 0, height: 0 },
  animate: { opacity: 1, height: "auto" as const },
  exit: { opacity: 0, height: 0 },
  transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] as const },
};

export function AuthCard({ initialMode = "signin" }: { initialMode?: Mode }) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const isSignUp = mode === "signup";
  const toggle = () => setMode(isSignUp ? "signin" : "signup");

  return (
    <div
      className="w-full transition-[max-width] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
      style={{ maxWidth: isSignUp ? 640 : 448 }}
    >
      <GlassCard>
        <GlassCardHeader>
          <div className="text-[11px] uppercase tracking-widest font-semibold text-white/70">
            {isSignUp ? "Get started" : "Welcome back"}
          </div>
          <GlassCardTitle>
            {isSignUp ? "Create your account" : "Sign in to your workspace"}
          </GlassCardTitle>
          <GlassCardDescription>
            {isSignUp
              ? "Choose an activity mode to start with — you can add others anytime."
              : "Enter the email you registered with — you'll pick an activity mode after signing in."}
          </GlassCardDescription>
          <GlassCardAction>
            <button
              type="button"
              onClick={toggle}
              className="text-xs font-semibold text-white/90 underline-offset-4 hover:underline"
            >
              {isSignUp ? "Sign in" : "Sign up"}
            </button>
          </GlassCardAction>
        </GlassCardHeader>

        <GlassCardContent>
          <AnimatePresence initial={false} mode="wait">
            {isSignUp ? (
              <motion.div key="roles" {...collapse} className="overflow-hidden">
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pb-1">
                  {roles.map((r) => (
                    <label
                      key={r.key}
                      className="cursor-pointer rounded-xl border border-white/25 bg-white/10 p-3 flex flex-col items-center gap-1.5 text-white backdrop-blur transition-colors hover:bg-white/20 [&:has(input:checked)]:border-white/70 [&:has(input:checked)]:bg-white/25"
                    >
                      <input
                        type="radio"
                        name="role"
                        defaultChecked={r.key === "advertiser"}
                        className="sr-only"
                      />
                      <Icon name={r.icon as never} className="h-5 w-5" />
                      <div className="text-[11px] font-semibold text-center">
                        {r.label}
                      </div>
                      <div className="text-[10px] text-white/60 text-center">
                        {r.desc}
                      </div>
                    </label>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div key="oauth" {...collapse} className="overflow-hidden">
                <div className="grid grid-cols-2 gap-3 pb-1">
                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
                  >
                    <Icon name="globe" className="h-4 w-4" />
                    Google
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
                  >
                    <Icon name="briefcase" className="h-4 w-4" />
                    SSO
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="my-5 flex items-center gap-3 text-[11px] uppercase tracking-widest text-white/60">
            <span className="flex-1 h-px bg-white/20" />
            <span className="whitespace-nowrap">
              {isSignUp ? "create your account" : "or continue with email"}
            </span>
            <span className="flex-1 h-px bg-white/20" />
          </div>

          <form className="space-y-4">
            <AnimatePresence initial={false}>
              {isSignUp && (
                <motion.div key="names" {...collapse} className="overflow-hidden">
                  <div className="grid grid-cols-2 gap-3 pb-1">
                    <GlassField label="First name" placeholder="Jane" />
                    <GlassField label="Last name" placeholder="Doe" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <GlassField
              label={isSignUp ? "Work email" : "Email"}
              type="email"
              placeholder={isSignUp ? "jane@company.com" : "you@company.com"}
            />

            <GlassField
              label="Password"
              type="password"
              placeholder={isSignUp ? "At least 12 characters" : "••••••••"}
              hint={
                isSignUp
                  ? "Use a passphrase — three or more random words work great."
                  : undefined
              }
              right={
                !isSignUp ? (
                  <Link
                    href="/forgot-password"
                    className="text-xs text-white/80 underline-offset-4 hover:underline"
                  >
                    Forgot password?
                  </Link>
                ) : undefined
              }
            />
          </form>
        </GlassCardContent>

        <GlassCardFooter className="flex-col gap-3">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-brand hover:text-white"
          >
            {isSignUp ? "Create account" : "Sign in"}
            <Icon name="arrow-right" className="h-4 w-4" />
          </button>
          <p className="text-xs text-white/70">
            {isSignUp ? "Already have an account? " : "New here? "}
            <button
              type="button"
              onClick={toggle}
              className="font-semibold text-white underline-offset-4 hover:underline"
            >
              {isSignUp ? "Sign in" : "Create an account"}
            </button>
          </p>
        </GlassCardFooter>
      </GlassCard>
    </div>
  );
}
