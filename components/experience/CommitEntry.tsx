"use client";

import { ChevronDownIcon, ChevronUpIcon, LocationIcon } from "@primer/octicons-react";
import { useId, useState, useSyncExternalStore } from "react";

import { TopicTag } from "@/components/ui/TopicTag";
import type { Experience } from "@/lib/content";
import { calculateDuration, deterministicHash, formatMonthYear, toYearMonth } from "@/lib/utils";

const emptySubscribe = () => () => {};

const typeLabels: Record<Experience["type"], string> = {
  "full-time": "Full-time",
  contract: "Contract",
  freelance: "Freelance",
  internship: "Internship",
};

type CommitEntryProps = {
  experience: Experience;
};

export function CommitEntry({ experience }: CommitEntryProps) {
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const end = experience.end ?? (isClient ? toYearMonth(new Date()) : undefined);
  const duration = end ? calculateDuration(experience.start, end) : null;
  const period = `${formatMonthYear(experience.start)} – ${
    experience.end ? formatMonthYear(experience.end) : "Present"
  }`;
  const hash = deterministicHash(experience.id);

  return (
    <li className="relative pb-6 pl-6 last:pb-0">
      <span
        aria-hidden="true"
        className="absolute -left-[5px] top-1.5 size-2.5 rounded-full border-2 border-bg-default bg-accent-fg"
      />

      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <code
          data-testid="commit-hash"
          className="font-mono text-xs text-accent-fg"
          title={`Commit ${hash}`}
        >
          {hash}
        </code>
        <h3 className="text-sm font-semibold text-fg-default">{experience.role}</h3>
        <span className="text-sm text-fg-muted">at {experience.company}</span>
        <span className="inline-flex items-center rounded-full border border-border-default px-2 py-0.5 text-xs font-medium text-fg-muted">
          {typeLabels[experience.type]}
        </span>
      </div>

      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-fg-muted">
        <span>{period}</span>
        {duration ? (
          <>
            <span aria-hidden="true">·</span>
            <span>{duration}</span>
          </>
        ) : null}
        {experience.location ? (
          <>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <LocationIcon size={12} aria-hidden="true" />
              {experience.location}
            </span>
          </>
        ) : null}
      </div>

      <p className="mt-2 text-sm text-fg-muted">{experience.summary}</p>

      {experience.highlights.length > 0 || experience.tech.length > 0 ? (
        <>
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={expanded ? panelId : undefined}
            aria-label={`${expanded ? "Hide" : "Show"} details for ${experience.role} at ${
              experience.company
            }`}
            onClick={() => setExpanded((value) => !value)}
            className="mt-2 inline-flex items-center gap-1 rounded-md border border-border-default px-2 py-1 text-xs font-medium text-fg-default transition-colors hover:bg-bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-fg"
          >
            {expanded ? (
              <ChevronUpIcon size={14} aria-hidden="true" />
            ) : (
              <ChevronDownIcon size={14} aria-hidden="true" />
            )}
            {expanded ? "Hide details" : "Show details"}
          </button>

          {expanded ? (
            <div id={panelId} className="mt-3 space-y-3 rounded-md bg-bg-subtle p-3">
              {experience.highlights.length > 0 ? (
                <ul className="list-disc space-y-1 pl-4 text-sm text-fg-default">
                  {experience.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              ) : null}

              {experience.tech.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {experience.tech.map((tech) => (
                    <TopicTag key={tech}>{tech}</TopicTag>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}
        </>
      ) : null}
    </li>
  );
}
