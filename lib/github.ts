import "server-only";

import snapshotData from "@/content/github-snapshot.json";

export type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

export type ContributionWeek = {
  days: ContributionDay[];
};

export type ContributionCalendar = {
  totalContributions: number;
  weeks: ContributionWeek[];
};

export type ProfileStats = {
  followers: number;
  following: number;
  publicRepos: number;
};

export type RepoStats = {
  stars: number;
  forks: number;
  pushedAt: string;
  primaryLanguage?: string;
};

export type GitHubSnapshot = {
  profileStats: ProfileStats;
  repoStats: Record<string, RepoStats>;
  contributionCalendar: ContributionCalendar;
};

const snapshot = snapshotData as GitHubSnapshot;

/**
 * Returns the 1-year contribution calendar from the static snapshot.
 * Phase 5 will wrap this in GitHub GraphQL queries with cacheLife("hours") and fallback to snapshot.
 */
export async function getContributionCalendar(): Promise<ContributionCalendar> {
  return snapshot.contributionCalendar;
}

/**
 * Returns followers, following, and public repo counts from the snapshot.
 */
export async function getProfileStats(): Promise<ProfileStats> {
  return snapshot.profileStats;
}

/**
 * Returns repo stars, forks, and last push timestamps for the given repository identifiers.
 */
export async function getRepoStats(repos: string[]): Promise<Record<string, RepoStats>> {
  const result: Record<string, RepoStats> = {};
  for (const repo of repos) {
    if (snapshot.repoStats[repo]) {
      result[repo] = snapshot.repoStats[repo];
    }
  }
  return result;
}
