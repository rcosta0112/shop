import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Baka Kaiju - Illustrations",
    short_name: "Baka Kaiju",
    description: "Illustration prints by Ricardo Costa.",
    start_url: "/",
    display: "standalone",
    background_color: "#181B20",
    theme_color: "#181B20",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
