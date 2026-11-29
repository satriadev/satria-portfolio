import { describe, expect, it } from "vitest";

import {
  buildRepositoryHref,
  buildRepositoryQuery,
  defaultRepositoryFilters,
  filterAndSortRepositories,
  getRepositoryLanguageOptions,
  hasActiveRepositoryFilters,
  parseRepositoryFilters,
  type RepositoryListItem,
} from "@/lib/repositories";

const items: RepositoryListItem[] = [
  {
    slug: "rag-assistant",
    title: "RAG Assistant",
    description: "LLM document retrieval with citations",
    category: "ai-ml",
    visibility: "public",
    status: "active",
    topics: ["llm", "rag"],
    languages: { TypeScript: 60, Python: 40 },
    repo: "satriadev/rag-assistant",
    updatedAt: "2025-11-10T00:00:00Z",
  },
  {
    slug: "devpulse",
    title: "DevPulse CLI",
    description: "Terminal dashboard for cloud-native engineers",
    category: "tools",
    visibility: "public",
    status: "active",
    topics: ["cli", "devtools"],
    languages: { Go: 70, Rust: 30 },
    repo: "satriadev/devpulse",
    updatedAt: "2025-10-04T00:00:00Z",
  },
  {
    slug: "fintech-fraud-engine",
    title: "Fintech Fraud Engine",
    description: "Real-time transaction risk scoring",
    category: "client",
    visibility: "private",
    status: "active",
    topics: ["kafka", "fraud-detection"],
    languages: { Python: 80, TypeScript: 20 },
    updatedAt: "2025-08-20T00:00:00Z",
  },
];

const stats = {
  "satriadev/rag-assistant": {
    stars: 48,
    forks: 9,
    pushedAt: "2025-12-01T00:00:00Z",
  },
  "satriadev/devpulse": {
    stars: 124,
    forks: 18,
    pushedAt: "2025-10-04T00:00:00Z",
  },
};

describe("parseRepositoryFilters", () => {
  it("returns defaults for an empty query string", () => {
    expect(parseRepositoryFilters({})).toEqual(defaultRepositoryFilters);
  });

  it("reads and normalizes valid parameters", () => {
    expect(
      parseRepositoryFilters({
        q: "  rag  ",
        type: "ai-ml",
        lang: "Python",
        sort: "name",
      }),
    ).toEqual({
      q: "rag",
      type: "ai-ml",
      lang: "Python",
      sort: "name",
    });
  });

  it("falls back for unknown values and array parameters", () => {
    expect(
      parseRepositoryFilters({
        q: ["first", "second"],
        type: "unknown",
        lang: "",
        sort: "unknown",
      }),
    ).toEqual({
      q: "first",
      type: "all",
      lang: "all",
      sort: "updated",
    });
  });
});

describe("filterAndSortRepositories", () => {
  it("matches search terms against titles, descriptions, and topics", () => {
    expect(
      filterAndSortRepositories(items, { ...defaultRepositoryFilters, q: "rag" }, stats).map(
        (item) => item.slug,
      ),
    ).toEqual(["rag-assistant"]);

    expect(
      filterAndSortRepositories(items, { ...defaultRepositoryFilters, q: "kafka" }, stats).map(
        (item) => item.slug,
      ),
    ).toEqual(["fintech-fraud-engine"]);

    expect(
      filterAndSortRepositories(items, { ...defaultRepositoryFilters, q: "no match" }, stats),
    ).toEqual([]);
  });

  it("filters by category and language", () => {
    expect(
      filterAndSortRepositories(items, { ...defaultRepositoryFilters, type: "client" }, stats).map(
        (item) => item.slug,
      ),
    ).toEqual(["fintech-fraud-engine"]);

    expect(
      filterAndSortRepositories(items, { ...defaultRepositoryFilters, lang: "Go" }, stats).map(
        (item) => item.slug,
      ),
    ).toEqual(["devpulse"]);
  });

  it("sorts by last updated, name, and stars", () => {
    expect(
      filterAndSortRepositories(items, defaultRepositoryFilters, stats).map((i) => i.slug),
    ).toEqual(["rag-assistant", "devpulse", "fintech-fraud-engine"]);

    expect(
      filterAndSortRepositories(items, { ...defaultRepositoryFilters, sort: "name" }, stats).map(
        (item) => item.slug,
      ),
    ).toEqual(["devpulse", "fintech-fraud-engine", "rag-assistant"]);

    expect(
      filterAndSortRepositories(items, { ...defaultRepositoryFilters, sort: "stars" }, stats).map(
        (item) => item.slug,
      ),
    ).toEqual(["devpulse", "rag-assistant", "fintech-fraud-engine"]);
  });
});

describe("repository filter URLs", () => {
  it("omits defaults and preserves meaningful parameters", () => {
    expect(buildRepositoryQuery(defaultRepositoryFilters)).toBe("");
    expect(buildRepositoryHref(defaultRepositoryFilters)).toBe("/repositories");
    expect(
      buildRepositoryHref({
        q: "rag",
        type: "ai-ml",
        lang: "Python",
        sort: "name",
      }),
    ).toBe("/repositories?q=rag&type=ai-ml&lang=Python&sort=name");
  });

  it("detects active filters", () => {
    expect(hasActiveRepositoryFilters(defaultRepositoryFilters)).toBe(false);
    expect(hasActiveRepositoryFilters({ ...defaultRepositoryFilters, q: "rag" })).toBe(true);
  });
});

describe("getRepositoryLanguageOptions", () => {
  it("orders languages by project frequency, then name", () => {
    expect(getRepositoryLanguageOptions(items)).toEqual(["Python", "TypeScript", "Go", "Rust"]);
  });
});
