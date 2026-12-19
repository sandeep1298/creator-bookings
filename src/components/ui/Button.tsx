import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.css";

type Variant = "primary" | "purple" | "muted";

interface Common {
  variant?: Variant;
  /** 3f uses Inter 500 16/24 for its buttons; everything else Geist 600 16/24. */
  font?: "geist" | "inter";
  /** Figma "Button" instance: 48 tall, radius 8, padding 8/24, Geist 600 16/24, content centred. */
  size?: "lg";
  children: ReactNode;
  className?: string;
}

/**
 * Disabled look (Figma): bg #E5E5E8, text #A6A6AD.
 * "muted": the solid grey Continue in the 3f avatar-error frames.
 */
export function Button({ variant = "primary", font = "geist", className, children, ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${styles.button} ${styles[variant]} ${font === "inter" ? styles.inter : ""} ${className ?? ""}`} {...rest}>
      <span className={font === "geist" ? "ink-down" : undefined}>{children}</span>
    </button>
  );
}

export function ButtonLink({ variant = "primary", font = "geist", className, children, href }: Common & { href: string }) {
  return (
    <Link href={href} className={`${styles.button} ${styles[variant]} ${font === "inter" ? styles.inter : ""} ${className ?? ""}`}>
      <span className={font === "geist" ? "ink-down" : undefined}>{children}</span>
    </Link>
  );
}
