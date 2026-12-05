import type { Metadata } from "next";

import type { Profile, Project } from "@/lib/content";
import { site } from "@/lib/site";

export function absoluteUrl(path: string): string {
  return new URL(path, `${site.url.replace(/\/$/, "")}/`).toString();
}

type PageMetadataOptions = {
  title?: string;
  absoluteTitle?: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
};

export function createPageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
}: PageMetadataOptions): Metadata {
  const ogTitle = absoluteTitle ?? title ?? site.name;
  const titleValue = absoluteTitle ? { absolute: absoluteTitle } : title;

  return {
    title: titleValue,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: site.name,
      locale: "en_US",
      title: ogTitle,
      description,
      ...(type === "article" ? { publishedTime, modifiedTime, authors } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      creator: `@${site.username}`,
    },
  };
}

export function personJsonLd(profile: Profile, projects: Project[]) {
  const knowsAbout = Array.from(
    new Set(projects.flatMap((project) => [...Object.keys(project.languages), ...project.topics])),
  ).sort();

  const sameAs = [profile.socials.github, profile.socials.linkedin, profile.socials.x].filter(
    (url): url is string => typeof url === "string",
  );

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: `@${profile.username}`,
    url: site.url,
    image: absoluteUrl(profile.avatar),
    jobTitle: "Software & AI Engineer",
    description: profile.bio,
    email: `mailto:${profile.email}`,
    sameAs,
    knowsAbout,
  };
}

export function projectJsonLd(project: Project, profile: Profile) {
  const languages = Object.entries(project.languages)
    .sort(([, a], [, b]) => b - a)
    .map(([language]) => language);

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.description,
    url: absoluteUrl(`/repositories/${project.slug}`),
    codeRepository: project.repo ? `https://github.com/${project.repo}` : undefined,
    programmingLanguage: languages,
    author: {
      "@type": "Person",
      name: profile.name,
      url: site.url,
    },
    dateCreated: project.startDate,
    dateModified: project.updatedAt,
    keywords: project.topics.join(", "),
    genre: project.category,
  };
}
