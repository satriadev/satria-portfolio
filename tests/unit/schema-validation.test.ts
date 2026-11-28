import { execSync } from "node:child_process";
import { rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

describe("velite schema validation", () => {
  it("fails the build with clear messages when frontmatter is invalid", { timeout: 90_000 }, () => {
    const invalidPath = join(process.cwd(), "content/projects/temp-invalid-for-test.mdx");
    writeFileSync(
      invalidPath,
      `---
title: Broken Frontmatter
description: Missing required fields
category: invalid-category
visibility: not-valid
---
# Content
`,
      "utf-8",
    );

    let failed = false;
    let errorOutput = "";

    try {
      execSync("pnpm exec velite --clean --strict", {
        encoding: "utf-8",
        stdio: "pipe",
      });
    } catch (error: unknown) {
      failed = true;
      const execError = error as { stdout?: string; stderr?: string };
      errorOutput = `${execError.stdout ?? ""} ${execError.stderr ?? ""}`;
    } finally {
      rmSync(invalidPath, { force: true });
      // Re-run velite once to restore clean build state
      execSync("pnpm exec velite --clean --strict", {
        encoding: "utf-8",
        stdio: "pipe",
      });
    }

    expect(failed).toBe(true);
    expect(errorOutput).toContain("invalid-category");
    expect(errorOutput).toContain("Schema validation failed");
  });
});
