"use client";

import { useEffect, useRef, type RefObject } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface Entry {
  root: HTMLElement;
  modal: boolean;
}

/*
 * Shared registry of open dialogs. React may run an effect's cleanup and setup again at any time (Strict Mode,
 * Suspense reveals, lazy-loaded siblings), so nothing here depends on the order effects run in:
 * - the topmost dialog is the one that comes LAST in the document (later layers paint on top);
 * - the inert background and the scroll lock are recomputed from scratch whenever the set changes.
 */
const open = new Set<Entry>();
const inertedByUs = new Set<HTMLElement>();
let savedOverflow: string | null = null;

const after = (a: Entry, b: Entry) => !!(b.root.compareDocumentPosition(a.root) & Node.DOCUMENT_POSITION_FOLLOWING);
const topOf = (entries: Entry[]) => entries.reduce<Entry | undefined>((t, e) => (!t || after(e, t) ? e : t), undefined);
const topmost = () => topOf([...open]);

function sync() {
  for (const el of inertedByUs) el.removeAttribute("inert");
  inertedByUs.clear();
  const modal = topOf([...open].filter((e) => e.modal && e.root.isConnected));
  if (modal) {
    // Everything except the top modal's layer (dialog + its scrim, so the scrim stays clickable) becomes inert,
    // so neither the keyboard nor a screen reader can reach the page behind (WCAG 2.1.2 / 2.4.3).
    for (let node = modal.root.parentElement; node && node !== document.body; node = node.parentElement) {
      for (const sib of node.parentElement?.children ?? []) {
        if (sib !== node && sib instanceof HTMLElement && sib.tagName !== "SCRIPT" && !sib.hasAttribute("inert")) {
          sib.setAttribute("inert", "");
          inertedByUs.add(sib);
        }
      }
    }
    if (savedOverflow === null) savedOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  } else if (savedOverflow !== null) {
    document.body.style.overflow = savedOverflow;
    savedOverflow = null;
  }
}

interface Options {
  /** Called on Escape (and, for non-modal popovers, on a click outside). */
  onClose: () => void;
  /** Element to focus first; defaults to the first focusable element, then the container itself. */
  initialFocus?: RefObject<HTMLElement | null>;
  /**
   * Modal dialogs trap Tab, lock page scroll and make everything else inert.
   * Non-modal popovers only close on Escape or an outside click and hand focus back.
   */
  modal?: boolean;
}

/**
 * Shared behaviour for every dialog, panel and popover: focus moves in on open, Escape closes the topmost one,
 * Tab stays inside a modal, and focus returns to the control that opened it.
 */
export function useDialog<T extends HTMLElement>(ref: RefObject<T | null>, { onClose, initialFocus, modal = true }: Options) {
  // Latest onClose without re-running the effect (callers pass inline functions).
  const close = useRef(onClose);
  // The control that opened the dialog, captured once (a re-run must not overwrite it with an element inside).
  const opener = useRef<HTMLElement | null>(null);
  useEffect(() => {
    close.current = onClose;
  });

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (!opener.current && !root.contains(document.activeElement)) opener.current = document.activeElement as HTMLElement | null;
    const entry: Entry = { root, modal };
    open.add(entry);
    sync();
    const isTop = () => topmost() === entry;
    const focusables = () => [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.getClientRects().length > 0);

    if (isTop() && !root.contains(document.activeElement)) (initialFocus?.current ?? focusables()[0] ?? root).focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (!isTop()) return;
      if (e.key === "Escape") {
        e.stopPropagation();
        close.current();
        return;
      }
      if (!modal || e.key !== "Tab") return;
      const items = focusables();
      if (!items.length) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !root.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !root.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      // A click on the opener is left to the opener's own toggle (otherwise it would close, then reopen).
      const t = e.target as Node;
      if (isTop() && !root.contains(t) && !opener.current?.contains(t)) close.current();
    };
    document.addEventListener("keydown", onKey);
    if (!modal) document.addEventListener("pointerdown", onPointer);

    return () => {
      open.delete(entry);
      sync();
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      // Hand focus back only when the dialog really closed (its DOM is gone; a React re-run keeps it connected) and
      // focus was in it or dropped to <body> — never steal focus from another dialog that is still open.
      const active = document.activeElement;
      if (!root.isConnected && opener.current?.isConnected && (!active || active === document.body || root.contains(active)))
        opener.current.focus({ preventScroll: true });
    };
  }, [ref, initialFocus, modal]);
}
