import type { Metadata } from "next";

import { ContributionGraph } from "@/components/profile/ContributionGraph";
import { PinnedGrid } from "@/components/profile/PinnedGrid";
import { ProfileSidebar } from "@/components/profile/ProfileSidebar";
import { MarkdownBody } from "@/components/mdx/MarkdownBody";
import { MDXContent } from "@/components/mdx/MDXContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { Box } from "@/components/ui/Box";
import { getPinnedProjects, getProfile, getProfileReadme, getProjects } from "@/lib/content";
import { getContributionCalendar, getProfileStats, getRepoStats } from "@/lib/github";
import { createPageMetadata, personJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  absoluteTitle: `${site.name} (@${site.username})`,
  description: site.description,
  path: "/",
});

export default async function OverviewPage() {
  const profile = getProfile();
  const readme = getProfileReadme();
  const pinnedProjects = getPinnedProjects();
  const projects = getProjects();

  const [stats, calendar] = await Promise.all([getProfileStats(), getContributionCalendar()]);

  const reposToFetch = pinnedProjects
    .map((p) => p.repo)
    .filter((repo): repo is string => typeof repo === "string");
  const repoStats = await getRepoStats(reposToFetch);

  return (
    <>
      <JsonLd data={personJsonLd(profile, projects)} />
      <div className="mx-auto w-full max-w-[1280px] px-4 py-6 md:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-8">
          {/* Left Column: Sidebar (296px desktop) */}
          <ProfileSidebar profile={profile} stats={stats} />

          {/* Right Column: Profile Content */}
          <div className="min-w-0 flex-1 space-y-6">
            {/* README Box */}
            <Box
              title={
                <span className="font-mono text-xs">
                  <span className="text-fg-muted">{profile.username} /</span> README.md
                </span>
              }
              bodyClassName="p-4 md:p-6"
            >
              <MarkdownBody>
                <MDXContent code={readme.body} />
              </MarkdownBody>
            </Box>

            {/* Pinned Repositories Grid */}
            <PinnedGrid projects={pinnedProjects} repoStats={repoStats} />

            {/* Contribution Calendar */}
            <ContributionGraph calendar={calendar} />
          </div>
        </div>
      </div>
    </>
  );
}
