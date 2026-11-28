// Subset of GitHub Linguist language colors (MIT) for languages used in portfolio projects.
// Languages without an explicit color use fallback CSS tokens.
export const languageColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Go: "#00ADD8",
  Rust: "#dea584",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
  "Jupyter Notebook": "#DA5B0B",
  Docker: "#384d54",
  SQL: "#e38c00",
};

export function getLanguageColor(language: string): string {
  return languageColors[language] ?? "var(--fg-muted)";
}
