import Link from "next/link";
import { AppShell } from "@/components/dashboard/AppShell";
import { Icon } from "@/components/ui/Icon";
import styles from "./get-started.module.css";

export const metadata = { title: "Bookings · Creators.app" };


// B0 — C0 (alt) Bookings: First-time intro (Hero + Get started), Figma 3:6382.
export default function GetStartedPage() {
  return (
    <AppShell mainClassName={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>Bookings</h1>
        <p className={styles.subtitle}>Get booked for 1:1 calls by fans and brands.</p>
      </header>

      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.copy}>
          <p className={styles.eyebrow}>BOOKINGS · 1:1 CALLS</p>
          <h2 id="hero-title" className={styles.headline}>
            Get paid for your time,
            <br />
            and let brands come to you
          </h2>
          <p className={styles.body}>
            Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and approve every request.
          </p>
          <div>
            <Link href="/bookings/availability" className={styles.cta}>
              <span>Set up bookings</span>
              <Icon src="/icons/icon-arrow-up-right-4.svg" size={16} />
            </Link>
          </div>
          <p className={styles.fine}>Takes about 3 minutes. Nothing goes live until you share your link.</p>
        </div>

        {/* Decorative preview (Figma "Visual") */}
        <div className={styles.visual} aria-hidden="true">
          <span className={`${styles.ring} ${styles.ring1}`} />
          <span className={`${styles.ring} ${styles.ring2}`} />
          <span className={`${styles.ring} ${styles.ring3}`} />
          <div className={styles.preview}>
            <div className={styles.pvTop}>
              <span className={styles.pvAvatar}>P</span>
              <span className={styles.pvText}>
                <span className={styles.pvName}>Priya Sharma</span>
                <span className={styles.pvMeta}>Video · 30 min · Thu 4:00 PM</span>
              </span>
              <span className={styles.pvPrice}>₹1,500</span>
            </div>
            <div className={styles.pvButtons}>
              <span className={styles.pvDecline}>Decline</span>
              <span className={styles.pvAccept}>Accept</span>
            </div>
          </div>
          <span className={styles.tag}>
            <Icon src="/icons/icon-handshake-6.svg" size={12} />
            Nike wants a collab call
          </span>
        </div>
      </section>

      <section className={styles.started} aria-labelledby="started-title">
        <div className={styles.startedHead}>
          <h2 id="started-title" className={styles.startedLabel}>
            GET STARTED · 2 STEPS + 2 s OPTIONAL
          </h2>
          <span className={styles.flex} />
          <span className={styles.progress} aria-hidden="true">
            <span />
            <span />
          </span>
          <span className={styles.done}>0 of 2 done</span>
        </div>
        <div className={styles.steps}>
          <div className={styles.step}>
            <span className={styles.num}>1</span>
            <h3 className={styles.stepTitle}>Set your hours &amp; prices</h3>
            <p className={styles.stepDesc}>Pick when people can book you and what each call costs — all on one page.</p>
            <span className={styles.spacer} />
            <div>
              <Link href="/bookings/availability" className={styles.stepBtn}>
                <Icon src="/icons/icon-calendar-4.svg" size={14} />
                <span>Set hours &amp; prices</span>
              </Link>
            </div>
          </div>
          <div className={styles.step}>
            <span className={styles.num}>2</span>
            <div className={styles.titleRow}>
              <h3 className={styles.stepTitle}>Let AI take brand calls</h3>
              <span className={styles.chip}>Optional</span>
            </div>
            <p className={styles.stepDesc}>Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.</p>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
