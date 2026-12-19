import Link from "next/link";
import type { ReactNode } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { IconArrowLeft16 } from "@/components/icons/IconArrowLeft16";
import styles from "./AuthStepCard.module.css";

interface Props {
  figmaTop: number;
  /** Back arrow destination (Figma "Back Row"). */
  backHref?: string;
  /** Read-only email chip with "Edit" (Figma "Email Chip"). */
  email?: string;
  editHref?: string;
  title: string;
  subtitle: ReactNode;
  children: ReactNode;
}

/** 3b / 3c / 3b-recovery / 3e card: padding 48, gap 24 (strong backdrop). */
export function AuthStepCard({ figmaTop, backHref, email, editHref, title, subtitle, children }: Props) {
  return (
    <AuthShell overlay="strong" figmaTop={figmaTop} className={styles.card}>
      {backHref && (
        <Link href={backHref} className={`${styles.back} hit44`} aria-label="Back">
          <IconArrowLeft16 />
        </Link>
      )}
      {email !== undefined && (
        <div className={styles.chip}>
          <span className={styles.chipEmail}>{email}</span>
          {editHref && (
            <Link href={editHref} className={`${styles.chipEdit} hit44`}>
              Edit
            </Link>
          )}
        </div>
      )}
      <div className={styles.heading}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>
      {children}
    </AuthShell>
  );
}
