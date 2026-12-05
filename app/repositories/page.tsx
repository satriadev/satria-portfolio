import type { Metadata } from "next";
import { Suspense } from "react";

import { RepositoriesBrowser } from "@/components/repo/RepositoriesBrowser";
import { getProjects } from "@/lib/content";
import { getRepoStats } from "@/lib/github";
import {
  buildRepositoryQuery,
  getRepositoryLanguageOptions,
  parseRepositoryFilters,
  toRepositoryListItem,
} from "@/lib/repositories";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Repositories",
  description:
    "Selected software and AI projects by Satria Mahatama, with source code, demos, and technical write-ups.",
  path: "/repositories",
});

type RepositoriesPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default function RepositoriesPage({ searchParams }: RepositoriesPageProps) {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 py-6 md:px-6">
      <header className="mb-5">
        <h1 className="text-2xl font-semibold text-fg-default">Repositories</h1>
        <p className="mt-1 max-w-2xl text-sm text-fg-muted">
          Selected projects I have designed, built, or maintained. Search by name or topic, then
          narrow the list by type, language, and recency.
        </p>
      </header>

      <Suspense fallback={<RepositoriesSkeleton />}>
        <RepositoriesContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function RepositoriesContent({ searchParams }: RepositoriesPageProps) {
  const filters = parseRepositoryFilters(await searchParams);
  const items = getProjects().map(toRepositoryListItem);
  const languages = getRepositoryLanguageOptions(items);
  const repos = items
    .map((item) => item.repo)
    .filter((repo): repo is string => typeof repo === "string");
  const stats = await getRepoStats(repos);

  return (
    <RepositoriesBrowser
      key={buildRepositoryQuery(filters)}
      items={items}
      stats={stats}
      initialFilters={filters}
      languages={languages}
    />
  );
}

function RepositoriesSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse space-y-4">
      <div className="flex flex-col gap-2 lg:flex-row">
        <div className="h-9 flex-1 rounded-md bg-bg-subtle" />
        <div className="grid grid-cols-3 gap-2">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="h-9 w-full rounded-md bg-bg-subtle lg:w-36" />
          ))}
        </div>
      </div>

      <div className="border-t border-border-default">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="space-y-3 border-b border-border-default py-5">
            <div className="h-4 w-40 rounded bg-bg-subtle" />
            <div className="h-3 w-full max-w-xl rounded bg-bg-subtle" />
            <div className="h-3 w-64 rounded bg-bg-subtle" />
          </div>
        ))}
      </div>
    </div>
  );
}
