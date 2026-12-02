import type { VideoSource } from "cataplasma-ui-kit";
import manifest from "./media/videos.json";

/** Video renditions by id, copied from cataplasma.net's `pnpm media:video` output. */
export const videos: Record<keyof typeof manifest, VideoSource> = manifest;
