"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AuthStepCard } from "@/components/auth/AuthStepCard";
import t from "@/components/auth/AuthText.module.css";
import { FieldError } from "@/components/auth/FieldError";
import { PasswordField } from "@/components/auth/PasswordField";
import { Button } from "@/components/ui/Button";
import { useAppState } from "@/lib/app-state";
import { useGuard } from "@/lib/use-guard";
import { isStrongPassword } from "@/lib/validation";

// L4 — 3c Continue with Email (New Account): 1:1567 empty · 1:1826 filled · 1:2586 weak password.
export default function CreatePasswordPage() {
  const router = useRouter();
  const { state, update } = useAppState();
  const ready = useGuard((s) => !!s.email, "/login");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!isStrongPassword(password)) {
      setError(true);
      return;
    }
    update({ loggedIn: true });
    router.push("/onboarding/profile");
  }

  if (!ready) return null;
  return (
    <AuthStepCard
      figmaTop={267}
      backHref="/login"
      email={state.email}
      editHref="/login"
      title="Create a password"
      subtitle="You're creating a new Creators.app account."
    >
      <form onSubmit={submit} noValidate style={{ display: "contents" }}>
        <div className={t.fieldGroup12}>
          <label htmlFor="new-password" className="visually-hidden">
            Create a password
          </label>
          <PasswordField
            id="new-password"
            autoComplete="new-password"
            placeholder="Create a password"
            value={password}
            invalid={error}
            invalidStroke={1}
            aria-describedby="password-rule"
            onChange={(e) => {
              setPassword(e.target.value);
              setError(false);
            }}
          />
          {error ? (
            <FieldError id="password-rule">
              <span className={t.longError}>Password must be 8+ characters and include a letter, a number, and a symbol.</span>
            </FieldError>
          ) : (
            <p id="password-rule" className={t.hint}>
              Use 8+ characters with a mix of letters, numbers &amp; symbols.
            </p>
          )}
        </div>
        {/* Figma error frame: the button is disabled until the password is changed. */}
        <Button type="submit" disabled={!password || error}>
          Create Account
        </Button>
      </form>
    </AuthStepCard>
  );
}
