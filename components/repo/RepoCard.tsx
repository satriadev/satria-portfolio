import { RepoForkedIcon, RepoIcon, StarIcon } from "@primer/octicons-react";
import Link from "next/link";

import { Label } from "@/components/ui/Label";
import type { Project } from "@/lib/content";
import type { RepoStats } from "@/lib/github";
import { getLanguageColor } from "@/lib/language-colors";

type RepoCardProps = {
  project: Project;
  stats?: RepoStats;
};

export function RepoCard({ project, stats }: RepoCardProps) {
  const primaryLanguage = stats?.primaryLanguage ?? Object.keys(project.languages)[0] ?? undefined;
  const stars = stats?.stars;
  const forks = stats?.forks;

  return (
    <article className="flex h-full flex-col justify-between rounded-md border border-border-default bg-bg-default p-4 text-xs shadow-xs transition-colors hover:border-border-muted">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5">
            <RepoIcon size={16} className="shrink-0 text-fg-muted" />
            <Link
              href={`/repositories/${project.slug}`}
              className="truncate font-semibold text-accent-fg hover:underline"
            >
              {project.title}
            </Link>
          </div>
          <Label visibility={project.visibility} />
        </div>

        <p className="mt-2 line-clamp-2 text-fg-muted">{project.description}</p>
      </div>

      <div className="mt-4 flex items-center gap-4 text-fg-muted">
        {primaryLanguage && (
          <div className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="size-3 rounded-full"
              style={{ backgroundColor: getLanguageColor(primaryLanguage) }}
            />
            <span className="text-fg-default">{primaryLanguage}</span>
          </div>
        )}

        {typeof stars === "number" && stars > 0 && (
          <Link
            href={`https://github.com/${project.repo}/stargazers`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-accent-fg"
            aria-label={`${stars} stars on GitHub`}
          >
            <StarIcon size={14} />
            <span>{stars}</span>
          </Link>
        )}

        {typeof forks === "number" && forks > 0 && (
          <Link
            href={`https://github.com/${project.repo}/forks`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-accent-fg"
            aria-label={`${forks} forks on GitHub`}
          >
            <RepoForkedIcon size={14} />
            <span>{forks}</span>
          </Link>
        )}
      </div>
    </article>
  );
}
