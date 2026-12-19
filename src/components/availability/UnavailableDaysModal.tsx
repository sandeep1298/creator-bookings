"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useDialog } from "@/lib/use-dialog";
import { BOOKED_CALLS, CALENDAR, calendarLabel, type Override } from "@/lib/availability";
import styles from "./UnavailableDaysModal.module.css";

const WEEK = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

/** C27 — Add unavailable days (Modal), 3:8199. Mock month: October 2026, today = Oct 12. */
export function UnavailableDaysModal({ overrides, onClose, onAdd }: { overrides: Override[]; onClose: () => void; onAdd: (o: Override) => void }) {
  const [from, setFrom] = useState<number | null>(null);
  const [to, setTo] = useState<number | null>(null);
  const [note, setNote] = useState("");

  const dialogRef = useRef<HTMLDivElement>(null);
  useDialog(dialogRef, { onClose, initialFocus: dialogRef });

  const blocked = (d: number) => overrides.some((o) => d >= o.from && d <= o.to);
  const past = (d: number) => d < CALENDAR.today;
  const end = to ?? from;

  function pick(d: number) {
    if (from === null || to !== null || d < from) {
      setFrom(d);
      setTo(null);
    } else {
      // a range may not run across days that are already unavailable
      const crosses = overrides.some((o) => o.from > from && o.from < d);
      if (crosses) {
        setFrom(d);
        setTo(null);
      } else setTo(d);
    }
  }

  const cells: (number | null)[] = [...Array(CALENDAR.firstWeekday).fill(null), ...Array.from({ length: CALENDAR.daysInMonth }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  const weeks = Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));
  const count = from !== null && end !== null ? end - from + 1 : 0;
  const affected = from !== null && end !== null ? BOOKED_CALLS.filter((c) => c.day >= from && c.day <= end) : [];
  const existing = overrides[0];

  return (
    <div className={styles.layer}>
      <div className={styles.scrim} onClick={onClose} aria-hidden="true" data-motion="scrim" />
      <div ref={dialogRef} tabIndex={-1} className={styles.modal} data-motion="modal" role="dialog" aria-modal="true" aria-labelledby="unavail-modal-title">
        <div className={styles.head}>
          <div className={styles.headText}>
            <h2 id="unavail-modal-title" className={styles.title}>
              Add unavailable days
            </h2>
            <p className={styles.sub}>Pick the days you’re not available. No one can book you on these days.</p>
          </div>
          <button type="button" className={`${styles.close} hit44`} aria-label="Close" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className={styles.calendar}>
          <div className={styles.calHead}>
            <button type="button" className={`${styles.nav} hit44`} aria-label="Previous month" disabled>
              <Icon src="/icons/icon-caret-left.svg" size={14} />
            </button>
            <p className={styles.month}>{CALENDAR.label}</p>
            <button type="button" className={`${styles.nav} hit44`} aria-label="Next month" disabled>
              <Icon src="/icons/icon-caret-right-3.svg" size={14} />
            </button>
          </div>
          <div className={styles.weekdays} aria-hidden="true">
            {WEEK.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>
          <div role="grid" aria-label={CALENDAR.label} className={styles.grid}>
            {weeks.map((w, wi) => (
              <div role="row" key={wi} className={styles.week}>
                {w.map((d, di) => {
                  if (d === null) return <span key={di} className={styles.cell} />;
                  const isStart = d === from;
                  const isEnd = d === end;
                  const inRange = from !== null && end !== null && d > from && d < end;
                  const disabled = past(d) || blocked(d);
                  const cls = [
                    styles.cell,
                    styles.day,
                    past(d) && styles.past,
                    blocked(d) && styles.blocked,
                    inRange && styles.mid,
                    isStart && styles.start,
                    isEnd && styles.end,
                  ];
                  return (
                    <button
                      type="button"
                      role="gridcell"
                      key={di}
                      aria-selected={isStart || isEnd || inRange}
                      aria-label={calendarLabel(d)}
                      disabled={disabled}
                      className={cls.filter(Boolean).join(" ")}
                      onClick={() => pick(d)}
                    >
                      {d}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
          {existing && (
            <p className={styles.calNote}>
              Oct {existing.range} is already unavailable ({existing.title})
            </p>
          )}
        </div>

        {count > 0 && from !== null && end !== null && (
          <p className={styles.summary}>
            <Icon src="/icons/icon-calendar-6.svg" size={14} />
            <span>
              {from === end ? calendarLabel(from) : `${calendarLabel(from)} – ${calendarLabel(end)}`} · {count} {count === 1 ? "day" : "days"} unavailable
            </span>
          </p>
        )}

        <div className={styles.noteField}>
          <label htmlFor="unavail-note" className={styles.noteLabel}>
            Note for yourself (optional)
          </label>
          <input id="unavail-note" className={styles.input} value={note} onChange={(e) => setNote(e.target.value)} />
        </div>

        {affected.length > 0 && (
          <div className={styles.affected} role="status">
            <p className={styles.affHead}>
              <Icon src="/icons/icon-warning-6.svg" size={14} />
              <span>
                {affected.length} booked {affected.length === 1 ? "call falls" : "calls fall"} on these days
              </span>
            </p>
            {affected.map((c) => (
              <p key={c.name} className={styles.call}>
                <span className={styles.callName}>{c.name}</span>
                <span className={styles.callDetail}>{c.detail}</span>
              </p>
            ))}
            <p className={styles.affNote}>These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your booking link to pick another time.</p>
          </div>
        )}

        <div className={styles.footer}>
          <button type="button" className={styles.cancel} onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className={styles.add}
            disabled={from === null}
            onClick={() =>
              from !== null &&
              end !== null &&
              onAdd({
                id: `off-${from}-${end}`,
                month: "OCT",
                range: from === end ? `${from}` : `${from}–${end}`,
                title: note.trim() || "Unavailable",
                sub: "Unavailable all day",
                from,
                to: end,
              })
            }
          >
            Add unavailable days
          </button>
        </div>
      </div>
    </div>
  );
}
