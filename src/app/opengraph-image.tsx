import { ImageResponse } from "next/og";

import { siteConfig } from "@/data/site";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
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
            fontSize: 32,
            fontWeight: 700,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "#e3ae28",
            marginBottom: 32,
          }}
        >
          {siteConfig.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 64,
            fontWeight: 700,
            color: "#f1ebde",
            lineHeight: 1.15,
            maxWidth: 980,
          }}
        >
          {siteConfig.tagline}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 28,
            color: "#aaa69d",
            marginTop: 32,
            maxWidth: 900,
          }}
        >
          Development, AI Solutions, SEO & Search, Digital Marketing, Design
        </div>
      </div>
    ),
    { ...size }
  );
}
