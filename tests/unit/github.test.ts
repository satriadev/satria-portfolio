import { describe, expect, it, vi } from "vitest";

import {
  buildPortfolioQuery,
  fetchGitHubData,
  GitHubFetchError,
  parseRepo,
} from "@/lib/github-fetch";

describe("parseRepo", () => {
  it("accepts owner/name and bare names", () => {
    expect(parseRepo("satriadev/rag-assistant", "fallback")).toEqual({
      fullName: "satriadev/rag-assistant",
      owner: "satriadev",
      name: "rag-assistant",
    });
    expect(parseRepo("devpulse", "satriadev")).toEqual({
      fullName: "devpulse",
      owner: "satriadev",
      name: "devpulse",
    });
  });

  it("rejects malformed repository identifiers", () => {
    expect(() => parseRepo("a/b/c", "fallback")).toThrow(GitHubFetchError);
    expect(() => parseRepo("bad name", "fallback")).toThrow(GitHubFetchError);
  });
});

describe("buildPortfolioQuery", () => {
  it("batches repositories inside the user selection", () => {
    const { query, variables } = buildPortfolioQuery("satriadev", [
      parseRepo("satriadev/rag-assistant", "satriadev"),
      parseRepo("satriadev/devpulse", "satriadev"),
    ]);

    expect(query).toMatch(/user\(login: \$username\) \{[\s\S]*r0: repository/);
    expect(query).toMatch(/user\(login: \$username\) \{[\s\S]*r1: repository/);
    expect(query).toContain("totalContributions");
    expect(query).toContain("contributionLevel");
    expect(query).toContain("fragment RepoFields on Repository");
    expect(variables).toEqual({
      username: "satriadev",
      owner0: "satriadev",
      name0: "rag-assistant",
      owner1: "satriadev",
      name1: "devpulse",
    });
  });

  it("omits the unused fragment when no repositories are requested", () => {
    const { query } = buildPortfolioQuery("satriadev", []);

    expect(query).not.toContain("fragment RepoFields");
    expect(query).toContain("contributionsCollection");
  });
});

describe("fetchGitHubData", () => {
  const user = {
    followers: { totalCount: 10 },
    following: { totalCount: 3 },
    repositories: { totalCount: 8 },
    contributionsCollection: {
      contributionCalendar: {
        totalContributions: 42,
        weeks: [
          {
            contributionDays: [
              { date: "2026-01-01", contributionCount: 2, contributionLevel: "FIRST_QUARTILE" },
            ],
          },
        ],
      },
    },
    r0: {
      stargazerCount: 5,
      forkCount: 1,
      pushedAt: "2026-01-02T00:00:00Z",
      primaryLanguage: { name: "TypeScript" },
    },
  };

  it("validates and maps a GraphQL response", async () => {
    const fetchImpl = vi.fn(async () =>
      Response.json({ data: { user } }),
    ) as unknown as typeof fetch;

    const data = await fetchGitHubData({
      token: "token",
      username: "satriadev",
      repos: ["satriadev/rag-assistant"],
      timeoutMs: 1_000,
      fetchImpl,
    });

    expect(data.profileStats).toEqual({ followers: 10, following: 3, publicRepos: 8 });
    expect(data.contributionCalendar.weeks[0]?.days[0]).toEqual({
      date: "2026-01-01",
      count: 2,
      level: 1,
    });
    expect(data.repoStats["satriadev/rag-assistant"]).toEqual({
      stars: 5,
      forks: 1,
      pushedAt: "2026-01-02T00:00:00Z",
      primaryLanguage: "TypeScript",
    });
  });

  it("surfaces GraphQL errors", async () => {
    const fetchImpl = vi.fn(async () =>
      Response.json({ data: null, errors: [{ message: "Could not resolve to a User" }] }),
    ) as unknown as typeof fetch;

    await expect(
      fetchGitHubData({
        token: "token",
        username: "missing",
        repos: [],
        timeoutMs: 1_000,
        fetchImpl,
      }),
    ).rejects.toThrow(/Could not resolve to a User/);
  });

  it("rejects responses with an unexpected shape", async () => {
    const fetchImpl = vi.fn(async () =>
      Response.json({ data: { user: { followers: {} } } }),
    ) as unknown as typeof fetch;

    await expect(
      fetchGitHubData({
        token: "token",
        username: "satriadev",
        repos: [],
        timeoutMs: 1_000,
        fetchImpl,
      }),
    ).rejects.toThrow(/Invalid user data/);
  });
});
