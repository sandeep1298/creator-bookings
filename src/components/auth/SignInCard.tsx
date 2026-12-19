"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { FieldError } from "@/components/auth/FieldError";
import { IconDeviceMobile } from "@/components/icons/IconDeviceMobile";
import { IconEnvelope } from "@/components/icons/IconEnvelope";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { useAppState } from "@/lib/app-state";
import { EXISTING_ACCOUNTS } from "@/lib/mock-data";
import { formatPhone, isValidEmail, isValidPhone } from "@/lib/validation";
import styles from "./SignInCard.module.css";

/**
 * 3a — Sign In or Sign Up (Creator), email (1:1527 / 1:1770 / 1:2686) and phone (1:1647 / 1:1793) versions.
 * Empty: button disabled. Filled: button dark. Email error: red stroke + "Please enter a valid email address."
 */
export function SignInCard({ mode }: { mode: "email" | "phone" }) {
  const router = useRouter();
  const { state, update } = useAppState();
  const [value, setValue] = useState(mode === "email" ? state.email : state.phone);
  const [error, setError] = useState(false);
  const isEmail = mode === "email";

  function submit(e: FormEvent) {
    e.preventDefault();
    if (isEmail) {
      if (!isValidEmail(value)) {
        setError(true);
        return;
      }
      const email = value.trim().toLowerCase();
      update({ email });
      router.push(EXISTING_ACCOUNTS.includes(email) ? "/login/password" : "/login/create-password");
    } else {
      if (!isValidPhone(value)) return;
      update({ phone: formatPhone(value) });
      router.push("/login/verify");
    }
  }

  // Mock social sign-in (no real OAuth): treated like an existing account logging in (assumption, DESIGN.md).
  function social() {
    update({ loggedIn: true });
    router.push("/bookings");
  }

  const canSubmit = isEmail ? value.trim().length > 0 : isValidPhone(value);
  const inputId = isEmail ? "signin-email" : "signin-phone";

  return (
    <AuthShell overlay="light" figmaTop={isEmail ? 174.5 : 262}>
      <form className={styles.sectionA} onSubmit={submit} noValidate>
        <div className={styles.brandMark}>
          <Image src="/images/brand-mark.png" alt="Creators.app" width={72} height={72} quality={100} priority />
        </div>
        <div className={styles.heading}>
          <h1 className={styles.title}>Welcome to Creators.app</h1>
          <p className={styles.subtitle}>Please sign in or sign up below.</p>
        </div>
        <div className={styles.labelRow}>
          <label htmlFor={inputId} className={styles.label}>
            {isEmail ? "Email" : "Mobile number"}
          </label>
          <Link href={isEmail ? "/login/phone" : "/login"} className={`${styles.toggle} hit44`}>
            {isEmail ? <IconDeviceMobile className={styles.toggleIcon} /> : <IconEnvelope className={styles.toggleIcon} />}
            {/* Figma hug widths 150 / 76 (build rule 2) */}
            <span className={`ink-down ${styles.toggleText}`} style={{ width: isEmail ? 150 : 76 }}>
              {isEmail ? "Use Mobile Number" : "Use Email"}
            </span>
          </Link>
        </div>
        <TextField
          id={inputId}
          type={isEmail ? "email" : "tel"}
          inputMode={isEmail ? "email" : "tel"}
          autoComplete={isEmail ? "email" : "tel"}
          placeholder={isEmail ? "you@email.com" : "+91 00000 00000"}
          value={value}
          invalid={error}
          darkErrorText
          aria-describedby={error ? "signin-error" : undefined}
          onChange={(e) => {
            setValue(e.target.value);
            setError(false);
          }}
        />
        {error && <FieldError id="signin-error">Please enter a valid email address.</FieldError>}
        <Button type="submit" disabled={!canSubmit}>
          {isEmail ? "Continue with Email" : "Send Code"}
        </Button>
      </form>
      <div className={styles.divider} />
      {isEmail && (
        <div className={styles.sectionB}>
          <button type="button" className={styles.social} onClick={social}>
            <Image src="/icons/icon-google.svg" alt="" width={20} height={20} unoptimized />
            <span className="ink-down">Sign in with Google</span>
          </button>
          <button type="button" className={styles.social} onClick={social}>
            <Image src="/icons/icon-apple.svg" alt="" width={20} height={20} unoptimized />
            <span className="ink-down">Sign in with Apple</span>
          </button>
        </div>
      )}
    </AuthShell>
  );
}
