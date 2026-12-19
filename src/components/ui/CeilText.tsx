"use client";

import { useLayoutEffect, useRef, useState, type HTMLAttributes } from "react";

/**
 * Figma sizes hug-text boxes to the text width rounded UP to a whole pixel. Chrome keeps the fractional width,
 * so siblings in a row drift by up to 1px each. This renders the text with Figma's rounded width (build rule 2,
 * for dynamic text where a fixed width can't be used).
 */
export function CeilText({ children, style, ...rest }: HTMLAttributes<HTMLSpanElement>) {
  const ref = useRef<HTMLSpanElement>(null);
  const [width, setWidth] = useState<number | undefined>(undefined);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      // measure the text run itself (independent of the span's current width)
      const range = document.createRange();
      range.selectNodeContents(el);
      setWidth(Math.ceil(range.getBoundingClientRect().width - 0.01));
    };
    measure();
    document.fonts?.ready.then(measure);
  }, [children]);

  return (
    <span ref={ref} {...rest} style={{ ...style, display: "inline-block", whiteSpace: "nowrap", width }}>
      {children}
    </span>
  );
}
