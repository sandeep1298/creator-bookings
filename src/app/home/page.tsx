"use client";

import { AppShell } from "@/components/dashboard/AppShell";
import { useAppState } from "@/lib/app-state";
import styles from "./home.module.css";

// Home — Figma "Main (placeholder dashboard)" in C51 / C51b (3:5659): only skeleton cards are designed.
export default function HomePage() {
  const { state } = useAppState();
  return (
    <AppShell mainClassName={styles.main}>
      <h1 className={styles.title}>Good afternoon, {state.profile.firstName || "Aanya"}</h1>
      <p className={styles.subtitle}>Here’s what’s happening with your page today.</p>
      <div className={styles.stats} aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={styles.ph}>
            <span className={styles.barTitle} />
            <span className={styles.barValue} />
          </div>
        ))}
      </div>
      <div className={styles.row} aria-hidden="true">
        {[0, 1].map((i) => (
          <div key={i} className={`${styles.ph} ${styles.big}`}>
            {[320, 220, 320, 220, 320, 220].map((w, j) => (
              <span key={j} className={j === 0 ? styles.lineDark : styles.line} style={{ width: w }} />
            ))}
          </div>
        ))}
      </div>
      <p className="visually-hidden">Your dashboard is loading.</p>
    </AppShell>
  );
}
