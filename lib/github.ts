import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import snapshotData from "@/content/github-snapshot.json";
import { getProjects } from "./content";
import { fetchGitHubData, GITHUB_TIMEOUT_MS } from "./github-fetch";
import type { ContributionCalendar, GitHubLiveData, ProfileStats, RepoStats } from "./github-types";

export type {
  ContributionCalendar,
  ContributionDay,
  ContributionLevel,
  ContributionWeek,
  GitHubLiveData,
  GitHubSnapshot,
  ProfileStats,
  RepoStats,
} from "./github-types";

const snapshot = snapshotData as GitHubLiveData;

function getTrackedRepos(): string[] {
  const repos = new Set<string>();

  for (const project of getProjects()) {
    if (typeof project.repo === "string" && project.repo.trim()) {
      repos.add(project.repo.trim());
    }
  }

  return [...repos].sort();
}

/**
 * Fetches every GitHub data point in one batched GraphQL request and caches
 * the result for an hour. Falls back to the static snapshot when the token is
 * missing or the request fails.
 */
async function getGitHubData(): Promise<GitHubLiveData> {
  "use cache";
  cacheLife("hours");
  cacheTag("github");

  const token = process.env.GITHUB_TOKEN?.trim();
  const username = process.env.GITHUB_USERNAME?.trim();

  if (!token || !username) {
    const missing = !token ? "GITHUB_TOKEN" : "GITHUB_USERNAME";
    console.warn(`[github] ${missing} is empty, using snapshot`);
    return snapshot;
  }

  try {
    return await fetchGitHubData({
      token,
      username,
      repos: getTrackedRepos(),
      timeoutMs: GITHUB_TIMEOUT_MS,
    });
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    console.warn(`[github] Failed to fetch, using snapshot: ${reason}`);
    return snapshot;
  }
}

/**
 * Returns the 1-year contribution calendar, preferring live GitHub data and
 * falling back to the static snapshot.
 */
export async function getContributionCalendar(): Promise<ContributionCalendar> {
  const data = await getGitHubData();
  return data.contributionCalendar;
}

/**
 * Returns followers, following, and public repo counts.
 */
export async function getProfileStats(): Promise<ProfileStats> {
  const data = await getGitHubData();
  return data.profileStats;
}

/**
 * Returns repo stars, forks, and last push timestamps for the given repository identifiers.
 */
export async function getRepoStats(repos: string[]): Promise<Record<string, RepoStats>> {
  const unique = Array.from(new Set(repos.map((repo) => repo.trim()).filter(Boolean))).sort();

  if (unique.length === 0) return {};

  const data = await getGitHubData();
  const result: Record<string, RepoStats> = {};

  for (const repo of unique) {
    const stats = data.repoStats[repo] ?? snapshot.repoStats[repo];
    if (stats) result[repo] = stats;
  }

  return result;
}
