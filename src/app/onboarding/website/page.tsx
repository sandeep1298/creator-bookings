"use client";

import { DM_Sans, Figtree, Urbanist } from "next/font/google";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { SitePreview } from "@/components/website/SitePreview";
import { useAppState, type SiteColor, type SiteFont } from "@/lib/app-state";
import { useGuard } from "@/lib/use-guard";
import styles from "./website.module.css";
import { Icon } from "@/components/ui/Icon";

// Font picker options (Figma shows each "Aa" sample in its own font). Weights cover the preview site.
const figtree = Figtree({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-figtree" });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-dm-sans" });
const urbanist = Urbanist({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-urbanist" });

const COLORS: { id: SiteColor; label: string; swatch: string; accent: string }[] = [
  // swatch = the circle as drawn; accent = the library's Accent/Primary mode used by the site
  { id: "purple", label: "Purple", swatch: "#592EFF", accent: "#592EFF" },
  { id: "charcoal", label: "Charcoal", swatch: "#000100", accent: "#2B2B2B" },
  { id: "orange", label: "Orange", swatch: "#FF4D00", accent: "#FF4D00" },
  { id: "red", label: "Red", swatch: "#E9281F", accent: "#E9281F" },
];

const FONTS: { id: SiteFont; cssVar: string; sampleClass: string }[] = [
  { id: "Geist", cssVar: "var(--font-geist)", sampleClass: styles.aaGeist },
  { id: "Figtree", cssVar: "var(--font-figtree), sans-serif", sampleClass: styles.aaFigtree },
  { id: "DM Sans", cssVar: "var(--font-dm-sans), sans-serif", sampleClass: styles.aaDmSans },
  { id: "Urbanist", cssVar: "var(--font-urbanist), sans-serif", sampleClass: styles.aaUrbanist },
];

const FEATURES = [
  { icon: "/icons/icon-image-19.svg", text: "Post exclusive content for your subscribers" },
  { icon: "/icons/icon-credit-card-19.svg", text: "Sell memberships & one-off unlocks" },
  { icon: "/icons/icon-link-simple-19.svg", text: "Replace every other bio link with this one" },
];

/** Scales the fixed 800px browser mockup down to fit narrow screens (1:1 at the designed width). */
function useFitScale(width: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(Math.min(1, el.clientWidth / width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);
  return { ref, scale };
}

// L10 — 3g Your Website (Preview + Customize) — New: 1:1909 (1440×1168).
export default function WebsitePage() {
  const router = useRouter();
  const { state, update } = useAppState();
  const ready = useGuard((s) => s.loggedIn && !!s.profile.username, "/onboarding/profile");
  const { ref, scale } = useFitScale(800);

  if (!ready) return null;
  const color = COLORS.find((c) => c.id === state.site.color) ?? COLORS[0];
  const font = FONTS.find((f) => f.id === state.site.font) ?? FONTS[0];
  const finish = () => router.push("/bookings/get-started");

  return (
    <main className={`${styles.page} ${figtree.variable} ${dmSans.variable} ${urbanist.variable}`}>
      <header className={styles.header}>
        <h1 className={styles.title}>Here&apos;s your website</h1>
        <p className={styles.subtitle}>Preview and customize the look — you can always change this later.</p>
      </header>

      <div className={styles.columns}>
        <div ref={ref} className={styles.previewFit} style={{ height: 763 * scale }}>
          <div
            className={styles.browser}
            style={{ transform: scale < 1 ? `scale(${scale})` : undefined, "--site-accent": color.accent, "--site-font": font.cssVar } as CSSProperties}
          >
            <div className={styles.chromeBar}>
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.url}>creators.app/{state.profile.username}</span>
            </div>
            <div className={styles.siteContent}>
              <SitePreview />
              {/* Figma draws a scrollbar here (track 9×719 #D9D9D9, thumb 7×51 #8A8A94) */}
              <span className={styles.scrollTrack} aria-hidden="true" />
              <span className={styles.scrollThumb} aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className={styles.side}>
          <section className={styles.panel} aria-labelledby="customize-title">
            <h2 id="customize-title" className={styles.panelTitle}>
              Make it yours
            </h2>
            <p className={styles.panelDesc}>Pick a look for your site. You can change this anytime.</p>
            <fieldset className={styles.group}>
              <legend className={styles.groupLabel}>Color</legend>
              <div className={styles.swatches}>
                {COLORS.map((c) => (
                  <label key={c.id} className={styles.swatch}>
                    <input
                      type="radio"
                      name="site-color"
                      className="visually-hidden"
                      checked={c.id === color.id}
                      onChange={() => update((s) => ({ site: { ...s.site, color: c.id } }))}
                    />
                    <span className={`${styles.swatchRing} ${c.id === color.id ? styles.swatchSelected : ""}`}>
                      <span className={styles.swatchDot} style={{ background: c.swatch }} />
                    </span>
                    <span className={styles.swatchLabel}>{c.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset className={styles.group}>
              <legend className={styles.groupLabel}>Font</legend>
              <div className={styles.fonts}>
                {FONTS.map((f) => (
                  <label key={f.id} className={`${styles.fontRow} ${f.id === font.id ? styles.fontSelected : ""}`}>
                    <input
                      type="radio"
                      name="site-font"
                      className="visually-hidden"
                      checked={f.id === font.id}
                      onChange={() => update((s) => ({ site: { ...s.site, font: f.id } }))}
                    />
                    <span className={`${styles.aa} ${f.sampleClass}`} aria-hidden="true">
                      Aa
                    </span>
                    <span className={styles.fontName}>{f.id}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </section>

          <section className={styles.features} aria-label="What you can do">
            {FEATURES.map((f) => (
              <p key={f.text} className={styles.feature}>
                { }
                <Icon src={f.icon} size={19} />
                <span>{f.text}</span>
              </p>
            ))}
          </section>
        </div>
      </div>

      <div className={styles.actions}>
        <button type="button" className={styles.complete} onClick={finish}>
          {/* Figma hug width 236 (build rule 2) */}
          <span className={styles.completeLabel}>Complete Building the Website</span>
        </button>
        <button type="button" className={styles.skip} onClick={finish}>
          Skip to Dashboard
        </button>
      </div>
    </main>
  );
}
