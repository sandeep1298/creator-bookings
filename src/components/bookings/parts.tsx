/* eslint-disable @next/next/no-img-element -- exported Figma icons/crops at their exact sizes */
import type { Avatar } from "@/lib/bookings-data";
import styles from "./parts.module.css";

/** 24px people avatar: ellipse fill + masked photo (Figma "Avatars People"). */
export function PersonAvatar({ avatar, size = 24 }: { avatar: Avatar; size?: number }) {
  const k = size / 24;
  return (
    <span className={styles.avatar} style={{ width: size, height: size, background: avatar.bg }} aria-hidden="true">
      <img
        src={avatar.src}
        alt=""
        className={avatar.fit === "cover" ? styles.cover : undefined}
        style={{ left: avatar.box.x * k, top: avatar.box.y * k, width: avatar.box.w * k, height: avatar.box.h * k }}
      />
    </span>
  );
}

/** Section head: "NEEDS YOUR RESPONSE" + count badge (+ optional right note). */
export function SectionHead({ label, count, note, id }: { label: string; count: number; note?: string; id?: string }) {
  return (
    <div className={styles.sectionHead}>
      <h2 id={id} className={styles.sectionLabel}>
        {label}
      </h2>
      <span className={styles.countBadge}>{count}</span>
      <span className={styles.flex} />
      {note && <span className={styles.sectionNote}>{note}</span>}
    </div>
  );
}

export { Icon } from "@/components/ui/Icon";
