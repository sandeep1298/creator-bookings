"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { AuthStepCard } from "@/components/auth/AuthStepCard";
import t from "@/components/auth/AuthText.module.css";
import { FieldError } from "@/components/auth/FieldError";
import { OtpInput } from "@/components/auth/OtpInput";
import { Button } from "@/components/ui/Button";
import { useAppState } from "@/lib/app-state";
import { MOCK_OTP } from "@/lib/mock-data";
import { useGuard } from "@/lib/use-guard";

const RESEND_SECONDS = 30;

// L6 — 3e OTP Verification ACC-004: 1:1628 empty · 1:1863 filled · 1:2626 incorrect code.
export default function VerifyPage() {
  const router = useRouter();
  const { state, update } = useAppState();
  const ready = useGuard((s) => !!s.phone, "/login/phone");
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);
  const [seconds, setSeconds] = useState(RESEND_SECONDS);

  useEffect(() => {
    if (seconds <= 0) return;
    const id = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [seconds]);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (code !== MOCK_OTP) {
      setError(true);
      return;
    }
    update({ loggedIn: true });
    router.push("/onboarding/profile");
  }

  if (!ready) return null;
  return (
    <AuthStepCard
      figmaTop={287}
      backHref="/login/phone"
      title="Enter verification code"
      subtitle={`We sent a 6-digit code to ${state.phone}.`}
    >
      <form onSubmit={submit} noValidate style={{ display: "contents" }}>
        <OtpInput
          value={code}
          invalid={error}
          describedBy={error ? "otp-error" : undefined}
          onChange={(v) => {
            setCode(v);
            setError(false);
          }}
        />
        {error && <FieldError id="otp-error">That code didn&apos;t match. Try again.</FieldError>}
        <p className={t.resendWrap} aria-live="polite">
          <span>Didn&apos;t get a code?</span>
          {seconds > 0 ? (
            <span className={t.resendAction}>Resend in 00:{String(seconds).padStart(2, "0")}</span>
          ) : (
            <button type="button" className={`${t.resendAction} hit44`} onClick={() => setSeconds(RESEND_SECONDS)}>
              Resend
            </button>
          )}
        </p>
        <Button type="submit" disabled={!/^\d{6}$/.test(code)}>
          Verify
        </Button>
      </form>
    </AuthStepCard>
  );
}
