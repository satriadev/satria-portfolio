"use client";

import { useState } from "react";

import type { ContributionCalendar, ContributionDay } from "@/lib/github";

type ContributionGraphProps = {
  calendar: ContributionCalendar;
};

const dayLabels = ["", "Mon", "", "Wed", "", "Fri", ""];

export function ContributionGraph({ calendar }: ContributionGraphProps) {
  const [activeDay, setActiveDay] = useState<ContributionDay | null>(null);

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

  function formatDate(iso: string) {
    const d = new Date(iso + "T00:00:00Z");
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });
  }

  return (
    <section aria-labelledby="contributions-heading" className="space-y-2">
      <div className="flex items-center justify-between">
        <h2 id="contributions-heading" className="text-sm font-semibold text-fg-default">
          {calendar.totalContributions.toLocaleString()} contributions in the last year
        </h2>
      </div>

      <div className="relative rounded-md border border-border-default bg-bg-default p-4 shadow-xs">
        {/* Hidden screen-reader table for accessibility */}
        <table className="sr-only">
          <caption>Contribution history for the past year</caption>
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Contributions</th>
            </tr>
          </thead>
          <tbody>
            {calendar.weeks.flatMap((w) =>
              w.days.map((d) => (
                <tr key={d.date}>
                  <td>{d.date}</td>
                  <td>{d.count} contributions</td>
                </tr>
              )),
            )}
          </tbody>
        </table>

        {/* Scrollable grid container */}
        <div className="overflow-x-auto pb-2 pt-1" tabIndex={0} aria-label="Contribution grid">
          <div className="inline-block min-w-full">
            {/* Month labels */}
            <div className="flex text-[10px] text-fg-muted pl-7 pb-1" aria-hidden="true">
              {calendar.weeks.map((_, idx) => {
                const month = months.find((m) => m.weekIndex === idx);
                return (
                  <span key={idx} className="w-[12px] mr-[3px] shrink-0 text-left">
                    {month?.label ?? ""}
                  </span>
                );
              })}
            </div>

            {/* Grid with day labels */}
            <div className="flex items-start gap-1">
              <div
                className="flex flex-col gap-[3px] pr-1 text-[9px] text-fg-muted"
                aria-hidden="true"
              >
                {dayLabels.map((lbl, i) => (
                  <span key={i} className="h-[12px] leading-[12px] text-left">
                    {lbl}
                  </span>
                ))}
              </div>

              <div
                className="flex gap-[3px]"
                role="grid"
                aria-label="Contributions calendar 53 weeks"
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
                          className="size-[12px] rounded-xs transition-transform hover:scale-125 focus:scale-125 focus:outline-xs"
                          style={{
                            backgroundColor: `var(--contribution-${day.level})`,
                          }}
                          onMouseEnter={() => setActiveDay(day)}
                          onMouseLeave={() => setActiveDay(null)}
                          onFocus={() => setActiveDay(day)}
                          onBlur={() => setActiveDay(null)}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer info & legend */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border-default pt-3 text-xs text-fg-muted">
          <div className="min-h-[1.25rem]">
            {activeDay ? (
              <span className="font-medium text-fg-default">
                {activeDay.count} contribution{activeDay.count === 1 ? "" : "s"} on{" "}
                {formatDate(activeDay.date)}
              </span>
            ) : (
              <span>Hover or focus a cell to see daily details</span>
            )}
          </div>

          <div
            className="flex items-center gap-1.5 text-[11px]"
            aria-label="Contribution activity legend"
          >
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((level) => (
              <span
                key={level}
                aria-hidden="true"
                className="size-[10px] rounded-xs"
                style={{ backgroundColor: `var(--contribution-${level})` }}
              />
            ))}
            <span>More</span>
          </div>
        </div>
      </div>
    </section>
  );
}
