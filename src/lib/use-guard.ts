"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAppState, type AppState } from "@/lib/app-state";

/** Redirect to `to` once state is loaded if `ok(state)` is false (e.g. opening a later step directly). */
export function useGuard(ok: (s: AppState) => boolean, to: string) {
  const { state, hydrated } = useAppState();
  const router = useRouter();
  const pass = ok(state);
  useEffect(() => {
    if (hydrated && !pass) router.replace(to);
  }, [hydrated, pass, router, to]);
  return hydrated && pass;
}
