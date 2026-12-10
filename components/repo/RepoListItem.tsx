import { RepoForkedIcon, StarIcon } from "@primer/octicons-react";
import Link from "next/link";

import { LanguageDot } from "@/components/repo/LanguageDot";
import { ProjectMockup } from "@/components/repo/ProjectMockup";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { RelativeTime } from "@/components/ui/RelativeTime";
import { TopicTag } from "@/components/ui/TopicTag";
import type { RepoStats } from "@/lib/github";
import type { RepositoryListItem } from "@/lib/repositories";
import { cn } from "@/lib/utils";

type RepoListItemProps = {
  project: RepositoryListItem;
  stats?: RepoStats;
};

export function RepoListItem({ project, stats }: RepoListItemProps) {
  const primaryLanguage = stats?.primaryLanguage ?? Object.keys(project.languages)[0] ?? undefined;
  const updatedAt = stats?.pushedAt ?? project.updatedAt;
  const stars = stats?.stars;
  const forks = stats?.forks;
  const canLinkToSource = project.visibility === "public" && project.repo;

  return (
    <article className="flex flex-col gap-3 border-b border-border-default py-5 first:pt-0 last:border-b-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/repositories/${project.slug}`}
            className="text-base font-semibold text-accent-fg hover:underline"
          >
            {project.title}
          </Link>
          <Label visibility={project.visibility} />
          {project.status === "archived" ? <Label visibility="archived" /> : null}
        </div>

        <p className="max-w-3xl text-sm text-fg-muted">{project.description}</p>

        {project.topics.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {project.topics.slice(0, 6).map((topic) => (
              <TopicTag key={topic}>{topic}</TopicTag>
            ))}
          </div>
        ) : null}

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-fg-muted">
          {primaryLanguage ? (
            <span className="inline-flex items-center gap-1.5">
              <LanguageDot language={primaryLanguage} />
              <span className="text-fg-default">{primaryLanguage}</span>
            </span>
          ) : null}

          {typeof stars === "number" && stars > 0 ? (
            <span className="inline-flex items-center gap-1">
              <StarIcon size={14} aria-hidden="true" />
              <span>{stars.toLocaleString()}</span>
            </span>
          ) : null}

          {typeof forks === "number" && forks > 0 ? (
            <span className="inline-flex items-center gap-1">
              <RepoForkedIcon size={14} aria-hidden="true" />
              <span>{forks.toLocaleString()}</span>
            </span>
          ) : null}

          <RelativeTime date={updatedAt} prefix="Updated" />
        </div>
      </div>

      <div className={cn("shrink-0", project.cover && "sm:w-56 lg:w-64")}>
        {project.cover ? (
          <ProjectMockup src={project.cover} alt={`${project.title} mockup`} className="mb-3" />
        ) : null}

        {canLinkToSource ? (
          <Button
            href={`https://github.com/${project.repo}`}
            target="_blank"
            rel="noopener noreferrer"
            size="sm"
            className={cn("w-full", !project.cover && "sm:w-auto")}
          >
            <StarIcon size={14} className="text-fg-muted" />
            <span>Star</span>
          </Button>
        ) : null}
      </div>
    </article>
  );
}
