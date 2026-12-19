"use client";

import { lazy, Suspense, type ComponentType } from "react";

/**
 * Code-split a component that is only shown after an interaction (dialogs, panels, popovers):
 * - its code is not in the page bundle;
 * - it is preloaded when the browser is idle, so the first open is still instant;
 * - it gets its own Suspense boundary, so loading it never suspends (and blanks) the page around it.
 */
export function lazyOverlay<P extends object>(load: () => Promise<ComponentType<P>>) {
  let promise: Promise<{ default: ComponentType<P> }> | null = null;
  const get = () => (promise ??= load().then((C) => ({ default: C })));
  const Lazy = lazy(get);
  if (typeof window !== "undefined") {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 200));
    idle(() => void get());
  }
  function Overlay(props: P) {
    return (
      <Suspense fallback={null}>
        <Lazy {...props} />
      </Suspense>
    );
  }
  return Overlay;
}
