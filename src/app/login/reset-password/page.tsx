"use client";

import { useRouter } from "next/navigation";
import { AuthStepCard } from "@/components/auth/AuthStepCard";
import { Button } from "@/components/ui/Button";
import { useAppState } from "@/lib/app-state";
import { useGuard } from "@/lib/use-guard";

// L5a — 3b-recovery-1 Reset Password (Request) ACC-006: 1:2561. Reached from "Resend link" (arrow).
export default function ResetPasswordPage() {
  const router = useRouter();
  const { state } = useAppState();
  const ready = useGuard((s) => !!s.email, "/login");
  if (!ready) return null;
  return (
    <AuthStepCard
      figmaTop={251}
      backHref="/login/check-inbox"
      email={state.email}
      editHref="/login"
      title="Reset your password"
      subtitle="We'll send a reset link to the email above."
    >
      {/* Mock: no email is sent. */}
      <Button type="button" onClick={() => router.push("/login/check-inbox")}>
        Send Reset Link
      </Button>
    </AuthStepCard>
  );
}
