import {
  CONTRIBUTION_LEVEL,
  GitHubEnvelopeSchema,
  GitHubRepoSchema,
  GitHubUserSchema,
  formatZodError,
  type GitHubUser,
} from "./github-schema";
import type { ContributionCalendar, GitHubLiveData, RepoStats } from "./github-types";

export const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql";
export const GITHUB_TIMEOUT_MS = 5_000;

export class GitHubFetchError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = "GitHubFetchError";
  }
}

const NAME_PATTERN = /^[A-Za-z0-9_.-]+$/;

type RepoRef = {
  fullName: string;
  owner: string;
  name: string;
};

export function parseRepo(fullName: string, defaultOwner: string): RepoRef {
  const parts = fullName.trim().split("/");
  if (parts.length > 2) {
    throw new GitHubFetchError(`Invalid repo "${fullName}", expected "owner/name"`);
  }

  const owner = parts.length === 2 ? parts[0] : defaultOwner;
  const name = parts.length === 2 ? parts[1] : parts[0];

  if (!owner || !name || !NAME_PATTERN.test(owner) || !NAME_PATTERN.test(name)) {
    throw new GitHubFetchError(`Invalid repo "${fullName}", expected "owner/name"`);
  }

  return { fullName, owner, name };
}

const USER_FIELDS = `
followers { totalCount }
following { totalCount }
repositories(privacy: PUBLIC) { totalCount }
contributionsCollection {
  contributionCalendar {
    totalContributions
    weeks {
      contributionDays {
        date
        contributionCount
        contributionLevel
      }
    }
  }
}
`.trim();

const REPO_FRAGMENT = `
fragment RepoFields on Repository {
  stargazerCount
  forkCount
  pushedAt
  primaryLanguage { name }
}
`.trim();

/**
 * Builds a single GraphQL query that fetches profile stats, the contribution
 * calendar, and every requested repository in one request.
 */
export function buildPortfolioQuery(
  username: string,
  repos: RepoRef[],
): { query: string; variables: Record<string, string> } {
  const variables: Record<string, string> = { username };
  const variableDefs = ["$username: String!"];

  const repoFields = repos.map((repo, index) => {
    variables[`owner${index}`] = repo.owner;
    variables[`name${index}`] = repo.name;
    variableDefs.push(`$owner${index}: String!`, `$name${index}: String!`);
    return `    r${index}: repository(owner: $owner${index}, name: $name${index}) { ...RepoFields }`;
  });

  const userBody = [...USER_FIELDS.split("\n").map((line) => `    ${line}`), ...repoFields].join(
    "\n",
  );

  const document = [
    `query PortfolioData(${variableDefs.join(", ")}) {`,
    "  user(login: $username) {",
    userBody,
    "  }",
    "}",
  ];

  if (repos.length > 0) {
    document.push(REPO_FRAGMENT);
  }

  return { query: document.join("\n"), variables };
}

function toCalendar(user: GitHubUser): ContributionCalendar {
  const calendar = user.contributionsCollection.contributionCalendar;

  return {
    totalContributions: calendar.totalContributions,
    weeks: calendar.weeks.map((week) => ({
      days: week.contributionDays.map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: CONTRIBUTION_LEVEL[day.contributionLevel],
      })),
    })),
  };
}

type FetchOptions = {
  token: string;
  username: string;
  repos: string[];
  timeoutMs: number;
  fetchImpl?: typeof fetch;
  onWarning?: (message: string) => void;
};

export async function fetchGitHubData({
  token,
  username,
  repos,
  timeoutMs = GITHUB_TIMEOUT_MS,
  fetchImpl = fetch,
  onWarning = (message) => console.warn(`[github] ${message}`),
}: FetchOptions): Promise<GitHubLiveData> {
  const repoRefs = repos.map((repo) => parseRepo(repo, username));
  const { query, variables } = buildPortfolioQuery(username, repoRefs);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  let response: Response;
  try {
    response = await fetchImpl(GITHUB_GRAPHQL_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/vnd.github+json",
        "User-Agent": "satria-portfolio",
      },
      body: JSON.stringify({ query, variables }),
      signal: controller.signal,
    });
  } catch (error) {
    const isTimeout = controller.signal.aborted;
    throw new GitHubFetchError(
      isTimeout ? `Request timed out after ${timeoutMs}ms` : "Network request failed",
      { cause: error },
    );
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    throw new GitHubFetchError(`HTTP ${response.status} ${response.statusText}`.trim());
  }

  let json: unknown;
  try {
    json = await response.json();
  } catch (error) {
    throw new GitHubFetchError("Response is not valid JSON", { cause: error });
  }

  const envelope = GitHubEnvelopeSchema.safeParse(json);
  if (!envelope.success) {
    throw new GitHubFetchError(`Invalid response envelope: ${formatZodError(envelope.error)}`);
  }

  const { data, errors } = envelope.data;
  const rawUser = data?.user;
  if (!rawUser || typeof rawUser !== "object") {
    const reason = errors?.find((error) => error?.message)?.message ?? "user not found";
    throw new GitHubFetchError(`GraphQL error: ${reason}`);
  }

  if (errors && errors.length > 0) {
    const messages = errors.map((error) => error?.message).filter(Boolean);
    if (messages.length > 0) {
      onWarning(`GraphQL returned partial errors: ${messages.join("; ")}`);
    }
  }

  const user = GitHubUserSchema.safeParse(rawUser);
  if (!user.success) {
    throw new GitHubFetchError(`Invalid user data: ${formatZodError(user.error)}`);
  }

  const repoStats: Record<string, RepoStats> = {};
  const rawRepos = rawUser as Record<string, unknown>;

  repoRefs.forEach((repo, index) => {
    const raw = rawRepos[`r${index}`];
    if (raw == null) return;

    const parsed = GitHubRepoSchema.safeParse(raw);
    if (!parsed.success) {
      onWarning(`Invalid data for ${repo.fullName}: ${formatZodError(parsed.error)}`);
      return;
    }

    if (!parsed.data.pushedAt) return;

    const stats: RepoStats = {
      stars: parsed.data.stargazerCount,
      forks: parsed.data.forkCount,
      pushedAt: parsed.data.pushedAt,
    };

    const language = parsed.data.primaryLanguage?.name;
    if (language) {
      stats.primaryLanguage = language;
    }

    repoStats[repo.fullName] = stats;
  });

  return {
    profileStats: {
      followers: user.data.followers.totalCount,
      following: user.data.following.totalCount,
      publicRepos: user.data.repositories.totalCount,
    },
    contributionCalendar: toCalendar(user.data),
    repoStats,
  };
}
