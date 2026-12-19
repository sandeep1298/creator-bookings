"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { AppShell } from "@/components/dashboard/AppShell";
import { Toast } from "@/components/ui/Toast";
import { REQUESTS, STATS, UPCOMING, type CallPhase, type CallRequest } from "@/lib/bookings-data";
import { CancelAllMenu } from "./CancelAllMenu";
import { Icon, PersonAvatar, SectionHead } from "./parts";
import styles from "./BookingsHome.module.css";
import { lazyOverlay } from "@/components/ui/lazy";

// Overlays are split into their own chunks: loaded on first open, not with the page.
const RequestPanel = lazyOverlay(() => import("./RequestPanel").then((m) => m.RequestPanel));
const DeclineModal = lazyOverlay(() => import("./DeclineModal").then((m) => m.DeclineModal));

const NEXT_CALL: Record<CallPhase, { chip: string; when: string; button: string; hint: string }> = {
  scheduled: { chip: "Next call", when: "in 2h 15m", button: "Opens at 3:50 PM", hint: "You can join 10 minutes before the call." },
  soon: { chip: "Next call", when: "in 8 min", button: "Join call", hint: "Check your camera and mic in the lobby before Kabir joins." },
  live: { chip: "Live now", when: "Started 2 min ago", button: "Join now", hint: "Kabir is waiting for you." },
};

/**
 * B2 — C1 Calls: Landing (Fans), 3:3860. States: C48 join window (?call=soon), C50 call started (?call=live),
 * C49 "⋯" → Cancel all upcoming calls, C23 side panel, C36 decline modal, C32 after decline (toast + Undo).
 */
