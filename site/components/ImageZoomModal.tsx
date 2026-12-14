"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";

type DragState = { startX: number; startY: number; originX: number; originY: number };

const MIN_SCALE = 1;
const MAX_SCALE = 4;

export function ImageZoomModal({
  image,
  alt,
  onClose,
}: {
  image: StaticImageData;
  alt: string;
  onClose: () => void;
}) {
  const [scale, setScale] = useState(2);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const dragRef = useRef<DragState | null>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  function clamp(next: number) {
    return Math.min(MAX_SCALE, Math.max(MIN_SCALE, next));
  }

  function toggleZoom() {
    if (scale > 1) {
      setScale(1);
      setPos({ x: 0, y: 0 });
    } else {
      setScale(2.5);
    }
  }

  function onWheel(e: React.WheelEvent) {
    e.preventDefault();
    setScale((s) => clamp(s - e.deltaY * 0.0015));
  }

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (scale <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { startX: e.clientX, startY: e.clientY, originX: pos.x, originY: pos.y };
    setDragging(true);
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag) return;
    setPos({
      x: drag.originX + (e.clientX - drag.startX),
      y: drag.originY + (e.clientY - drag.startY),
    });
  }

  function endDrag() {
    dragRef.current = null;
    setDragging(false);
  }

  return (
    <div
      className="fixed top-0 right-[var(--page-bar-width)] bottom-0 left-[var(--page-bar-width)] z-50 flex items-center justify-center bg-[rgba(10,10,10,0.92)]"
      role="dialog"
      aria-modal="true"
      aria-label={`Full-size view of ${alt}`}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close full-size view"
        className="absolute top-lg right-lg z-10 text-link-inverse"
      >
        {/* Open-path X (not the kit's filled `close` icon) so stroke weight is a real knob. Sized
            36px — 1.5x the 24px (`text-heading-name`) the previous `&times;` glyph rendered at. */}
        <svg width={36} height={36} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
          <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth={1} strokeLinecap="round" />
        </svg>
      </button>
      <div
        className="relative h-full w-full touch-none overflow-hidden select-none"
        style={{ cursor: scale > 1 ? (dragging ? "grabbing" : "grab") : "default" }}
        onClick={(e) => e.stopPropagation()}
        onDoubleClick={toggleZoom}
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
      >
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`,
            transition: dragging ? "none" : "transform 0.15s ease-out",
          }}
        >
          <Image
            src={image}
            alt={alt}
            className="max-h-[90vh] max-w-[90vw] object-contain"
            priority
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
