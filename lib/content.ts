import {
  experiences,
  profile,
  profileReadme,
  projects,
  type Experience,
  type Profile,
  type ProfileReadme,
  type Project,
} from "@/.velite";

export type { Experience, Profile, ProfileReadme, Project };

export function getProfile(): Profile {
  return profile;
}

export function getProfileReadme(): ProfileReadme {
  return profileReadme;
}

export function getProjects(): Project[] {
  return [...projects].sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
  );
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects
    .filter((project) => project.featured)
    .sort((a, b) => (a.pinnedOrder ?? 999) - (b.pinnedOrder ?? 999));
}

export function getPinnedProjects(): Project[] {
  return projects
    .filter((project) => typeof project.pinnedOrder === "number")
    .sort((a, b) => (a.pinnedOrder ?? 999) - (b.pinnedOrder ?? 999))
    .slice(0, 6);
}

export function getExperiences(): Experience[] {
  return [...experiences].sort((a, b) => (b.start > a.start ? 1 : b.start < a.start ? -1 : 0));
}
