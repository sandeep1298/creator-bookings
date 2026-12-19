"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./CallNotification.module.css";
import { Icon } from "@/components/ui/Icon";

type Kind = "soon" | "live";

/**
 * C51 / C51b — "Call notification (top-right)", shown on any dashboard page.
 * A mock can't wait for the real call time, so it is triggered with ?notify=soon or ?notify=live (README).
 * Prototype: "Remind me in 5 min" → the call-started notification.
 */
export function CallNotification() {
  const params = useSearchParams();
  const initial = params.get("notify");
  const [kind, setKind] = useState<Kind | null>(initial === "soon" || initial === "live" ? initial : null);

  useEffect(() => {
    const n = params.get("notify");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- follow the URL when it changes
    setKind(n === "soon" || n === "live" ? n : null);
  }, [params]);

  if (!kind) return null;
  const live = kind === "live";
  return (
    <div className={styles.card} data-motion="notify" role="alert">
      <div className={styles.head}>
        <span className={styles.avatar}>K</span>
        <div className={styles.text}>
          <p className={`${styles.label} ${live ? styles.liveLabel : ""}`}>
            {live && <span className={styles.dot} data-motion="pulse" />}
            {live ? "LIVE NOW" : "STARTS IN 10 MIN"}
          </p>
          <p className={styles.title}>{live ? "Kabir is waiting — your call has started" : "Your call with Kabir is coming up"}</p>
          <p className={styles.meta}>Kabir Singh · Video · 30 min</p>
        </div>
        <button type="button" className={`${styles.close} hit44`} aria-label="Dismiss" onClick={() => setKind(null)}>
          ✕
        </button>
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.secondary} onClick={() => (live ? setKind(null) : setKind("live"))}>
          {live ? "Dismiss" : "Remind me in 5 min"}
        </button>
        <Link href={live ? "/bookings?call=live" : "/bookings?call=soon"} className={`${styles.primary} ${live ? styles.join : ""}`}>
          <Icon src="/icons/icon-video-camera-3.svg" size={14} />
          <span>{live ? "Join now" : "Open lobby"}</span>
        </Link>
      </div>
    </div>
  );
}
