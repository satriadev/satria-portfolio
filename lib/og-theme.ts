// Mirrors the dark theme tokens in app/globals.css so ImageResponse can use
// them directly (Satori does not resolve CSS variables from the app stylesheet).
export const OG_COLORS = {
  bg: "#0d1117",
  panel: "#161b22",
  border: "#30363d",
  fg: "#e6edf3",
  muted: "#7d8590",
  accent: "#4493f8",
  accentSubtle: "#388bfd26",
  success: "#3fb950",
  white: "#ffffff",
} as const;
