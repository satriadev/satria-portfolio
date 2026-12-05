import { ImageResponse } from "next/og";

import { OG_COLORS } from "@/lib/og-theme";
import { site } from "@/lib/site";
import { getInitials } from "@/lib/utils";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: OG_COLORS.bg,
        color: OG_COLORS.fg,
        fontSize: 15,
        fontWeight: 700,
      }}
    >
      {getInitials(site.name)}
    </div>,
    { ...size },
  );
}
