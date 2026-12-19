"use client";

import { useRef, useState } from "react";
import { useDialog } from "@/lib/use-dialog";
import type { CallRequest } from "@/lib/bookings-data";
import { Icon } from "./parts";
import styles from "./DeclineModal.module.css";

const REASONS = ["I’m not available then", "Not something I offer", "Fully booked this week", "Other"];
// Figma hug widths (build rule 2)
const REASON_W = [154, 155, 166, 61];
const MAX = 300;

/** C36 — Decline · Fan (Modal), 3:4898. Scrim #18171D 45%. */
export function DeclineModal({
  request: r,
  onClose,
  onDecline,
}: {
  request: CallRequest;
  onClose: () => void;
  onDecline: () => void;
  onShowDetails?: () => void;
}) {
  const [reason, setReason] = useState(REASONS[0]);
  const [message, setMessage] = useState("");
  const [sendLink, setSendLink] = useState(true);
  const textRef = useRef<HTMLTextAreaElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  // Figma shows the message box focused (dark stroke + caret) when the modal opens.
  useDialog(dialogRef, { onClose, initialFocus: textRef });

  return (
    <div className={styles.layer}>
      <div className={styles.scrim} onClick={onClose} aria-hidden="true" data-motion="scrim" />
      <div ref={dialogRef} className={styles.modal} data-motion="modal" role="dialog" aria-modal="true" aria-labelledby="decline-title">
        <div className={styles.head}>
          <div className={styles.headText}>
            <h2 id="decline-title" className={styles.title}>
              Decline {r.firstName}’s request?
            </h2>
            <p className={styles.sub}>
              {r.whenShort} · {r.kind} · {r.duration} · {r.price}
            </p>
          </div>
          <button type="button" className={`${styles.close} hit44`} aria-label="Close" onClick={onClose}>
            ✕
          </button>
        </div>

        <fieldset className={styles.reason}>
          <legend className={styles.label}>Reason</legend>
          <div className={styles.chips}>
            {REASONS.map((x, i) => (
              <label key={x} className={`${styles.chip} ${x === reason ? styles.chipOn : ""}`} style={{ minWidth: REASON_W[i] }}>
                <input type="radio" name="decline-reason" className="visually-hidden" checked={x === reason} onChange={() => setReason(x)} />
                {x}
              </label>
            ))}
          </div>
        </fieldset>

        <div className={styles.field}>
          <div className={styles.labelRow}>
            <label htmlFor="decline-message" className={styles.label}>
              Message for {r.firstName}
            </label>
            <span className={styles.optional}>(optional)</span>
          </div>
          <p id="decline-help" className={styles.help}>
            {r.firstName} will see this. A short note on why helps.
          </p>
          <div className={styles.textareaBox}>
            <textarea
              ref={textRef}
              id="decline-message"
              className={styles.textarea}
              rows={2}
              maxLength={MAX}
              aria-describedby="decline-help decline-count"
              placeholder={`e.g. “So sorry ${r.firstName}, I’m travelling that day — would love to chat another time!”`}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <p id="decline-count" className={styles.count}>
              {message.length} / {MAX}
            </p>
          </div>
        </div>

        <label className={styles.check}>
          <input type="checkbox" className="visually-hidden" checked={sendLink} onChange={(e) => setSendLink(e.target.checked)} />
          {sendLink ? <Icon src="/icons/icon-cb.svg" size={18} /> : <span className={styles.cbOff} aria-hidden="true" />}
          <span className={styles.checkText}>
            <span className={styles.checkTitle}>Send my booking link so {r.firstName} can pick another time</span>
            <span className={styles.checkSub}>They’ll see your open times for the next 30 days.</span>
          </span>
        </label>

        <p className={styles.what}>
          <Icon src="/icons/icon-wallet-2.svg" size={14} />
          <span>
            {r.firstName} gets {r.firstName === "Priya" ? "her" : "their"} {r.price} back automatically. The slot opens up for others.
          </span>
        </p>

        <div className={styles.footer}>
          <button type="button" className={styles.cancel} onClick={onClose}>
            Cancel
          </button>
          <button type="button" className={styles.decline} onClick={onDecline}>
            Decline request
          </button>
        </div>
      </div>
    </div>
  );
}
