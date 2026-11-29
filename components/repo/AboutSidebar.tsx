import { ClockIcon, LinkExternalIcon, RepoForkedIcon, StarIcon } from "@primer/octicons-react";

import { LanguageBar } from "@/components/repo/LanguageBar";
import { Box } from "@/components/ui/Box";
import { RelativeTime } from "@/components/ui/RelativeTime";
import { TopicTag } from "@/components/ui/TopicTag";
import type { Project } from "@/lib/content";
import type { RepoStats } from "@/lib/github";
import { formatMonthYear } from "@/lib/utils";

type AboutSidebarProps = {
  project: Project;
  stats?: RepoStats;
};

export function AboutSidebar({ project, stats }: AboutSidebarProps) {
  const period =
    project.status === "active"
      ? `${formatMonthYear(project.startDate)} – Present`
      : `${formatMonthYear(project.startDate)} – ${formatMonthYear(project.updatedAt)}`;

  return (
    <aside aria-label="Project details" className="w-full lg:w-[296px] lg:shrink-0">
      <Box title="About" bodyClassName="space-y-4 p-4">
        <p className="text-sm text-fg-default">{project.description}</p>

        {project.demoUrl ? (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-fg hover:underline"
          >
            <LinkExternalIcon size={16} aria-hidden="true" />
            Live demo
          </a>
        ) : null}

        {project.topics.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {project.topics.map((topic) => (
              <TopicTag key={topic}>{topic}</TopicTag>
            ))}
          </div>
        ) : null}

        <dl className="space-y-2 text-xs">
          {project.role ? (
            <div className="flex items-start justify-between gap-3">
              <dt className="text-fg-muted">Role</dt>
              <dd className="text-right font-medium text-fg-default">{project.role}</dd>
            </div>
          ) : null}

          <div className="flex items-start justify-between gap-3">
            <dt className="text-fg-muted">Period</dt>
            <dd className="text-right font-medium text-fg-default">{period}</dd>
          </div>
        </dl>

        {stats ? (
          <div className="border-t border-border-default pt-3">
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-fg-muted">
              GitHub
            </h2>
            <dl className="space-y-2 text-xs">
              <div className="flex items-center justify-between gap-3">
                <dt className="inline-flex items-center gap-1.5 text-fg-muted">
                  <StarIcon size={14} aria-hidden="true" />
                  Stars
                </dt>
                <dd className="font-medium text-fg-default">{stats.stars.toLocaleString()}</dd>
              </div>

              <div className="flex items-center justify-between gap-3">
                <dt className="inline-flex items-center gap-1.5 text-fg-muted">
                  <RepoForkedIcon size={14} aria-hidden="true" />
                  Forks
                </dt>
                <dd className="font-medium text-fg-default">{stats.forks.toLocaleString()}</dd>
              </div>

              <div className="flex items-center justify-between gap-3">
                <dt className="inline-flex items-center gap-1.5 text-fg-muted">
                  <ClockIcon size={14} aria-hidden="true" />
                  Last commit
                </dt>
                <dd className="font-medium text-fg-default">
                  <RelativeTime date={stats.pushedAt} />
                </dd>
              </div>
            </dl>
          </div>
        ) : null}

        <div className="border-t border-border-default pt-3">
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-fg-muted">
            Languages
          </h2>
          <LanguageBar languages={project.languages} />
        </div>
      </Box>
    </aside>
  );
}
