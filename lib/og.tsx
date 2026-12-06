import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export function OgImage({
  title,
  subtitle = "YouTube · Instagram · LinkedIn · Podcasts",
  eyebrow = "Anuj Mishra.",
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #0f0c24 0%, #24196b 45%, #4936e6 85%, #7c4df0 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row: Brand Pill */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.22)",
              borderRadius: "999px",
              padding: "10px 22px",
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            <span>{eyebrow}</span>
          </div>
          <div style={{ fontSize: 22, opacity: 0.8, fontWeight: 600 }}>anuj4u.in</div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: 1020,
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div style={{ fontSize: 28, marginTop: 22, opacity: 0.88, maxWidth: 920 }}>
              {subtitle}
            </div>
          ) : null}
        </div>

        {/* Bottom Stats Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "32px",
            fontSize: 22,
            opacity: 0.9,
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: "24px",
          }}
        >
          <span>540+ Videos Edited</span>
          <span>·</span>
          <span>100M+ Views Generated</span>
          <span>·</span>
          <span>45+ Creators &amp; Brands</span>
        </div>
      </div>
    ),
    { ...ogSize }
  );
}
