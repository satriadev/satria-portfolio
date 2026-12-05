import type { Metadata } from "next";

import { CommitTimeline } from "@/components/experience/CommitTimeline";
import { Box } from "@/components/ui/Box";
import { getExperiences } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Experience",
  description:
    "A commit history of the roles, freelance work, and engineering projects behind Satria Mahatama.",
  path: "/experience",
});

export default function ExperiencePage() {
  const experiences = getExperiences();

  return (
    <div className="mx-auto w-full max-w-[1012px] px-4 py-6 md:px-6">
      <header className="mb-5">
        <h1 className="text-2xl font-semibold text-fg-default">Experience</h1>
        <p className="mt-1 max-w-2xl text-sm text-fg-muted">
          A commit history of the roles, freelance work, and engineering projects that shaped how I
          build software.
        </p>
      </header>

      <Box
        title={
          <span className="font-mono text-xs">
            <span className="text-fg-muted">{site.username} /</span> career.log
          </span>
        }
        bodyClassName="p-4 md:p-6"
      >
        {experiences.length > 0 ? (
          <CommitTimeline experiences={experiences} />
        ) : (
          <p className="text-sm text-fg-muted">No experience entries yet.</p>
        )}
      </Box>
    </div>
  );
}
