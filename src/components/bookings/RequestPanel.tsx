"use client";

import { useRef } from "react";
import { useDialog } from "@/lib/use-dialog";
import type { CallRequest } from "@/lib/bookings-data";
import { Icon } from "./parts";
import styles from "./RequestPanel.module.css";

/** C23 — View details · Fan request (side panel), 3:4368: 500 wide, right edge, scrim #18171D 22%. */
export function RequestPanel({ request: r, onClose, onDecline, onAccept }: { request: CallRequest; onClose: () => void; onDecline: () => void; onAccept: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useDialog(ref, { onClose, initialFocus: ref });

  return (
    <div className={styles.layer}>
      <div className={styles.scrim} onClick={onClose} aria-hidden="true" data-motion="scrim" />
      <div ref={ref} tabIndex={-1} className={styles.panel} data-motion="panel" role="dialog" aria-modal="true" aria-labelledby="panel-name">
        <div className={styles.head}>
          <span className={styles.avatar}>{r.avatar.initial}</span>
          <div className={styles.headText}>
            <h2 id="panel-name" className={styles.name}>
              {r.name}
            </h2>
            <p className={styles.sub}>{r.fanSince}</p>
            <div className={styles.chips}>
              {r.tags.map((t) => (
                <span key={t} className={styles.chip}>
                  {t}
                </span>
              ))}
              <span className={`${styles.chip} ${styles.amber}`}>
                <Icon src="/icons/icon-clock.svg" size={11} />
                {r.respondIn}
              </span>
            </div>
          </div>
          <button type="button" className={`${styles.close} hit44`} aria-label="Close" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className={styles.divider} />
        <div className={styles.details}>
          <div className={styles.row}>
            {r.kind === "Video" ? (
              <Icon src="/icons/icon-ic.svg" size={32} />
            ) : (
              <span className={styles.icBox}>
                <Icon src="/icons/icon-phone-2.svg" size={13} />
              </span>
            )}
            <div className={styles.rowText}>
              <p className={styles.label}>Call</p>
              <p className={styles.value}>
                {r.kind} call · {r.duration}
              </p>
            </div>
          </div>
          <div className={styles.row}>
            <Icon src="/icons/icon-ic-2.svg" size={32} />
            <div className={styles.rowText}>
              <p className={styles.label}>When</p>
              <p className={styles.value}>{r.whenPanel}</p>
              {r.conflict && <p className={styles.note}>1 other request for this time — the first one you accept gets the slot</p>}
            </div>
          </div>
          <div className={styles.row}>
            <Icon src="/icons/icon-ic-3.svg" size={32} />
            <div className={styles.rowText}>
              <p className={styles.label}>Payment</p>
              <p className={styles.value}>{r.price} paid</p>
              <p className={styles.note}>Held safely until you accept. Refunded to {r.firstName} automatically if you decline.</p>
            </div>
          </div>
        </div>
        <div className={styles.message}>
          <p className={styles.messageLabel}>Message from {r.firstName}</p>
          <p className={styles.messageText}>{r.panelMessage}</p>
        </div>
        <div className={styles.spacer} />
        <div className={styles.footer}>
          <button type="button" className={styles.decline} onClick={onDecline}>
            Decline
          </button>
          <button type="button" className={styles.accept} onClick={onAccept}>
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
