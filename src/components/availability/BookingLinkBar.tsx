"use client";

import Link from "next/link";
import { useAnnounce } from "@/components/ui/Announcer";
import { Icon } from "@/components/ui/Icon";
import styles from "./Availability.module.css";

const BOOKING_LINK = "creator.link/aisha"; // Figma copy

/** Floating "Your booking page" bar: copy the link, or open the website preview. */
export function BookingLinkBar() {
  const announce = useAnnounce();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(BOOKING_LINK);
      announce("Booking link copied");
    } catch {
      announce("Couldn’t copy the link");
    }
  };
  return (
    <div className={styles.floating} role="region" aria-label="Your booking page">
      <Icon src="/icons/icon-globe.svg" size={16} />
      <div className={styles.floatText}>
        <span className={styles.floatLabel}>Your booking page</span>
        <span className={styles.floatLink}>{BOOKING_LINK}</span>
      </div>
      <button type="button" className={styles.floatCopy} aria-label="Copy booking link" onClick={copy}>
        Copy
      </button>
      <Link href="/onboarding/website" className={styles.floatOpen} data-keep="1">
        <Icon src="/icons/icon-arrow-up-right.svg" size={14} />
        <span>Open</span>
      </Link>
    </div>
  );
}
