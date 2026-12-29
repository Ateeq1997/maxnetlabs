import { ImageResponse } from "next/og";

import { siteConfig } from "@/data/site";

export const ogImageSize = { width: 1200, height: 630 };

/** Shared brand-gradient OG image renderer for per-route opengraph-image.tsx files. */
export function renderOgImage({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          background: "radial-gradient(circle at 85% 20%, #2e230a 0%, #06060b 55%)",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "#e3ae28",
            marginBottom: 28,
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 60,
            fontWeight: 700,
            color: "#f1ebde",
            lineHeight: 1.15,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
        {subtitle ? (
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#aaa69d",
              marginTop: 28,
              maxWidth: 900,
            }}
          >
            {subtitle}
          </div>
        ) : null}
        <div
          style={{
            display: "flex",
            fontSize: 24,
            fontWeight: 600,
            color: "#8a867e",
            marginTop: "auto",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          {siteConfig.name}
        </div>
      </div>
    ),
    { ...ogImageSize }
  );
}
