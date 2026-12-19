"use client";

import { useRef } from "react";
import { useDialog } from "@/lib/use-dialog";
import styles from "./Availability.module.css";

interface UnsavedModalProps {
  kind: "leave" | "tab";
  onDiscard: () => void;
  onSave: () => void;
  onStay: () => void;
}

/** C41 (leaving) / C42 (switching to Pricing) "Modal / Unsaved changes". Escape or the scrim = stay. */
export function UnsavedModal({ kind, onDiscard, onSave, onStay }: UnsavedModalProps) {
  const ref = useRef<HTMLDivElement>(null);
  useDialog(ref, { onClose: onStay, initialFocus: ref });
  return (
    <div className={styles.modalLayer}>
      <div className={styles.scrim} onClick={onStay} aria-hidden="true" data-motion="scrim" />
      <div
        ref={ref}
        tabIndex={-1}
        className={styles.unsaved}
        data-motion="modal"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="unsaved-title"
        aria-describedby="unsaved-body"
      >
        <h2 id="unsaved-title" className={styles.unsavedTitle}>
          Save changes to availability?
        </h2>
        <p id="unsaved-body" className={styles.unsavedBody}>
          {kind === "leave"
            ? "You changed your weekly hours. If you leave now, these changes won’t be saved."
            : "You changed your weekly hours. Save them before you switch to Pricing, or they’ll be lost."}
        </p>
        <div className={styles.unsavedFooter}>
          <button type="button" className={styles.discard} onClick={onDiscard}>
            Discard
          </button>
          <button type="button" className={styles.saveLeave} onClick={onSave}>
            {kind === "leave" ? "Save and leave" : "Save availability"}
          </button>
        </div>
        <button type="button" className={styles.stay} onClick={onStay}>
          {kind === "leave" ? "Keep editing" : "Stay on Availability"}
        </button>
      </div>
    </div>
  );
}
