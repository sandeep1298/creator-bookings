"use client";

import { useState, type InputHTMLAttributes } from "react";
import { IconEye20 } from "@/components/icons/IconEye20";
import { TextField } from "@/components/ui/TextField";
import styles from "./PasswordField.module.css";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
  invalidStroke?: 1 | 1.5;
  /** Start with the password visible (3c error frame shows "weak123" in plain text). */
  defaultVisible?: boolean;
}

/** Textfield + "Password Visibility Toggle" (20×20 Eye, 16px from the right edge, vertically centred). */
export function PasswordField({ invalid, invalidStroke, defaultVisible = false, ...input }: Props) {
  const [visible, setVisible] = useState(defaultVisible);
  return (
    <TextField
      {...input}
      type={visible ? "text" : "password"}
      invalid={invalid}
      invalidStroke={invalidStroke}
      className={visible ? undefined : styles.masked}
      trailing={
        <button
          type="button"
          className={`${styles.eye} hit44`}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          onClick={() => setVisible((v) => !v)}
        >
          <IconEye20 />
        </button>
      }
    />
  );
}
