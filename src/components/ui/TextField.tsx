import type { InputHTMLAttributes, ReactNode } from "react";
import styles from "./TextField.module.css";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
  /** Error stroke width: 1.5 on most screens, 1 on 3c. */
  invalidStroke?: 1 | 1.5;
  /** 3a only: the typed value turns #17171C in the error state. */
  darkErrorText?: boolean;
  /** Trailing element inside the field (e.g. the password eye button). */
  trailing?: ReactNode;
  fieldClassName?: string;
}

/**
 * Figma "Textfield": 56 tall, white, 1px #E2E0E6 inside stroke, radius 8, padding 0/16, Geist 400 16/24.
 * Placeholder #6C6C77, value #353241. Error: #DB332E inside stroke (1.5px, or 1px on 3c); 3a also darkens the value to #17171C.
 * Strokes are drawn with an inset shadow because Figma's inside stroke does not move the content.
 */
export function TextField({ invalid, invalidStroke = 1.5, darkErrorText, trailing, fieldClassName, className, ...input }: Props) {
  const cls = [styles.field, invalid && styles.invalid, invalid && invalidStroke === 1 && styles.thin, invalid && darkErrorText && styles.darkText, fieldClassName];
  return (
    <div className={cls.filter(Boolean).join(" ")}>
      <input className={`${styles.input} ${className ?? ""}`} aria-invalid={invalid || undefined} {...input} />
      {trailing}
    </div>
  );
}
