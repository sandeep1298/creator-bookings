"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { useDialog } from "@/lib/use-dialog";
import { IconWarningBadge56 } from "@/components/icons/IconWarningBadge56";
import { Button } from "@/components/ui/Button";
import styles from "./CropModal.module.css";
import { Icon } from "@/components/ui/Icon";

const PREVIEW = 376; // Crop Preview 376×376
const RING = 280; // Crop Ring 280×280, centred
const OUTPUT = 512; // saved avatar size (px)
// Zoom slider: Figma thumb sits at 27% of the track for the default view (image at FILL size).
const MIN_ZOOM = 0.6233; // puts the default (1.0) thumb centre at x=646 as in Figma
const MAX_ZOOM = 2.1;

interface Props {
  src: string;
  onCancel: () => void;
  onSave: (dataUrl: string) => void;
}

/** L8 — 3f Crop Photo (1:2506) and Upload Failed (1:1728). Mock upload: fails when the browser is offline. */
export function CropModal({ src, onCancel, onSave }: Props) {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [failed, setFailed] = useState(false);
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  // Displayed preview size (376 at the designed width; smaller on narrow screens). Crop maths stays in 376 units.
  const [k, setK] = useState(1);

  useEffect(() => {
    const el = previewRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setK(el.clientWidth / PREVIEW));
    ro.observe(el);
    return () => ro.disconnect();
  }, [failed]);

  useEffect(() => {
    const i = new Image();
    i.onload = () => setImg(i);
    i.src = src;
  }, [src]);

  useDialog(dialogRef, { onClose: onCancel, initialFocus: dialogRef });

  // FILL: cover the 376 square, centred.
  const base = img ? Math.max(PREVIEW / img.naturalWidth, PREVIEW / img.naturalHeight) : 1;
  const w = img ? img.naturalWidth * base * zoom : PREVIEW;
  const h = img ? img.naturalHeight * base * zoom : PREVIEW;
  const left = (PREVIEW - w) / 2 + pan.x;
  const top = (PREVIEW - h) / 2 + pan.y;

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y };
  }
  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    setPan({ x: drag.current.px + (e.clientX - drag.current.x) / k, y: drag.current.py + (e.clientY - drag.current.y) / k });
  }

  function save() {
    if (!img) return;
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setFailed(true);
      return;
    }
    const c = document.createElement("canvas");
    c.width = OUTPUT;
    c.height = OUTPUT;
    const ctx = c.getContext("2d")!;
    const ringLeft = (PREVIEW - RING) / 2;
    const scale = OUTPUT / RING;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, OUTPUT, OUTPUT);
    ctx.drawImage(img, (left - ringLeft) * scale, (top - ringLeft) * scale, w * scale, h * scale);
    onSave(c.toDataURL("image/jpeg", 0.92));
  }

  return (
    <div className={styles.layer}>
      <div className={styles.scrim} aria-hidden="true" data-motion="scrim" />
      <div ref={dialogRef} tabIndex={-1} className={styles.card} data-motion="modal" role="dialog" aria-modal="true" aria-labelledby="crop-title">
        <h2 id="crop-title" className={styles.title}>
          {failed ? "Upload failed" : "Crop your photo"}
        </h2>
        <p className={`${styles.desc} ${failed ? styles.descShort : ""}`}>
          {failed ? "Check your connection and try again." : "For best results, use a PNG or JPG image at least 300 × 300px."}
        </p>
        {failed ? (
          <div className={styles.failPanel}>
            <span className={styles.failBadge}>
              <IconWarningBadge56 />
            </span>
            <span className={styles.failText}>Upload failed</span>
          </div>
        ) : (
          <>
            <div
              ref={previewRef}
              className={styles.preview}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={() => (drag.current = null)}
              onPointerCancel={() => (drag.current = null)}
              role="img"
              aria-label="Photo crop preview. Drag to reposition."
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- user-supplied local file (object URL) */}
              <img src={src} alt="" draggable={false} className={styles.photo} style={{ width: w * k, height: h * k, left: left * k, top: top * k }} />
              <span className={styles.ring} />
            </div>
            <div className={styles.zoom}>
              { }
              <Icon src="/icons/icon-image-16.svg" size={16} />
              <input
                type="range"
                className={styles.range}
                min={MIN_ZOOM}
                max={MAX_ZOOM}
                step={0.01}
                value={zoom}
                aria-label="Zoom"
                onChange={(e) => setZoom(Number(e.target.value))}
              />
              { }
              <Icon src="/icons/icon-image-20.svg" size={20} />
            </div>
          </>
        )}
        <div className={styles.actions}>
          <button type="button" className={`${styles.cancel} hit44`} onClick={onCancel}>
            Cancel
          </button>
          <Button type="button" font="inter" className={styles.save} onClick={failed ? () => { setFailed(false); save(); } : save}>
            {failed ? "Try Again" : "Save Photo"}
          </Button>
        </div>
      </div>
    </div>
  );
}
