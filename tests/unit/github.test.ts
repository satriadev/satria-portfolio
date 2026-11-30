import { describe, expect, it, vi } from "vitest";

import {
  buildPortfolioQuery,
  fetchGitHubData,
  GitHubFetchError,
  parseRepo,
} from "@/lib/github-fetch";

function extractSelection(query: string, header: string): string {
  const start = query.indexOf(header);
  if (start === -1) throw new Error(`Missing selection: ${header}`);

  const open = start + header.length - 1;
  let depth = 0;

  for (let index = open; index < query.length; index += 1) {
    if (query[index] === "{") depth += 1;
    if (query[index] === "}") {
      depth -= 1;
      if (depth === 0) return query.slice(open, index + 1);
    }
  }

  throw new Error(`Unclosed selection: ${header}`);
}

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
  it("batches repositories at the query root", () => {
    const { query, variables } = buildPortfolioQuery("satriadev", [
      parseRepo("satriadev/rag-assistant", "satriadev"),
      parseRepo("satriadev/devpulse", "satriadev"),
    ]);

    expect(query).toContain("r0: repository(owner: $owner0, name: $name0) { ...RepoFields }");
    expect(query).toContain("r1: repository(owner: $owner1, name: $name1) { ...RepoFields }");
    expect(query).toContain("totalContributions");
    expect(query).toContain("contributionLevel");
    expect(query).toContain("fragment RepoFields on Repository");

    const userSelection = extractSelection(query, "user(login: $username) {");
    expect(userSelection).toContain("contributionsCollection");
    expect(userSelection).not.toContain("r0:");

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
  };

  const repo = {
    stargazerCount: 5,
    forkCount: 1,
    pushedAt: "2026-01-02T00:00:00Z",
    primaryLanguage: { name: "TypeScript" },
  };

  it("validates and maps a GraphQL response", async () => {
    const fetchImpl = vi.fn(async () =>
      Response.json({ data: { user, r0: repo } }),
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
