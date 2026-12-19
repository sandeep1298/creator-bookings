"use client";

import { useRef } from "react";
import { useDialog } from "@/lib/use-dialog";
import styles from "./BookingsHome.module.css";

/** C49 "⋯" menu on an upcoming call. Non-modal: Escape or a click outside closes it and focus returns to "⋯". */
export function CancelAllMenu({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useDialog(ref, { onClose, modal: false });
  return (
    <div ref={ref} className={styles.cancelAll} data-motion="popover" role="menu" aria-label="More actions">
      <button type="button" role="menuitem" onClick={onClose}>
        Cancel all upcoming calls
      </button>
    </div>
  );
}
