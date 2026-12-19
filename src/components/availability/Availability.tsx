"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type KeyboardEvent } from "react";
import { AppShell } from "@/components/dashboard/AppShell";
import { CeilText } from "@/components/ui/CeilText";
import { Icon } from "@/components/ui/Icon";
import { Toast } from "@/components/ui/Toast";
import { TIMEZONES } from "@/lib/availability";
import { BookingLinkBar } from "./BookingLinkBar";
import { BarterCard, BookingRulesCard, UnavailableDaysCard } from "./SideCards";
import { useAvailabilityStore } from "./useAvailabilityStore";
import { useUnsavedGuard } from "./useUnsavedGuard";
import { WeeklyHours } from "./WeeklyHours";
import styles from "./Availability.module.css";
import { lazyOverlay } from "@/components/ui/lazy";

const UnsavedModal = lazyOverlay(() => import("./UnsavedModal").then((m) => m.UnsavedModal));
const HERE = "/bookings/availability";

/**
 * B1 — C5 Availability (3:6514), standard header with Availability | Pricing tabs (decision B).
 * States: C25 add hours (inline edit), C26 / C26b copy hours, C27 add unavailable days, C40 saving, C40b saved toast,
 * C41 unsaved changes on leave, C42 unsaved changes when switching to Pricing.
 * This component only composes the page; state lives in useAvailabilityStore, the leave guard in useUnsavedGuard.
 */
export function Availability() {
  const router = useRouter();
  const store = useAvailabilityStore();
  const { model, dirty, saving } = store;
  const [leave, setLeave] = useUnsavedGuard(dirty, HERE);
  const [toast, setToast] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const save = (after?: () => void) =>
    store.save(() => {
      setToast(true);
      after?.();
    });

  // Pricing is not designed: the tab only matters when it would discard changes (C42).
  const openPricing = () => dirty && setLeave({ kind: "tab" });

  // ARIA tabs: ←/→ (and Home/End) move between the two tabs.
  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = tabRefs.current.indexOf(document.activeElement as HTMLButtonElement);
    const next = e.key === "ArrowRight" || e.key === "End" ? 1 : e.key === "ArrowLeft" || e.key === "Home" ? 0 : -1;
    if (i < 0 || next < 0) return;
    e.preventDefault();
    tabRefs.current[next]?.focus();
  };

  return (
    <AppShell mainClassName={styles.main}>
      <Link href="/bookings" className={`${styles.back} hit44`}>
        <Icon src="/icons/icon-arrow-left.svg" size={14} />
        <span>Bookings</span>
      </Link>

      <header className={styles.header}>
        <div className={styles.titleBlock}>
          <h1 className={styles.title}>Availability &amp; pricing</h1>
          <p className={styles.subtitle}>Set when people can book you, and what your calls cost.</p>
        </div>
        <label className={styles.timezone}>
          <Icon src="/icons/icon-globe-2.svg" size={14} />
          <CeilText aria-hidden="true">{model.timezone}</CeilText>
          <Icon src="/icons/icon-caret-down-5.svg" size={12} />
          <select aria-label="Time zone" value={model.timezone} onChange={(e) => store.setTimezone(e.target.value)}>
            {TIMEZONES.map((z) => (
              <option key={z}>{z}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className={`${styles.save} ${saving ? styles.saving : dirty ? styles.saveReady : ""}`}
          disabled={!dirty || saving}
          aria-busy={saving}
          onClick={() => save()}
        >
          <CeilText>{saving ? "Saving…" : "Save availability"}</CeilText>
        </button>
      </header>

      <div className={styles.tabs} role="tablist" aria-label="Availability and pricing" onKeyDown={onTabKey}>
        <button
          ref={(el) => {
            tabRefs.current[0] = el;
          }}
          type="button"
          role="tab"
          id="tab-availability"
          aria-selected="true"
          aria-controls="panel-availability"
          className={`${styles.tab} ${styles.tabOn}`}
        >
          <Icon src="/icons/icon-calendar-5.svg" size={15} />
          <span>Availability</span>
        </button>
        <button
          ref={(el) => {
            tabRefs.current[1] = el;
          }}
          type="button"
          role="tab"
          id="tab-pricing"
          aria-selected="false"
          tabIndex={-1}
          className={styles.tab}
          onClick={openPricing}
        >
          <Icon src="/icons/icon-currency-circle-dollar.svg" size={15} />
          <span>Pricing</span>
        </button>
      </div>

      <div className={styles.body} role="tabpanel" id="panel-availability" aria-labelledby="tab-availability">
        {/* Remounted on save so an open editor or popover closes, as in C40. */}
        <WeeklyHours
          key={`${store.saveCount}-${saving}`}
          days={model.days}
          onToggleDay={store.toggleDay}
          onPutBlock={store.putBlock}
          onCopyHours={store.copyHours}
        />
        <div className={styles.right}>
          <UnavailableDaysCard overrides={model.overrides} onAdd={store.addOverride} onRemove={store.removeOverride} />
          <BookingRulesCard rules={model.rules} onChange={store.setRule} onReset={store.resetRules} />
          <BarterCard />
        </div>
      </div>

      <BookingLinkBar />

      {leave && (
        <UnsavedModal
          kind={leave.kind}
          onDiscard={() => {
            store.discard();
            const target = leave.kind === "leave" ? leave.href : null;
            setLeave(null);
            if (target) router.push(target);
          }}
          onSave={() => {
            const target = leave.kind === "leave" ? leave.href : null;
            setLeave(null);
            save(() => target && router.push(target));
          }}
          onStay={() => setLeave(null)}
        />
      )}

      {toast && <Toast tone="saved" message="Availability saved · Your booked calls stay as they are" duration={4000} onDismiss={() => setToast(false)} />}
    </AppShell>
  );
}
