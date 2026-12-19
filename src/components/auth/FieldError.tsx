import { IconWarning14 } from "@/components/icons/IconWarning14";
import styles from "./FieldError.module.css";

/** Figma "… Error Row": 14px Warning icon (#353241) + gap 6 + Inter 400 12 #DB332E, row 15 tall. */
export function FieldError({ id, children, className }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <p id={id} role="alert" data-motion="fade" className={`${styles.row} ${className ?? ""}`}>
      <IconWarning14 className={styles.icon} />
      <span className={styles.text}>{children}</span>
    </p>
  );
}
