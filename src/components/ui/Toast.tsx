"use client";

import { useEffect, useRef, useState } from "react";
import { useAnnounce } from "./Announcer";
import { Icon } from "./Icon";
import styles from "./Toast.module.css";

interface ToastProps {
  message: string;
  /** Optional action, e.g. "Undo". */
  action?: string;
  onAction?: () => void;
  /** Called when the toast times out. */
  onDismiss: () => void;
  tone?: "decline" | "saved";
  duration?: number;
}

/**
 * Success toast. C32 (decline): #1A9E58 with "Undo"; C40b (availability saved): #2E9260.
 * Fixed 32px above the bottom, centred; padding 12/16, gap 12, r12, shadow 0 8 24 #000 25%.
 * The timer pauses while the pointer or keyboard focus is on the toast, so there is time to reach "Undo"
 * (WCAG 2.2.1). The message is read out through the shared live region (WCAG 4.1.3).
 */
export function Toast({ message, action, onAction, onDismiss, tone = "decline", duration = 6000 }: ToastProps) {
  const announce = useAnnounce();
  const [paused, setPaused] = useState(false);
  const dismiss = useRef(onDismiss);
  useEffect(() => {
    dismiss.current = onDismiss;
  });

  useEffect(() => announce(action ? `${message}. ${action} is available.` : message), [announce, message, action]);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => dismiss.current(), duration);
    return () => clearTimeout(id);
  }, [paused, duration, message]);

  return (
    <div
      className={`${styles.toast} ${tone === "saved" ? styles.saved : ""}`}
      data-motion="toast"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Icon src={tone === "saved" ? "/icons/icon-check-4.svg" : "/icons/icon-check-2.svg"} size={16} />
      <span className={styles.text}>{message}</span>
      {action && (
        <button type="button" className={`${styles.action} hit44`} onClick={onAction}>
          {action}
        </button>
      )}
    </div>
  );
}
