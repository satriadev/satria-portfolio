import { ImageResponse } from "next/og";

import { getProject } from "@/lib/content";
import { OG_COLORS } from "@/lib/og-theme";
import { site } from "@/lib/site";

export const alt = `Project preview — ${site.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type ProjectImageProps = {
  params: Promise<{ slug: string }>;
};

export default async function Image({ params }: ProjectImageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  const primaryLanguage = project
    ? Object.entries(project.languages).sort(([, a], [, b]) => b - a)[0]?.[0]
    : undefined;

  const title = project?.title ?? "Project";
  const description = project?.description ?? site.description;
  const visibility = project?.visibility ?? "public";
  const role = project?.role;
  const year = project?.startDate.slice(0, 4);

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
        <div
          style={{
            display: "flex",
            fontFamily: "monospace",
            fontSize: "22px",
            color: OG_COLORS.muted,
          }}
        >
          {site.username} / repositories / {slug}
        </div>
        <div
          style={{
            display: "flex",
            border: `2px solid ${OG_COLORS.border}`,
            borderRadius: "999px",
            padding: "8px 18px",
            fontSize: "18px",
            color: visibility === "public" ? OG_COLORS.success : OG_COLORS.muted,
          }}
        >
          {visibility === "public" ? "Public" : "Private"}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div style={{ fontSize: "66px", fontWeight: 700, lineHeight: 1.05 }}>{title}</div>
        <div
          style={{
            fontSize: "28px",
            lineHeight: 1.4,
            color: OG_COLORS.muted,
            maxWidth: "990px",
          }}
        >
          {description}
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
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {primaryLanguage ? (
            <>
              <span
                style={{
                  display: "flex",
                  width: "16px",
                  height: "16px",
                  borderRadius: "8px",
                  backgroundColor: OG_COLORS.accent,
                }}
              />
              <span style={{ color: OG_COLORS.fg }}>{primaryLanguage}</span>
            </>
          ) : null}
          {role ? <span>{`· ${role}`}</span> : null}
          {year ? <span>{`· ${year}`}</span> : null}
        </div>
        <span>{site.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
      </div>
    </div>,
    { ...size },
  );
}
