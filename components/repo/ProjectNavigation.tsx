import { ChevronLeftIcon, ChevronRightIcon } from "@primer/octicons-react";
import Link from "next/link";

import type { Project } from "@/lib/content";

type ProjectNavigationProps = {
  previous?: Project;
  next?: Project;
};

export function ProjectNavigation({ previous, next }: ProjectNavigationProps) {
  if (!previous && !next) {
    return null;
  }

  return (
    <nav
      aria-label="Project navigation"
      className="mt-8 grid gap-3 border-t border-border-default pt-6 sm:grid-cols-2"
    >
      {previous ? (
        <Link
          href={`/repositories/${previous.slug}`}
          className="group flex flex-col gap-1 rounded-md border border-border-default p-4 transition-colors hover:border-accent-fg"
        >
          <span className="inline-flex items-center gap-1 text-xs text-fg-muted">
            <ChevronLeftIcon size={14} aria-hidden="true" />
            Previous
          </span>
          <span className="font-semibold text-accent-fg group-hover:underline">
            {previous.title}
          </span>
        </Link>
      ) : (
        <span aria-hidden="true" className="hidden sm:block" />
      )}

      {next ? (
        <Link
          href={`/repositories/${next.slug}`}
          className="group flex flex-col gap-1 rounded-md border border-border-default p-4 text-left transition-colors hover:border-accent-fg sm:text-right"
        >
          <span className="inline-flex items-center gap-1 text-xs text-fg-muted sm:justify-end">
            Next
            <ChevronRightIcon size={14} aria-hidden="true" />
          </span>
          <span className="font-semibold text-accent-fg group-hover:underline">{next.title}</span>
        </Link>
      ) : (
        <span aria-hidden="true" className="hidden sm:block" />
      )}
    </nav>
  );
}
