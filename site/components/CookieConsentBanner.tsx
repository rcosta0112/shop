"use client";

import { useEffect, useState } from "react";
import { Button, cx } from "cataplasma-ui-kit";

const STORAGE_KEY = "print-shop:cookie-consent";

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    // Reads localStorage (unavailable during SSR), so this can't be a lazy useState initializer.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisible(window.localStorage.getItem(STORAGE_KEY) === null);
  }, []);

  function acknowledge(e: React.MouseEvent) {
    e.preventDefault();
    window.localStorage.setItem(STORAGE_KEY, "acknowledged");
    setClosing(true);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className={cx(
        "fixed inset-x-0 bottom-0 z-20 m-10 flex flex-wrap items-center justify-between gap-md rounded-[12px] bg-overlay py-md pr-md pl-xl text-caption text-inverse shadow-[0_2px_12px_rgba(0,0,0,0.12)] transition-transform duration-300 ease-in lg:inset-x-auto lg:left-[var(--page-content-left)] lg:right-[var(--page-bar-width)]",
        closing ? "translate-y-[calc(100%+40px)]" : "translate-y-0",
      )}
      onTransitionEnd={() => closing && setVisible(false)}
    >
      <p className="whitespace-nowrap">
        We only use strictly-necessary cookies to run this site — no analytics cookies, ever.
      </p>
      <Button href="#" className="btn-solid" onClick={acknowledge}>
        Got it
      </Button>
    </div>
  );
}
