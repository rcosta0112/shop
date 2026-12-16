"use client";

import { useSwappedDots } from "@/lib/useSwappedDots";

const WHITE = "#FFFFFF";
const TEAL = "#89C9D0";

/**
 * Figma: Logo page > "Logo Horizontal" frame (file iUrwNx193V93fuD0vhkrT7, node 184:132) — the
 * horizontal lockup of the pixel wordmark, used where a tall mark (`BakaKaijuLogo`) doesn't fit a
 * horizontal bar (mobile/tablet top nav). Same white/teal two-tone mark and the same "i"/"j"
 * tittle-dot color swap as `BakaKaijuLogo` (the two isolated squares at x=620-640/660-680,
 * y=0-20), driven by the shared `useSwappedDots` timer so both variants swap in sync.
 */
export function BakaKaijuLogoHorizontal({ className }: { className?: string }) {
  const swapped = useSwappedDots();
  const dotI = swapped ? TEAL : WHITE;
  const dotJ = swapped ? WHITE : TEAL;

  return (
    <svg
      role="img"
      aria-label="Baka Kaiju"
      className={className}
      style={{ display: "block" }}
      width="780"
      height="160"
      preserveAspectRatio="none"
      overflow="visible"
      viewBox="0 0 780 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g id="Baka Kaiju Logo Horizontal">
        <path
          d="M200 120H120V59.9995H139.999V40H200V120ZM139.999 99.9995H160V80H139.999V99.9995Z"
          fillRule="evenodd"
          clipRule="evenodd"
          fill="white"
        />
        <path
          d="M380 120H300V59.9995H319.999V40H380V120ZM319.999 99.9995H340V80H319.999V99.9995Z"
          fillRule="evenodd"
          clipRule="evenodd"
          fill="white"
        />
        <path d="M80.0004 19.9995H40.0002V40H80.0004V59.9995H40.0002V99.9995H80.0004V119.999H0V0H80.0004V19.9995Z" fill="white" />
        <path d="M240 80H260V99.9995H240V119.999H220V0H240V80ZM260 40H280V80H260V40ZM260 99.9995H280V119.999H260V99.9995Z" fill="white" />
        <path d="M100 99.9995H80.0004V59.9995H100V99.9995Z" fill="white" />
        <path d="M100 40H80.0004V19.9995H100V40Z" fill="white" />
        <path d="M640 19.9996H620V0H640V19.9996Z" fill={dotI} />
        <path d="M680 160H619.999V140H660V40.0003H680V160Z" fill="#89C9D0" />
        <path
          d="M600 120.001H519.999V59.9999H539.999V40.0003H600V120.001ZM539.999 100H560V80.0005H539.999V100Z"
          fillRule="evenodd"
          clipRule="evenodd"
          fill="#89C9D0"
        />
        <path d="M440 59.9999H460V80.0005H440V120H400V0H440V59.9999Z" fill="#89C9D0" />
        <path d="M500 120H480V100H500V120Z" fill="#89C9D0" />
        <path d="M640 120H619.999V40.0003H640V120Z" fill="#89C9D0" />
        <path d="M780 120H719.999V100H759.999V40.0003H780V120Z" fill="#89C9D0" />
        <path d="M480 100H460V80.0005H480V100Z" fill="#89C9D0" />
        <path d="M719.999 100H700V40.0003H719.999V100Z" fill="#89C9D0" />
        <path d="M480 59.9999H460V40.0003H480V59.9999Z" fill="#89C9D0" />
        <path d="M500 40.0003H480V19.9996H500V40.0003Z" fill="#89C9D0" />
        <path d="M680 19.9996H660V0H680V19.9996Z" fill={dotJ} />
      </g>
    </svg>
  );
}
