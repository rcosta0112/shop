"use client";

import { useEffect, useState } from "react";
import { Button } from "cataplasma-ui-kit";

const STORAGE_KEY = "print-shop:cookie-consent";

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Reads localStorage (unavailable during SSR), so this can't be a lazy useState initializer.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisible(window.localStorage.getItem(STORAGE_KEY) === null);
  }, []);

  function choose(e: React.MouseEvent, value: "necessary-only" | "all") {
    e.preventDefault();
    window.localStorage.setItem(STORAGE_KEY, value);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-20 flex flex-wrap items-center justify-between gap-md border-t border-disabled/30 bg-surface p-md text-caption text-primary"
    >
      <p className="max-w-[60ch]">
        We use strictly-necessary cookies to run this site, and optional cookies for analytics —
        only loaded if you accept them.
      </p>
      <div className="flex gap-sm">
        <Button href="#" onClick={(e) => choose(e, "necessary-only")}>
          Necessary only
        </Button>
        <Button href="#" onClick={(e) => choose(e, "all")}>
          Accept all
        </Button>
      </div>
    </div>
  );
}
