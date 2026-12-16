"use client";

import { useEffect, useState } from "react";

function nextDelay() {
  return 60_000 + Math.random() * 60_000;
}

/**
 * Drives the Baka Kaiju wordmark's "i"/"j" tittle-dot color swap (white <-> teal) on a
 * randomized 1-2 minute timer, per owner's request. Shared by every wordmark variant
 * (BakaKaijuLogo, BakaKaijuLogoHorizontal) so the behavior stays identical across them.
 */
export function useSwappedDots() {
  const [swapped, setSwapped] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const schedule = () => {
      timeout = setTimeout(() => {
        setSwapped((current) => !current);
        schedule();
      }, nextDelay());
    };
    schedule();
    return () => clearTimeout(timeout);
  }, []);

  return swapped;
}
