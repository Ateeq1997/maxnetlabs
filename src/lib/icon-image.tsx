import { ImageResponse } from "next/og";

import { MONOGRAM } from "@/components/experience/brand-paths";

/** The client's favicon: monogram on a black tile. Used by app/icon and app/apple-icon. */
export function renderIcon(size: number, { rounded, scale }: { rounded: boolean; scale: number }) {
  const width = Math.round(size * scale);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#000000",
          borderRadius: rounded ? size * 0.22 : 0,
        }}
      >
        <svg width={width} height={width} viewBox="0 -2 162 168">
          <path d={MONOGRAM.ink} fill="#ffffff" />
          <path d={MONOGRAM.gold} fill="#e3ae28" />
        </svg>
      </div>
    ),
    { width: size, height: size }
  );
}
