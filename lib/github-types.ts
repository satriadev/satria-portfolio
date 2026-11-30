export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export type ContributionDay = {
  date: string;
  count: number;
  level: ContributionLevel;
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

export type GitHubLiveData = GitHubSnapshot;
