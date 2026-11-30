/**
 * Fetches fresh GitHub data and rewrites content/github-snapshot.json.
 * Run: pnpm github:snapshot
 *
 * Runs outside Next.js: do not import lib/github.ts (it has "server-only")
 * or anything from "next/*".
 */

import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

import { fetchGitHubData, GITHUB_TIMEOUT_MS } from "../lib/github-fetch";
import type { GitHubSnapshot } from "../lib/github-types";

const ROOT = process.cwd();
const SNAPSHOT_PATH = path.join(ROOT, "content", "github-snapshot.json");
const PROJECT_DIR = path.join(ROOT, "content", "projects");

function loadEnvFiles(): void {
  for (const file of [".env.local", ".env"]) {
    const fullPath = path.join(ROOT, file);
    if (existsSync(fullPath)) {
      process.loadEnvFile(fullPath);
    }
  }
}

function readProjectRepos(): string[] {
  if (!existsSync(PROJECT_DIR)) return [];

  const repos = new Set<string>();

  for (const file of readdirSync(PROJECT_DIR)) {
    if (!file.endsWith(".mdx")) continue;

    const source = readFileSync(path.join(PROJECT_DIR, file), "utf8");
    const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(source)?.[1];
    const repo = frontmatter
      ? /^repo:\s*["']?([^"'\s#]+)["']?\s*$/m.exec(frontmatter)?.[1]
      : undefined;

    if (repo) repos.add(repo);
  }

  return [...repos].sort();
}

async function main(): Promise<void> {
  loadEnvFiles();

  const token = process.env.GITHUB_TOKEN?.trim();
  const username = process.env.GITHUB_USERNAME?.trim();

  if (!token) {
    throw new Error("GITHUB_TOKEN is required. Set it in .env.local");
  }

  if (!username) {
    throw new Error("GITHUB_USERNAME is required. Set it in .env.local");
  }

  const repos = readProjectRepos();
  const data: GitHubSnapshot = await fetchGitHubData({
    token,
    username,
    repos,
    timeoutMs: GITHUB_TIMEOUT_MS,
  });

  writeFileSync(SNAPSHOT_PATH, `${JSON.stringify(data, null, 2)}\n`, "utf8");

  console.log(
    `✓ Snapshot updated: ${data.profileStats.followers} followers, ` +
      `${data.contributionCalendar.totalContributions} contributions, ` +
      `${Object.keys(data.repoStats).length} repos`,
  );
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Error: ${message}`);
  process.exitCode = 1;
});
