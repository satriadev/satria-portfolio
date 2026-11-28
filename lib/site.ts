// TODO: replace placeholder values with the real profile details.
export const site = {
  name: "Your Name",
  username: "username",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://namaanda.dev",
  description: "Personal portfolio of a software and AI engineer.",
  socials: {
    github: "https://github.com/username",
    linkedin: "https://www.linkedin.com/in/username",
    x: "https://x.com/username",
  },
} as const;

export const navigation = [
  { label: "Overview", href: "/" },
  { label: "Repositories", href: "/repositories" },
  { label: "Experience", href: "/experience" },
] as const;

export type NavigationItem = (typeof navigation)[number];
