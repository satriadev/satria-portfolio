"use client";

import { useEffect, useState } from "react";

type ActiveDay = {
  date: string;
  count: number;
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function formatDate(iso: string) {
  return dateFormatter.format(new Date(`${iso}T00:00:00Z`));
}

function getContributionCell(node: EventTarget | null): HTMLElement | null {
  if (!(node instanceof Element)) {
    return null;
  }

  return node.closest<HTMLElement>("[data-contribution-date]");
}

export function ContributionTooltip() {
  const [activeDay, setActiveDay] = useState<ActiveDay | null>(null);

  useEffect(() => {
    const grid = document.querySelector<HTMLElement>("[data-contribution-grid]");

    if (!grid) {
      return;
    }

    function show(node: EventTarget | null) {
      const cell = getContributionCell(node);

      if (!cell) {
        return;
      }

      const date = cell.dataset.contributionDate ?? "";
      const count = Number(cell.dataset.contributionCount ?? "0");

      setActiveDay((current) =>
        current?.date === date && current.count === count ? current : { date, count },
      );
    }

    function handleOver(event: PointerEvent) {
      show(event.target);
    }

    function handleOut(event: PointerEvent) {
      if (getContributionCell(event.target) && !getContributionCell(event.relatedTarget)) {
        setActiveDay(null);
      }
    }

    function handleFocusIn(event: FocusEvent) {
      show(event.target);
    }

    function handleFocusOut(event: FocusEvent) {
      if (!getContributionCell(event.relatedTarget)) {
        setActiveDay(null);
      }
    }

    grid.addEventListener("pointerover", handleOver);
    grid.addEventListener("pointerout", handleOut);
    grid.addEventListener("focusin", handleFocusIn);
    grid.addEventListener("focusout", handleFocusOut);

    return () => {
      grid.removeEventListener("pointerover", handleOver);
      grid.removeEventListener("pointerout", handleOut);
      grid.removeEventListener("focusin", handleFocusIn);
      grid.removeEventListener("focusout", handleFocusOut);
    };
  }, []);

  return (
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
  );
}
