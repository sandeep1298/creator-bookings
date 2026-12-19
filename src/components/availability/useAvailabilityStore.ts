"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { INITIAL_AVAILABILITY, RECOMMENDED_RULES, type Availability, type Block, type Day, type Override, type Rules } from "@/lib/availability";

const STORAGE_KEY = "creators-availability";
const SAVE_DELAY = 900; // mock network time, long enough to show C40 "Saving…"
const DEFAULT_DAY: Block = { start: 10 * 60, end: 18 * 60 }; // assumption: a day turned on with no hours gets 10:00 AM – 6:00 PM

/**
 * State for the Availability page: the edited model, the last saved copy (kept for the session), the dirty flag and
 * every edit as a named action. UI components only call actions; they never reshape the model themselves.
 */
export function useAvailabilityStore() {
  const [saved, setSaved] = useState<Availability>(INITIAL_AVAILABILITY);
  const [model, setModel] = useState<Availability>(INITIAL_AVAILABILITY);
  const [saving, setSaving] = useState(false);
  const [saveCount, setSaveCount] = useState(0);

  // One-time hydration from the session, so saved hours survive a refresh.
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const m = JSON.parse(raw) as Availability;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from storage
      setSaved(m);
      setModel(m);
    } catch {
      /* ignore unreadable storage */
    }
  }, []);

  const dirty = useMemo(() => JSON.stringify(model) !== JSON.stringify(saved), [model, saved]);

  const save = useCallback(
    (after?: () => void) => {
      setSaving(true);
      setTimeout(() => {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(model));
        setSaved(model);
        setSaving(false);
        setSaveCount((c) => c + 1);
        after?.();
      }, SAVE_DELAY);
    },
    [model],
  );

  const discard = useCallback(() => setModel(saved), [saved]);

  const actions = useMemo(() => {
    const setDay = (i: number, f: (d: Day) => Day) => setModel((m) => ({ ...m, days: m.days.map((d, j) => (j === i ? f(d) : d)) }));
    return {
      setTimezone: (timezone: string) => setModel((m) => ({ ...m, timezone })),
      toggleDay: (i: number) => setDay(i, (d) => (d.on ? { ...d, on: false } : { ...d, on: true, blocks: d.blocks.length ? d.blocks : [{ ...DEFAULT_DAY }] })),
      /** Adds (index null) or replaces a block; ignored unless it ends after it starts. */
      putBlock: (day: number, index: number | null, block: Block) => {
        if (block.end <= block.start) return;
        setDay(day, (d) => {
          const blocks = index === null ? [...d.blocks, block] : d.blocks.map((b, j) => (j === index ? block : b));
          return { ...d, on: true, blocks: [...blocks].sort((a, b) => a.start - b.start) };
        });
      },
      copyHours: (from: number, targets: number[]) =>
        setModel((m) => {
          const src = m.days[from];
          return { ...m, days: m.days.map((x, j) => (targets.includes(j) ? { ...x, on: src.on, blocks: src.blocks.map((b) => ({ ...b })) } : x)) };
        }),
      addOverride: (o: Override) => setModel((m) => ({ ...m, overrides: [...m.overrides, o] })),
      removeOverride: (id: string) => setModel((m) => ({ ...m, overrides: m.overrides.filter((x) => x.id !== id) })),
      setRule: (k: keyof Rules, v: string) => setModel((m) => ({ ...m, rules: { ...m.rules, [k]: v } })),
      resetRules: () => setModel((m) => ({ ...m, rules: RECOMMENDED_RULES })),
    };
  }, []);

  return { model, dirty, saving, saveCount, save, discard, ...actions };
}
