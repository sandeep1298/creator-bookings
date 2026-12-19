"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { RULE_OPTIONS, type Override, type Rules } from "@/lib/availability";
import styles from "./Availability.module.css";
import { lazyOverlay } from "@/components/ui/lazy";

const UnavailableDaysModal = lazyOverlay(() => import("./UnavailableDaysModal").then((m) => m.UnavailableDaysModal));

/** "Unavailable days" card with the C27 modal it opens. */
export function UnavailableDaysCard({ overrides, onAdd, onRemove }: { overrides: Override[]; onAdd: (o: Override) => void; onRemove: (id: string) => void }) {
  const [adding, setAdding] = useState(false);
  return (
    <section className={styles.card} aria-labelledby="unavail-title">
      <h2 id="unavail-title" className={styles.cardTitle}>
        Unavailable days
      </h2>
      <p className={`${styles.cardDesc} ${styles.desc2}`}>No one can book you on these days. If your AI agent is on, it still takes brand calls.</p>
      {overrides.map((o) => (
          <div key={o.id} className={styles.override}>
            <div className={styles.ovDate}>
              <span className={styles.ovMonth}>{o.month}</span>
              <span className={styles.ovRange}>{o.range}</span>
            </div>
            <div className={styles.ovText}>
              <span className={styles.ovTitle}>{o.title}</span>
              <span className={styles.ovSub}>{o.sub}</span>
            </div>
            <button type="button" className={`${styles.ovRemove} hit44`} aria-label={`Remove ${o.title}, ${o.month} ${o.range}`} onClick={() => onRemove(o.id)}>
              ✕
            </button>
          </div>
        ))}
      <button type="button" className={styles.outlineBtn} aria-haspopup="dialog" onClick={() => setAdding(true)}>
        Add unavailable days
      </button>
      {adding && (
        <UnavailableDaysModal
          overrides={overrides}
          onClose={() => setAdding(false)}
          onAdd={(o) => {
            onAdd(o);
            setAdding(false);
          }}
        />
      )}
    </section>
  );
}

const RULES: [keyof Rules, string][] = [
  ["breakBetween", "Break between calls"],
  ["notice", "Notice before a booking"],
  ["bookUpTo", "Book up to"],
];

/** "Booking rules" card: three native selects styled as Figma chips (native = keyboard and screen-reader support for free). */
export function BookingRulesCard({ rules, onChange, onReset }: { rules: Rules; onChange: (k: keyof Rules, v: string) => void; onReset: () => void }) {
  return (
    <section className={`${styles.card} ${styles.rulesCard}`} aria-labelledby="rules-title">
      <h2 id="rules-title" className={styles.cardTitle}>
        Booking rules
      </h2>
      <p className={`${styles.cardDesc} ${styles.desc1}`}>Recommended settings — most creators keep these.</p>
      {RULES.map(([k, label]) => (
        <label key={k} className={styles.rule}>
          <span className={styles.ruleLabel}>{label}</span>
          <span className={styles.select}>
            <span aria-hidden="true">{rules[k]}</span>
            <Icon src="/icons/icon-caret-down-7.svg" size={11} />
            <select value={rules[k]} onChange={(e) => onChange(k, e.target.value)} aria-label={label}>
              {RULE_OPTIONS[k].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </span>
        </label>
      ))}
      <button type="button" className={`${styles.reset} hit44`} onClick={onReset}>
        Reset to recommended
      </button>
    </section>
  );
}

/** "Barter collaborations" card (static in the design). */
export function BarterCard() {
  return (
    <section className={`${styles.card} ${styles.barter}`} aria-labelledby="barter-title">
      <h2 id="barter-title" className={styles.cardTitle}>
        Barter collaborations
      </h2>
      <p className={`${styles.cardDesc} ${styles.desc3}`}>Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count.</p>
      <p className={styles.status}>
        <span className={styles.statusDot} aria-hidden="true" />
        <span>Available to you — under 10,000 Instagram followers</span>
      </p>
      <p className={`${styles.cardDesc} ${styles.desc2}`}>AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.</p>
    </section>
  );
}
