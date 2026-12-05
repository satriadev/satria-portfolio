import { ImageResponse } from "next/og";

import { OG_COLORS } from "@/lib/og-theme";
import { site } from "@/lib/site";
import { getInitials } from "@/lib/utils";

export const alt = `${site.name} — Software & AI Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: OG_COLORS.bg,
        color: OG_COLORS.fg,
        padding: "64px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "84px",
              height: "84px",
              borderRadius: "42px",
              backgroundColor: OG_COLORS.accent,
              color: OG_COLORS.white,
              fontSize: "34px",
              fontWeight: 700,
            }}
          >
            {getInitials(site.name)}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "38px", fontWeight: 700 }}>{site.name}</div>
            <div style={{ fontSize: "22px", color: OG_COLORS.muted }}>{`@${site.username}`}</div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            border: `2px solid ${OG_COLORS.border}`,
            borderRadius: "999px",
            padding: "10px 20px",
            fontSize: "20px",
            color: OG_COLORS.muted,
          }}
        >
          Portfolio
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <div style={{ fontSize: "64px", fontWeight: 700, lineHeight: 1.08 }}>
          Software & AI Engineer
        </div>
        <div
          style={{
            fontSize: "28px",
            lineHeight: 1.4,
            color: OG_COLORS.muted,
            maxWidth: "980px",
          }}
        >
          {site.description}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: `2px solid ${OG_COLORS.border}`,
          paddingTop: "24px",
          fontSize: "22px",
          color: OG_COLORS.muted,
        }}
      >
        <span>{site.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
        <span>TypeScript · Next.js · AI systems</span>
      </div>
    </div>,
    { ...size },
  );
}
