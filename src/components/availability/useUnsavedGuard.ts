"use client";

import { useEffect, useState } from "react";

export type Leave = { kind: "leave"; href: string } | { kind: "tab" } | null;

/**
 * While there are unsaved changes: the browser asks before a reload or tab close, and in-app links to other pages
 * are held so the page can show C41 "Save changes?". Links marked `data-keep` (opening in a new context) pass through.
 */
export function useUnsavedGuard(dirty: boolean, here: string) {
  const [leave, setLeave] = useState<Leave>(null);
  useEffect(() => {
    if (!dirty) return;
    const beforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.dataset.keep) return;
      const href = a.getAttribute("href")!;
      if (href.startsWith("/") && href !== here) {
        e.preventDefault();
        e.stopPropagation();
        setLeave({ kind: "leave", href });
      }
    };
    window.addEventListener("beforeunload", beforeUnload);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("beforeunload", beforeUnload);
      document.removeEventListener("click", onClick, true);
    };
  }, [dirty, here]);
  return [leave, setLeave] as const;
}
