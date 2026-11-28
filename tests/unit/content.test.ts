import { describe, expect, it } from "vitest";

import {
  getExperiences,
  getFeaturedProjects,
  getPinnedProjects,
  getProfile,
  getProfileReadme,
  getProject,
  getProjects,
} from "@/lib/content";
import { getLanguageColor, languageColors } from "@/lib/language-colors";

describe("content helpers", () => {
  it("loads profile with valid fields", () => {
    const profile = getProfile();
    expect(profile.name).toBe("Satria Mahatama");
    expect(profile.username).toBe("satriadev");
    expect(profile.email).toContain("@");
    expect(profile.socials.github).toContain("github.com");
    expect(profile.openToWork).toBe(true);
  });

  it("loads profile readme with compiled mdx code", () => {
    const readme = getProfileReadme();
    expect(typeof readme.body).toBe("string");
    expect(readme.body.length).toBeGreaterThan(0);
  });

  it("loads projects sorted by startDate descending", () => {
    const projects = getProjects();
    expect(projects.length).toBeGreaterThanOrEqual(3);

    const dates = projects.map((p) => new Date(p.startDate).getTime());
    for (let i = 1; i < dates.length; i++) {
      expect(dates[i - 1]).toBeGreaterThanOrEqual(dates[i]);
    }
  });

  it("retrieves a project by slug", () => {
    const project = getProject("rag-assistant");
    expect(project).toBeDefined();
    expect(project?.title).toBe("RAG Assistant");
    expect(project?.category).toBe("ai-ml");
    expect(project?.visibility).toBe("public");
    expect(project?.languages.TypeScript).toBe(55);
  });

  it("identifies pinned and featured projects", () => {
    const pinned = getPinnedProjects();
    expect(pinned.length).toBeGreaterThan(0);
    expect(pinned.length).toBeLessThanOrEqual(6);
    expect(pinned[0].pinnedOrder).toBe(1);

    const featured = getFeaturedProjects();
    expect(featured.every((p) => p.featured)).toBe(true);
  });

  it("loads experience entries sorted by start descending", () => {
    const experiences = getExperiences();
    expect(experiences.length).toBeGreaterThanOrEqual(2);
    expect(experiences[0].start >= experiences[1].start).toBe(true);
  });

  it("resolves language colors accurately", () => {
    expect(getLanguageColor("TypeScript")).toBe(languageColors.TypeScript);
    expect(getLanguageColor("Python")).toBe(languageColors.Python);
    expect(getLanguageColor("NonExistentLanguage")).toBe("var(--fg-muted)");
  });
});
