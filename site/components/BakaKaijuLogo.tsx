import Image from "next/image";
import logo from "@/content/media/common/baka-kaiju-logo.svg";

/**
 * Figma: Bio > Avatar > "Baka Kaiju Logo" (Store file, node 36:959) — white pixel wordmark, used
 * in place of a circular photo avatar + name heading. Single colour (white), so it only reads on
 * a dark surface (sidebar, mobile bar) — see Color Applications page for the other variants
 * (flat/shadow, light/dark) not yet wired up anywhere in code.
 */
export function BakaKaijuLogo({ className }: { className?: string }) {
  return <Image src={logo} alt="Baka Kaiju" className={className} priority />;
}
