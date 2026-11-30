import type { Experience } from "@/lib/content";

import { CommitEntry } from "./CommitEntry";
import { YearDivider } from "./YearDivider";

type CommitTimelineProps = {
  experiences: Experience[];
};

export function CommitTimeline({ experiences }: CommitTimelineProps) {
  const groups = new Map<string, Experience[]>();

  for (const experience of experiences) {
    const year = experience.start.slice(0, 4);
    const group = groups.get(year) ?? [];
    group.push(experience);
    groups.set(year, group);
  }

  return (
    <div className="space-y-8">
      {[...groups.entries()].map(([year, items]) => (
        <section key={year} aria-labelledby={`year-${year}`}>
          <YearDivider year={year} />
          <ol className="relative ml-2 mt-3 border-l border-border-default">
            {items.map((experience) => (
              <CommitEntry key={experience.id} experience={experience} />
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
