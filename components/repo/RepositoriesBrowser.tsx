"use client";

import { useMemo, useState } from "react";

import { RepoFilters } from "@/components/repo/RepoFilters";
import { RepoListItem } from "@/components/repo/RepoListItem";
import { Button } from "@/components/ui/Button";
import type { RepoStats } from "@/lib/github";
import {
  buildRepositoryHref,
  filterAndSortRepositories,
  type RepositoryFilters,
  type RepositoryListItem,
} from "@/lib/repositories";

type RepositoriesBrowserProps = {
  items: RepositoryListItem[];
  stats: Record<string, RepoStats>;
  initialFilters: RepositoryFilters;
  languages: string[];
};

export function RepositoriesBrowser({
  items,
  stats,
  initialFilters,
  languages,
}: RepositoriesBrowserProps) {
  const [filters, setFilters] = useState(initialFilters);
  const results = useMemo(
    () => filterAndSortRepositories(items, filters, stats),
    [items, filters, stats],
  );

  function updateFilters(next: RepositoryFilters) {
    setFilters(next);
    window.history.replaceState(null, "", buildRepositoryHref(next));
  }

  return (
    <div>
      <RepoFilters
        filters={filters}
        languages={languages}
        resultCount={results.length}
        totalCount={items.length}
        onFiltersChange={updateFilters}
      />

      {results.length === 0 ? (
        <div className="mt-4 rounded-md border border-dashed border-border-default bg-bg-subtle px-6 py-12 text-center">
          <p className="text-base font-semibold text-fg-default">No projects matched your search</p>
          <p className="mt-1 text-sm text-fg-muted">
            Try a different keyword, language, or project type.
          </p>
          <Button href="/repositories" className="mt-4">
            Clear filters
          </Button>
        </div>
      ) : (
        <div className="mt-4 border-t border-border-default">
          {results.map((item) => (
            <RepoListItem
              key={item.slug}
              project={item}
              stats={item.repo ? stats[item.repo] : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}
