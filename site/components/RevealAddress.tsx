"use client";

import { useState } from "react";

/**
 * Renders a "reveal address" text link that fetches the registered address from
 * `/api/address` only on click, so it never ships in the page's server-rendered HTML.
 */
export function RevealAddress() {
  const [lines, setLines] = useState<string[] | null>(null);
  const [loading, setLoading] = useState(false);

  if (lines) {
    return (
      <>
        {lines.map((line, i) => (
          <span key={line}>
            {i > 0 && <br />}
            {line}
          </span>
        ))}
      </>
    );
  }

  return (
    <button
      type="button"
      disabled={loading}
      onClick={async () => {
        setLoading(true);
        const res = await fetch("/api/address");
        const data: { lines: string[] } = await res.json();
        setLines(data.lines);
      }}
      className="text-link-inverse underline-offset-2 hover:underline"
    >
      {loading ? "Loading…" : "Reveal address"}
    </button>
  );
}
