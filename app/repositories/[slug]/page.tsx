import { BookIcon, CodeIcon, PlayIcon, RepoIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { MarkdownBody } from "@/components/mdx/MarkdownBody";
import { MDXContent } from "@/components/mdx/MDXContent";
import { AboutSidebar } from "@/components/repo/AboutSidebar";
import { ProjectMockup } from "@/components/repo/ProjectMockup";
import { ProjectNavigation } from "@/components/repo/ProjectNavigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { Box } from "@/components/ui/Box";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { getProfile, getProject, getProjects } from "@/lib/content";
import { getRepoStats } from "@/lib/github";
import { createPageMetadata, projectJsonLd } from "@/lib/seo";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return createPageMetadata({
    title: project.title,
    description: project.description,
    path: `/repositories/${project.slug}`,
    type: "article",
    publishedTime: project.startDate,
    modifiedTime: project.updatedAt,
    authors: [getProfile().name],
  });
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 py-6 md:px-6">
      <Suspense fallback={<ProjectPageSkeleton />}>
        <ProjectPageContent params={params} />
      </Suspense>
    </div>
  );
}

async function ProjectPageContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const profile = getProfile();
  const projects = getProjects();
  const index = projects.findIndex((item) => item.slug === slug);
  const previous = index > 0 ? projects[index - 1] : undefined;
  const next = index >= 0 && index < projects.length - 1 ? projects[index + 1] : undefined;
  const stats = project.repo ? (await getRepoStats([project.repo]))[project.repo] : undefined;
  const canViewSource = project.visibility === "public" && Boolean(project.repo);

  return (
    <>
      <JsonLd data={projectJsonLd(project, profile)} />
      <div className="mb-4 flex flex-col gap-3">
        <nav aria-label="Breadcrumb" className="text-sm">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="text-accent-fg hover:underline">
                {profile.username}
              </Link>
            </li>
            <li aria-hidden="true" className="text-fg-muted">
              /
            </li>
            <li aria-current="page" className="font-semibold text-fg-default">
              {project.slug}
            </li>
          </ol>
        </nav>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-start gap-2">
            <RepoIcon size={20} aria-hidden="true" className="mt-1 shrink-0 text-fg-muted" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-semibold leading-tight text-fg-default">
                  {project.title}
                </h1>
                <Label visibility={project.visibility} />
                {project.status === "archived" ? <Label visibility="archived" /> : null}
              </div>
              <p className="mt-1 text-sm text-fg-muted">{project.description}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 sm:shrink-0">
            {project.demoUrl ? (
              <Button
                href={project.demoUrl}
                variant="primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                <PlayIcon size={16} aria-hidden="true" />
                Live demo
              </Button>
            ) : null}

            {canViewSource ? (
              <Button
                href={`https://github.com/${project.repo}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <CodeIcon size={16} aria-hidden="true" />
                View source
              </Button>
            ) : null}
          </div>
        </div>
      </div>

      {project.cover ? (
        <ProjectMockup
          src={project.cover}
          alt={`${project.title} mockup`}
          priority
          sizes="(min-width: 1024px) 896px, 100vw"
          className="mb-6 max-w-4xl"
        />
      ) : null}

      <div className="mb-4 border-b border-border-default">
        <span
          aria-current="page"
          className="inline-flex items-center gap-1.5 border-b-2 border-tab-underline px-3 py-2 text-sm font-semibold text-fg-default"
        >
          <BookIcon size={16} aria-hidden="true" />
          README
        </span>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        <div className="min-w-0 flex-1">
          <Box
            title={<span className="font-mono text-xs">README.md</span>}
            bodyClassName="p-4 md:p-6"
          >
            <MarkdownBody>
              <MDXContent code={project.body} />
            </MarkdownBody>
          </Box>
        </div>

        <AboutSidebar project={project} stats={stats} />
      </div>

      <ProjectNavigation previous={previous} next={next} />
    </>
  );
}

function ProjectPageSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse space-y-6">
      <div className="space-y-3">
        <div className="h-4 w-40 rounded bg-bg-subtle" />
        <div className="h-8 w-72 rounded bg-bg-subtle" />
        <div className="h-4 w-full max-w-xl rounded bg-bg-subtle" />
      </div>
      <div className="h-8 w-28 rounded bg-bg-subtle" />
      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="h-96 flex-1 rounded-md bg-bg-subtle" />
        <div className="h-96 w-full rounded-md bg-bg-subtle lg:w-[296px]" />
      </div>
    </div>
  );
}
