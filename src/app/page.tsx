import Link from "next/link";
import styles from "./landing.module.css";

// L0 — Landing Page — Lo-Fi (Dummy), Figma 1:1604 (1440×1396).
export default function LandingPage() {
  return (
    <div className={styles.page}>
      <header className={styles.nav}>
        <div className={styles.logo} role="img" aria-label="Logo placeholder" />
        <nav className={styles.links} aria-label="Main">
          <span>Nav 1</span>
          <span>Nav 2</span>
          <span>Nav 3</span>
          <span>Nav 4</span>
        </nav>
        <div className={styles.actions}>
          <Link href="/login" className={`${styles.signIn} hit44`}>
            Sign In
          </Link>
          <Link href="/login" className={`${styles.join} hit44`}>
            Join as a Creator
          </Link>
        </div>
      </header>

      <main className={styles.hero}>
        <p className={styles.eyebrow}>PLACEHOLDER EYEBROW TEXT</p>
        <h1 className={styles.headline}>Lo-Fi Dummy Headline Goes Here</h1>
        <p className={styles.body}>
          Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until
          content is finalized.
        </p>
        <div className={styles.ctaRow}>
          <Link href="/login" className={`${styles.primary} hit44`}>
            Get Started
          </Link>
          <button type="button" className={`${styles.secondary} hit44`}>
            Learn More
          </button>
        </div>
        <div className={styles.imagePlaceholder}>
          <span>IMAGE PLACEHOLDER</span>
        </div>
      </main>
    </div>
  );
}
