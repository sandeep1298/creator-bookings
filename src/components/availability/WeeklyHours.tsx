"use client";

import { useState } from "react";
import { CeilText } from "@/components/ui/CeilText";
import { Icon } from "@/components/ui/Icon";
import { formatBlock, type Block, type Day } from "@/lib/availability";
import { TimeEditor, type Editing } from "./TimeEditor";
import styles from "./Availability.module.css";
import { lazyOverlay } from "@/components/ui/lazy";

const CopyPopover = lazyOverlay(() => import("./CopyPopover").then((m) => m.CopyPopover));

interface WeeklyHoursProps {
  days: Day[];
  onToggleDay: (day: number) => void;
  onPutBlock: (day: number, index: number | null, block: Block) => void;
  onCopyHours: (from: number, targets: number[]) => void;
}

/** "Weekly hours" card: one row per day with its blocks, the inline editor (C25) and the copy popover (C26). */
export function WeeklyHours({ days, onToggleDay, onPutBlock, onCopyHours }: WeeklyHoursProps) {
  const [editing, setEditing] = useState<Editing | null>(null);
  const [copyFrom, setCopyFrom] = useState<number | null>(null);

  function startAdd(i: number) {
    const d = days[i];
    const last = d.blocks.length ? d.blocks[d.blocks.length - 1].end : 9 * 60;
    const start = Math.min(last + 60, 22 * 60);
    setCopyFrom(null);
    setEditing({ day: i, index: null, start, end: Math.min(start + 120, 23 * 60 + 30), open: "start" });
  }

  function commitEdit() {
    if (!editing) return;
    onPutBlock(editing.day, editing.index, { start: editing.start, end: editing.end });
    setEditing(null);
  }

  return (
    <section className={styles.weekly} aria-labelledby="weekly-title">
      <div className={styles.cardHead}>
        <h2 id="weekly-title" className={styles.weeklyTitle}>
          Weekly hours
        </h2>
        <p className={styles.weeklyDesc}>
          Set when you’re free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent’s hours while it’s
          on.
        </p>
      </div>
      <ul className={styles.days}>
        {days.map((d, i) => (
          <li key={d.name} className={styles.day}>
            <label className={styles.dayCheck}>
              <input type="checkbox" className="visually-hidden" checked={d.on} onChange={() => onToggleDay(i)} aria-label={`${d.name} available`} />
              {d.on ? <Icon src="/icons/icon-checkbox.svg" size={20} /> : <span className={styles.checkOff} aria-hidden="true" />}
            </label>
            <span className={`${styles.dayName} ${d.on ? "" : styles.dayOff}`}>{d.name}</span>
            <div className={styles.blocks}>
              {d.on ? (
                <>
                  {d.blocks.map((b, j) => (
                    <button
                      type="button"
                      key={j}
                      className={styles.block}
                      aria-label={`Edit ${d.name} ${formatBlock(b)}`}
                      onClick={() => setEditing({ day: i, index: j, start: b.start, end: b.end, open: null })}
                    >
                      <CeilText>{formatBlock(b)}</CeilText>
                    </button>
                  ))}
                  {editing?.day === i ? (
                    <TimeEditor
                      editing={editing}
                      taken={d.blocks.filter((_, j) => j !== editing.index)}
                      onChange={setEditing}
                      onOk={commitEdit}
                      onCancel={() => setEditing(null)}
                    />
                  ) : (
                    <button type="button" className={styles.add} aria-label={`Add hours on ${d.name}`} onClick={() => startAdd(i)}>
                      +
                    </button>
                  )}
                </>
              ) : (
                <span className={styles.unavailable}>Unavailable</span>
              )}
            </div>
            <button
              type="button"
              className={`${styles.copy} ${copyFrom === i ? styles.copyOn : ""} hit44`}
              aria-haspopup="dialog"
              aria-expanded={copyFrom === i}
              aria-label={`Copy ${d.name}’s hours`}
              onClick={() => {
                setEditing(null);
                setCopyFrom(copyFrom === i ? null : i);
              }}
            >
              Copy
            </button>
            {copyFrom === i && (
              <CopyPopover
                days={days}
                from={i}
                onCancel={() => setCopyFrom(null)}
                onCopy={(targets) => {
                  onCopyHours(i, targets);
                  setCopyFrom(null);
                }}
              />
            )}
          </li>
        ))}
      </ul>
      <p className={styles.note}>
        <Icon src="/icons/icon-shield.svg" size={14} />
        <span>
          Changes to your hours only apply to new bookings — calls already booked won’t change. Every request needs your approval, and unanswered
          requests expire after 48h or 2h before the call.
        </span>
      </p>
    </section>
  );
}
