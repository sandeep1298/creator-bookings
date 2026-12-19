"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { TIME_OPTIONS, formatTime, type Block } from "@/lib/availability";
import styles from "./Availability.module.css";

export type Editing = { day: number; index: number | null; start: number; end: number; open: "start" | "end" | null };

interface TimeEditorProps {
  editing: Editing;
  /** Other blocks on the same day: their times show as "In use". */
  taken: Block[];
  onChange: (e: Editing) => void;
  onOk: () => void;
  onCancel: () => void;
}

/** C25 "New block (editing)": start / end selects, ✓ and ✕, with the time list dropdown. */
export function TimeEditor({ editing, taken, onChange, onOk, onCancel }: TimeEditorProps) {
  const inUse = (t: number) => taken.some((b) => t >= b.start && t <= b.end);
  const ref = useRef<HTMLDivElement>(null);
  const triggers = useRef<Record<"start" | "end", HTMLButtonElement | null>>({ start: null, end: null });

  // A click outside the editor closes an open time list.
  useEffect(() => {
    if (!editing.open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onChange({ ...editing, open: null });
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [editing, onChange]);

  const closeList = (which: "start" | "end") => {
    onChange({ ...editing, open: null });
    triggers.current[which]?.focus();
  };

  const select = (which: "start" | "end") => {
    const value = editing[which];
    const open = editing.open === which;
    const name = which === "start" ? "Start time" : "End time";
    return (
      <div className={styles.selWrap}>
        <button
          ref={(el) => {
            triggers.current[which] = el;
          }}
          type="button"
          className={`${styles.timeSelect} ${open ? styles.timeSelectOpen : ""}`}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={`${name}: ${formatTime(value)}`}
          onClick={() => onChange({ ...editing, open: open ? null : which })}
        >
          <span>{formatTime(value)}</span>
          <Icon src="/icons/icon-caret-down-7.svg" size={11} />
        </button>
        {open && (
          <TimeList
            label={name}
            value={value}
            inUse={inUse}
            onPick={(t) => {
              onChange({ ...editing, [which]: t, open: null });
              triggers.current[which]?.focus();
            }}
            onClose={() => closeList(which)}
          />
        )}
      </div>
    );
  };

  return (
    <div ref={ref} className={styles.editor} onKeyDown={(e) => e.key === "Escape" && onCancel()}>
      {select("start")}
      <span className={styles.dash} aria-hidden="true">
        –
      </span>
      {select("end")}
      <button type="button" className={styles.ok} aria-label="Add these hours" onClick={onOk}>
        <Icon src="/icons/icon-ok.svg" size={28} />
      </button>
      <button type="button" className={styles.no} aria-label="Cancel" onClick={onCancel}>
        ✕
      </button>
    </div>
  );
}

const ROW = 33; // option row height (Figma)

interface TimeListProps {
  label: string;
  value: number;
  inUse: (t: number) => boolean;
  onPick: (t: number) => void;
  onClose: () => void;
}

/**
 * Listbox of half-hour times. Keyboard: ↑/↓ move between free times, Home/End jump, Enter/Space pick,
 * Escape closes the list only. One Tab stop (roving tabindex) instead of one per time.
 */
function TimeList({ label, value, inUse, onPick, onClose }: TimeListProps) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    // Show the selected time as the 3rd row (as in Figma: 6:00, 6:30, [7:00], 7:30…) and focus it.
    const idx = TIME_OPTIONS.indexOf(value);
    if (idx >= 0) el.scrollTop = Math.max(0, (idx - 2) * ROW);
    el.querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus({ preventScroll: true });
  }, [value]);

  const onKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    const items = [...(listRef.current?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)") ?? [])];
    const i = items.indexOf(document.activeElement as HTMLButtonElement);
    const go = (n: number) => {
      e.preventDefault();
      items[Math.max(0, Math.min(items.length - 1, n))]?.focus();
    };
    if (e.key === "ArrowDown") go(i + 1);
    else if (e.key === "ArrowUp") go(i - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(items.length - 1);
    else if (e.key === "Escape" || e.key === "Tab") {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation(); // close the list, keep the editor open
      }
      onClose();
    }
  };

  return (
    <div className={styles.timeList} data-motion="menu">
      <ul ref={listRef} role="listbox" aria-label={label} className={styles.timeOptions} onKeyDown={onKeyDown}>
        {TIME_OPTIONS.map((t) => {
          const used = inUse(t);
          const sel = t === value;
          return (
            <li key={t} role="none">
              <button
                type="button"
                role="option"
                aria-selected={sel}
                tabIndex={sel ? 0 : -1}
                disabled={used}
                className={`${styles.opt} ${sel ? styles.optSel : ""}`}
                onClick={() => onPick(t)}
              >
                <span className={styles.optText}>{formatTime(t)}</span>
                {used && <span className={styles.inUse}>In use</span>}
                {sel && <Icon src="/icons/icon-check-3.svg" size={12} />}
              </button>
            </li>
          );
        })}
      </ul>
      <div className={styles.listDivider} aria-hidden="true" />
      <p className={styles.listHint}>Times already in your hours are greyed out.</p>
    </div>
  );
}
