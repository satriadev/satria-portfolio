import type { ContributionCalendar } from "@/lib/github";
import { cn } from "@/lib/utils";

import { ContributionTooltip } from "./ContributionTooltip";

type ContributionGraphProps = {
  calendar: ContributionCalendar;
};

const dayLabels = ["", "Mon", "", "Wed", "", "Fri", ""];

const levelClass = [
  "bg-contribution-0",
  "bg-contribution-1",
  "bg-contribution-2",
  "bg-contribution-3",
  "bg-contribution-4",
] as const;

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

const monthFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function formatDate(iso: string) {
  return dateFormatter.format(new Date(`${iso}T00:00:00Z`));
}

type MonthGroup = {
  key: string;
  label: string;
  total: number;
};

export function ContributionGraph({ calendar }: ContributionGraphProps) {
  // Month label calculation
  const months: { label: string; weekIndex: number }[] = [];
  let lastMonth = -1;

  calendar.weeks.forEach((week, wIndex) => {
    const firstDay = week.days[0];
    if (!firstDay) return;
    const date = new Date(firstDay.date + "T00:00:00Z");
    const m = date.getUTCMonth();
    if (m !== lastMonth) {
      lastMonth = m;
      const monthName = date.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" });
      months.push({ label: monthName, weekIndex: wIndex });
    }
  });

  // Monthly totals for the screen-reader table
  const monthGroups: MonthGroup[] = [];

  calendar.weeks.forEach((week) => {
    week.days.forEach((day) => {
      const date = new Date(`${day.date}T00:00:00Z`);
      const key = `${date.getUTCFullYear()}-${date.getUTCMonth()}`;
      const current = monthGroups.at(-1);

      if (current?.key === key) {
        current.total += day.count;
      } else {
        monthGroups.push({
          key,
          label: monthFormatter.format(date),
          total: day.count,
        });
      }
    });
  });

  return (
    <section
      aria-labelledby="contributions-heading"
      className="space-y-2 [contain-intrinsic-size:auto_200px] [content-visibility:auto]"
    >
      <div className="flex items-center justify-between">
        <h2 id="contributions-heading" className="text-sm font-semibold text-fg-default">
          {calendar.totalContributions.toLocaleString()} contributions in the last year
        </h2>
      </div>

      <div className="relative rounded-md border border-border-default bg-bg-default p-4 shadow-xs">
        {/* Hidden screen-reader table for accessibility */}
        <table className="sr-only">
          <caption>Contribution history for the past year, grouped by month</caption>
          <thead>
            <tr>
              <th scope="col">Month</th>
              <th scope="col">Contributions</th>
            </tr>
          </thead>
          <tbody>
            {monthGroups.map((month) => (
              <tr key={month.key}>
                <td>{month.label}</td>
                <td>{month.total} contributions</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Scrollable grid container */}
        <div className="overflow-x-auto pb-2 pt-1" tabIndex={0} aria-label="Contribution grid">
          <div className="inline-block min-w-full">
            {/* Month labels */}
            <div className="flex pb-1 pl-8 text-[10px] text-fg-muted" aria-hidden="true">
              {months.map((month, index) => {
                const next = months[index + 1];
                const weeks = (next ? next.weekIndex : calendar.weeks.length) - month.weekIndex;

                return (
                  <span
                    key={`${month.label}-${month.weekIndex}`}
                    className="shrink-0 text-left"
                    style={{ width: `${weeks * 13}px` }}
                  >
                    {month.label}
                  </span>
                );
              })}
            </div>

            {/* Grid with day labels */}
            <div className="flex items-start gap-1">
              <div
                className="flex w-7 flex-col gap-[3px] pr-1 text-[9px] text-fg-muted"
                aria-hidden="true"
              >
                {dayLabels.map((lbl, i) => (
                  <span key={i} className="h-[10px] text-left leading-[10px]">
                    {lbl}
                  </span>
                ))}
              </div>

              <div
                className="flex gap-[3px]"
                role="grid"
                aria-label="Contributions calendar 53 weeks"
                data-contribution-grid
              >
                {calendar.weeks.map((week, wIndex) => (
                  <div key={wIndex} className="flex flex-col gap-[3px]" role="row">
                    {week.days.map((day) => {
                      const label = `${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`;
                      return (
                        <button
                          key={day.date}
                          type="button"
                          role="gridcell"
                          aria-label={label}
                          data-contribution-date={day.date}
                          data-contribution-count={day.count}
                          className={cn(
                            "size-2.5 rounded-xs transition-transform hover:scale-125 focus:scale-125 focus:outline-xs",
                            levelClass[day.level] ?? levelClass[0],
                          )}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <ContributionTooltip />
      </div>
    </section>
  );
}
