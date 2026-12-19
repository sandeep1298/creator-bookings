import { Suspense, type ReactNode } from "react";
import { CallNotification } from "./CallNotification";
import { Sidebar } from "./Sidebar";
import styles from "./AppShell.module.css";

/** Dashboard layout: sticky 266px sidebar + main column (Figma "Main": 1180 wide, padding 32/40/48/40, content from x=300). */
export function AppShell({ children, mainClassName }: { children: ReactNode; mainClassName?: string }) {
  return (
    <div className={styles.shell}>
      <Sidebar />
      <main className={`${styles.main} ${mainClassName ?? ""}`}>{children}</main>
      <Suspense>
        <CallNotification />
      </Suspense>
    </div>
  );
}
