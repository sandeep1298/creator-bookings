"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppState } from "@/lib/app-state";
import styles from "./Sidebar.module.css";
import { Icon } from "@/components/ui/Icon";

// Sidebar (Figma C0/C1/C5 version with all items — decision B). 266 wide, padding 24/20, gap 20.
const GROUPS: { label: string; items: { label: string; icon: string; href?: string; badge?: string }[] }[] = [
  {
    label: "OVERVIEW",
    items: [
      { label: "Home", icon: "/icons/icon-house.svg", href: "/home" },
      { label: "Bookings", icon: "/icons/icon-calendar.svg", href: "/bookings" },
      { label: "Messages", icon: "/icons/icon-chat-circle-dots.svg" },
      { label: "Analytics", icon: "/icons/icon-chart-bar.svg" },
    ],
  },
  {
    label: "MAIN",
    items: [
      { label: "Brands & Work", icon: "/icons/icon-handshake.svg", badge: "3" },
      { label: "DM Automation", icon: "/icons/icon-lightning.svg" },
      { label: "Scheduling Posts", icon: "/icons/icon-images.svg" },
    ],
  },
  {
    label: "MORE",
    items: [
      { label: "Wallet & Earnings", icon: "/icons/icon-wallet.svg" },
      { label: "Learn & Earn ", icon: "/icons/icon-book-open.svg" },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { state } = useAppState();
  const username = state.profile.username || "aanya";
  const initials =
    state.profile.firstName && state.profile.lastName ? `${state.profile.firstName[0]}${state.profile.lastName[0]}`.toUpperCase() : "AK";

  return (
    <aside className={styles.sidebar} aria-label="Sidebar">
      <Link href="/bookings" className={styles.brand}>
        <span className={styles.logo} aria-hidden="true" />
        <span className="ink-down">Creators.app</span>
      </Link>

      <div className={styles.website}>
        <p className={styles.websiteLabel}>YOUR WEBSITE</p>
        <Link href="/onboarding/website" className={styles.pill}>
          <span className={styles.avatar}>{initials}</span>
          <span className={styles.pillText}>creators.app/{username}</span>
          { }
          <Icon src="/icons/icon-caret-down-2.svg" size={16} className={styles.pillCaret} />
        </Link>
      </div>

      <nav className={styles.nav} aria-label="Dashboard">
        {GROUPS.map((g) => (
          <div key={g.label} className={styles.group}>
            <p className={styles.groupLabel}>{g.label}</p>
            {g.items.map((it) => {
              const active = it.href && (pathname === it.href || pathname.startsWith(`${it.href}/`));
              const content = (
                <>
                  <span className={styles.itemMain}>
                    { }
                    <Icon src={it.icon} size={16} />
                    <span className="ink-down">{it.label}</span>
                  </span>
                  {it.badge && (
                    <span className={styles.badge} aria-label={`${it.badge} new`}>
                      {it.badge}
                    </span>
                  )}
                </>
              );
              return it.href ? (
                <Link key={it.label} href={it.href} className={`${styles.item} ${active ? styles.active : ""}`} aria-current={active ? "page" : undefined}>
                  {content}
                </Link>
              ) : (
                // Not designed yet: shown as in the design, but not a link.
                <span key={it.label} className={`${styles.item} ${styles.inert}`} aria-disabled="true">
                  {content}
                </span>
              );
            })}
          </div>
        ))}
      </nav>

      <div className={styles.spacer} />

      <div className={styles.account}>
        <span className={styles.avatar}>KD</span>
        <span className={styles.accountText}>
          <span className={styles.accountName}>Karina Dang</span>
          <span className={styles.accountEmail}>karinadang.design@gmail.com</span>
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icons/icon-frame-41.svg" alt="" width={16} height={33} />
      </div>
    </aside>
  );
}
