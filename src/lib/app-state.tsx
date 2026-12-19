"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type SiteColor = "purple" | "charcoal" | "orange" | "red";
export type SiteFont = "Geist" | "Figtree" | "DM Sans" | "Urbanist";

export interface AppState {
  email: string;
  phone: string;
  loggedIn: boolean;
  profile: {
    firstName: string;
    lastName: string;
    username: string;
    /** Object URL or data URL of the cropped photo, or null. */
    photo: string | null;
  };
  site: { color: SiteColor; font: SiteFont };
}

const INITIAL: AppState = {
  email: "",
  phone: "",
  loggedIn: false,
  profile: { firstName: "", lastName: "", username: "", photo: null },
  site: { color: "purple", font: "Geist" },
};

const STORAGE_KEY = "creators-app-state";

interface Ctx {
  state: AppState;
  hydrated: boolean;
  update: (patch: Partial<AppState> | ((s: AppState) => Partial<AppState>)) => void;
  reset: () => void;
}

const AppStateContext = createContext<Ctx | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(INITIAL);
  const [hydrated, setHydrated] = useState(false);

  // Load after mount so server and client render the same first frame.
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from storage
      if (raw) setState({ ...INITIAL, ...JSON.parse(raw) });
    } catch {
      /* ignore bad storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, hydrated]);

  const update = useCallback<Ctx["update"]>((patch) => {
    setState((s) => ({ ...s, ...(typeof patch === "function" ? patch(s) : patch) }));
  }, []);

  const reset = useCallback(() => setState(INITIAL), []);

  const value = useMemo(() => ({ state, hydrated, update, reset }), [state, hydrated, update, reset]);
  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used inside AppStateProvider");
  return ctx;
}
