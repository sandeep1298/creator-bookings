"use client";

import Link from "next/link";
import { AuthStepCard } from "@/components/auth/AuthStepCard";
import t from "@/components/auth/AuthText.module.css";
import { ButtonLink } from "@/components/ui/Button";
import { useAppState } from "@/lib/app-state";
import { useGuard } from "@/lib/use-guard";

// L5b — 3b-recovery-2 Check Your Inbox ACC-006: 1:2573. Reached from "Forgot password?" (arrow) and "Send Reset Link".
export default function CheckInboxPage() {
  const { state } = useAppState();
  const ready = useGuard((s) => !!s.email, "/login");
  if (!ready) return null;
  return (
    <AuthStepCard
      figmaTop={251}
      backHref="/login/password"
      email={state.email}
      editHref="/login"
      title="Check your inbox"
      subtitle={`We've sent a password reset link to ${state.email}.`}
    >
      <ButtonLink href="/login/password">Back to Log In</ButtonLink>
      <p className={t.resendLink}>
        Didn&apos;t get it?{" "}
        <Link href="/login/reset-password" className="hit44">
          Resend link
        </Link>
      </p>
    </AuthStepCard>
  );
}
