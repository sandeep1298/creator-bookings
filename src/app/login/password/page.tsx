"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AuthStepCard } from "@/components/auth/AuthStepCard";
import t from "@/components/auth/AuthText.module.css";
import { FieldError } from "@/components/auth/FieldError";
import { PasswordField } from "@/components/auth/PasswordField";
import { Button } from "@/components/ui/Button";
import { useAppState } from "@/lib/app-state";
import { MOCK_PASSWORD } from "@/lib/mock-data";
import { useGuard } from "@/lib/use-guard";

// L3 — 3b Continue with Email (Existing Account): 1:1550 empty · 1:1809 filled · 1:2606 incorrect password.
export default function PasswordPage() {
  const router = useRouter();
  const { state, update } = useAppState();
  const ready = useGuard((s) => !!s.email, "/login");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (password !== MOCK_PASSWORD) {
      setError(true);
      return;
    }
    update({ loggedIn: true });
    router.push("/bookings");
  }

  if (!ready) return null;
  return (
    <AuthStepCard
      figmaTop={251}
      backHref="/login"
      email={state.email}
      editHref="/login"
      title="Enter your password"
      subtitle="Welcome back! Enter your password to continue."
    >
      <form onSubmit={submit} noValidate style={{ display: "contents" }}>
        <div className={t.fieldGroup}>
          <label htmlFor="password" className="visually-hidden">
            Password
          </label>
          <PasswordField
            id="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            invalid={error}
            aria-describedby={error ? "password-error" : undefined}
            onChange={(e) => {
              setPassword(e.target.value);
              setError(false);
            }}
          />
          {error && <FieldError id="password-error">Incorrect password. Try again or reset it.</FieldError>}
          <div className={t.forgotRow}>
            <Link href="/login/check-inbox" className={`${t.strongLink} hit44`}>
              Forgot password?
            </Link>
          </div>
        </div>
        <Button type="submit" disabled={!password}>
          Log In
        </Button>
      </form>
    </AuthStepCard>
  );
}
