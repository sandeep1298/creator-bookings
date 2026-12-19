"use client";

import { useRef, useState } from "react";
import { CeilText } from "@/components/ui/CeilText";
import { Icon } from "@/components/ui/Icon";
import { formatBlock, sameBlocks, type Day } from "@/lib/availability";
import { useDialog } from "@/lib/use-dialog";
import styles from "./Availability.module.css";

interface CopyPopoverProps {
  days: Day[];
  from: number;
  onCancel: () => void;
  onCopy: (targets: number[]) => void;
}

/** C26 / C26b "Popover / Copy hours". Non-modal: Escape or a click outside closes it; focus returns to "Copy". */
export function CopyPopover({ days, from, onCancel, onCopy }: CopyPopoverProps) {
  const ref = useRef<HTMLDivElement>(null);
  useDialog(ref, { onClose: onCancel, initialFocus: ref, modal: false });

  const src = days[from];
  const others = days.map((d, i) => ({ d, i })).filter((x) => x.i !== from);
  const same = others.filter((x) => sameBlocks(x.d, src));
  const selectable = others.filter((x) => !sameBlocks(x.d, src));
  const weekdays = selectable.filter((x) => x.i < 5 && x.d.on);
  // Default: available weekdays that differ; if there are none, the weekend days that are on.
  const [checked, setChecked] = useState<number[]>(() => (weekdays.length ? weekdays : selectable.filter((x) => x.d.on)).map((x) => x.i));
  const n = checked.length;
  const label = n === 1 ? `Copy to ${days[checked[0]].name}` : `Copy to ${n} days`;
  const sameList = same.map((x) => x.d.short);
  const sameText = sameList.length > 1 ? `${sameList.slice(0, -1).join(", ")} and ${sameList[sameList.length - 1]}` : sameList[0];

  return (
    <div ref={ref} tabIndex={-1} className={styles.popover} data-motion="popover" role="dialog" aria-label={`Copy ${src.name}’s hours`}>
      <p className={styles.popTitle}>Copy {src.name}’s hours to</p>
      <p className={styles.popSub}>{src.on ? src.blocks.map(formatBlock).join(", ") : "Unavailable"}</p>
      {same.length > 0 && (
        <p className={styles.popNote}>
          {sameText} already {same.length === 1 ? "has" : "have"} these hours — nothing to copy there.
        </p>
      )}
      {others.map(({ d, i }) => {
        const isSame = sameBlocks(d, src);
        const on = isSame || checked.includes(i);
        return (
          <label key={d.name} className={`${styles.popOpt} ${isSame ? styles.popOptSame : ""}`}>
            <input
              type="checkbox"
              className="visually-hidden"
              disabled={isSame}
              checked={on}
              onChange={() => setChecked((c) => (c.includes(i) ? c.filter((x) => x !== i) : [...c, i]))}
            />
            {isSame ? (
              <span className={styles.cbSame} aria-hidden="true">
                <Icon src="/icons/icon-check-3.svg" size={12} />
              </span>
            ) : on ? (
              <Icon src="/icons/icon-cb.svg" size={18} />
            ) : (
              <span className={styles.cbOff} aria-hidden="true" />
            )}
            <span className={styles.popDay}>{d.name}</span>
            {isSame ? <span className={styles.popHint}>Same hours</span> : !d.on ? <span className={styles.popHint}>Turns it on</span> : null}
          </label>
        );
      })}
      <p className={styles.popFoot}>Replaces the hours on the days you pick.</p>
      <div className={styles.popActions}>
        <button type="button" className={styles.popCancel} onClick={onCancel}>
          <CeilText>Cancel</CeilText>
        </button>
        <button type="button" className={styles.popCopy} disabled={n === 0} onClick={() => onCopy(checked)}>
          <CeilText>{n === 0 ? "Copy" : label}</CeilText>
        </button>
      </div>
    </div>
  );
}
