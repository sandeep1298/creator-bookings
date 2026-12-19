import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import styles from "./AuthShell.module.css";

interface Props {
  /** "light": 3a sign-in screens (white 80%, blur 4). "strong": all other login screens (white 50%, blur 18.6). */
  overlay: "light" | "strong";
  /** The card's top edge in this page's 960px-tall Figma frame. Kept relative to the viewport centre; the card grows downward. */
  figmaTop: number;
  /** Card width (560 for most login screens, 440 for 3f). */
  width?: number;
  /** 3f card: radius 16, shadow 0 4 16 6% (others: radius 24, Elevation/MD). */
  variant?: "auth" | "profile";
  children: ReactNode;
  className?: string;
}

/** Blurred landing-page backdrop with a centred auth card. Figma: frame image fill + "Frame 1" / "Desktop - 2" overlay. */
export function AuthShell({ overlay, figmaTop, width = 560, variant = "auth", children, className }: Props) {
  return (
    <div className={styles.page} style={{ "--card-top": `${figmaTop}px`, "--card-w": `${width}px` } as CSSProperties}>
      <div className={styles.backdrop} aria-hidden="true">
        <Image src="/images/login-backdrop.png" alt="" fill sizes="100vw" quality={100} priority className={styles.backdropImage} />
        <div className={`${styles.overlay} ${overlay === "light" ? styles.light : styles.strong}`} />
      </div>
      <main data-motion="card" className={`${styles.card} ${variant === "profile" ? styles.profile : ""} ${className ?? ""}`}>{children}</main>
    </div>
  );
}
