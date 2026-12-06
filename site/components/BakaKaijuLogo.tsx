"use client";

import { useEffect, useState } from "react";

const WHITE = "#FFFFFF";
const TEAL = "#89C9D0";

function nextDelay() {
  return 60_000 + Math.random() * 60_000;
}

function useSwappedDots() {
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

/**
 * Figma: Bio > Avatar > "Baka Kaiju Logo" (Store file, node 36:959) — white pixel wordmark, used
 * in place of a circular photo avatar + name heading. Single colour (white), so it only reads on
 * a dark surface (sidebar, mobile bar) — see Color Applications page for the other variants
 * (flat/shadow, light/dark) not yet wired up anywhere in code.
 *
 * Inlined (rather than `next/image`) so the "i" and "j" tittle dots — the two isolated squares at
 * y=110.526-126.315 — can be targeted individually: they swap colors (white <-> teal) with each
 * other on a randomized 1-2 minute timer, per owner's request.
 */
export function BakaKaijuLogo({ className }: { className?: string }) {
  const swapped = useSwappedDots();
  const dotI = swapped ? TEAL : WHITE;
  const dotJ = swapped ? WHITE : TEAL;

  return (
    <svg
      role="img"
      aria-label="Baka Kaiju"
      className={className}
      style={{ display: "block" }}
      width="300"
      height="236.842"
      preserveAspectRatio="none"
      overflow="visible"
      viewBox="0 0 300 236.842"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g id="Baka Kaiju Logo">
        <path d="M189.474 126.315H173.685V110.526H189.474V126.315Z" fill={dotI} />
        <path
          d="M157.895 94.7372H94.7364V47.3682H110.526V31.5791H157.895V94.7372ZM110.526 78.9473H126.315V63.1581H110.526V78.9473Z"
          fillRule="evenodd"
          clipRule="evenodd"
          fill="white"
        />
        <path
          d="M300 94.7372H236.842V47.3682H252.631V31.5791H300V94.7372ZM252.631 78.9473H268.421V63.1581H252.631V78.9473Z"
          fillRule="evenodd"
          clipRule="evenodd"
          fill="white"
        />
        <path d="M63.1581 15.7891H31.5791V31.5791H63.1581V47.3682H31.5791V78.9473H63.1581V94.7364H0V0H63.1581V15.7891Z" fill="white" />
        <path d="M189.474 63.1581H205.263V78.9473H189.474V94.7364H173.684V0H189.474V63.1581ZM205.263 31.5791H221.053V63.1581H205.263V31.5791ZM205.263 78.9473H221.053V94.7364H205.263V78.9473Z" fill="white" />
        <path d="M78.9473 78.9473H63.1581V47.3682H78.9473V78.9473Z" fill="white" />
        <path d="M78.9473 31.5791H63.1581V15.7891H78.9473V31.5791Z" fill="white" />
        <path d="M221.053 236.842H173.684V221.053H205.263V142.105H221.053V236.842Z" fill="#89C9D0" />
        <path
          d="M157.895 205.264H94.7364V157.895H110.526V142.105H157.895V205.264ZM110.526 189.474H126.315V173.684H110.526V189.474Z"
          fillRule="evenodd"
          clipRule="evenodd"
          fill="#89C9D0"
        />
        <path d="M31.5791 157.895H47.3682V173.684H31.5791V205.263H0V110.526H31.5791V157.895Z" fill="#89C9D0" />
        <path d="M78.9473 205.263H63.1581V189.474H78.9473V205.263Z" fill="#89C9D0" />
        <path d="M189.474 205.263H173.684V142.105H189.474V205.263Z" fill="#89C9D0" />
        <path d="M300 205.263H252.631V189.474H284.21V142.105H300V205.263Z" fill="#89C9D0" />
        <path d="M63.1581 189.474H47.3682V173.684H63.1581V189.474Z" fill="#89C9D0" />
        <path d="M252.631 189.474H236.842V142.105H252.631V189.474Z" fill="#89C9D0" />
        <path d="M63.1581 157.895H47.3682V142.105H63.1581V157.895Z" fill="#89C9D0" />
        <path d="M78.9473 142.105H63.1581V126.315H78.9473V142.105Z" fill="#89C9D0" />
        <path d="M221.053 126.315H205.263V110.526H221.053V126.315Z" fill={dotJ} />
      </g>
    </svg>
  );
}