export function BookingsHome() {
  const params = useSearchParams();
  const phase = (["soon", "live"].includes(params.get("call") ?? "") ? params.get("call") : "scheduled") as CallPhase;
  const [declined, setDeclined] = useState<string[]>([]);
  const [panel, setPanel] = useState<CallRequest | null>(null);
  const [declining, setDeclining] = useState<CallRequest | null>(null);
  const [toast, setToast] = useState<{ request: CallRequest } | null>(null);
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const requests = REQUESTS.filter((r) => !declined.includes(r.id));
  const next = NEXT_CALL[phase];

  return (
    <AppShell>
      <header className={styles.header}>
        <div className={styles.titleBlock}>
          <h1 className={styles.title}>Bookings</h1>
          <p className={styles.subtitle}>Manage 1:1 call requests from fans and brands, and your upcoming calls.</p>
        </div>
        <Link href="/bookings/availability" className={styles.manage}>
          <Icon src="/icons/icon-calendar-2.svg" size={16} />
          <span>Manage availability &amp; Pricing</span>
        </Link>
      </header>

      <section className={styles.statsBlock} aria-label="Overview">
        <div className={styles.stats}>
          {STATS.map((s) => (
            <div key={s.label} className={styles.stat}>
              <div className={styles.statInner}>
                <Icon src="/icons/icon-frame-2147233811.svg" size={19} />
                <div className={styles.statText}>
                  <p className={styles.statLabel}>{s.label}</p>
                  <p className={styles.statValue}>{s.value}</p>
                </div>
              </div>
              <p className={styles.trend}>
                <Icon src="/icons/icon-frame-2147233822.svg" size={21} />
                <span className={styles.trendText}>
                  <span className={styles.trendUp}>+12</span> from last week
                </span>
              </p>
            </div>
          ))}
        </div>
        <hr className={styles.rule} />
      </section>

      <div className={styles.body}>
        <div className={styles.left}>
          <div className={styles.toggleRow}>
            <button type="button" className={`${styles.pastLink} hit44`}>
              <span>Past calls</span>
              <Icon src="/icons/icon-caret-right.svg" size={12} />
            </button>
          </div>

          <section className={styles.group} aria-labelledby="needs-response">
            <SectionHead id="needs-response" label="NEEDS YOUR RESPONSE" count={requests.length} note="Unanswered requests expire after 48h, or 2h before the call" />
            {requests.map((r) => (
              <article key={r.id} className={`${styles.request} ${panel?.id === r.id ? styles.requestSelected : ""}`}>
                <div className={styles.reqTop}>
                  <div className={styles.reqWho}>
                    <PersonAvatar avatar={r.avatar} />
                    <div className={styles.reqWhoText}>
                      <div className={styles.nameRow}>
                        <h3 className={styles.reqName}>{r.name}</h3>
                        <span className={styles.chip}>
                          <Icon src={r.kind === "Video" ? "/icons/icon-video-camera.svg" : "/icons/icon-phone.svg"} size={12} />
                          {r.kind} · {r.duration}
                        </span>
                      </div>
                      <p className={styles.handle}>{r.handle}</p>
                    </div>
                  </div>
                  <div className={styles.price}>
                    <p className={styles.priceValue}>{r.price}</p>
                    <span className={`${styles.chip} ${styles.amber}`}>
                      <Icon src="/icons/icon-clock.svg" size={11} />
                      {r.respondIn}
                    </span>
                  </div>
                </div>
                <div className={styles.meta}>
                  <p className={styles.when}>
                    <Icon src="/icons/icon-calendar-3.svg" size={14} />
                    {r.when}
                  </p>
                  {r.conflict && (
                    <p className={styles.conflict}>
                      <Icon src="/icons/icon-clock-2.svg" size={11} />
                      {r.conflict}
                    </p>
                  )}
                </div>
                <div className={styles.actions}>
                  <button type="button" className={`${styles.detailsLink} hit44`} onClick={() => setPanel(r)}>
                    <span>View details</span>
                    <Icon src="/icons/icon-caret-right.svg" size={12} />
                  </button>
                  <span className={styles.flex} />
                  <button type="button" className={`${styles.btnOutline} ${styles.w78}`} onClick={() => setDeclining(r)}>
                    Decline
                  </button>
                  <button type="button" className={`${styles.btnDark} ${styles.w73}`} onClick={() => setDeclined((d) => [...d, r.id])}>
                    Accept
                  </button>
                </div>
              </article>
            ))}
          </section>

          <section className={styles.group} aria-labelledby="upcoming">
            <SectionHead id="upcoming" label="UPCOMING" count={UPCOMING.length} />
            <ul className={styles.upcoming}>
              {UPCOMING.map((u, i) => (
                <li key={u.id} className={styles.upRow}>
                  <div className={`${styles.dateTile} ${u.today ? styles.dateToday : ""}`}>
                    <span className={styles.dateLabel}>{u.dayLabel}</span>
                    <span className={styles.dateDay}>{u.day}</span>
                  </div>
                  <div className={styles.upPerson}>
                    <PersonAvatar avatar={u.avatar} />
                    <div className={styles.upInfo}>
                      <p className={styles.upName}>{u.name}</p>
                      <p className={styles.upMeta}>
                        <Icon src={u.kind === "Video" ? "/icons/icon-video-camera-2.svg" : "/icons/icon-phone-2.svg"} size={13} />
                        <span>{u.meta}</span>
                      </p>
                    </div>
                  </div>
                  {i === 0 ? (
                    phase === "scheduled" ? (
                      <span className={styles.startsChip}>
                        <Icon src="/icons/icon-clock-3.svg" size={12} />
                        Starts in 2h 15m
                      </span>
                    ) : (
                      <>
                        {phase === "soon" ? (
                          <span className={`${styles.startsChip} ${styles.soonChip}`}>
                            <Icon src="/icons/icon-clock-4.svg" size={12} />
                            Starts in 8 min
                          </span>
                        ) : (
                          <span className={`${styles.startsChip} ${styles.liveChip}`}>
                            <span className={styles.liveDot} data-motion="pulse" />
                            Live
                          </span>
                        )}
                        <button type="button" className={`${styles.joinBtn} ${phase === "live" ? styles.joinLive : ""}`}>
                          <Icon src="/icons/icon-video-camera-3.svg" size={14} />
                          {phase === "live" ? "Join now" : "Join"}
                        </button>
                      </>
                    )
                  ) : (
                    <button type="button" className={`${styles.btnOutline} ${styles.w74}`}>
                      Details
                    </button>
                  )}
                  <button
                    type="button"
                    className={styles.more}
                    aria-label={`More actions for ${u.name}`}
                    aria-haspopup="menu"
                    aria-expanded={menuFor === u.id}
                    onClick={() => setMenuFor((v) => (v === u.id ? null : u.id))}
                  >
                    <span className={styles.moreGlyph}>⋯</span>
                  </button>
                </li>
              ))}
            </ul>
            {menuFor && <CancelAllMenu onClose={() => setMenuFor(null)} />}
          </section>
        </div>

        <aside className={styles.right} aria-label="Next call and AI agent">
          <section className={styles.nextCall} aria-label="Next call">
            <div className={styles.ncHead}>
              <span className={styles.ncChip}>{next.chip}</span>
              <span className={styles.flex} />
              <span className={styles.ncWhen}>{next.when}</span>
            </div>
            <div className={styles.ncPerson}>
              <span className={styles.ncAvatar}>K</span>
              <div className={styles.ncText}>
                <p className={styles.ncName}>Kabir Singh</p>
                <p className={styles.ncMeta}>Today · 4:00 PM · Video · 30 min</p>
              </div>
            </div>
            <button type="button" className={`${styles.ncButton} ${styles[`nc_${phase}`]}`} disabled={phase === "scheduled"}>
              {next.button}
            </button>
            <p className={styles.ncHint}>{next.hint}</p>
          </section>
          <section className={styles.ai}>
            <Icon src="/icons/icon-sparkle.svg" size={16} />
            <p className={styles.aiText}>Your AI agent spoke with 2 brands — Zomato and Lenskart</p>
            <button type="button" className={`${styles.aiLink} hit44`}>
              <span>View all</span>
              <Icon src="/icons/icon-caret-right-2.svg" size={12} />
            </button>
          </section>
        </aside>
      </div>

      {panel && (
        <RequestPanel
          request={panel}
          onClose={() => setPanel(null)}
          onDecline={() => setDeclining(panel)}
          onAccept={() => {
            setDeclined((d) => [...d, panel.id]);
            setPanel(null);
          }}
        />
      )}
      {declining && (
        <DeclineModal
          request={declining}
          onClose={() => setDeclining(null)}
          onShowDetails={() => {
            setPanel(declining);
            setDeclining(null);
          }}
          onDecline={() => {
            setDeclined((d) => [...d, declining.id]);
            setToast({ request: declining });
            setDeclining(null);
            setPanel(null);
          }}
        />
      )}
      {toast && (
        <Toast
          message={`Request declined · ${toast.request.firstName} is refunded ${toast.request.price}`}
          action="Undo"
          duration={8000}
          onDismiss={() => setToast(null)}
          onAction={() => {
            setDeclined((d) => d.filter((id) => id !== toast.request.id));
            setToast(null);
          }}
        />
      )}
    </AppShell>
  );
}
