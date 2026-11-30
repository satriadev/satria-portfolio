import { GitCommitIcon } from "@primer/octicons-react";

type YearDividerProps = {
  year: string;
};

export function YearDivider({ year }: YearDividerProps) {
  return (
    <h2
      id={`year-${year}`}
      className="flex items-center gap-2 text-base font-semibold text-fg-default"
    >
      <GitCommitIcon size={16} aria-hidden="true" className="text-fg-muted" />
      Commits on {year}
    </h2>
  );
}
