import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Baka Kaiju - Illustrations";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const imageData = await readFile(
  join(process.cwd(), "content/media/products/skatepark.jpg"),
);
const imageSrc = `data:image/jpeg;base64,${imageData.toString("base64")}`;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          overflow: "hidden",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse requires <img>, not next/image */}
        <img
          src={imageSrc}
          width={size.width}
          height={size.height}
          style={{ objectFit: "cover" }}
        />
      </div>
    ),
    { ...size },
  );
}
