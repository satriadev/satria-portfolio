import { RepoCard } from "@/components/repo/RepoCard";
import type { Project } from "@/lib/content";
import type { RepoStats } from "@/lib/github";

type PinnedGridProps = {
  projects: Project[];
  repoStats: Record<string, RepoStats>;
};

export function PinnedGrid({ projects, repoStats }: PinnedGridProps) {
  if (projects.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="pinned-heading"
      className="space-y-2 [contain-intrinsic-size:auto_420px] [content-visibility:auto]"
    >
      <div className="flex items-center justify-between">
        <h2 id="pinned-heading" className="text-sm font-semibold text-fg-default">
          Pinned
        </h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {projects.map((project) => (
          <RepoCard
            key={project.slug}
            project={project}
            stats={project.repo ? repoStats[project.repo] : undefined}
          />
        ))}
      </div>
    </section>
  );
}
