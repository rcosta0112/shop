"use client";

import type { MouseEvent } from "react";
import { MastodonLogo, PinterestLogo } from "@phosphor-icons/react/dist/ssr";
import { cx } from "cataplasma-ui-kit";

const MASTODON_INSTANCE_STORAGE_KEY = "mastodon-share-instance";

// Mastodon has no single share domain (it's federated) — the de facto convention other "Share on
// Mastodon" buttons use is each instance's own generic `/share?text=` route. We ask the visitor
// for their instance once and remember it in localStorage so repeat shares don't ask again.
function shareOnMastodon(url: string, title: string) {
  let instance = window.localStorage.getItem(MASTODON_INSTANCE_STORAGE_KEY);
  if (!instance) {
    const input = window.prompt("Which Mastodon instance are you on? (e.g. mastodon.social)");
    if (!input) return;
    instance = input.trim().replace(/^https?:\/\//, "").replace(/\/+$/, "");
    if (!instance) return;
    window.localStorage.setItem(MASTODON_INSTANCE_STORAGE_KEY, instance);
  }
  const text = `${title} ${url}`;
  window.open(`https://${instance}/share?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
}

/**
 * Hand-rolled share links — Pinterest (direct pin-create link) and Mastodon (instance-prompt
 * flow, see `shareOnMastodon` above). No official share-button scripts/SDKs, so no third-party
 * tracking script loaded on the page.
 *
 * Styling is fixed here (not passed in per call site) so every placement — home slider footer,
 * product detail page — looks identical: same label/icon treatment, same Phosphor icon set
 * (Regular weight, 20px, matching the sidebar's email/Mastodon contact icons in
 * `cataplasma-ui-kit`'s `Icon.tsx`). `className` is for outer positioning only (e.g. alignment
 * within a flex parent), not look.
 */
export function ShareLinks({ url, title, image, className }: {
  url: string;
  title: string;
  image?: string;
  className?: string;
}) {
  const pinterestHref = `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(image ?? "")}&description=${encodeURIComponent(title)}`;

  function handleMastodonClick(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    shareOnMastodon(url, title);
  }

  return (
    <div className={cx("flex items-center gap-xs", className)}>
      <span className="text-caption text-inverse">Share</span>
      <a
        href={pinterestHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on Pinterest"
        className="text-link-inverse hover:text-accent-hover inline-flex"
      >
        <PinterestLogo size={20} weight="regular" aria-hidden="true" focusable="false" />
      </a>
      <a
        href="#"
        onClick={handleMastodonClick}
        aria-label="Share on Mastodon"
        className="text-link-inverse hover:text-accent-hover inline-flex"
      >
        <MastodonLogo size={20} weight="regular" aria-hidden="true" focusable="false" />
      </a>
    </div>
  );
}
