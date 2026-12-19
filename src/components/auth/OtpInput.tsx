"use client";

import { useRef, type ClipboardEvent, type KeyboardEvent } from "react";
import styles from "./OtpInput.module.css";

interface Props {
  value: string;
  onChange: (value: string) => void;
  invalid?: boolean;
  length?: number;
  describedBy?: string;
}

/** Figma "OTP Row": 6 × "OTP Digit" (56×56, radius 8, 1px #E2E0E6), space-between. Digit: Inter 500 20, centred. */
export function OtpInput({ value, onChange, invalid, length = 6, describedBy }: Props) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  // An empty box is kept as a space in `value`, so clearing one box never shifts the digits after it.
  const digits = Array.from({ length }, (_, i) => (value[i] ?? "").trim());

  function setAt(i: number, d: string) {
    const next = digits.slice();
    next[i] = d;
    onChange(next.map((x) => x || " ").join("").trimEnd());
  }

  function onKey(i: number, e: KeyboardEvent<HTMLInputElement>) {
    if (/^\d$/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) {
      // Typing over a filled box replaces it (maxLength=1 would otherwise block the new digit).
      e.preventDefault();
      setAt(i, e.key);
      if (i < length - 1) refs.current[i + 1]?.focus();
    } else if (e.key === "Backspace" && !digits[i] && i > 0) {
      e.preventDefault();
      setAt(i - 1, "");
      refs.current[i - 1]?.focus();
    } else if (e.key === "ArrowLeft" && i > 0) refs.current[i - 1]?.focus();
    else if (e.key === "ArrowRight" && i < length - 1) refs.current[i + 1]?.focus();
  }

  function onPaste(e: ClipboardEvent<HTMLInputElement>) {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    if (!pasted) return;
    e.preventDefault();
    onChange(pasted);
    refs.current[Math.min(pasted.length, length - 1)]?.focus();
  }

  return (
    <div className={`${styles.row} ${invalid ? styles.invalid : ""}`} role="group" aria-label="Verification code" aria-describedby={describedBy}>
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={styles.digit}
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          maxLength={1}
          aria-label={`Digit ${i + 1}`}
          aria-invalid={invalid || undefined}
          value={d}
          onKeyDown={(e) => onKey(i, e)}
          onFocus={(e) => e.target.select()}
          onPaste={onPaste}
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, "").slice(-1);
            setAt(i, v);
            if (v && i < length - 1) refs.current[i + 1]?.focus();
          }}
        />
      ))}
    </div>
  );
}
