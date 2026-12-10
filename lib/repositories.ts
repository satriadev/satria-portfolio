import type { Project } from "@/lib/content";
import type { RepoStats } from "@/lib/github";

export const repositoryTypeOptions = [
  { value: "all", label: "All" },
  { value: "ai-ml", label: "AI/ML" },
  { value: "web", label: "Web" },
  { value: "tools", label: "Tools" },
  { value: "open-source", label: "Open source" },
  { value: "client", label: "Client work" },
] as const;

export const repositorySortOptions = [
  { value: "updated", label: "Last updated" },
  { value: "name", label: "Name" },
  { value: "stars", label: "Stars" },
] as const;

export type RepositoryType = (typeof repositoryTypeOptions)[number]["value"];
export type RepositorySort = (typeof repositorySortOptions)[number]["value"];
export type RepositoryCategory = Exclude<RepositoryType, "all">;

export type RepositoryListItem = {
  slug: string;
  title: string;
  description: string;
  category: RepositoryCategory;
  visibility: "public" | "private";
  status: "active" | "archived";
  topics: string[];
  languages: Record<string, number>;
  repo?: string;
  cover?: string;
  updatedAt: string;
};

export type RepositoryFilters = {
  q: string;
  type: RepositoryType;
  lang: string;
  sort: RepositorySort;
};

export const defaultRepositoryFilters: RepositoryFilters = {
  q: "",
  type: "all",
  lang: "all",
  sort: "updated",
};

function firstValue(value: string | string[] | undefined): string {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }

  return value ?? "";
}

export function parseRepositoryFilters(
  params: Record<string, string | string[] | undefined>,
): RepositoryFilters {
  const q = firstValue(params.q).trim().slice(0, 100);
  const type = firstValue(params.type);
  const lang = firstValue(params.lang).trim();
  const sort = firstValue(params.sort);

  return {
    q,
    type: repositoryTypeOptions.some((option) => option.value === type)
      ? (type as RepositoryType)
      : defaultRepositoryFilters.type,
    lang: lang || defaultRepositoryFilters.lang,
    sort: repositorySortOptions.some((option) => option.value === sort)
      ? (sort as RepositorySort)
      : defaultRepositoryFilters.sort,
  };
}

export function toRepositoryListItem(project: Project): RepositoryListItem {
  return {
    slug: project.slug,
    title: project.title,
    description: project.description,
    category: project.category,
    visibility: project.visibility,
    status: project.status,
    topics: [...project.topics],
    languages: { ...project.languages },
    repo: project.repo,
    cover: project.cover,
    updatedAt: project.updatedAt,
  };
}

export function getRepositoryLanguageOptions(items: RepositoryListItem[]): string[] {
  const counts = new Map<string, number>();

  for (const item of items) {
    for (const language of Object.keys(item.languages)) {
      counts.set(language, (counts.get(language) ?? 0) + 1);
    }
  }

  return [...counts.entries()]
    .sort(([languageA, countA], [languageB, countB]) => {
      if (countA !== countB) {
        return countB - countA;
      }

      return languageA.localeCompare(languageB);
    })
    .map(([language]) => language);
}

function getUpdatedAt(item: RepositoryListItem, stats: Record<string, RepoStats>): string {
  if (item.repo && stats[item.repo]?.pushedAt) {
    return stats[item.repo].pushedAt;
  }

  return item.updatedAt;
}

function getStars(item: RepositoryListItem, stats: Record<string, RepoStats>): number {
  if (item.repo && typeof stats[item.repo]?.stars === "number") {
    return stats[item.repo].stars;
  }

  return -1;
}

export function filterAndSortRepositories(
  items: RepositoryListItem[],
  filters: RepositoryFilters,
  stats: Record<string, RepoStats> = {},
): RepositoryListItem[] {
  const terms = filters.q.toLowerCase().split(/\s+/).filter(Boolean);

  const filtered = items.filter((item) => {
    if (filters.type !== "all" && item.category !== filters.type) {
      return false;
    }

    if (filters.lang !== "all" && !((item.languages[filters.lang] ?? 0) > 0)) {
      return false;
    }

    if (terms.length === 0) {
      return true;
    }

    const haystack = [item.title, item.description, ...item.topics].join(" ").toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });

  return [...filtered].sort((a, b) => {
    if (filters.sort === "name") {
      return a.title.localeCompare(b.title);
    }

    if (filters.sort === "stars") {
      const starDifference = getStars(b, stats) - getStars(a, stats);
      return starDifference !== 0 ? starDifference : a.title.localeCompare(b.title);
    }

    const dateDifference =
      new Date(getUpdatedAt(b, stats)).getTime() - new Date(getUpdatedAt(a, stats)).getTime();
    return dateDifference !== 0 ? dateDifference : a.title.localeCompare(b.title);
  });
}

export function hasActiveRepositoryFilters(filters: RepositoryFilters): boolean {
  return (
    filters.q !== defaultRepositoryFilters.q ||
    filters.type !== defaultRepositoryFilters.type ||
    filters.lang !== defaultRepositoryFilters.lang ||
    filters.sort !== defaultRepositoryFilters.sort
  );
}

export function buildRepositoryQuery(filters: RepositoryFilters): string {
  const params = new URLSearchParams();

  if (filters.q.trim()) {
    params.set("q", filters.q.trim());
  }

  if (filters.type !== defaultRepositoryFilters.type) {
    params.set("type", filters.type);
  }

  if (filters.lang !== defaultRepositoryFilters.lang) {
    params.set("lang", filters.lang);
  }

  if (filters.sort !== defaultRepositoryFilters.sort) {
    params.set("sort", filters.sort);
  }

  return params.toString();
}

export function buildRepositoryHref(filters: RepositoryFilters): string {
  const query = buildRepositoryQuery(filters);
  return query ? `/repositories?${query}` : "/repositories";
}
